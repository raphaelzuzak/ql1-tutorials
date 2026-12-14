/**
 * soundbase/intents.js – Chat-Daten (Schema wie js/tutorials/intents.js).
 */
export const INTENTS = [
  {
    id: 'sb-what',
    keywords: [{ words: ['was ist', 'wozu', 'was macht', 'erklaer', 'soundbase'], weight: 2 }],
    requireAll: [['was ist', 'wozu', 'was macht', 'erklaer', 'welches']],
    reply: 'SoundBase (soundbase.app) ist eine Online-Plattform für Audio-Teams: Coord für Funkfrequenzen, Nexus für Intercom, Harmony für Stageplot/Patch, Dashboard für die Projektplanung. Mit SoundBase Desktop steuert und überwacht Coord auch die Empfänger. Falls du ein anderes „Soundbase“ meinst, schreib mir Hersteller oder Link.',
    suggestions: [{ tutorial: 'sb-coordinate', label: 'Funkfrequenzen koordinieren' }]
  },
  {
    id: 'sb-coordinate',
    keywords: [
      { words: ['koordinieren', 'koordination', 'coordinate', 'coord', 'frequenz', 'frequenzen', 'frequency', 'intermod'], weight: 3 },
      { words: ['funk', 'funkstrecke', 'wireless', 'ewdx', 'ew-dx', 'mikro', 'hinzufuegen'], weight: 1 }
    ],
    reply: 'Frequenzen koordinieren: Funkstrecken ins Inventory, dann Coordinate – im Spectrum siehst du das Ergebnis. Ich zeige es dir (schematisch).',
    tutorial: 'sb-coordinate'
  },
  {
    id: 'sb-deploy',
    keywords: [
      { words: ['uebertragen', 'deploy', 'empfaenger', 'monitoring', 'ueberwachen', 'akku', 'telemetrie', 'discover', 'report'], weight: 3 },
      { words: ['frequenzen', 'live', 'senden'], weight: 1 }
    ],
    reply: 'Übertragen und überwachen geht mit SoundBase Desktop: Discover, Deploy, dann Monitoring. Ich zeige es dir (schematisch).',
    tutorial: 'sb-deploy'
  },
  {
    id: 'sb-help',
    keywords: [{ words: ['hilfe', 'help', 'was kannst du', 'tutorials', 'liste'], weight: 2 }],
    reply: 'Für SoundBase (App Coord) zeige ich dir:',
    suggestions: [
      { tutorial: 'sb-coordinate', label: 'Funkfrequenzen koordinieren' },
      { tutorial: 'sb-deploy', label: 'Übertragen & überwachen' }
    ]
  }
];

export const FALLBACK = {
  reply: 'Dazu habe ich für SoundBase noch nichts. Nachgebaut ist die App Coord: Frequenzen koordinieren, übertragen und überwachen. Meinst du ein anderes „Soundbase“? Schreib mir Hersteller oder Link.',
  suggestions: [
    { tutorial: 'sb-coordinate', label: 'Funkfrequenzen koordinieren' },
    { tutorial: 'sb-deploy', label: 'Übertragen & überwachen' }
  ]
};

export const EXAMPLES = ['Was ist Soundbase?', 'Frequenzen koordinieren', 'Frequenzen auf die Empfänger übertragen'];
