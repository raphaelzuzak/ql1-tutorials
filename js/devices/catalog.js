/**
 * devices/catalog.js – Kategorie auflösen, Suche und Gruppierung.
 *
 * Die Geräteauswahl (picker.js) nutzt nur diese Hilfen, nicht die Map selbst.
 * So bleibt die Suche unabhängig von der Oberfläche test- und erweiterbar.
 *
 * Ergänzungen (tokenbasierte/fuzzy Suche, placements, status 'soon',
 * Katalogprüfung) bleiben hinter derselben API; DEVICES und categoryMap.js
 * behalten ihre bisherige Form.
 */
import { CATEGORIES, UNCATEGORIZED, PICKER } from './categories.js';
import { DEVICE_CATEGORY_MAP } from './categoryMap.js';

/**
 * @param {string|undefined} text
 * @param {'digraph'|'plain'} umlauts  ä→ae (Suche nach "buehne") bzw. ä→a ("buhne")
 */
export function foldText(text, umlauts = 'digraph') {
  let value = String(text ?? '').toLowerCase();
  if (umlauts === 'digraph') {
    value = value.replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue');
  } else {
    value = value.replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u');
  }
  return value
    .replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/\p{M}/gu, '');
}

/** True, wenn die Anfrage in einem der Texte vorkommt (Groß/Klein und Umlaute egal). */
export function textMatchesQuery(haystacks, query) {
  const trimmed = String(query ?? '').trim();
  if (!trimmed) return true;
  const forms = [foldText(trimmed, 'digraph'), foldText(trimmed, 'plain')];
  return haystacks.some((item) => {
    if (item == null || item === '') return false;
    const digraph = foldText(item, 'digraph');
    const plain = foldText(item, 'plain');
    return forms.some((form) => form && (digraph.includes(form) || plain.includes(form)));
  });
}

/**
 * Liest eine Kategorie-Angabe am Geräte-Eintrag.
 * Erlaubt `'audio/consoles'` oder `{ category|top|id, subcategory|sub }`.
 * @param {unknown} value
 * @returns {{ category: string|null, subcategory: string|null }|null}
 */
export function parseCategoryField(value) {
  if (!value) return null;
  if (typeof value === 'string') {
    const [category, subcategory] = value.split('/');
    return category ? { category, subcategory: subcategory || null } : null;
  }
  if (typeof value === 'object') {
    const category = value.category ?? value.top ?? value.id ?? null;
    const subcategory = value.subcategory ?? value.sub ?? null;
    return category ? { category, subcategory } : null;
  }
  return null;
}

function unique(values) {
  const seen = new Set();
  const result = [];
  for (const value of values) {
    const text = String(value ?? '').trim();
    if (!text) continue;
    const key = foldText(text, 'plain');
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(text);
  }
  return result;
}

/**
 * Suche: tokenbasiert (Wörter einzeln, Leerzeichen egal: „quick q 20“ findet
 * „QuickQ 20“) und fuzzy ab fuzzyMinLength (ein Tippfehler, ab fuzzyLongLength zwei).
 * Werte hier, damit picker.js und die Tests keine Magic Numbers brauchen.
 */
export const SEARCH = {
  fuzzyMinLength: 4,
  fuzzyMaxDistance: 1,
  fuzzyLongLength: 8,
  fuzzyLongMaxDistance: 2,
  weight: { label: 5, manufacturer: 3, keyword: 3, category: 2, description: 1 },
  prefixBonus: 2,
  fuzzyPenalty: 2,
  minScore: 1
};

/** Wörter einer Anfrage (gefaltet, ohne Satzzeichen). */
export function queryTokens(query, umlauts = 'plain') {
  return foldText(query, umlauts).replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(Boolean);
}

const compact = (text, umlauts = 'plain') => queryTokens(text, umlauts).join('');

/** Levenshtein-Abstand, bricht ab, sobald `limit` überschritten ist. */
export function editDistance(a, b, limit) {
  if (Math.abs(a.length - b.length) > limit) return limit + 1;
  let previous = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i += 1) {
    const row = [i];
    let rowMin = i;
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      row[j] = Math.min(previous[j] + 1, row[j - 1] + 1, previous[j - 1] + cost);
      rowMin = Math.min(rowMin, row[j]);
    }
    if (rowMin > limit) return limit + 1;
    previous = row;
  }
  return previous[b.length];
}

