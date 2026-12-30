/**
 * Tutorial V-8HD: Endbild mit OUTPUT FADE zu Schwarz (oder Weiß) ausblenden.
 * Quelle: Reference Manual, Panel Descriptions 1 (OUTPUT FADE) und
 * „Applying a Fade to the Output Video (Output Fade)“.
 */
export default {
  id: 'v8hd-output-fade',
  title: 'Bild ausblenden (OUTPUT FADE)',
  summary: 'Das Endbild mit dem OUTPUT-FADE-Regler zu Schwarz ausblenden und wieder einblenden.',
  params: {},
  steps: [
    { text: 'Der Regler OUTPUT FADE oben links blendet das komplette Endbild aus. Drehe ihn nach links (BLACK) – das Bild wird schwarz.', target: 'v8hd-output-fade', advance: 'next', screen: null },
    { text: 'PGM im Monitor wird dunkel. Die Anzeige am OUTPUT-FADE-Regler blinkt während des Ausblendens und leuchtet, wenn es ganz ausgeblendet ist. Nach rechts (WHITE) würde zu Weiß ausgeblendet.', target: 'v8hd-mv-pgm', advance: 'next' },
    { text: 'Zum Einblenden drehst du den Regler zurück in die Mitte.', target: 'v8hd-output-fade', advance: 'next' }
  ]
};
