/**
 * nlu/matcher.js – Frage analysieren (Konzepte + Parameter) und Intents bewerten.
 * Reine Funktionen, ohne DOM – im Browser und in Node (tests/) nutzbar.
 */
import { INTENT } from '../config.js';
import { normalize, tokenize, termMatch } from './text.js';
import { LEXICON } from './lexicon.js';
import { extractEntities } from './entities.js';

/** Lexikon einmal aufbereiten: Mehrwortbegriffe zuerst (längste zuerst). */
const ENTRIES = LEXICON.flatMap(({ concept, terms, prefix }) => terms.map((term) => ({ concept, words: tokenize(normalize(term)), prefix: Boolean(prefix) })))
  .sort((a, b) => b.words.length - a.words.length);

/**
 * @param {string} question
 * @returns {{ normalized: string, tokens: string[],
 *   concepts: Map<string, { strength: number, index: number, term: string }>,
 *   entities: ReturnType<typeof extractEntities> }}
 */
export function analyze(question) {
  const normalized = normalize(question);
  const tokens = tokenize(normalized);
  const used = new Array(tokens.length).fill(false);
  const concepts = new Map();
  const add = (concept, strength, index, term) => {
    const known = concepts.get(concept);
    if (!known || strength > known.strength) concepts.set(concept, { strength, index: known ? Math.min(known.index, index) : index, term });
  };
  for (const entry of ENTRIES) {
    const length = entry.words.length;
    for (let start = 0; start + length <= tokens.length; start++) {
      if (used.slice(start, start + length).some(Boolean)) continue;
      let strength = 1;
      for (let k = 0; k < length && strength > 0; k++) strength = Math.min(strength, termMatch(tokens[start + k], entry.words[k], { prefix: entry.prefix }));
      if (strength <= 0) continue;
      // Mehrwortbegriffe verbrauchen ihre Wörter ("tiefer stimmen" ≠ Stimme).
      if (length > 1) used.fill(true, start, start + length);
      add(entry.concept, strength, start, entry.words.join(' '));
    }
  }
  return { normalized, tokens, concepts, entities: extractEntities(normalized, question) };
}

/**
 * Bewertet alle Intents. Ergebnis absteigend nach Sicherheit.
 * @param {Map<string, {strength: number}>} concepts
 * @param {Array<Object>} intents  siehe nlu/intents.js
 * @param {{ ignoreRequires?: boolean }} [options]
 */
export function rankIntents(concepts, intents, { ignoreRequires = false } = {}) {
  const has = (concept) => concepts.has(concept);
  return intents
    .filter((intent) => ignoreRequires || (intent.requires ?? []).every((group) => group.some(has)))
    .map((intent) => {
      const score = Object.entries(intent.signals).reduce((sum, [concept, weight]) => sum + (concepts.get(concept)?.strength ?? 0) * weight, 0);
      return { intent, score, confidence: Math.min(1, score / intent.full) };
    })
    .filter((candidate) => candidate.score > 0)
    .sort((a, b) => b.confidence - a.confidence || b.score - a.score);
}

/** Konzepte einer Art in Reihenfolge ihres Auftretens, z. B. prefixed('inst:'). */
export function conceptsOfKind(concepts, prefix) {
  return [...concepts.entries()].filter(([concept]) => concept.startsWith(prefix)).sort((a, b) => a[1].index - b[1].index).map(([concept]) => concept);
}

export { INTENT };
