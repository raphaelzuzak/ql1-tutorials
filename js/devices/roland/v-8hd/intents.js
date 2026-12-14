/**
 * v-8hd/intents.js – Chat-Daten (lokaler Antwort-Provider) für den V-8HD.
 * Schema wie js/tutorials/intents.js. extractParams() liest Eingang
 * („Kamera 3“), Ausgang („Output 2“), Bus („Multiview“) und Speicher.
 */
import { SOURCES, OUTPUT_BUSES } from './config.js';
import { normalize } from '../../../tutorials/intentMatcher.js';

const SWITCH_WORDS = ['kamera', 'camera', 'cam', 'eingang', 'input', 'quelle', 'schalten', 'umschalten', 'wechseln', 'legen', 'lege'];

export const INTENTS = [
  {
    id: 'v8hd-cut',
    keywords: [
      { words: ['cut', 'schnitt', 'hart', 'program', 'programm', 'live', 'auf sendung', 'preset', 'pst', 'preview', 'vorschau'], weight: 3 },
      { words: SWITCH_WORDS, weight: 1 }
    ],
    reply: 'Eingang {input} legst du unten auf B/PST (grün) und schaltest ihn mit CUT live. Ich zeige es dir – folge der roten Markierung.',
    tutorial: 'v8hd-cut'
  },
  {
    id: 'v8hd-auto',
    keywords: [
      { words: ['uebergang', 'ueberblend', 'blende', 'weich', 'auto', 'mix', 'wipe', 'transition', 'fader', 'videofader', 'langsam'], weight: 3 },
      { words: SWITCH_WORDS, weight: 1 }
    ],
    reply: 'Übergang mit TRANSITION wählen (MIX/WIPE), Quelle auf B/PST legen und AUTO drücken – oder den Video-Fader ziehen. Ich zeige es dir.',
    tutorial: 'v8hd-auto'
  },
  {
    id: 'v8hd-pinp',
    keywords: [
      { words: ['pinp', 'pip', 'bild im bild', 'bild in bild', 'picture in picture', 'fenster', 'einblendung', 'inset'], weight: 4 },
      { words: ['kamera', 'eingang', 'position', 'ecke', 'klein'], weight: 1 }
    ],
    reply: 'Bild-im-Bild: MODE auf PinP1 SOURCE, Quelle {input} wählen, Position einstellen, mit PVW prüfen und mit ON live schalten.',
    tutorial: 'v8hd-pinp'
  },
  {
    id: 'v8hd-dsk',
    keywords: [
      { words: ['dsk', 'downstream', 'key', 'keyer', 'titel', 'bauchbinde', 'telop', 'logo', 'schrift', 'text', 'grafik'], weight: 4 },
      { words: ['einblenden', 'ausblenden', 'drueber', 'ueberlagern'], weight: 1 }
    ],
    reply: 'Titel (DSK) einblenden: zuerst mit PVW prüfen, LEVEL/GAIN anpassen und mit ON live schalten.',
    tutorial: 'v8hd-dsk'
  },
  {
    id: 'v8hd-output-assign',
    keywords: [
      { words: ['ausgang', 'ausgaenge', 'output', 'hdmi out', 'multiview', 'multi view', 'multi-view', 'regiemonitor', 'zuweisen', 'zuweisung', 'assign', 'monitor', 'beamer anschliessen'], weight: 3 },
      { words: ['anschliessen', 'einstellen', 'menu', 'menue', 'bus', 'aux'], weight: 1 }
    ],
    reply: 'Ausgänge stellst du im Menü ein: MENU › VIDEO OUTPUT › OUTPUT {output} › OUTPUT ASSIGN › {bus}. Ich zeige es dir.',
    tutorial: 'v8hd-output-assign'
  },
  {
    id: 'v8hd-memory',
    keywords: [
      { words: ['memory', 'speicher', 'speichern', 'preset memory', 'abrufen', 'szene', 'einstellung sichern'], weight: 4 },
      { words: ['laden', 'aufrufen', 'merken'], weight: 1 }
    ],
    reply: 'Preset-Memory: MODE auf MEMORY, Taste {memory} lange drücken speichert, kurz drücken ruft auf.',
    tutorial: 'v8hd-memory'
  },
  {
    id: 'v8hd-output-fade',
    keywords: [
      { words: ['schwarz', 'black', 'weiss', 'white', 'ausblenden', 'output fade', 'fade', 'abblenden', 'pause', 'dunkel'], weight: 3 },
      { words: ['bild', 'ausgang', 'alles'], weight: 1 }
    ],
    reply: 'Das ganze Bild blendest du mit dem OUTPUT-FADE-Regler oben links aus – nach links zu Schwarz, nach rechts zu Weiß.',
    tutorial: 'v8hd-output-fade'
  },
  {
    id: 'v8hd-help',
    keywords: [{ words: ['hilfe', 'help', 'was kannst du', 'tutorials', 'liste', 'uebersicht'], weight: 2 }],
    reply: 'Für den Roland V-8HD zeige ich dir diese Abläufe Schritt für Schritt:',
    suggestions: [
      { tutorial: 'v8hd-cut', label: 'Quelle live schalten (CUT)' },
      { tutorial: 'v8hd-auto', label: 'Übergang & AUTO' },
      { tutorial: 'v8hd-pinp', label: 'Bild-im-Bild (PinP)' },
      { tutorial: 'v8hd-dsk', label: 'Titel einblenden (DSK)' },
      { tutorial: 'v8hd-output-assign', label: 'Ausgang / Multiview zuweisen' },
      { tutorial: 'v8hd-memory', label: 'Preset-Memory' },
      { tutorial: 'v8hd-output-fade', label: 'Bild ausblenden' }
    ]
  }
];

