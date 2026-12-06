/**
 * atem-mini-pro/intents.js – Chat-Daten (lokaler Antwort-Provider) für die
 * Videoregie. Schema wie js/tutorials/intents.js. extractParams() liest
 * Eingangsnummer („Kamera 2“) und Übergangsart („Dip“) aus der Frage.
 */
import { INPUTS, EFFECTS } from './config.js';
import { normalize } from '../../../tutorials/intentMatcher.js';

export const INTENTS = [
  {
    id: 'atem-preview-cut',
    keywords: [
      { words: ['program', 'programm', 'preview', 'vorschau', 'cut', 'schnitt', 'live', 'auf sendung'], weight: 3 },
      { words: ['kamera', 'camera', 'cam', 'eingang', 'input', 'quelle', 'schalten', 'umschalten', 'wechseln', 'legen', 'lege'], weight: 1 }
    ],
    reply: 'Im Program/Preview-Modus legst du Eingang {input} zuerst auf Preview (grün) und schaltest ihn dann mit CUT auf Program (rot). Ich zeige es dir – folge der roten Markierung.',
    tutorial: 'atem-preview-cut'
  },
  {
    id: 'atem-auto',
    keywords: [
      { words: ['uebergang', 'uebergaenge', 'ueberblend', 'blende', 'auto', 'mix', 'dip', 'wipe', 'push', 'squeeze', 'effekt', 'transition', 'fade', 'ftb', 'schwarz'], weight: 3 },
      { words: ['weich', 'langsam', 'dauer', 'kamera', 'eingang'], weight: 1 }
    ],
    reply: 'Übergangsart unter EFFECT wählen, Dauer unter DURATION, Quelle auf Preview legen und AUTO drücken. Ich zeige dir die Schritte.',
    tutorial: 'atem-auto'
  },
  {
    id: 'atem-record',
    keywords: [
      { words: ['aufnahme', 'aufnehmen', 'aufzeichnen', 'record', 'rec', 'usb', 'disk', 'ssd', 'stream', 'streamen', 'streaming', 'on air'], weight: 3 },
      { words: ['starten', 'start', 'stoppen', 'speichern'], weight: 1 }
    ],
    reply: 'Aufnehmen geht direkt am ATEM Mini Pro: USB-Disk anschließen, DISK wählen, REC drücken, mit STOP beenden. Ich zeige es dir.',
    tutorial: 'atem-record'
  },
  {
    id: 'atem-audio',
    keywords: [
      { words: ['mikrofon', 'mikro', 'mic', 'ton', 'audio', 'pegel', 'lauter', 'leiser', 'afv', 'lautstaerke'], weight: 3 },
      { words: ['einschalten', 'anschalten', 'stumm', 'mute'], weight: 1 }
    ],
    reply: 'Ton stellst du links an den kleinen Audio-Tasten ein: ON für Mikrofone, ▲/▼ für den Pegel, AFV für Kamera-Ton. Ich zeige dir die Schritte.',
    tutorial: 'atem-audio'
  },
  {
    id: 'atem-help',
    keywords: [{ words: ['hilfe', 'help', 'was kannst du', 'tutorials', 'liste', 'uebersicht'], weight: 2 }],
    reply: 'Für das ATEM Mini Pro kann ich dir aktuell diese Abläufe Schritt für Schritt zeigen:',
    suggestions: [
      { tutorial: 'atem-preview-cut', label: 'Kamera auf Program schalten' },
      { tutorial: 'atem-auto', label: 'Übergang & AUTO' },
      { tutorial: 'atem-record', label: 'Aufnahme starten' },
      { tutorial: 'atem-audio', label: 'Mikrofon & Ton' }
    ]
  }
];

export const FALLBACK = {
  reply: 'Dazu habe ich für das ATEM Mini Pro noch kein Tutorial. Aktuell zeige ich dir, wie du eine Kamera über Preview auf Program schaltest, einen Übergang mit AUTO machst, eine Aufnahme startest oder den Ton einstellst.',
  suggestions: [
    { tutorial: 'atem-preview-cut', label: 'Kamera auf Program schalten' },
    { tutorial: 'atem-auto', label: 'Übergang & AUTO' },
    { tutorial: 'atem-record', label: 'Aufnahme starten' }
  ]
};

export const EXAMPLES = [
  'Wie lege ich Kamera 2 auf Program?',
  'Wie mache ich eine weiche Überblendung?',
  'Wie starte ich die Aufnahme?',
  'Wie schalte ich das Mikrofon ein?'
];

/** „Kamera 3“, „Eingang 2“, „Input 4“ … → Eingangsnummer. */
const INPUT_PATTERN = /\b(?:kamera|camera|cam|eingang|input|quelle)\s*(?:nr\s*)?(\d)\b/;

/**
 * Parameter aus der Frage (ergänzt die Standardwerte des Tutorials).
 * @param {string} question
 */
export function extractParams(question) {
  const text = normalize(question);
  const params = {};
  const match = text.match(INPUT_PATTERN);
  const number = match ? Number(match[1]) : null;
  if (number && number >= 1 && number <= INPUTS.count) params.input = number;
  const effect = EFFECTS.items.find((item) => text.includes(` ${item.key.split('-')[0]} `));
  if (effect) Object.assign(params, { effect: effect.key, effectLabel: effect.label });
  return params;
}
