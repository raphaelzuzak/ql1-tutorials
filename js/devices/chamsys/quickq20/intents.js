/**
 * quickq20/intents.js – Chat-Daten (lokaler Antwort-Provider) für das
 * QuickQ 20. Schema wie js/tutorials/intents.js.
 */
export const INTENTS = [
  {
    id: 'qq20-patch',
    keywords: [
      { words: ['patch', 'patchen', 'patche', 'einpatchen'], weight: 3 },
      { words: ['fixture', 'scheinwerfer', 'lampe', 'moving head', 'dmx', 'adresse', 'universe', 'hinzufuegen'], weight: 1 }
    ],
    reply: 'Patchen geht beim QuickQ komplett über den Touchscreen: Main Menu → Patch → „+“, Gerät suchen, Modus wählen, Universe und Startadresse eintragen. Ich zeige dir die Schritte – folge der roten Markierung.',
    tutorial: 'qq20-patch'
  },
  {
    id: 'qq20-go',
    requireAll: [['go', 'cue stack', 'cuestack', 'cue liste', 'cueliste', 'theater', 'theatre', 'naechster cue', 'nächster cue', 'abfahren']],
    keywords: [
      { words: ['go', 'cue stack', 'cuestack', 'cue liste', 'cueliste', 'abfahren', 'naechster cue'], weight: 3 },
      { words: ['starten', 'start', 'cue', 'abspielen'], weight: 1 }
    ],
    reply: 'Einen Cue-Stack fährst du mit der GO-Taste (▶) im MASTER-Bereich ab. Zuerst öffnest du die Cue-Liste über die Playback-Vorschau. Ich zeige es dir.',
    tutorial: 'qq20-go-cue'
  },
  {
    id: 'qq20-record',
    keywords: [
      { words: ['cue', 'cues', 'szene', 'stimmung', 'look'], weight: 2 },
      { words: ['aufnehmen', 'speichern', 'record', 'programmieren', 'starten', 'start', 'abspielen', 'abrufen', 'playback'], weight: 1 }
    ],
    reply: 'Ein Cue entsteht beim QuickQ so: Fixtures wählen und einstellen, Record drücken, Playback-Vorschau antippen – dann startet der Playback-Fader den Cue. Ich zeige dir die Schritte auf dem Pult.',
    suggestions: [
      { tutorial: 'qq20-record-cue', label: 'Cue aufnehmen & starten' },
      { tutorial: 'qq20-go-cue', label: 'Cue-Stack mit GO' }
    ],
    tutorial: 'qq20-record-cue'
  },
  {
    id: 'qq20-help',
    keywords: [{ words: ['hilfe', 'help', 'was kannst du', 'tutorials', 'liste', 'uebersicht'], weight: 2 }],
    reply: 'Für das QuickQ 20 kann ich dir aktuell diese Abläufe Schritt für Schritt zeigen:',
    suggestions: [
      { tutorial: 'qq20-record-cue', label: 'Cue aufnehmen & starten' },
      { tutorial: 'qq20-go-cue', label: 'Cue-Stack mit GO' },
      { tutorial: 'qq20-patch', label: 'Fixture patchen' }
    ]
  }
];

export const FALLBACK = {
  reply: 'Dazu habe ich für das QuickQ 20 noch kein Tutorial. Aktuell zeige ich dir, wie du einen Cue aufnimmst und startest, einen Cue-Stack mit GO abfährst oder eine Fixture patchst.',
  suggestions: [
    { tutorial: 'qq20-record-cue', label: 'Cue aufnehmen & starten' },
    { tutorial: 'qq20-patch', label: 'Fixture patchen' }
  ]
};

export const EXAMPLES = [
  'Wie starte ich einen Cue?',
  'Wie patche ich eine Fixture?',
  'Wie fahre ich eine Cue-Liste mit GO ab?'
];