const allowedDistance = (length) => {
  if (length >= SEARCH.fuzzyLongLength) return SEARCH.fuzzyLongMaxDistance;
  if (length >= SEARCH.fuzzyMinLength) return SEARCH.fuzzyMaxDistance;
  return 0;
};

/** Wertung eines Suchworts gegen eine Liste von Texten (0 = kein Treffer). */
function scoreTokenAgainst(token, texts, weight) {
  let best = 0;
  const distance = allowedDistance(token.length);
  for (const text of texts) {
    if (!text) continue;
    const haystack = foldText(text, 'plain');
    const packed = compact(text, 'plain');
    if (haystack.includes(token) || packed.includes(token)
        || foldText(text, 'digraph').includes(token) || compact(text, 'digraph').includes(token)) {
      const atWordStart = haystack.split(/[^a-z0-9]+/).some((word) => word.startsWith(token)) || haystack.startsWith(token);
      best = Math.max(best, weight + (atWordStart ? SEARCH.prefixBonus : 0));
    } else if (distance > 0) {
      const words = haystack.split(/[^a-z0-9]+/).filter(Boolean);
      const close = words.some((word) => editDistance(token, word, distance) <= distance
        || editDistance(token, word.slice(0, token.length), distance) <= distance);
      if (close) best = Math.max(best, weight - SEARCH.fuzzyPenalty, SEARCH.minScore);
    }
  }
  return best;
}

/**
 * Wertung eines Geräts für eine Suchanfrage (0 = kein Treffer).
 * Zuerst die ganze Anfrage ohne Leerzeichen („quick q 20“ → „quickq20“),
 * sonst müssen alle Wörter treffen.
 */
export function scoreDevice(device, query, meta = resolveDeviceMeta(device)) {
  const tokens = queryTokens(query);
  if (!tokens.length) return SEARCH.minScore;
  const w = SEARCH.weight;
  const fields = [
    { texts: [device.label, device.id, `${meta.manufacturer} ${device.label}`], weight: w.label },
    { texts: [meta.manufacturer], weight: w.manufacturer },
    { texts: [device.title, device.subtitle, device.description], weight: w.description },
    { texts: meta.keywords, weight: w.keyword },
    { texts: [meta.category, meta.subcategory, meta.categoryLabel, meta.subcategoryLabel, ...(meta.placementNotes ?? [])], weight: w.category }
  ];
  const scoreToken = (token) => fields.reduce((best, field) => Math.max(best, scoreTokenAgainst(token, field.texts, field.weight)), 0);
  if (tokens.length > 1) {
    const packed = tokens.join('');
    const whole = scoreToken(packed);
    if (whole) return whole + SEARCH.prefixBonus;
  }
  let total = 0;
  for (const token of tokens) {
    const score = scoreToken(token);
    if (!score) return 0;
    total += score;
  }
  return total;
}

export function findCategory(id) {
  return CATEGORIES.find((entry) => entry.id === id) ?? null;
}

export function findSubcategory(categoryId, subcategoryId) {
  return findCategory(categoryId)?.subcategories.find((entry) => entry.id === subcategoryId) ?? null;
}

/**
 * Löst Kategorie, Hersteller und Suchbegriffe eines Geräts auf.
 * Die Felder `category` und `subcategory` am Geräte-Eintrag haben Vorrang vor der Map.
 * keywords am Eintrag werden mit der Map zusammengeführt.
 */
