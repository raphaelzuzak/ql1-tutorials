/**
 * Tutorial V-1HD: Ausgangsbild mit OUTPUT FADE aus- und einblenden.
 * Quelle: Owner's Manual „Applying a Fade to the Main Output Video (Output Fade)“.
 */
export default {
  id: 'v1hd-output-fade',
  title: 'Bild ausblenden (OUTPUT FADE)',
  summary: 'Das Ausgangsbild mit dem OUTPUT-FADE-Regler zu Schwarz ausblenden und wieder einblenden.',
  params: {},
  steps: [
    { text: 'Drehe OUTPUT FADE oben links nach links (BLACK): Das Ausgangsbild blendet zu Schwarz aus.', target: 'v1hd-output-fade', advance: 'next', screen: null },
    { text: 'Der OUTPUT-Monitor wird schwarz. Nach rechts (WHITE) würde zu Weiß ausgeblendet.', target: 'v1hd-mv-pgm', advance: 'next' },
    { text: 'Zum Einblenden den Regler zurück in die Mitte drehen.', target: 'v1hd-output-fade', advance: 'next' }
  ]
};
