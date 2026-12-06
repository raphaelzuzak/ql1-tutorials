/**
 * eb-projector/intents.js – Chat-Daten (lokaler Antwort-Provider) für den
 * Beamer. Schema wie js/tutorials/intents.js.
 */
export const INTENTS = [
  {
    id: 'eb-setup',
    keywords: [
      { words: ['einrichten', 'richte', 'aufbauen', 'baue', 'aufstellen', 'trapez', 'keystone', 'schief', 'verzerrt', 'unscharf', 'scharf', 'fokus', 'focus', 'zoom', 'bildgroesse', 'groesser', 'kleiner'], weight: 3 },
      { words: ['beamer', 'projektor', 'bild', 'leinwand', 'einschalten', 'anschalten'], weight: 1 }
    ],
    reply: 'Beamer einrichten: einschalten, Quelle suchen, Trapez mit ▲/▼ und dem H-Keystone-Regler korrigieren, mit dem Zoomring die Größe und mit dem Fokusring die Schärfe einstellen. Ich zeige es dir.',
    tutorial: 'eb-setup'
  },
  {
    id: 'eb-source',
    keywords: [
      { words: ['quelle', 'eingang', 'source', 'hdmi', 'kein signal', 'signal', 'laptop', 'computer', 'anschliessen'], weight: 3 },
      { words: ['waehlen', 'wechseln', 'umschalten', 'bild', 'beamer'], weight: 1 }
    ],
    reply: 'Die Quelle wählst du direkt mit der HDMI-/Computer-Taste auf der Fernbedienung oder mit Source Search. Ich zeige es dir.',
    tutorial: 'eb-source'
  },
  {
    id: 'eb-av-mute',
    keywords: [
      { words: ['mute', 'av mute', 'ausblenden', 'schwarz', 'freeze', 'einfrieren', 'anhalten', 'pause', 'stumm'], weight: 3 },
      { words: ['bild', 'kurz', 'ton'], weight: 1 }
    ],
    reply: 'Mit A/V Mute blendest du Bild und Ton kurz aus, Freeze hält das Bild an. Ich zeige es dir.',
    tutorial: 'eb-av-mute'
  },
  {
    id: 'eb-aspect',
    keywords: [
      { words: ['seitenverhaeltnis', 'aspect', '16 9', '4 3', 'gestaucht', 'gestreckt', 'format'], weight: 3 },
      { words: ['bild', 'breit'], weight: 1 }
    ],
    reply: 'Das Seitenverhältnis stellst du mit der Aspect-Taste auf der Fernbedienung um. Ich zeige es dir.',
    tutorial: 'eb-aspect'
  },
  {
    id: 'eb-power-off',
    requireAll: [['aus', 'ausschalten', 'abschalten', 'herunterfahren', 'abkuehlen', 'off']],
    keywords: [
      { words: ['ausschalten', 'abschalten', 'herunterfahren', 'abkuehlen'], weight: 3 },
      { words: ['aus', 'beamer', 'projektor', 'strom'], weight: 1 }
    ],
    reply: 'Ausschalten: zweimal Power drücken und das Abkühlen abwarten, bevor du den Strom trennst. Ich zeige es dir.',
    tutorial: 'eb-power-off'
  },
  {
    id: 'eb-help',
    keywords: [{ words: ['hilfe', 'help', 'was kannst du', 'tutorials', 'liste', 'uebersicht'], weight: 2 }],
    reply: 'Für den Beamer kann ich dir aktuell diese Abläufe Schritt für Schritt zeigen:',
    suggestions: [
      { tutorial: 'eb-setup', label: 'Beamer einrichten' },
      { tutorial: 'eb-source', label: 'Quelle wählen' },
      { tutorial: 'eb-av-mute', label: 'A/V Mute & Freeze' },
      { tutorial: 'eb-aspect', label: 'Seitenverhältnis' },
      { tutorial: 'eb-power-off', label: 'Ausschalten' }
    ]
  }
];

export const FALLBACK = {
  reply: 'Dazu habe ich für den Beamer noch kein Tutorial. Aktuell zeige ich dir, wie du ihn einrichtest (Trapez, Zoom, Fokus), die Quelle wählst, das Bild ausblendest, das Seitenverhältnis änderst oder ihn ausschaltest.',
  suggestions: [
    { tutorial: 'eb-setup', label: 'Beamer einrichten' },
    { tutorial: 'eb-source', label: 'Quelle wählen' },
    { tutorial: 'eb-av-mute', label: 'A/V Mute & Freeze' }
  ]
};

export const EXAMPLES = [
  'Wie richte ich den Beamer ein?',
  'Das Bild ist schief – was tun?',
  'Der Beamer zeigt „Kein Signal“',
  'Wie blende ich das Bild kurz aus?'
];
