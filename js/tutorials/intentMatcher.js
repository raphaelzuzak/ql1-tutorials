/**
 * tutorials/intentMatcher.js – Einfache Schlüsselwort-Erkennung für den
 * lokalen Antwort-Provider. Keine Abhängigkeiten, rein deterministisch.
 */
import { INTENT } from './config.js';
import { CHANNEL_PATTERN } from './intents.js';

const UMLAUTS = { ä: 'ae', ö: 'oe', ü: 'ue', ß: 'ss' };

/** Kleinschreibung, Umlaute ausschreiben, Satzzeichen → Leerzeichen. */
export function normalize(text) {
  return ` ${text.toLowerCase()
    .replace(/[äöüß]/g, (char) => UMLAUTS[char])
    .replace(/[^a-z0-9\-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()} `;
}

/** true, wenn `phrase` als Wortanfang im normalisierten Text steht. */
function contains(normalized, phrase) {
  return normalized.includes(` ${normalize(phrase).trim()}`);
}

/**
 * Liest eine Kanalnummer aus dem Text (oder null, wenn keine/ungültig).
 * @returns {{ channel: number|null, outOfRange: number|null }}
 */
export function extractChannel(normalized) {
  const match = normalized.match(CHANNEL_PATTERN);
  if (!match) return { channel: null, outOfRange: null };
  const value = Number(match[1]);
  if (value < INTENT.minChannel || value > INTENT.maxChannel) return { channel: null, outOfRange: value };
  return { channel: value, outOfRange: null };
}

/**
 * Bewertet alle Intents und liefert den besten (oder null).
 * @param {string} text
 * @param {Array<Object>} intents
 */
export function matchIntent(text, intents) {
  const normalized = normalize(text);
  let best = null;
  for (const intent of intents) {
    const allowed = (intent.requireAll ?? []).every((group) => group.some((word) => contains(normalized, word)));
    if (!allowed) continue;
    const score = intent.keywords.reduce((sum, group) => (
      sum + group.words.filter((word) => contains(normalized, word)).length * group.weight
    ), 0);
    if (score >= INTENT.minScore && (!best || score > best.score)) best = { intent, score };
  }
  return { match: best, ...extractChannel(normalized) };
}
