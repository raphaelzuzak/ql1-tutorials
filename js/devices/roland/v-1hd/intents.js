/**
 * v-1hd/intents.js – Chat-Daten für den V-1HD (Schema wie js/tutorials/intents.js).
 */
import { SOURCES, PREVIEW_OUT_MODES } from './config.js';
import { normalize } from '../../../tutorials/intentMatcher.js';

const SWITCH = ['kamera', 'camera', 'cam', 'eingang', 'input', 'quelle', 'schalten', 'umschalten', 'wechseln', 'live'];

export const INTENTS = [
  { id: 'v1hd-ab-fader', keywords: [{ words: ['fader', 'a b fader', 'ab fader', 't-bar', 'tbar', 'bus', 'ueberblend', 'blende', 'hand', 'von hand'], weight: 3 }, { words: SWITCH, weight: 1 }],
    reply: 'Beim V-1HD legst du Eingang {input} auf Bus B (B-{input}) und blendest mit dem A/B-Fader über. Ich zeige es dir.', tutorial: 'v1hd-ab-fader' },
  { id: 'v1hd-transformer', keywords: [{ words: ['transformer', 'wipe', 'mix', 'cut', 'uebergang', 'uebergangsart', 'ohne fader', 'taste', 'schnitt'], weight: 3 }, { words: SWITCH, weight: 1 }],
    reply: 'Übergangsart mit WIPE/MIX/CUT wählen und mit den TRANSFORMER-Tasten ▲/▼ ohne Fader schalten. Ich zeige es dir.', tutorial: 'v1hd-transformer' },
  { id: 'v1hd-effects', keywords: [{ words: ['effekt', 'effects', 'effect', 'filter', 'pinp', 'bild im bild', 'bild in bild', 'key', 'split'], weight: 4 }, { words: ['einschalten', 'regler', 'staerke'], weight: 1 }],
    reply: 'Effekte schaltest du mit EFFECTS [ON] je Bus ein und stellst sie mit dem EFFECTS-Regler ein.', tutorial: 'v1hd-effects' },
  { id: 'v1hd-audio', keywords: [{ words: ['audio', 'ton', 'pegel', 'lautstaerke', 'lauter', 'leiser', 'mikrofon', 'mikro', 'mic', 'master', 'audio follow'], weight: 3 }, { words: ['einstellen', 'menu', 'menue'], weight: 1 }],
    reply: 'Den Ton stellst du im AUDIO-Menü ein: AUDIO drücken, Kanal mit A-1…B-4 wählen, Wert mit dem A/B-Fader.', tutorial: 'v1hd-audio' },
  { id: 'v1hd-memory', keywords: [{ words: ['memory', 'speicher', 'speichern', 'abrufen', 'szene', 'preset'], weight: 4 }, { words: ['laden', 'sichern', 'merken'], weight: 1 }],
    reply: 'MEMORY drücken, dann A-1…B-4 lange halten speichert, kurz drücken ruft auf.', tutorial: 'v1hd-memory' },
  { id: 'v1hd-output-fade', keywords: [{ words: ['schwarz', 'black', 'weiss', 'white', 'ausblenden', 'output fade', 'fade', 'abblenden', 'pause', 'dunkel'], weight: 3 }, { words: ['bild', 'ausgang', 'alles'], weight: 1 }],
    reply: 'Mit OUTPUT FADE oben links blendest du das ganze Bild zu Schwarz (links) oder Weiß (rechts) aus.', tutorial: 'v1hd-output-fade' },
  { id: 'v1hd-preview-out', keywords: [{ words: ['multiview', 'multi view', 'multi-view', 'vierfach', '4 fach', 'regiemonitor', 'vorschaumonitor', 'preview ausgang', 'preview out', 'monitor anschliessen', 'setup'], weight: 3 }, { words: ['monitor', 'anschliessen', 'preview', 'vorschau'], weight: 1 }],
    reply: 'Den Regiemonitor schließt du am PREVIEW-Ausgang an; was er zeigt, stellst du im SETUP-Menü unter PREVIEW OUT ein ({view}).', tutorial: 'v1hd-preview-out' },
  { id: 'v1hd-help', keywords: [{ words: ['hilfe', 'help', 'was kannst du', 'tutorials', 'liste', 'uebersicht'], weight: 2 }],
    reply: 'Für den Roland V-1HD zeige ich dir diese Abläufe:',
    suggestions: [
      { tutorial: 'v1hd-ab-fader', label: 'Mit dem A/B-Fader umschalten' },
      { tutorial: 'v1hd-transformer', label: 'Übergang & TRANSFORMER' },
      { tutorial: 'v1hd-effects', label: 'Effekte (EFFECTS A/B)' },
      { tutorial: 'v1hd-audio', label: 'Audio-Pegel' },
      { tutorial: 'v1hd-memory', label: 'Speicher (MEMORY)' },
      { tutorial: 'v1hd-output-fade', label: 'Bild ausblenden' },
      { tutorial: 'v1hd-preview-out', label: 'Regiemonitor / Multiview' }
    ] }
];

