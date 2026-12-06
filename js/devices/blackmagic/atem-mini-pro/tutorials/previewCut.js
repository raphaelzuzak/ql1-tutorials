/**
 * Tutorial ATEM Mini Pro: Eingang auf Preview legen und mit CUT auf Program.
 * Quellen: ATEM Mini Installation and Operation Manual, „Switching your
 * Production“ (Cut, rot = on air) und „Program Preview“ (zweistufiges
 * Schalten: Eingangstaste → Preview, CUT/AUTO → Program); Getting Started
 * „Assign HDMI Out for Monitoring“ (Multiview mit Preview und Program).
 */
export default {
  id: 'atem-preview-cut',
  title: 'Kamera auf Program schalten (Preview + CUT)',
  summary: 'Eingang auf Preview legen, im Multiview prüfen und mit CUT live schalten.',
  params: { input: 2 },
  steps: [
    // Handbuch: Program/Preview wird in ATEM Software Control eingestellt (ab Werk: Cut Bus).
    { text: 'Ab Werk schaltet das ATEM Mini Pro im Cut-Bus-Modus: Eine Eingangstaste geht sofort auf Sendung. Für sicheres Arbeiten stellst du in ATEM Software Control einmalig „Program Preview“ ein – tippe die Option an.', target: 'atem-sw-program-preview', advance: 'click', screen: 'software', screenParams: { mode: 'cut' } },
    { text: 'Drücke die Eingangstaste {input}. Sie leuchtet grün: Eingang {input} liegt jetzt auf PREVIEW, ist aber noch nicht live.', target: 'atem-input', advance: 'click', screen: null },
    { text: 'Kontrolliere im Multiview oben links: PREVIEW (grüner Rahmen) zeigt Eingang {input}. Rechts daneben siehst du PROGRAM – das, was gerade gesendet wird.', target: 'atem-mv-preview', advance: 'next' },
    // Handbuch: „Press the dedicated CUT button … will now illuminate red“
    { text: 'Drücke CUT. Eingang {input} geht sofort auf PROGRAM und leuchtet rot; die vorherige Quelle wandert auf PREVIEW.', target: 'atem-cut', advance: 'click' },
    { text: 'Fertig: Rot = live (PROGRAM), Grün = als Nächstes (PREVIEW). Erneutes CUT schaltet zurück. Für weiche Übergänge nimm AUTO statt CUT.', target: 'atem-mv-program', advance: 'next' }
  ]
};
