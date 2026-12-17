/**
 * capture/intents.js – Chat-Daten für Capture.
 */
export const INTENTS = [
  {
    id: 'capture-place',
    keywords: [
      { words: ['platzieren', 'platzier', 'platzierung', 'hinzufuegen', 'einfuegen', 'bibliothek', 'library', 'einsetzen', 'aufhaengen', 'positionieren'], weight: 4 },
      { words: ['scheinwerfer', 'fixture', 'fixtures', 'moving', 'head', 'lampe', 'lampen', 'traverse'], weight: 2 }
    ],
    reply: 'Scheinwerfer platzierst du aus der Bibliothek: Reiter „Bibliothek“ öffnen, einen Scheinwerfer wählen und dann auf die Traverse oder die Bühne tippen. Danach prüfst du Position und DMX-Patch im Reiter „Design“. Ich zeige es dir.',
    tutorial: 'capture-place'
  },
  {
    id: 'capture-control',
    keywords: [
      { words: ['steuern', 'dimmer', 'dimmen', 'intensitaet', 'helligkeit', 'farbe', 'pan', 'tilt', 'ausrichten', 'fokus', 'licht'], weight: 3 },
      { words: ['einstellen', 'aendern', 'scheinwerfer', 'fixture', 'moving'], weight: 1 }
    ],
    reply: 'Wähle einen Scheinwerfer auf der Bühne an. Im Reiter „Live“ stellst du Intensität, Farbe, Pan/Tilt und Beam ein; die Bühne zeigt die Änderung sofort. Ich zeige dir die Schritte.',
    tutorial: 'capture-control'
  },
  {
    id: 'capture-visualisation',
    keywords: [
      { words: ['visualisierung', 'visualisieren', 'haze', 'nebel', 'kamera', 'perspektive', 'exposure', 'belichtung', 'umgebungslicht', 'live', 'ansicht', '3d', 'rendern'], weight: 4 },
      { words: ['einstellen', 'wechseln', 'aendern'], weight: 1 }
    ],
    reply: 'Die Live-Ansicht zeigt die Bühne in 3D. Mit den Kamera-Knöpfen wechselst du die Perspektive, im Reiter „Live“ stellst du Haze, Umgebungslicht und Exposure ein. Ich zeige es dir.',
    tutorial: 'capture-visualisation'
  },
  {
    id: 'capture-help',
    keywords: [{ words: ['hilfe', 'help', 'tutorials', 'uebersicht', 'was kannst du'], weight: 2 }],
    reply: 'In Capture kann ich dir diese Abläufe Schritt für Schritt zeigen:',
    suggestions: [
      { tutorial: 'capture-place', label: 'Fixtures platzieren' },
      { tutorial: 'capture-control', label: 'Licht steuern' },
      { tutorial: 'capture-visualisation', label: 'Visualisierung' }
    ]
  }
];

export const FALLBACK = {
  reply: 'Dazu habe ich für Capture noch kein Tutorial. Aktuell zeige ich dir, wie du Fixtures platzierst, Licht steuerst und die Visualisierung einstellst.',
  suggestions: [
    { tutorial: 'capture-place', label: 'Fixtures platzieren' },
    { tutorial: 'capture-control', label: 'Licht steuern' },
    { tutorial: 'capture-visualisation', label: 'Visualisierung' }
  ]
};

export const EXAMPLES = [
  'Wie platziere ich Scheinwerfer?',
  'Wie steuere ich das Licht?',
  'Wie stelle ich Haze und Kamera ein?'
];