export const FALLBACK = {
  reply: 'Dazu habe ich für den V-1HD noch kein Tutorial. Ich zeige dir z. B., wie du mit dem A/B-Fader umschaltest, Übergänge wählst, Effekte nutzt, den Ton einstellst oder den Regiemonitor einrichtest.',
  suggestions: [
    { tutorial: 'v1hd-ab-fader', label: 'Mit dem A/B-Fader umschalten' },
    { tutorial: 'v1hd-transformer', label: 'Übergang & TRANSFORMER' },
    { tutorial: 'v1hd-audio', label: 'Audio-Pegel' }
  ]
};

export const EXAMPLES = ['Wie blende ich auf Kamera 2 über?', 'Wie schalte ich ohne Fader um?', 'Wie stelle ich den Mikrofonpegel ein?', 'Wie bekomme ich das Multiview auf den Monitor?'];

const INPUT_PATTERN = /\b(?:kamera|camera|cam|eingang|input|quelle|kanal)\s*(?:nr\s*)?(\d)\b/;
const MEMORY_PATTERN = /\b(?:speicher|memory|platz)\s*(\d)\b/;
const MEMORY_PER_ROW = 4;

export function extractParams(question) {
  const text = normalize(question);
  const params = {};
  const input = Number(text.match(INPUT_PATTERN)?.[1]);
  if (input >= 1 && input <= SOURCES.names.length) params.input = input;
  const memory = Number(text.match(MEMORY_PATTERN)?.[1]);
  if (memory >= 1 && memory <= 2 * MEMORY_PER_ROW) Object.assign(params, memoryParams(memory));
  const type = [['wipe', 'WIPE'], ['mix', 'MIX'], ['cut', 'CUT']].find(([id]) => text.includes(` ${id} `));
  if (type) Object.assign(params, { effectId: type[0], effectLabel: type[1] });
  if (/\bbus b\b|\beffects b\b/.test(text)) Object.assign(params, { bus: 'b', busLabel: 'B' });
  const view = PREVIEW_OUT_MODES.find((m) => text.includes(` ${m.id.replace('-', ' ')} `) || text.includes(` ${m.id} `));
  if (view && view.id !== 'multi-view') Object.assign(params, { viewId: view.id, view: view.label });
  return params;
}

/** Speicher 1–8 → Taste A-1…A-4 / B-1…B-4. */
export function memoryParams(memory) {
  const row = memory <= MEMORY_PER_ROW ? 'a' : 'b';
  const key = memory <= MEMORY_PER_ROW ? memory : memory - MEMORY_PER_ROW;
  return { memory, memoryRow: row, memoryKey: key, memoryLabel: `${row.toUpperCase()}-${key}` };
}
