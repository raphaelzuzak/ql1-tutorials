/**
 * osd-monitor/intents.js – Chat-Daten (lokaler Antwort-Provider) für den
 * Monitor mit OSD. Schema wie js/tutorials/intents.js.
 */
export const INTENTS = [
  {
    id: 'mon-calibrate',
    keywords: [
      { words: ['kalibrieren', 'kalibrierung', 'kalibriere', 'calibrate', 'farbtemperatur', 'gamma', 'helligkeit', 'kontrast', 'bildmodus', 'weisspunkt', '6500', 'farben', 'farbstich', 'blaeulich', 'zu hell', 'zu dunkel'], weight: 3 },
      { words: ['screen', 'monitor', 'bildschirm', 'bild', 'einstellen', 'farbe'], weight: 1 }
    ],
    reply: 'Kalibrieren nach Augenmaß: Eingang prüfen, Bildmodus „Benutzer“, Helligkeit an den Schwarzfeldern, Kontrast an den Weißfeldern, dann 6500 K und Gamma 2.2. Ich zeige dir die Schritte im OSD-Menü.',
    tutorial: 'mon-calibrate'
  },
  {
    id: 'mon-input',
    keywords: [
      { words: ['eingang', 'input', 'quelle', 'hdmi', 'displayport', 'usb-c', 'kein signal', 'signal'], weight: 3 },
      { words: ['waehlen', 'wechseln', 'umschalten', 'monitor', 'screen', 'bildschirm'], weight: 1 }
    ],
    reply: 'Den Eingang wählst du mit INPUT, ▲/▼ und OK. Ich zeige es dir.',
    tutorial: 'mon-input'
  },
  {
    id: 'mon-scaling',
    keywords: [
      { words: ['aufloesung', 'skalierung', 'skalieren', 'overscan', 'abgeschnitten', 'verzerrt', 'gestreckt', 'seitenverhaeltnis', 'pixel', 'nativ', 'resolution'], weight: 3 },
      { words: ['rand', 'bild', 'monitor', 'screen'], weight: 1 }
    ],
    reply: 'Auflösung am Zuspieler auf die native Auflösung stellen, im Menü unter „Anzeige“ die Skalierung wählen und Overscan ausschalten. Ich zeige es dir.',
    tutorial: 'mon-scaling'
  },
  {
    id: 'mon-help',
    keywords: [{ words: ['hilfe', 'help', 'was kannst du', 'tutorials', 'liste', 'uebersicht'], weight: 2 }],
    reply: 'Für den Monitor kann ich dir aktuell diese Abläufe Schritt für Schritt zeigen:',
    suggestions: [
      { tutorial: 'mon-calibrate', label: 'Screen kalibrieren' },
      { tutorial: 'mon-input', label: 'Eingang wählen' },
      { tutorial: 'mon-scaling', label: 'Auflösung & Skalierung' }
    ]
  }
];

export const FALLBACK = {
  reply: 'Dazu habe ich für den Monitor noch kein Tutorial. Aktuell zeige ich dir, wie du ihn kalibrierst, den Eingang wählst oder Auflösung und Skalierung einstellst.',
  suggestions: [
    { tutorial: 'mon-calibrate', label: 'Screen kalibrieren' },
    { tutorial: 'mon-input', label: 'Eingang wählen' },
    { tutorial: 'mon-scaling', label: 'Auflösung & Skalierung' }
  ]
};

export const EXAMPLES = [
  'Wie kalibriere ich den Screen?',
  'Das Bild ist bläulich – was tun?',
  'Wie wechsle ich auf HDMI 2?',
  'Der Bildrand ist abgeschnitten'
];
