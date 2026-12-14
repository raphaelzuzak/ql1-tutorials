/**
 * astera/app/intents.js – Chat-Daten (lokaler Antwort-Provider) für die Astera App.
 * Schema wie js/tutorials/intents.js (siehe chamsys/quickq20/intents.js).
 */
export const INTENTS = [
  {
    id: 'astera-pair',
    keywords: [
      { words: ['koppeln', 'kopple', 'pairen', 'pair', 'pairing', 'bridge', 'asterabox', 'verbinden', 'verbindung', 'bluetooth', 'finden'], weight: 3 },
      { words: ['leuchte', 'leuchten', 'lampe', 'lampen', 'tube', 'tubes', 'app'], weight: 1 }
    ],
    reply: 'Die Astera App spricht über eine Bluetooth-Bridge (z. B. die AsteraBox) mit den Leuchten. Zuerst fügst du die Bridge hinzu, dann koppelst du die Leuchten mit „Pair with Lights“. Ich zeige dir die Schritte.',
    tutorial: 'astera-pair'
  },
  {
    id: 'astera-dmx',
    keywords: [
      { words: ['dmx', 'adresse', 'startadresse', 'modus', 'mode', 'tabelle', 'universe', 'patch', 'patchen', 'kanal', 'kanaele', 'chamsys', 'pult'], weight: 3 },
      { words: ['einstellen', 'setzen', 'leuchte', 'leuchten', 'tube', 'ax'], weight: 1 }
    ],
    reply: 'DMX-Adresse und Modus stellst du in der App unter Menü → Actions for all lights → DMX Configuration ein und sendest sie mit „Send“ an die Leuchten. Ich zeige es dir.',
    tutorial: 'astera-dmx'
  },
  {
    id: 'astera-colour',
    keywords: [
      { words: ['farbe', 'farben', 'farbton', 'color', 'colour', 'rot', 'blau', 'gruen', 'weiss', 'warmweiss', 'kaltweiss', 'gel', 'hsi', 'cct', 'farbrad'], weight: 4 },
      { words: ['aendern', 'einstellen', 'waehlen', 'leuchte', 'leuchten'], weight: 1 }
    ],
    reply: 'Farben stellst du im Reiter Edit ein: Farbfeld antippen, im Farbdialog Farbrad, Schnellwahl, Gels oder HSI nutzen, mit OK übernehmen und das Programm speichern. Ich zeige dir die Schritte.',
    tutorial: 'astera-colour'
  },
  {
    id: 'astera-group',
    keywords: [
      { words: ['gruppe', 'gruppen', 'target', 'targets', 'sync', 'flow', 'group', 'zusammenfassen'], weight: 4 },
      { words: ['erstellen', 'anlegen', 'neu', 'leuchten', 'bilden'], weight: 1 }
    ],
    reply: 'Gruppen heißen in der Astera App „Targets“: Sync set (alle gleich), Flow set (Effekt läuft über die Gruppe) oder einzelne Leuchten. Ich zeige dir, wie du eine anlegst.',
    tutorial: 'astera-group'
  },
  {
    id: 'astera-effect',
    keywords: [
      { words: ['effekt', 'effekte', 'programm', 'programme', 'program', 'programs', 'regenbogen', 'rainbow', 'speed', 'geschwindigkeit', 'feuer', 'lauflicht', 'chase', 'fade', 'strobo', 'stroboskop'], weight: 4 },
      { words: ['starten', 'start', 'abspielen', 'anpassen', 'aendern', 'schneller', 'langsamer'], weight: 1 }
    ],
    reply: 'Effekte sind in der App Programme: Target wählen, im Reiter Programs ein Programm antippen, im Editor Effekt, Farben und Speed anpassen. Ich zeige dir die Schritte.',
    suggestions: [
      { tutorial: 'astera-effect', label: 'Effekt starten & anpassen' },
      { tutorial: 'astera-colour', label: 'Farbe einstellen' }
    ],
    tutorial: 'astera-effect'
  },
  {
    id: 'astera-brightness',
    keywords: [
      { words: ['helligkeit', 'dimmen', 'dimmer', 'heller', 'dunkler', 'brightness', 'master', 'intensitaet', 'intensity'], weight: 4 },
      { words: ['einstellen', 'aendern', 'leuchte', 'leuchten', 'target'], weight: 1 }
    ],
    reply: 'Die Helligkeit stellst du im Reiter Brightness ein: Master für alles, darunter ein Schieber pro Target. Ich zeige es dir.',
    tutorial: 'astera-brightness'
  },
  {
    id: 'astera-help',
    keywords: [{ words: ['hilfe', 'help', 'was kannst du', 'tutorials', 'liste', 'uebersicht'], weight: 2 }],
    reply: 'In der Astera App kann ich dir diese Abläufe Schritt für Schritt zeigen:',
    suggestions: [
      { tutorial: 'astera-pair', label: 'Bridge verbinden & Leuchten koppeln' },
      { tutorial: 'astera-dmx', label: 'DMX-Adresse & DMX-Modus setzen' },
      { tutorial: 'astera-colour', label: 'Farbe einstellen' },
      { tutorial: 'astera-group', label: 'Gruppe (Target) anlegen' },
      { tutorial: 'astera-effect', label: 'Effekt starten & anpassen' },
      { tutorial: 'astera-brightness', label: 'Helligkeit einstellen' }
    ]
  }
];

export const FALLBACK = {
  reply: 'Dazu habe ich für die Astera App noch kein Tutorial. Aktuell zeige ich dir, wie du Leuchten koppelst, DMX-Adresse und -Modus setzt, Farben und Effekte einstellst, Gruppen (Targets) anlegst und die Helligkeit änderst.',
  suggestions: [
    { tutorial: 'astera-pair', label: 'Bridge verbinden & Leuchten koppeln' },
    { tutorial: 'astera-dmx', label: 'DMX-Adresse & DMX-Modus setzen' },
    { tutorial: 'astera-colour', label: 'Farbe einstellen' },
    { tutorial: 'astera-group', label: 'Gruppe (Target) anlegen' }
  ]
};

export const EXAMPLES = [
  'Wie setze ich die DMX-Adresse?',
  'Wie ändere ich die Farbe?',
  'Wie lege ich eine Gruppe an?',
  'Wie koppele ich die Leuchten?'
];
