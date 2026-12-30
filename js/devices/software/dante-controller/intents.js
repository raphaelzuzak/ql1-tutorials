/**
 * dante-controller/intents.js – Chat-Daten (lokaler Antwort-Provider,
 * Schema wie js/tutorials/intents.js) und Parameter aus der Frage.
 */
import { DEVICES } from './config.js';

const RIO = DEVICES.find((device) => device.id === 'rio');
const QL1 = DEVICES.find((device) => device.id === 'ql1');

export const INTENTS = [
  {
    id: 'dc-route',
    keywords: [
      { words: ['routen', 'route', 'routing', 'patchen', 'patch', 'abonnieren', 'subscribe', 'subscription', 'verbinden', 'zuweisen'], weight: 3 },
      { words: ['rio', 'stagebox', 'eingang', 'input', 'kanal', 'ql1', 'ql', 'kreuzung', 'matrix'], weight: 1 }
    ],
    reply: 'Rio-Eingang {txch} → QL1 Kanal {rxch}: Im Reiter Routing den Empfänger QL1 aufklappen und die Kreuzung QL1 {rxch} / Rio {txch} antippen. Ich zeige es dir.',
    tutorial: 'dc-route'
  },
  {
    id: 'dc-clock',
    keywords: [
      { words: ['clock', 'leader', 'master', 'takt', 'wordclock', 'word clock', 'sync', 'synchron', 'preferred'], weight: 3 },
      { words: ['pruefen', 'check', 'wer', 'status'], weight: 1 }
    ],
    reply: 'Den Clock-Leader siehst du im Reiter Clock Status (Spalte Primary Status). Ich zeige dir, worauf du achten musst.',
    tutorial: 'dc-clock'
  },
  {
    id: 'dc-samplerate',
    keywords: [
      { words: ['sample rate', 'samplerate', 'abtastrate', 'samplingrate', '48 khz', '48khz', '96 khz', 'latenz', 'latency', 'verzoegerung'], weight: 3 },
      { words: ['einstellen', 'setzen', 'aendern', 'device config'], weight: 1 }
    ],
    reply: 'Sample Rate und Latenz stellst du im Device View unter Device Config ein. Ich zeige es dir am Rio1608-D2.',
    tutorial: 'dc-samplerate'
  },
  {
    id: 'dc-rename',
    keywords: [
      { words: ['umbenennen', 'benennen', 'rename', 'name', 'namen', 'label', 'beschriften', 'heissen'], weight: 3 },
      { words: ['kanal', 'channel', 'sendekanal', 'transmit'], weight: 1 }
    ],
    reply: 'Kanalnamen änderst du im Device View, Reiter Transmit. Ich zeige es dir an Rio-Kanal {channel}.',
    tutorial: 'dc-rename'
  },
  {
    id: 'dc-device-rename',
    keywords: [
      { words: ['geraet umbenennen', 'gerät umbenennen', 'geraetenamen', 'gerätenamen', 'device rename', 'geraet benennen', 'gerät benennen', 'stagebox umbenennen', 'rio umbenennen'], weight: 5 },
      { words: ['umbenennen', 'name'], weight: 1 }
    ],
    reply: 'Gerätenamen änderst du im Device View, Reiter Device Config, unter „Rename Device“. Ich zeige es dir am Rio1608-D2.',
    tutorial: 'dc-device-rename'
  },
  {
    id: 'dc-preset',
    keywords: [
      { words: ['preset', 'presets', 'speichern', 'sichern', 'save', 'backup', 'laden', 'load'], weight: 3 },
      { words: ['routing', 'konfiguration', 'datei', 'show'], weight: 1 }
    ],
    reply: 'Das ganze Routing sicherst du mit File › Save Preset. Ich zeige es dir.',
    tutorial: 'dc-preset'
  },
  {
    id: 'dc-red',
    keywords: [
      { words: ['rot', 'rote', 'roten', 'rotes', 'fehler', 'error', 'kreuz', 'x', 'kein ton', 'kein signal', 'kein audio', 'geht nicht', 'funktioniert nicht', 'unlocked', 'problem'], weight: 3 },
      { words: ['subscription', 'abo', 'routing', 'kreuzung', 'dante'], weight: 1 }
    ],
    reply: 'Rotes Abo = Verbindung angelegt, aber kein Audio. Wir gehen die Ursachen durch, angefangen bei der häufigsten (Sample Rate).',
    tutorial: 'dc-red'
  },
  {
    id: 'dc-help',
    keywords: [{ words: ['hilfe', 'help', 'was kannst du', 'tutorials', 'liste', 'uebersicht'], weight: 2 }],
    reply: 'In Dante Controller zeige ich dir aktuell diese Abläufe Schritt für Schritt:',
    suggestions: [
      { tutorial: 'dc-route', label: 'Rio → QL1 routen' },
      { tutorial: 'dc-clock', label: 'Clock-Leader prüfen' },
      { tutorial: 'dc-samplerate', label: 'Sample Rate & Latenz' },
      { tutorial: 'dc-rename', label: 'Kanal umbenennen' },
      { tutorial: 'dc-preset', label: 'Preset speichern' },
      { tutorial: 'dc-red', label: 'Rote Abos beheben' },
      { tutorial: 'dc-device-rename', label: 'Gerät umbenennen' }
    ]
  }
];

export const FALLBACK = {
  reply: 'Dazu habe ich in Dante Controller noch kein Tutorial. Ich kann dir zeigen, wie du routest, die Clock prüfst, Sample Rate/Latenz einstellst, Kanäle umbenennst, ein Preset speicherst oder rote Abos behebst.',
  suggestions: [
    { tutorial: 'dc-route', label: 'Rio → QL1 routen' },
    { tutorial: 'dc-red', label: 'Rote Abos beheben' },
    { tutorial: 'dc-clock', label: 'Clock-Leader prüfen' }
  ]
};

export const EXAMPLES = [
  'Rio Eingang 1 auf QL1 Kanal 1 routen',
  'Wer ist der Clock Master?',
  'Mein Abo ist rot – was tun?',
  'Kanal 3 umbenennen'
];

const within = (value, max) => (value >= 1 && value <= max ? value : null);

/**
 * Liest Kanalnummern und Namen aus der Frage:
 *  - „Eingang 3“ / „Input 3“ / „Rio 3“ → txch (Rio-Sendekanal)
 *  - „Kanal 5“ / „Channel 5“ → rxch (QL1-Empfangskanal) und channel (Umbenennen)
 *  - Text in Anführungszeichen → name (neuer Kanalname)
 */
export function extractParams(question) {
  const text = question.toLowerCase();
  const params = {};
  const input = text.match(/(?:eingang|input)\s*(\d{1,2})\b/) ?? text.match(/\brio\s+(\d{1,2})\b/);
  const channel = text.match(/(?:kanal|channel|ch)\s*(\d{1,2})\b/);
  if (input && within(Number(input[1]), RIO.tx)) params.txch = Number(input[1]);
  if (channel && within(Number(channel[1]), QL1.rx)) params.rxch = Number(channel[1]);
  if (channel && within(Number(channel[1]), RIO.tx)) params.channel = Number(channel[1]);
  const quoted = question.match(/[„"“']([^"“”']{1,24})["”“']/);
  if (quoted) params.name = quoted[1].trim();
  return params;
}
