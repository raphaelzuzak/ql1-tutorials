/**
 * l-acoustics/la4x/intents.js – Chat-Daten (Schema wie js/tutorials/intents.js).
 */
export const INTENTS = [
  {
    id: 'la4x-power-preset',
    keywords: [
      { words: ['einschalten', 'einschalte', 'starten', 'hochfahren', 'power', 'preset', 'laden', 'lade'], weight: 3 },
      { words: ['werks', 'factory', 'lautsprecher', 'k2', 'sb18'], weight: 1 }
    ],
    reply: 'Einschalten: POWER ca. 1 Sekunde drücken und die Startsequenz abwarten. Preset laden: Encoder drücken, LOAD PRESET FACTORY wählen, OK, Preset mit dem Encoder wählen, OK, ARE YOU SURE? mit OK bestätigen. Ich zeige es dir.',
    tutorial: 'la4x-power-preset'
  },
  {
    id: 'la4x-input',
    keywords: [
      { words: ['eingang', 'eingänge', 'input', 'zuordnen', 'zuordnung', 'routing', 'input selection'], weight: 3 },
      { words: ['ausgang', 'out', 'preset parameters'], weight: 1 }
    ],
    reply: 'Eingang zuordnen: Encoder drücken, PRESET PARAMETERS, dort INPUT SELECTION wählen, die OUT-Taste des Ausgangs halten und mit dem Encoder den Eingang wählen. Ich zeige es dir.',
    tutorial: 'la4x-input'
  },
  {
    id: 'la4x-level-mute',
    keywords: [
      { words: ['pegel', 'gain', 'lautstärke', 'lauter', 'leiser', 'mute', 'stumm', 'stummschalten', 'unmute'], weight: 3 },
      { words: ['ausgang', 'out'], weight: 1 }
    ],
    reply: 'Stumm/laut: OUT-Taste kurz drücken (unter 0,3 s); die LED leuchtet weiß, wenn stumm. Gain: OUT-Taste halten und Encoder drehen (0,1 dB, gedrückt drehen 1 dB). Ich zeige es dir.',
    tutorial: 'la4x-level-mute'
  },
  {
    id: 'la4x-help',
    keywords: [{ words: ['hilfe', 'help', 'was kannst du', 'tutorials', 'liste', 'übersicht', 'uebersicht'], weight: 2 }],
    reply: 'Beim LA4X zeige ich dir aktuell:',
    suggestions: [
      { tutorial: 'la4x-power-preset', label: 'Einschalten und Preset laden' },
      { tutorial: 'la4x-input', label: 'Eingang zuordnen' },
      { tutorial: 'la4x-level-mute', label: 'Pegel und Mute' }
    ]
  }
];

export const FALLBACK = {
  reply: 'Dazu habe ich für den LA4X noch kein Tutorial. Ich kann dir zeigen, wie du ihn einschaltest und ein Preset lädst, einen Eingang zuordnest oder Pegel und Mute bedienst.',
  suggestions: [
    { tutorial: 'la4x-power-preset', label: 'Einschalten und Preset laden' },
    { tutorial: 'la4x-input', label: 'Eingang zuordnen' },
    { tutorial: 'la4x-level-mute', label: 'Pegel und Mute' }
  ]
};

export const EXAMPLES = [
  'Wie schalte ich den LA4X ein?',
  'Wie lade ich ein Preset?',
  'Wie ordne ich einem Ausgang einen Eingang zu?',
  'Wie schalte ich einen Ausgang stumm?'
];
