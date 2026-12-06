/**
 * nlu/entities.js – Zahlen und Parameter aus der Frage lesen.
 * Kanal ("Kanal 2", "CH2", "Kanal zwei", "Eingang 3"), Szene ("Szene 5"),
 * Mix-Bus ("Mix 3", "Aux 2", "Monitor 1"), DCA ("DCA 2"), Frequenz
 * ("300 Hz", "4 kHz", "4k") und Pegel ("-3 dB").
 */
import { INTENT } from '../config.js';

const NUMBER_WORDS = {
  eins: 1, ein: 1, eine: 1, zwei: 2, drei: 3, vier: 4, fuenf: 5, sechs: 6, sieben: 7, acht: 8, neun: 9, zehn: 10,
  elf: 11, zwoelf: 12, dreizehn: 13, vierzehn: 14, fuenfzehn: 15, sechzehn: 16, one: 1, two: 2, three: 3, four: 4, five: 5
};
const NUM = `(\\d{1,3}|${Object.keys(NUMBER_WORDS).join('|')})`;
const toNumber = (value) => (/^\d+$/.test(value) ? Number(value) : NUMBER_WORDS[value]);

const PATTERNS = {
  channel: new RegExp(`\\b(?:kanal|kan|ch|channel|eingang|input)\\s*(?:nr\\s*|nummer\\s*)?${NUM}\\b`),
  scene: new RegExp(`\\b(?:szene|scene|sz)\\s*(?:nr\\s*|nummer\\s*)?${NUM}\\b`),
  mix: new RegExp(`\\b(?:mix|aux|monitor|monitorweg|bus)\\s*(?:nr\\s*)?${NUM}\\b`),
  dca: new RegExp(`\\b(?:dca|vca|mute gruppe|mutegruppe|gruppe)\\s*(?:nr\\s*)?${NUM}\\b`),
  hz: /\b(\d+(?:[.,]\d+)?)\s*(khz|hz|k)\b/,
  db: /(?:^|\s)([+-]?\d+(?:[.,]\d+)?)\s*db\b/
};

/**
 * @param {string} normalized  Text aus nlu/text.js normalize() (Kleinbuchstaben, "+" bleibt erhalten)
 * @param {string} raw         Originaltext (für Vorzeichen bei dB)
 */
export function extractEntities(normalized, raw = normalized) {
  const result = {};
  const channel = normalized.match(PATTERNS.channel);
  if (channel) {
    const value = toNumber(channel[1]);
    if (value >= INTENT.minChannel && value <= INTENT.maxChannel) result.channel = value;
    else result.channelOutOfRange = value;
  }
  const scene = normalized.match(PATTERNS.scene);
  if (scene) result.scene = toNumber(scene[1]);
  const mix = normalized.match(PATTERNS.mix);
  if (mix && toNumber(mix[1]) <= INTENT.maxMix) result.mix = toNumber(mix[1]);
  const dca = normalized.match(PATTERNS.dca);
  if (dca && toNumber(dca[1]) <= INTENT.maxDca) result.dca = toNumber(dca[1]);
  const hz = normalized.match(PATTERNS.hz);
  if (hz) {
    const value = Number(hz[1].replace(',', '.'));
    result.hz = hz[2] === 'hz' ? value : value * 1000;
  }
  const db = raw.toLowerCase().replace(/[−–]/g, '-').match(PATTERNS.db);
  if (db) result.db = Number(db[1].replace(',', '.'));
  return result;
}
