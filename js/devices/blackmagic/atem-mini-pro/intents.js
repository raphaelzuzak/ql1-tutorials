/**
 * atem-mini-pro/intents.js – Chat-Daten (lokaler Antwort-Provider) für die
 * Videoregie. Schema wie js/tutorials/intents.js. extractParams() liest
 * Eingangsnummer („Kamera 2“) und Übergangsart („Dip“) aus der Frage.
 */
import { INPUTS, EFFECTS, AUDIO, MIDDLE } from './config.js';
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
      { words: ['uebergang', 'uebergaenge', 'ueberblend', 'blende', 'auto', 'mix', 'dip', 'wipe', 'push', 'squeeze', 'effekt', 'transition'], weight: 3 },
      { words: ['weich', 'langsam', 'dauer', 'kamera', 'eingang'], weight: 1 }
    ],
    reply: 'Übergangsart unter EFFECT wählen, Dauer unter DURATION, Quelle auf Preview legen und AUTO drücken. Ich zeige dir die Schritte.',
    tutorial: 'atem-auto'
  },
  {
    id: 'atem-record',
    keywords: [
      { words: ['aufnahme', 'aufnehmen', 'aufzeichnen', 'record', 'rec', 'usb', 'disk', 'ssd', 'festplatte'], weight: 3 },
      { words: ['starten', 'start', 'stoppen', 'speichern', 'mitschneiden'], weight: 1 }
    ],
    reply: 'Aufnehmen geht direkt am ATEM Mini Pro: USB-Disk anschließen, DISK wählen, REC drücken, mit STOP beenden. Ich zeige es dir.',
    tutorial: 'atem-record'
  },
  {
    id: 'atem-audio',
    keywords: [
      { words: ['mikrofon', 'mikro', 'mic', 'ton', 'audio', 'afv'], weight: 3 },
      { words: ['einschalten', 'anschalten', 'stumm', 'mute'], weight: 1 }
    ],
    reply: 'Ton stellst du links an den kleinen Audio-Tasten ein: ON für {micLabel}, ▲/▼ für den Pegel, AFV für Kamera-Ton. Ich zeige dir die Schritte.',
    tutorial: 'atem-audio'
  },
  {
    id: 'atem-pip',
    keywords: [
      { words: ['pip', 'bild-in-bild', 'bildinbild', 'bild in bild', 'bild im bild', 'picture in picture', 'inset', 'kleines bild', 'einblendung'], weight: 4 },
      { words: ['ecke', 'position', 'verschieben', 'moderator'], weight: 1 }
    ],
    reply: 'Bild-in-Bild: Eingang 1 liegt als kleines Bild über dem Hauptbild. Du drückst ON unter PICTURE IN PICTURE und wählst mit den Positionstasten die Ecke ({pipPosName}). Ich zeige es dir.',
    tutorial: 'atem-pip'
  },
  {
    id: 'atem-key',
    keywords: [
      { words: ['key', 'upstream', 'chroma', 'luma', 'titel', 'lower third', 'logo', 'grafik', 'einblenden', 'keyer'], weight: 3 },
      { words: ['ein', 'aus', 'einschalten', 'ausschalten'], weight: 1 }
    ],
    reply: 'Der Upstream Key legt eine Grafik oder einen Titel über das Programmbild. Mit KEY ON/OFF schaltest du ihn ein und aus. Ich zeige dir die Schritte.',
    tutorial: 'atem-key'
  },
  {
    id: 'atem-ftb',
    keywords: [
      { words: ['ftb', 'fade to black', 'schwarzblende', 'schwarz', 'ausblenden', 'abblenden', 'aufblenden'], weight: 4 },
      { words: ['sendung', 'ende', 'anfang', 'beenden'], weight: 1 }
    ],
    reply: 'Fade to Black (FTB) blendet Bild und Ton auf Schwarz aus; ein zweiter Druck blendet wieder auf. Ich zeige dir die Taste.',
    tutorial: 'atem-ftb'
  },
  {
    id: 'atem-stream',
    keywords: [
      { words: ['stream', 'streamen', 'streaming', 'on air', 'livestream', 'youtube', 'twitch', 'live gehen', 'senden'], weight: 4 },
      { words: ['starten', 'start', 'beenden', 'stoppen'], weight: 1 }
    ],
    reply: 'Streaming startest du direkt am Gerät mit ON AIR (Dienst und Schlüssel vorher einmal in ATEM Software Control eintragen) und beendest es mit OFF. Ich zeige dir die Schritte.',
    tutorial: 'atem-stream'
  },
  {
    id: 'atem-output',
    keywords: [
      { words: ['multiview', 'ausgang', 'output', 'video out', 'hdmi', 'm/v', 'pgm', 'multi view'], weight: 3 },
      { words: ['beamer', 'monitor', 'anzeigen', 'zeigen', 'wechseln', 'umschalten'], weight: 1 }
    ],
    reply: 'Mit den VIDEO-OUT-Tasten wählst du, was der HDMI-Ausgang zeigt: Multiview (M/V), Program (PGM) oder einen einzelnen Eingang. Ich zeige dir die Schritte.',
    tutorial: 'atem-output'
  },
  {
    id: 'atem-mic-level',
    keywords: [
      { words: ['pegel', 'lauter', 'leiser', 'laut', 'leise', 'lautstaerke', 'zu laut', 'zu leise', 'uebersteuert', 'clipping', 'verzerrt', 'gain'], weight: 4 },
      { words: ['mikrofon', 'mikro', 'mic', 'ton', 'audio'], weight: 1 }
    ],
    reply: 'Den Pegel von {micLabel} stellst du mit ▲ (lauter) und ▼ (leiser) ein und prüfst ihn in der AUDIO-Kachel im Multiview. Ich zeige dir die Schritte.',
    tutorial: 'atem-mic-level'
  },
  {
    id: 'atem-help',
    keywords: [{ words: ['hilfe', 'help', 'was kannst du', 'tutorials', 'liste', 'uebersicht'], weight: 2 }],
    reply: 'Für das ATEM Mini Pro kann ich dir aktuell diese Abläufe Schritt für Schritt zeigen:',
    suggestions: [
      { tutorial: 'atem-preview-cut', label: 'Kamera auf Program schalten' },
      { tutorial: 'atem-auto', label: 'Übergang & AUTO' },
      { tutorial: 'atem-pip', label: 'Bild-in-Bild setzen' },
      { tutorial: 'atem-key', label: 'Upstream Key ein/aus' },
      { tutorial: 'atem-ftb', label: 'Fade to Black' },
      { tutorial: 'atem-record', label: 'Aufnahme starten' },
      { tutorial: 'atem-stream', label: 'Streaming starten' },
      { tutorial: 'atem-output', label: 'Ausgang & Multiview wählen' },
      { tutorial: 'atem-audio', label: 'Mikrofon & Ton' },
      { tutorial: 'atem-mic-level', label: 'Mikrofon-Pegel einstellen' }
    ]
  }
];