export const FALLBACK = {
  reply: 'Dazu habe ich für den V-8HD noch kein Tutorial. Ich zeige dir z. B., wie du eine Quelle live schaltest, überblendest, ein Bild-im-Bild oder einen Titel einblendest, Ausgänge zuweist oder das Bild ausblendest.',
  suggestions: [
    { tutorial: 'v8hd-cut', label: 'Quelle live schalten (CUT)' },
    { tutorial: 'v8hd-auto', label: 'Übergang & AUTO' },
    { tutorial: 'v8hd-output-assign', label: 'Ausgang / Multiview zuweisen' }
  ]
};

export const EXAMPLES = [
  'Wie schalte ich Kamera 3 live?',
  'Wie mache ich eine weiche Überblendung?',
  'Wie bekomme ich das Multiview auf Ausgang 3?',
  'Wie blende ich einen Titel ein?'
];

const INPUT_PATTERN = /\b(?:kamera|camera|cam|eingang|input|quelle|kanal)\s*(?:nr\s*)?(\d)\b/;
const OUTPUT_PATTERN = /\b(?:ausgang|output|out)\s*(\d)\b/;
const MEMORY_PATTERN = /\b(?:speicher|memory|platz)\s*(\d)\b/;

/** Parameter aus der Frage (ergänzt die Standardwerte des Tutorials). */
export function extractParams(question) {
  const text = normalize(question);
  const params = {};
  const input = Number(text.match(INPUT_PATTERN)?.[1]);
  if (input >= 1 && input <= SOURCES.names.length) params.input = input;
  const output = Number(text.match(OUTPUT_PATTERN)?.[1]);
  if (output >= 1 && output <= 3) params.output = output;
  const memory = Number(text.match(MEMORY_PATTERN)?.[1]);
  if (memory >= 1 && memory <= 8) params.memory = memory;
  const bus = [
    { words: [' multiview ', ' multi view ', ' multi-view ', ' regiemonitor '], id: 'multi-view' },
    { words: [' preview ', ' vorschau ', ' pvw '], id: 'preview' },
    { words: [' program ', ' programm ', ' pgm '], id: 'program' },
    { words: [' aux '], id: 'aux' }
  ].find((item) => item.words.some((word) => text.includes(word)));
  if (bus) Object.assign(params, { busId: bus.id, bus: OUTPUT_BUSES.find((b) => b.id === bus.id).label });
  return params;
}
