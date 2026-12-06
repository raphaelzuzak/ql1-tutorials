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
    id: 'qq20-palette',
    keywords: [
      { words: ['palette', 'paletten', 'farbpalette', 'farb-palette', 'colour-palette', 'positionspalette', 'palletes'], weight: 4 },
      { words: ['farbe', 'colour', 'color', 'position', 'beam', 'erstellen', 'aufnehmen', 'speichern'], weight: 1 }
    ],
    reply: 'Eine Palette speicherst du im jeweiligen Parameter-Fenster: Fixture wählen und einschalten, Farbe einstellen, Colour-Reiter öffnen, Record und das grüne + antippen. Ich zeige dir die Schritte.',
    tutorial: 'qq20-palette'
  },
  {
    id: 'qq20-playback',
    keywords: [
      { words: ['playback', 'playbacks', 'flash', 'bump', 'release', 'freigeben', 'aktivieren', 'fader hoch', 'fader hochziehen'], weight: 3 },
      { words: ['starten', 'start', 'stoppen', 'fader', 'cue'], weight: 1 }
    ],
    reply: 'Ein Playback startest du, indem du seinen Fader hochziehst; die Bump-Taste blitzt den Cue kurz auf, und mit Fader unten oder „Release All“ gibst du ihn wieder frei. Ich zeige es dir.',
    suggestions: [
      { tutorial: 'qq20-playback', label: 'Playback starten' },
      { tutorial: 'qq20-record-cue', label: 'Cue aufnehmen & starten' }
    ],
    tutorial: 'qq20-playback'
  },
  {
    id: 'qq20-group',
    keywords: [
      { words: ['gruppe', 'gruppen', 'group', 'groups', 'grp'], weight: 4 },
      { words: ['erstellen', 'aufnehmen', 'speichern', 'fixtures', 'anlegen'], weight: 1 }
    ],
    reply: 'Eine Gruppe entsteht so: Fixtures wählen, GRP drücken, Record und eine Select-Taste unter einem Multifunktions-Fader drücken. Ich zeige dir die Schritte.',
    tutorial: 'qq20-group'
  },
  {
    id: 'qq20-intensity',
    keywords: [
      { words: ['intensitaet', 'helligkeit', 'dimmen', 'heller', 'dunkler', 'pegel', 'auswaehlen', 'waehlen', 'selektieren', 'live'], weight: 3 },
      { words: ['fixture', 'fixtures', 'fader', 'clear', 'farbe'], weight: 1 }
    ],
    reply: 'Live steuerst du Fixtures im FIX-Modus: Fixture über die Bump-Taste wählen, Fader auf die gewünschte Intensität ziehen, Farbe einstellen und am Ende Clear drücken. Ich zeige es dir.',
    tutorial: 'qq20-intensity'
  },
  {
    id: 'qq20-save',
    requireAll: [['show', 'shows', 'datei', 'backup', 'usb', 'sichern', 'save']],
    keywords: [
      { words: ['show', 'shows', 'datei', 'backup', 'usb', 'sichern', 'save'], weight: 3 },
      { words: ['speicher', 'sicher'], weight: 2 }
    ],
    reply: 'Die Show speicherst du im Main Menu unter Files → Save Show. Ich zeige dir die Schritte.',
    tutorial: 'qq20-save-show'
  },
  {
    id: 'qq20-help',
    keywords: [{ words: ['hilfe', 'help', 'was kannst du', 'tutorials', 'liste', 'uebersicht'], weight: 2 }],
    reply: 'Für das QuickQ 20 kann ich dir aktuell diese Abläufe Schritt für Schritt zeigen:',
    suggestions: [
      { tutorial: 'qq20-record-cue', label: 'Cue aufnehmen & starten' },
      { tutorial: 'qq20-go-cue', label: 'Cue-Stack mit GO' },
      { tutorial: 'qq20-patch', label: 'Fixture patchen' },
      { tutorial: 'qq20-palette', label: 'Farb-Palette erstellen' },
      { tutorial: 'qq20-playback', label: 'Playback starten' },
      { tutorial: 'qq20-group', label: 'Gruppe erstellen' },
      { tutorial: 'qq20-intensity', label: 'Fixtures auswählen & Intensität setzen' },
      { tutorial: 'qq20-save-show', label: 'Show speichern' }
    ]
  }
];

export const FALLBACK = {
  reply: 'Dazu habe ich für das QuickQ 20 noch kein Tutorial. Aktuell zeige ich dir, wie du einen Cue aufnimmst, ein Playback startest, eine Palette oder Gruppe erstellst, Fixtures live steuerst, einen Cue-Stack mit GO abfährst, eine Fixture patchst oder die Show speicherst.',
  suggestions: [
    { tutorial: 'qq20-record-cue', label: 'Cue aufnehmen & starten' },
    { tutorial: 'qq20-palette', label: 'Farb-Palette erstellen' },
    { tutorial: 'qq20-playback', label: 'Playback starten' },
    { tutorial: 'qq20-patch', label: 'Fixture patchen' }
  ]
};

export const EXAMPLES = [
  'Wie starte ich einen Cue?',
  'Wie patche ich eine Fixture?',
  'Wie fahre ich eine Cue-Liste mit GO ab?',
  'Wie erstelle ich eine Farb-Palette?'
];
