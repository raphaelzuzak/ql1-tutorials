/**
 * Tutorial V-8HD: Quelle auf B/PST vorbereiten und mit CUT live schalten.
 * Quelle: V-8HD Reference Manual, Panel Descriptions 10 (A/PGM, B/PST) und 12 (CUT).
 */
export default {
  id: 'v8hd-cut',
  title: 'Quelle live schalten (PST + CUT)',
  summary: 'Eingang auf B/PST legen, im Monitor prüfen und mit CUT auf Program schalten.',
  params: { input: 2 },
  steps: [
    { text: 'Die obere Reihe A/PGM zeigt, was live ist (rot). Drücke unten in der Reihe B/PST die Taste {input}: Eingang {input} liegt jetzt auf Preset (grün), aber noch nicht auf Sendung.', target: 'v8hd-b', advance: 'click', screen: null },
    { text: 'Kontrolliere am Monitor: Links oben (PVW) siehst du Eingang {input}, rechts daneben (PGM) das aktuelle Sendebild.', target: 'v8hd-mv-pvw', advance: 'next' },
    { text: 'Drücke CUT. Eingang {input} geht sofort auf Program, die bisherige Quelle wandert auf Preset.', target: 'v8hd-cut', advance: 'click' },
    { text: 'Fertig: PGM zeigt jetzt Eingang {input}. Rot = live, grün = als Nächstes. Für einen weichen Übergang nimm AUTO statt CUT.', target: 'v8hd-mv-pgm', advance: 'next' }
  ]
};
