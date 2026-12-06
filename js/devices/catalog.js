/**
 * devices/catalog.js – Kategorie auflösen, Suche und Gruppierung.
 *
 * Die Geräteauswahl (picker.js) nutzt nur diese Hilfen, nicht die Map selbst.
 * So bleibt die Suche unabhängig von der Oberfläche test- und erweiterbar.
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
  return {
    category,
    subcategory,
    categoryLabel: knownTop?.label ?? null,
    subcategoryLabel: knownSub?.label ?? null,
    known: Boolean(knownTop && knownSub),
    manufacturer,
    keywords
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
  return textMatchesQuery(searchHaystack(device, meta), query);
}

/**
 * Gruppiert sichtbare Geräte nach Ober- und Unterkategorie.
 * @param {Array<Object>} devices  Einträge aus DEVICES
 * @param {{ categoryId?: string, subcategoryId?: string, query?: string }} [filter]
 *   subcategoryId wirkt nur zusammen mit einer gewählten Kategorie
 */
export function groupDevices(devices, { categoryId = PICKER.allId, subcategoryId = PICKER.allId, query = '' } = {}) {
  const hasCategory = Boolean(categoryId) && categoryId !== PICKER.allId;
  const resolved = devices.map((device) => ({ device, meta: resolveDeviceMeta(device) }));
  const filtered = resolved.filter(({ device, meta }) => {
    if (categoryId && categoryId !== PICKER.allId && meta.category !== categoryId) return false;
    if (hasCategory && subcategoryId !== PICKER.allId && meta.subcategory !== subcategoryId) return false;
    return deviceMatchesQuery(device, query, meta);
  });

  const hasQuery = Boolean(String(query ?? '').trim());
  const showEmpty = !hasQuery && !PICKER.hideEmptySubcategories;
  const tops = categoryId && categoryId !== PICKER.allId
    ? CATEGORIES.filter((entry) => entry.id === categoryId)
    : CATEGORIES;

  const groups = [];
  for (const top of tops) {
    for (const sub of top.subcategories) {
      if (hasCategory && subcategoryId !== PICKER.allId && sub.id !== subcategoryId) continue;
      const items = filtered.filter((entry) => entry.meta.category === top.id && entry.meta.subcategory === sub.id);
      if (items.length === 0 && !showEmpty) continue;
      groups.push({ top, sub, items });
    }
  }

  const loose = filtered.filter((entry) => !entry.meta.known);
  if (loose.length) {
    groups.push({ top: UNCATEGORIZED, sub: UNCATEGORIZED.subcategory, items: loose });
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
    if (meta.category !== categoryId || !deviceMatchesQuery(device, query, meta)) return;
    counts.set(meta.subcategory, (counts.get(meta.subcategory) ?? 0) + 1);
  });
  return counts;
}
