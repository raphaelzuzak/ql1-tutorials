/**
 * midas/m32/intents.js – Chat-Intents, Beispiele und Kanal-Erkennung für das Midas M32.
 */

export const EXAMPLES = [
  'Wie stelle ich Gain und Low Cut ein?',
  'EQ auf Kanal 11 einstellen',
  'Wie speichere ich eine Scene?',
  'Stagebox AES50 Routing einrichten',
  'Monitormix mit Sends on Fader',
  'Mute Group einrichten'
];

export const INTENTS = [
  {
    id: 'm32-gain-hpf',
    keywords: [
      { words: ['gain', 'einpegeln', 'pegel', 'vorverstaerkung', 'preamp', 'clip', '48v', 'phantom', 'phantomspeisung', 'hpf', 'low', 'cut', 'lowcut', 'hochpass', 'trittschall'], weight: 3 },
      { words: ['mikro', 'mikrofon', 'eingang', 'kanal', 'einstellen'], weight: 1 }
    ],
    reply: 'Gain & Low Cut für Kanal {channel}: SELECT drücken, Preamp-VIEW öffnen, +48V prüfen, mit SOLO sauber einpegeln und Low Cut aktivieren. Ich zeige es dir Schritt für Schritt.',
    tutorial: 'm32-gain-hpf'
  },
  {
    id: 'm32-eq',
    keywords: [
      { words: ['eq', 'equalizer', 'equaliser', 'klang', 'frequenz', 'band', 'mulm', 'droehnt', 'dumpf', 'hoehen', 'mitten', 'baesse', 'peq', 'shelf'], weight: 3 },
      { words: ['einstellen', 'absenken', 'anheben', 'korrigieren', 'kanal'], weight: 1 }
    ],
    reply: '4-Band-EQ für Kanal {channel}: Kanal wählen, EQ-VIEW öffnen, EQ aktivieren, Band wählen und mit FREQ/Q/GAIN formen. Ich führe dich durch.',
    tutorial: 'm32-eq'
  },
  {
    id: 'm32-scene-store',
    keywords: [
      { words: ['scene', 'szene', 'szenen', 'speichern', 'sichern', 'store', 'save', 'preset', 'show'], weight: 3 },
      { words: ['slot', 'name', 'safe', 'safes'], weight: 1 }
    ],
    reply: 'Scene speichern: Im SCENES-Feld auf VIEW drücken, freien Slot wählen, SAVE tippen, benennen und bestätigen. Ich zeige dir jeden Schritt.',
    tutorial: 'm32-scene-store'
  },
  {
    id: 'm32-routing',
    keywords: [
      { words: ['routing', 'routen', 'patch', 'patchen', 'aes50', 'stagebox', 'dl32', 's16', 'local', 'xlr', 'output', 'out', 'ausgang', 'eingang'], weight: 3 },
      { words: ['main', 'monitor', 'zuweisen', 'einrichten'], weight: 1 }
    ],
    reply: 'Routing am M32: ROUTING drücken, im Tab INPUT die 8er-Blöcke (Local vs. AES50) wählen und unter OUT 1–16 / AES50-A die Ausgänge zuordnen. Los geht’s!',
    tutorial: 'm32-routing'
  },
  {
    id: 'm32-sends-on-fader',
    keywords: [
      { words: ['monitor', 'monitormix', 'sends', 'fader', 'sof', 'inear', 'iem', 'buehne', 'mixbus', 'bus', 'aux'], weight: 3 },
      { words: ['saenger', 'mischen', 'schicken', 'weg', 'kanal'], weight: 1 }
    ],
    reply: 'Monitormix mit SENDS ON FADER: BUS 1–8 wählen, Monitor-Bus selektieren, SENDS ON FADER drücken, Kanal {channel} mischen und SOF danach wieder ausschalten. Ich zeige es dir.',
    tutorial: 'm32-sends-on-fader'
  },
  {
    id: 'm32-mute-group',
    keywords: [
      { words: ['mute', 'mutegroup', 'mutegruppe', 'gruppe', 'stummschalten', 'pause', 'mg'], weight: 3 },
      { words: ['zuweisen', 'einrichten', 'erstellen', 'alle', 'gesang'], weight: 1 }
    ],
    reply: 'Mute Group einrichten: MUTE GRP drücken, Gruppe wählen, Kanäle per SELECT zuweisen und mit MG 1 testen. Ich führe dich Schritt für Schritt durch.',
    tutorial: 'm32-mute-group'
  }
];

export const FALLBACK = {
  reply: 'Dazu habe ich am Midas M32 noch kein eigenes Tutorial. Ich kann dir Gain & Low Cut, 4-Band-EQ, Scene speichern oder Routing (Local/AES50) zeigen – wähle einfach ein Thema:',
  suggestions: [
    { label: 'Gain & Low Cut (HPF)', tutorial: 'm32-gain-hpf' },
    { label: '4-Band-EQ einstellen', tutorial: 'm32-eq' },
    { label: 'Scene speichern', tutorial: 'm32-scene-store' },
    { label: 'Routing (Input / AES50 / Out)', tutorial: 'm32-routing' }
  ]
};

/** Liest eine Kanalnummer (1–16) aus der Frage, z. B. „Kanal 4“ oder „CH 11“. */
export function extractParams(question) {
  const match = String(question ?? '').match(/\b(?:kanal|ch|channel)\s*(\d{1,2})\b/i);
  if (!match) return {};
  const ch = Number(match[1]);
  if (ch >= 1 && ch <= 16) return { channel: ch };
  return {};
}
