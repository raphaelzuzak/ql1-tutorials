/**
 * mq250m/intents.js – Chat-Daten (lokaler Antwort-Provider) für das
 * MagicQ MQ250M. Schema wie js/tutorials/intents.js.
 */
export const INTENTS = [
  {
    id: 'mq-patch',
    keywords: [
      { words: ['patch', 'patchen', 'patche', 'einpatchen'], weight: 3 },
      { words: ['fixture', 'kopf', 'koepfe', 'head', 'scheinwerfer', 'moving head', 'dmx', 'adresse', 'universe'], weight: 1 }
    ],
    reply: 'Auf der MagicQ patchst du über die PATCH-Taste: CHOOSE HEAD, Gerät und Modus wählen, dann PATCH IT und „Anzahl @ Universe - Adresse“ eintippen. Ich zeige dir die Schritte – folge der roten Markierung.',
    tutorial: 'mq-patch'
  },
  {
    id: 'mq-go',
    requireAll: [['go', 'cue stack', 'cuestack', 'cue liste', 'cueliste', 'theater', 'theatre', 'naechster cue', 'abfahren', 'pause']],
    keywords: [
      { words: ['go', 'cue stack', 'cuestack', 'cue liste', 'cueliste', 'abfahren', 'naechster cue', 'pause'], weight: 3 },
      { words: ['starten', 'start', 'cue', 'abspielen', 'playback'], weight: 1 }
    ],
    reply: 'Jedes Fader-Playback hat eigene GO- und PAUSE-Tasten; das große GO unter den Crossfadern steuert das aktuell gewählte Playback (S-Taste). Ich zeige es dir.',
    tutorial: 'mq-go-cue'
  },
  {
    id: 'mq-record',
    keywords: [
      { words: ['cue', 'cues', 'szene', 'stimmung', 'look'], weight: 2 },
      { words: ['aufnehmen', 'speichern', 'record', 'programmieren', 'starten', 'start', 'abspielen', 'abrufen', 'playback'], weight: 1 }
    ],
    reply: 'Einen Cue nimmst du auf der MagicQ so auf: Köpfe wählen und einstellen, RECORD und dann die S-Taste des Playbacks drücken. Danach CLEAR und Fader hoch – der Cue läuft. Ich zeige dir die Schritte.',
    suggestions: [
      { tutorial: 'mq-record-cue', label: 'Cue aufnehmen & starten' },
      { tutorial: 'mq-go-cue', label: 'Cue-Stack mit GO' }
    ],
    tutorial: 'mq-record-cue'
  },
  {
    id: 'mq-help',
    keywords: [{ words: ['hilfe', 'help', 'was kannst du', 'tutorials', 'liste', 'uebersicht'], weight: 2 }],
    reply: 'Für das MagicQ MQ250M kann ich dir aktuell diese Abläufe Schritt für Schritt zeigen:',
    suggestions: [
      { tutorial: 'mq-record-cue', label: 'Cue aufnehmen & starten' },
      { tutorial: 'mq-go-cue', label: 'Cue-Stack mit GO' },
      { tutorial: 'mq-patch', label: 'Fixture patchen' }
    ]
  }
];

export const FALLBACK = {
  reply: 'Dazu habe ich für das MQ250M noch kein Tutorial. Aktuell zeige ich dir, wie du einen Cue aufnimmst und startest, einen Cue-Stack mit GO abfährst oder eine Fixture patchst.',
  suggestions: [
    { tutorial: 'mq-record-cue', label: 'Cue aufnehmen & starten' },
    { tutorial: 'mq-patch', label: 'Fixture patchen' }
  ]
};

export const EXAMPLES = [
  'Wie starte ich einen Cue?',
  'Wie patche ich eine Fixture?',
  'Wie fahre ich eine Cue-Liste mit GO ab?'
];
