/**
 * nlu/text.js – Textaufbereitung für den lokalen Chat (ohne Abhängigkeiten).
 *
 *  normalize  klein, ä→ae, ö→oe, ü→ue, ß→ss, Akzente weg, Satzzeichen → Leerzeichen
 *  tokenize   Wörter des normalisierten Texts
 *  stem       leichte deutsche Wortstamm-Kürzung ("gitarren" → "gitarr")
 *  distance   Damerau-Levenshtein (OSA) für Tippfehler
 *  termMatch  vergleicht ein Wort mit einem Lexikon-Begriff (exakt, Stamm,
 *             Präfix, Tippfehler) und liefert eine Stärke 0–1
 */
import { NLU } from '../config.js';

const UMLAUTS = { ä: 'ae', ö: 'oe', ü: 'ue', ß: 'ss' };

export function normalize(text) {
  return String(text).toLowerCase()
    .replace(/[äöüß]/g, (char) => UMLAUTS[char])
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9+]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export const tokenize = (normalized) => (normalized ? normalized.split(' ') : []);

/** Endungen, die für den Vergleich entfernt werden (längste zuerst). */
const SUFFIXES = ['innen', 'ungen', 'ung', 'ern', 'em', 'en', 'er', 'es', 'e', 'n', 's'];

function stripOnce(word) {
  for (const suffix of SUFFIXES) {
    if (word.endsWith(suffix) && word.length - suffix.length >= NLU.stemMinLength) return word.slice(0, -suffix.length);
  }
  return word;
}

/** Zwei Durchgänge: "speichere" → "speicher" → "speich" = "speichern" → "speich". */
export const stem = (word) => stripOnce(stripOnce(word));

/** Damerau-Levenshtein-Distanz (Optimal String Alignment). */
export function distance(a, b) {
  if (a === b) return 0;
  const rows = a.length + 1;
  const cols = b.length + 1;
  const d = Array.from({ length: rows }, (_, i) => [i, ...Array(cols - 1).fill(0)]);
  for (let j = 0; j < cols; j++) d[0][j] = j;
  for (let i = 1; i < rows; i++) {
    for (let j = 1; j < cols; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length];
}

/** Erlaubte Tippfehler je Begriffslänge (NLU.fuzzy). */
function allowedTypos(length) {
  let allowed = 0;
  for (const { minLength, typos } of NLU.fuzzy) if (length >= minLength) allowed = typos;
  return allowed;
}

/**
 * @param {string} token  Wort aus der Frage (normalisiert)
 * @param {string} term   einzelnes Wort aus dem Lexikon (normalisiert)
 * @param {{ prefix?: boolean }} [options]  prefix: Begriff darf Wortanfang sein ("hoehenlastig" → "hoehenlastiger")
 * @returns {number} 0 = kein Treffer, 1 = sicher, NLU.fuzzyStrength = Tippfehler
 */
export function termMatch(token, term, { prefix = false } = {}) {
  if (token === term) return 1;
  const tokenStem = stem(token);
  const termStem = stem(term);
  if (tokenStem === termStem && termStem.length >= NLU.stemMinLength) return 1;
  if (prefix && term.length >= NLU.prefixMinLength && token.startsWith(term)) return 1;
  // Zusammengesetzte Wörter wie "gitarrenkanal": Begriff am Wortanfang (lange Begriffe).
  if (term.length >= NLU.compoundMinLength && token.length > term.length && token.startsWith(termStem) && !NLU.noFuzzyTokens.includes(token)) return NLU.fuzzyStrength;
  if (/\d/.test(token) || /\d/.test(term) || NLU.noFuzzyTokens.includes(token)) return 0;
  const typos = allowedTypos(term.length);
  if (typos > 0 && Math.abs(token.length - term.length) <= typos) {
    if (distance(token, term) <= typos || distance(tokenStem, termStem) <= typos) return NLU.fuzzyStrength;
  }
  return 0;
}
