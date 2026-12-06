/**
 * explain/registry.js – Zentrales Register der Erklärtexte.
 *
 * Jedes Gerät (und jede QL1-Ansicht) liefert eine Tabelle
 *   { '<data-control>': { title, text, tip? } }
 * Schlüssel sind entweder genaue IDs ('atem-cut') oder Muster mit `*`
 * ('strip-*-fader'); was das `*` getroffen hat, steht im Text als {1}, {2} …
 * ('Fader von Kanal {1}'). Der genaueste Schlüssel gewinnt (genau vor Muster,
 * dann mehr feste Zeichen). Kurzform: ein String steht für { text }.
 *
 * Reine Funktionen ohne DOM-Zugriff (leicht testbar).
 */

/**
 * @typedef {Object} Explanation
 * @property {string} [title]  Überschrift (kurz, z. B. Name der Taste)
 * @property {string} text     1–2 Sätze: was das Element macht
 * @property {string} [tip]    optional: Tipp / Hinweis
 *
 * @typedef {Record<string, Explanation|string>} ExplanationTable
 */

/** @type {Map<string, Explanation>} */
const exact = new Map();
/** @type {{ key: string, regex: RegExp, weight: number, entry: Explanation }[]} */
const patterns = [];

const escapeRegex = (text) => text.replace(/[.+?^${}()|[\]\\]/g, '\\$&');
const normalize = (value) => (typeof value === 'string' ? { text: value } : value);

function fill(template, groups) {
  if (typeof template !== 'string') return template;
  return template.replace(/\{(\d+)\}/g, (match, index) => groups[Number(index) - 1] ?? match);
}

/**
 * Trägt eine Tabelle ein. Doppelte Schlüssel werden gemeldet und nicht überschrieben.
 * @param {ExplanationTable} table
 * @param {string} [source]  Name für Warnungen (z. B. Geräte-ID)
 * @returns {number} Anzahl eingetragener Texte
 */
export function registerExplanations(table, source = 'unbekannt') {
  let count = 0;
  Object.entries(table ?? {}).forEach(([key, raw]) => {
    const entry = normalize(raw);
    if (!entry?.text) {
      console.warn(`Erklärtext ohne "text" (${source}): ${key}`);
      return;
    }
    const isPattern = key.includes('*');
    const taken = isPattern ? patterns.some((item) => item.key === key) : exact.has(key);
    if (taken) {
      console.warn(`Erklärtext existiert bereits und wird nicht überschrieben (${source}): ${key}`);
      return;
    }
    if (isPattern) {
      const regex = new RegExp(`^${key.split('*').map(escapeRegex).join('(.*?)')}$`);
      patterns.push({ key, regex, weight: key.replace(/\*/g, '').length, entry });
      patterns.sort((a, b) => b.weight - a.weight);
    } else {
      exact.set(key, entry);
    }
    count += 1;
  });
  return count;
}

/**
 * Text zu einer data-control-ID (oder null).
 * @param {string} control
 * @returns {Explanation|null}
 */
export function resolveExplanation(control) {
  if (!control) return null;
  const hit = exact.get(control);
  if (hit) return { ...hit };
  for (const { regex, entry } of patterns) {
    const match = regex.exec(control);
    if (!match) continue;
    const groups = match.slice(1);
    return { title: fill(entry.title, groups), text: fill(entry.text, groups), tip: fill(entry.tip, groups) };
  }
  return null;
}

/** Nur für Tests: Register leeren. */
export function clearExplanations() {
  exact.clear();
  patterns.length = 0;
}

/** Anzahl der eingetragenen Texte (genau + Muster). */
export const explanationCount = () => exact.size + patterns.length;
