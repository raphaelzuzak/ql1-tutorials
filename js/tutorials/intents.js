/**
 * tutorials/intents.js – Daten für den lokalen Antwort-Provider.
 *
 * Ein Intent passt, wenn seine Punktzahl >= INTENT.minScore ist:
 *  - jedes gefundene Wort aus `keywords` zählt mit seinem Gewicht
 *  - `requireAll`: Liste von Wortgruppen; aus JEDER Gruppe muss mindestens
 *    ein Wort vorkommen, sonst ist der Intent ausgeschlossen
 * Wörter werden normalisiert verglichen (klein, ä→ae, ß→ss, ohne Satzzeichen)
 * und als Wortanfang gesucht ("bassig" passt auch auf "bassiger").
 *
 * Die Antwort (`reply`) darf {channel} enthalten. `tutorial` startet direkt,
 * `suggestions` bietet Knöpfe an (Tutorial-ID + Beschriftung).
 */
export const INTENTS = [
  {
    id: 'automixer',
    keywords: [
      { words: ['automixer', 'auto mixer', 'automix', 'dugan'], weight: 3 },
      { words: ['mikrofone automatisch', 'gain sharing', 'diskussion', 'podium', 'panel'], weight: 1 }
    ],
    reply: 'Der Automixer (Dugan) wird auf der QL1 im GEQ-Rack eingebunden und dann pro Kanal als Insert zugewiesen. Ich zeige dir die Schritte direkt auf der Konsole – folge der roten Markierung.',
    tutorial: 'automixer'
  },
  {
    id: 'guitar-octave',
    requireAll: [
      ['octaver', 'oktaver', 'oktave', 'octave', 'pitch', 'tiefer stimmen']
    ],
    keywords: [
      { words: ['octaver', 'oktaver', 'oktave', 'octave', 'pitch', 'tiefer stimmen'], weight: 3 },
      { words: ['gitarre', 'guitar', 'git', 'kanal', 'ch'], weight: 1 }
    ],
    reply: 'Einen echten "Octaver" hat die QL1 nicht, aber der Effekt HQ.PITCH mit −12 Halbtönen klingt ähnlich. Ich zeige dir, wie du ihn auf Kanal {channel} als Insert einschleifst.',
    tutorial: 'guitar-pitch'
  },
  {
    id: 'guitar-tone',
    requireAll: [
      ['gitarre', 'guitar', 'git', 'akustik', 'e-gitarre', 'kanal', 'ch', 'channel', 'klingt', 'sound']
    ],
    keywords: [
      { words: ['hoehenlastig', 'zu hell', 'schrill', 'spitz', 'scharf', 'harsch', 'bissig', 'duenn', 'blechern', 'zu viel hoehen', 'zu viele hoehen'], weight: 2 },
      { words: ['bassig', 'basslastiger', 'mehr bass', 'waermer', 'warm', 'voller', 'fetter', 'dicker', 'weniger hoehen'], weight: 2 },
      { words: ['eq', 'equalizer', 'klang', 'sound', 'gitarre', 'guitar'], weight: 1 }
    ],
    reply: 'Vorschlag für Kanal {channel}: Höhen um 5–8 kHz leicht absenken (ca. −4 dB) und die Bässe um 100–200 Hz etwas anheben (ca. +3 dB). Prüfe auch, dass der Hochpass (HPF) nicht zu hoch steht. Alternativ kann ein Octaver-Effekt (HQ.PITCH) mehr Tiefe geben.',
    suggestions: [
      { tutorial: 'guitar-eq', label: 'EQ-Weg zeigen (empfohlen)' },
      { tutorial: 'guitar-pitch', label: 'Octaver-Effekt einfügen' }
    ]
  },
  {
    id: 'help',
    keywords: [
      { words: ['hilfe', 'help', 'was kannst du', 'tutorials', 'liste', 'uebersicht'], weight: 2 }
    ],
    reply: 'Ich kann dir aktuell diese Abläufe Schritt für Schritt auf der Konsole zeigen. Wähle eines aus oder frag frei, z. B. "Wie aktiviere ich den Automixer?".',
    suggestions: [
      { tutorial: 'automixer', label: 'Automixer einrichten' },
      { tutorial: 'guitar-eq', label: 'Gitarre wärmer (EQ)' },
      { tutorial: 'guitar-pitch', label: 'Gitarre: Octaver' }
    ]
  }
];

/** Antwort, wenn kein Intent passt. */
export const FALLBACK = {
  reply: 'Dazu habe ich noch kein Tutorial. Aktuell kann ich dir den Automixer und Klangtipps für die Gitarre (EQ oder Octaver) zeigen.',
  suggestions: [
    { tutorial: 'automixer', label: 'Automixer einrichten' },
    { tutorial: 'guitar-eq', label: 'Gitarre wärmer (EQ)' }
  ]
};

/**
 * Erkennung der Kanalnummer, z. B. "Kanal 2", "CH2", "channel 12", "Kanal Nr. 3".
 * Gruppe 1 = Nummer.
 */
export const CHANNEL_PATTERN = /\b(?:kanal|kan|ch|channel)\s*(?:nr\s*)?(\d{1,2})\b/;
