/**
 * Tutorial ATEM Mini Pro: Übergangsart und -dauer wählen, mit AUTO überblenden.
 * Quellen: ATEM Mini Manual, „To perform a mix auto transition“ (mix wählen,
 * duration wählen, auto), „Transition Styles and DVEs“ (Mix, Dip, Wipes,
 * DVE Push/Squeeze über der AUTO-Taste); Getting Started „Switching Between
 * Cuts and Effects Transitions“; FTB = Fade to Black.
 */
export default {
  id: 'atem-auto',
  title: 'Übergang wählen & mit AUTO überblenden',
  summary: 'Übergangsart (MIX, DIP, WIPE …) und Dauer wählen, Quelle auf Preview, AUTO.',
  params: { input: 3, effect: 'mix', effectLabel: 'MIX', duration: '1.0', durationId: '1-0' },
  steps: [
    { text: 'Wähle die Übergangsart: Drücke {effectLabel} im Bereich EFFECT (MIX = weiche Überblendung). Daneben: DIP (über Farbe), WIPE und die DVE-Übergänge PUSH/SQZ.', target: 'atem-effect', advance: 'click', screen: null },
    { text: 'Wähle die Dauer: Drücke {duration} unter DURATION ({duration} Sekunden).', target: 'atem-duration', advance: 'click' },
    { text: 'Lege die nächste Quelle auf Preview: Drücke Eingang {input} (leuchtet grün).', target: 'atem-input', advance: 'click' },
    // Handbuch: „You will now see inputs 1 and 2 buttons illuminated red while the transition happens“
    { text: 'Drücke AUTO. Während des Übergangs leuchten beide Eingänge rot; danach ist Eingang {input} live.', target: 'atem-auto', advance: 'click' },
    { text: 'Im Multiview siehst du den Übergang im PROGRAM-Fenster; Art und Dauer stehen in der Beschriftung.', target: 'atem-mv-program', advance: 'next' },
    { text: 'Zum Schluss einer Sendung: FTB blendet das Programmbild auf Schwarz (Taste blinkt rot). Nochmal FTB blendet wieder auf.', target: 'atem-ftb', advance: 'next' }
  ]
};