export function resolveDeviceMeta(device) {
  const mapped = DEVICE_CATEGORY_MAP[device.id] ?? {};
  const override = parseCategoryField(device.category);
  const category = override?.category ?? mapped.category ?? null;
  // Eigenes Feld `subcategory` am Eintrag (Namensvertrag) hat Vorrang vor der Kurzform 'audio/consoles' und der Map.
  const subcategory = device.subcategory ?? override?.subcategory
    ?? (override?.category && override.category !== mapped.category ? null : mapped.subcategory) ?? null;
  const knownTop = findCategory(category);
  const knownSub = knownTop ? findSubcategory(category, subcategory) : null;
  const manufacturer = device.manufacturer ?? mapped.manufacturer ?? '';
  const keywords = unique([
    ...(mapped.keywords ?? []),
    ...(mapped.aliases ?? []),
    ...(device.keywords ?? []),
    ...(device.aliases ?? [])
  ]);
  // Zusätzliche Einordnungen (z. B. QL1 auch unter Audio/Software als StageMix).
  // Jede hat category, subcategory und optional note / linkHash.
  const extra = [...(mapped.placements ?? []), ...(device.placements ?? [])];
  const placements = [];
  if (category) {
    placements.push({
      category,
      subcategory,
      categoryLabel: knownTop?.label ?? null,
      subcategoryLabel: knownSub?.label ?? null,
      known: Boolean(knownTop && knownSub),
      note: null,
      linkHash: undefined
    });
  }
  extra.forEach((placement) => {
    const parsed = parseCategoryField(placement);
    if (!parsed?.category) return;
    const note = placement.note ?? null;
    const linkHash = placement.linkHash;
    if (placements.some((existing) => existing.category === parsed.category
        && existing.subcategory === (parsed.subcategory ?? null)
        && (existing.note ?? null) === note
        && existing.linkHash === linkHash)) return;
    const top = findCategory(parsed.category);
    const sub = top ? findSubcategory(parsed.category, parsed.subcategory) : null;
    placements.push({
      category: parsed.category,
      subcategory: parsed.subcategory ?? null,
      categoryLabel: top?.label ?? null,
      subcategoryLabel: sub?.label ?? null,
      known: Boolean(top && sub),
      note,
      linkHash
    });
  });
  const status = device.status ?? mapped.status ?? 'live';
  return {
    category,
    subcategory,
    categoryLabel: knownTop?.label ?? null,
    subcategoryLabel: knownSub?.label ?? null,
    known: Boolean(knownTop && knownSub) || placements.some((placement) => placement.known),
    manufacturer,
    keywords,
    placements,
    placementNotes: placements.map((placement) => placement.note).filter(Boolean),
    status,
    soon: status === 'soon'
  };
}

/** Alle durchsuchbaren Texte eines Geräts (Bezeichnung, Hersteller, Kategorie, Aliase). */
export function searchHaystack(device, meta = resolveDeviceMeta(device)) {
  return [
    device.id,
    device.label,
    device.title,
    device.subtitle,
    meta.manufacturer,
    meta.category,
    meta.subcategory,
    meta.categoryLabel,
    meta.subcategoryLabel,
    ...(meta.keywords ?? [])
  ].filter(Boolean);
}

export function deviceMatchesQuery(device, query, meta = resolveDeviceMeta(device)) {
  const trimmed = String(query ?? '').trim();
  if (!trimmed) return true;
  return scoreDevice(device, trimmed, meta) > 0;
}

/**
 * Gruppiert sichtbare Geräte nach Ober- und Unterkategorie.
 * @param {Array<Object>} devices  Einträge aus DEVICES
 * @param {{ categoryId?: string, subcategoryId?: string, query?: string }} [filter]
 *   subcategoryId wirkt nur zusammen mit einer gewählten Kategorie
 */
/**
 * Passt eine Einordnung zum Bereichsfilter? Ohne Filter: Hauptplatz.
 * Geräte können über `placements` in mehreren Unterkategorien stehen.
 */
function placementsFor(meta, { categoryId, subcategoryId }) {
  const hasCategory = Boolean(categoryId) && categoryId !== PICKER.allId;
  const hasSub = hasCategory && subcategoryId !== PICKER.allId;
  const list = meta.placements?.length ? meta.placements : [{
    category: meta.category,
    subcategory: meta.subcategory,
    known: meta.known,
    note: null,
    linkHash: undefined
  }];
  return list.filter((placement) => {
    if (hasCategory && placement.category !== categoryId) return false;
    if (hasSub && placement.subcategory !== subcategoryId) return false;
    return true;
  });
}

