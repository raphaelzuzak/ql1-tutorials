/**
 * Tutorial ATEM Mini Pro: Fade to Black (FTB).
 * Quelle: ATEM Mini Manual, „Fade to Black“: Mix auf Schwarz über alle
 * Videoebenen, Programm-Ton blendet mit aus, Taste blinkt solange aktiv,
 * zweiter Druck blendet wieder auf.
 */
export default {
  id: 'atem-ftb',
  title: 'Fade to Black (FTB)',
  summary: 'Das Programmbild (und den Ton) auf Schwarz ausblenden und wieder aufblenden.',
  params: {},
  steps: [
    { text: 'FTB ist der saubere Anfang und das saubere Ende einer Sendung. Im PROGRAM-Fenster siehst du das aktuelle Sendebild.', target: 'atem-mv-program', advance: 'next', screen: null },
    { text: 'Drücke FTB. Das Programmbild blendet über alle Ebenen auf Schwarz, der Programm-Ton blendet mit aus.', target: 'atem-ftb', advance: 'click' },
    { text: 'Die FTB-Taste blinkt rot, solange Schwarz aktiv ist; im Multiview steht „FTB“ am PROGRAM-Fenster.', target: 'atem-mv-program', advance: 'next' },
    { text: 'Drücke FTB nochmal: Bild und Ton blenden wieder auf.', target: 'atem-ftb', advance: 'click' }
  ]
};
