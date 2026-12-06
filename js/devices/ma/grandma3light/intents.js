/**
 * grandma3light/intents.js – Chat-Daten (lokaler Antwort-Provider) für das
 * grandMA3 light. Schema wie js/tutorials/intents.js.
 */
export const INTENTS = [
  {
    id: 'ma3-patch',
    keywords: [
      { words: ['patch', 'patchen', 'patche', 'einpatchen'], weight: 3 },
      { words: ['fixture', 'scheinwerfer', 'moving head', 'dmx', 'adresse', 'universe', 'setup', 'hinzufuegen'], weight: 1 }
    ],
    reply: 'Auf der grandMA3 patchst du über Menu → Patch: Insert New Fixture, Fixture-Typ und Modus aus der Library wählen, Anzahl und Adresse eintragen, Create ! und beim Schließen Save and Exit. Ich zeige dir die Schritte – folge der roten Markierung.',
    tutorial: 'ma3-patch'
  },
  {
    id: 'ma3-go',
    requireAll: [['go', 'go+', 'pause', 'abfahren', 'naechster cue', 'master', 'sequenz', 'sequence', 'cue liste', 'cueliste']],
    keywords: [
      { words: ['go', 'go+', 'pause', 'abfahren', 'naechster cue', 'sequenz', 'sequence', 'cue liste', 'cueliste'], weight: 3 },
      { words: ['master', 'starten', 'abspielen', 'cue', 'executor'], weight: 1 }
    ],
    reply: 'Der Master-Bereich steuert immer die gewählte Sequenz: Master-Fader 1 ist ihr Pegel, Go+, Go− und Pause [large] fahren die Cues ab. Ich zeige es dir.',
    tutorial: 'ma3-go-cue'
  },
  {
    id: 'ma3-store',
    keywords: [
      { words: ['cue', 'cues', 'szene', 'stimmung', 'look'], weight: 2 },
      { words: ['speicher', 'store', 'aufnehm', 'record', 'programmier', 'start', 'abspiel', 'executor'], weight: 1 }
    ],
    reply: 'Einen Cue speicherst du auf der grandMA3 so: Fixtures wählen und einstellen (z. B. Fixture 1 Thru 4 At Full Please), dann Store und die Executor-Taste drücken. Danach Clear, Fader hoch und die Executor-Taste (Go+) – der Cue läuft. Ich zeige dir die Schritte.',
    suggestions: [
      { tutorial: 'ma3-store-cue', label: 'Cue speichern und abspielen' },
      { tutorial: 'ma3-go-cue', label: 'Sequenz mit Go+ abfahren' }
    ],
    tutorial: 'ma3-store-cue'
  },
  {
    id: 'ma3-help',
    keywords: [{ words: ['hilfe', 'help', 'was kannst du', 'tutorials', 'liste', 'uebersicht'], weight: 2 }],
    reply: 'Für das grandMA3 light kann ich dir aktuell diese Abläufe Schritt für Schritt zeigen:',
    suggestions: [
      { tutorial: 'ma3-patch', label: 'Fixture patchen' },
      { tutorial: 'ma3-store-cue', label: 'Cue speichern und abspielen' },
      { tutorial: 'ma3-go-cue', label: 'Sequenz mit Go+ abfahren' }
    ]
  }
];

export const FALLBACK = {
  reply: 'Dazu habe ich für das grandMA3 light noch kein Tutorial. Aktuell zeige ich dir, wie du eine Fixture patchst, einen Cue speicherst und abspielst oder eine Sequenz im Master-Bereich mit Go+ abfährst.',
  suggestions: [
    { tutorial: 'ma3-patch', label: 'Fixture patchen' },
    { tutorial: 'ma3-store-cue', label: 'Cue speichern und abspielen' }
  ]
};

export const EXAMPLES = [
  'Wie patche ich eine Fixture?',
  'Wie speichere ich einen Cue?',
  'Wie fahre ich eine Sequenz mit Go ab?'
];