export const FALLBACK = {
  reply: 'Dazu habe ich für das ATEM Mini Pro noch kein Tutorial. Ich zeige dir zum Beispiel, wie du eine Kamera auf Program schaltest, einen Übergang mit AUTO machst, Bild-in-Bild oder einen Key einschaltest, ausblendest (FTB), aufnimmst, streamst, den Ausgang wählst oder den Mikrofon-Pegel einstellst.',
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
  'Wie schalte ich das Mikrofon ein?',
  'Wie setze ich ein Bild-in-Bild?',
  'Wie starte ich den Stream?',
  'Wie blende ich auf Schwarz aus?'
];

/** „Kamera 3“, „Eingang 2“, „Input 4“ … → Eingangsnummer. */
const INPUT_PATTERN = /\b(?:kamera|camera|cam|eingang|input|quelle)\s*(?:nr\s*)?(\d)\b/;

/** „Mic 2“, „Mikrofon 1“ → Mikrofonnummer. */
const MIC_PATTERN = /\b(?:mikrofon|mikro|mic)\s*(\d)\b/;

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
  if (number && number >= 1 && number <= INPUTS.count) Object.assign(params, { out: String(number), outLabel: String(number) });
  const mic = text.match(MIC_PATTERN);
  if (mic && Number(mic[1]) >= 1 && Number(mic[1]) <= AUDIO.mics.length) Object.assign(params, { mic: `mic${mic[1]}`, micLabel: `MIC ${mic[1]}` });
  const position = MIDDLE.pip.positions.find((item) => item.name.split(' ').every((word) => text.includes(` ${word}`)));
  if (position) Object.assign(params, { pipPos: position.key, pipPosName: position.name });
  const effect = EFFECTS.items.find((item) => text.includes(` ${item.key.split('-')[0]} `));
  if (effect) Object.assign(params, { effect: effect.key, effectLabel: effect.label });
  return params;
}