export function groupDevices(devices, { categoryId = PICKER.allId, subcategoryId = PICKER.allId, query = '' } = {}) {
  const hasCategory = Boolean(categoryId) && categoryId !== PICKER.allId;
  const hasQuery = Boolean(String(query ?? '').trim());
  const resolved = devices.map((device) => {
    const meta = resolveDeviceMeta(device);
    return { device, meta, score: hasQuery ? scoreDevice(device, query, meta) : SEARCH.minScore };
  });
  const filtered = resolved.filter(({ device, meta, score }) => {
    if (!placementsFor(meta, { categoryId, subcategoryId }).length) return false;
    return hasQuery ? score > 0 : true;
  });
  if (hasQuery) filtered.sort((a, b) => b.score - a.score || 0);

  const showEmpty = !hasQuery && !PICKER.hideEmptySubcategories;
  const tops = categoryId && categoryId !== PICKER.allId
    ? CATEGORIES.filter((entry) => entry.id === categoryId)
    : CATEGORIES;

  const groups = [];
  for (const top of tops) {
    for (const sub of top.subcategories) {
      if (hasCategory && subcategoryId !== PICKER.allId && sub.id !== subcategoryId) continue;
      const items = [];
      filtered.forEach((entry) => {
        placementsFor(entry.meta, { categoryId, subcategoryId }).forEach((placement) => {
          if (placement.category === top.id && placement.subcategory === sub.id) {
            items.push({ ...entry, placement });
          }
        });
      });
      if (items.length === 0 && !showEmpty) continue;
      groups.push({ top, sub, items });
    }
  }

  const loose = filtered.filter((entry) => !entry.meta.known && !entry.meta.placements?.some((placement) => placement.known));
  if (loose.length) {
    groups.push({ top: UNCATEGORIZED, sub: UNCATEGORIZED.subcategory, items: loose.map((entry) => ({ ...entry, placement: null })) });
  }

  return groups;
}

/** Kurzzeile unter dem Gerätenamen, z. B. „Yamaha · Audio / Consoles“. */
export function deviceMetaLine(meta) {
  const parts = [];
  if (meta.manufacturer) parts.push(meta.manufacturer);
  if (meta.categoryLabel && meta.subcategoryLabel) {
    parts.push(`${meta.categoryLabel} / ${meta.subcategoryLabel}`);
  } else if (meta.categoryLabel) {
    parts.push(meta.categoryLabel);
  }
  return parts.join(' · ');
}

/**
 * Anzahl Geräte je Unterkategorie eines Bereichs (für die Zähler der Unterbereichs-Leiste).
 * @returns {Map<string, number>}
 */
export function countBySubcategory(devices, categoryId, query = '') {
  const counts = new Map();
  devices.forEach((device) => {
    const meta = resolveDeviceMeta(device);
    if (!deviceMatchesQuery(device, query, meta)) return;
    placementsFor(meta, { categoryId, subcategoryId: PICKER.allId }).forEach((placement) => {
      if (placement.category !== categoryId) return;
      counts.set(placement.subcategory, (counts.get(placement.subcategory) ?? 0) + 1);
    });
  });
  return counts;
}

/**
 * Hash, den eine Auswahl setzen soll: eigene Angabe der Einordnung
 * (z. B. StageMix → #stagemix) oder sonst linkHash des Geräts.
 */
export function hashForSelection(device, placement) {
  return placement?.linkHash ?? device.linkHash;
}

/**
 * Prüft den Katalog (doppelte IDs/Hashes, unbekannte Bereiche, 'live' ohne Routing).
 * Gibt Fehlertexte zurück; die App startet trotzdem (Warnung in der Konsole).
 * @param {Array<Object>} [devices]
 * @returns {string[]}
 */
export function validateCatalog(devices) {
  const list = devices ?? [];
  const problems = [];
  const ids = new Set();
  const hashes = new Map();
  list.forEach((device) => {
    if (ids.has(device.id)) problems.push(`doppelte id: ${device.id}`);
    ids.add(device.id);
    const meta = resolveDeviceMeta(device);
    const places = meta.placements?.length ? meta.placements : [{ category: meta.category, subcategory: meta.subcategory }];
    if (!places.length || places.every((placement) => !placement.category)) {
      problems.push(`${device.id}: keine Einordnung (category/subcategory)`);
    }
    places.forEach((placement) => {
      if (!placement.category) return;
      const top = findCategory(placement.category);
      const sub = top ? findSubcategory(placement.category, placement.subcategory) : null;
      if (!top) problems.push(`${device.id}: unbekannter Bereich "${placement.category}"`);
      else if (placement.subcategory && !sub) {
        problems.push(`${device.id}: unbekannte Unterkategorie "${placement.category}/${placement.subcategory}"`);
      }
    });
    if (meta.status === 'live') {
      ['title', 'subtitle', 'hashes', 'linkHash'].forEach((key) => {
        if (device[key] === undefined) problems.push(`${device.id}: Feld "${key}" fehlt (status live)`);
      });
      (device.hashes ?? []).forEach((hash) => {
        if (hashes.has(hash) && hashes.get(hash) !== device.id) {
          problems.push(`Hash "${hash}" gehört zu ${hashes.get(hash)} und ${device.id}`);
        }
        hashes.set(hash, device.id);
      });
    }
  });
  return problems;
}
