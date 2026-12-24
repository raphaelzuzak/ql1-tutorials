/**
 * davinci-resolve/intents.js – Chat-Daten (Schema wie js/tutorials/intents.js).
 */
const SUGGESTIONS = [
  { tutorial: 'dr-timeline', label: 'Timeline: Clips schneiden' },
  { tutorial: 'dr-color', label: 'Color: Grundkorrektur' },
  { tutorial: 'dr-export', label: 'Export auf der Deliver-Seite' }
];

export const INTENTS = [
  {
    id: 'dr-timeline',
    keywords: [
      { words: ['timeline', 'schnitt', 'schneiden', 'clip', 'clips', 'blade', 'rasierklinge', 'edit', 'inspector', 'media pool', 'werkzeug'], weight: 3 }
    ],
    reply: 'Timeline: Auf der Edit-Seite liegen die Clips auf Spuren. Mit dem Blade (B) teilst du einen Clip, mit Selection (A) wählst du ihn aus, der Inspector zeigt seine Einstellungen. Ich zeige es dir.',
    tutorial: 'dr-timeline'
  },
  {
    id: 'dr-color',
    keywords: [
      { words: ['color', 'farbe', 'farben', 'farbkorrektur', 'grading', 'lift', 'gamma', 'gain', 'offset', 'farbrad', 'farbraeder', 'nodes', 'scopes'], weight: 3 }
    ],
    reply: 'Color: Auf der Color-Seite korrigierst du mit den Farbrädern Lift (Schatten), Gamma (Mitteltöne), Gain (Lichter) und Offset (Gesamtbild). Die Scopes zeigen die Helligkeit. Ich zeige es dir.',
    tutorial: 'dr-color'
  },
  {
    id: 'dr-export',
    keywords: [
      { words: ['export', 'exportieren', 'rendern', 'render', 'deliver', 'ausgeben', 'ausspielen', 'youtube', 'codec', 'mp4', 'h.264', 'h264'], weight: 3 }
    ],
    reply: 'Export: Auf der Deliver-Seite ein Preset wählen (z. B. YouTube), Format und Codec prüfen, „Add to Render Queue“ und dann „Render All“. Ich zeige es dir.',
    tutorial: 'dr-export'
  },
  {
    id: 'dr-help',
    keywords: [{ words: ['hilfe', 'help', 'was kannst du', 'tutorials', 'liste', 'uebersicht'], weight: 2 }],
    reply: 'In DaVinci Resolve zeige ich dir aktuell:',
    suggestions: SUGGESTIONS
  }
];

export const FALLBACK = {
  reply: 'Dazu habe ich für DaVinci Resolve noch kein Tutorial. Ich kann dir die Timeline (Edit), die Farbkorrektur (Color) und den Export (Deliver) zeigen.',
  suggestions: SUGGESTIONS
};

export const EXAMPLES = [
  'Wie schneide ich einen Clip?',
  'Wie korrigiere ich die Farben?',
  'Wie exportiere ich für YouTube?'
];
