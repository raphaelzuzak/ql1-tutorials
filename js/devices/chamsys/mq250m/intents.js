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
    id: 'mq-palette',
    keywords: [
      { words: ['palette', 'paletten', 'farbpalette', 'farb-palette', 'colour-palette', 'positionspalette', 'palletes'], weight: 4 },
      { words: ['farbe', 'colour', 'color', 'position', 'beam', 'erstellen', 'aufnehmen', 'speichern'], weight: 1 }
    ],
    reply: 'Eine Palette nimmst du so auf: Köpfe wählen, im Colour-Fenster (COLOUR-Taste) die Farbe einstellen, RECORD drücken und einen freien Paletteneintrag antippen. Ich zeige dir die Schritte.',
    tutorial: 'mq-palette'
  },
  {
    id: 'mq-playback',
    keywords: [
      { words: ['playback', 'playbacks', 'flash', 'release', 'freigeben', 'aktivieren', 'fader hoch', 'fader hochziehen'], weight: 3 },
      { words: ['starten', 'start', 'stoppen', 'fader', 'cue'], weight: 1 }
    ],
    reply: 'Ein Playback startest du, indem du seinen Motorfader über null ziehst oder die FLASH-Taste hältst; zurück auf null gibt es wieder frei. Ich zeige es dir.',
    suggestions: [
      { tutorial: 'mq-playback', label: 'Playback starten' },
      { tutorial: 'mq-record-cue', label: 'Cue aufnehmen & starten' }
    ],
    tutorial: 'mq-playback'
  },
  {
    id: 'mq-group',
    keywords: [
      { words: ['gruppe', 'gruppen', 'group', 'groups'], weight: 4 },
      { words: ['erstellen', 'aufnehmen', 'speichern', 'koepfe', 'anlegen'], weight: 1 }
    ],
    reply: 'Eine Gruppe entsteht so: Köpfe wählen, GROUP drücken, VIEW GROUPS, RECORD und einen freien Gruppeneintrag antippen. Ich zeige dir die Schritte.',
    tutorial: 'mq-group'
  },
  {
    id: 'mq-intensity',
    keywords: [
      { words: ['intensitaet', 'helligkeit', 'dimmen', 'heller', 'dunkler', 'pegel', 'auswaehlen', 'waehlen', 'selektieren', 'prozent', 'full'], weight: 3 },
      { words: ['kopf', 'koepfe', 'head', 'fixture', 'fixtures', 'clear', 'programmer'], weight: 1 }
    ],
    reply: 'Intensitäten setzt du per Keypad, z. B. „1 @ 50 ENTER“, oder im Intensity-Fenster (INT-Taste). CLEAR leert danach den Programmer. Ich zeige es dir.',
    tutorial: 'mq-intensity'
  },
  {
    id: 'mq-save',
    requireAll: [['show', 'shows', 'datei', 'backup', 'usb', 'sichern', 'save']],
    keywords: [
      { words: ['show', 'shows', 'datei', 'backup', 'usb', 'sichern', 'save'], weight: 3 },
      { words: ['speicher', 'sicher'], weight: 2 }
    ],
    reply: 'Die Show speicherst du im Setup-Fenster (SETUP-Taste) mit dem Soft-Button SAVE SHOW. Ich zeige dir die Schritte.',
    tutorial: 'mq-save-show'
  },
  {
    id: 'mq-help',
    keywords: [{ words: ['hilfe', 'help', 'was kannst du', 'tutorials', 'liste', 'uebersicht'], weight: 2 }],
    reply: 'Für das MagicQ MQ250M kann ich dir aktuell diese Abläufe Schritt für Schritt zeigen:',
    suggestions: [
      { tutorial: 'mq-record-cue', label: 'Cue aufnehmen & starten' },
      { tutorial: 'mq-go-cue', label: 'Cue-Stack mit GO' },
      { tutorial: 'mq-patch', label: 'Fixture patchen' },
      { tutorial: 'mq-palette', label: 'Farb-Palette erstellen' },
      { tutorial: 'mq-playback', label: 'Playback starten' },
      { tutorial: 'mq-group', label: 'Gruppe erstellen' },
      { tutorial: 'mq-intensity', label: 'Kopf wählen & Intensität setzen' },
      { tutorial: 'mq-save-show', label: 'Show speichern' }
    ]
  }
];

export const FALLBACK = {
  reply: 'Dazu habe ich für das MQ250M noch kein Tutorial. Aktuell zeige ich dir, wie du einen Cue aufnimmst, ein Playback startest, eine Palette oder Gruppe erstellst, Intensitäten setzt, einen Cue-Stack mit GO abfährst, eine Fixture patchst oder die Show speicherst.',
  suggestions: [
    { tutorial: 'mq-record-cue', label: 'Cue aufnehmen & starten' },
    { tutorial: 'mq-palette', label: 'Farb-Palette erstellen' },
    { tutorial: 'mq-playback', label: 'Playback starten' },
    { tutorial: 'mq-patch', label: 'Fixture patchen' }
  ]
};

export const EXAMPLES = [
  'Wie starte ich einen Cue?',
  'Wie patche ich eine Fixture?',
  'Wie fahre ich eine Cue-Liste mit GO ab?',
  'Wie erstelle ich eine Farb-Palette?'
];
