/**
 * Tutorial VR-120HD: Endbild mit OUTPUT FADE aus- und einblenden.
 * Quelle: Reference Manual, Panel Descriptions 16 ([OUTPUT FADE]).
 */
export default {
  id: 'vr120-output-fade',
  title: 'Bild ausblenden (OUTPUT FADE)',
  summary: 'Das Endbild mit OUTPUT FADE zu Schwarz ausblenden und wieder einblenden.',
  params: {},
  steps: [
    { text: 'Drücke OUTPUT FADE: Das Endbild (Stream, Aufnahme, Ausgänge) blendet zu Schwarz aus, die Taste leuchtet rot.', target: 'vr120-output-fade', advance: 'click', screen: null },
    { text: 'Im Touchscreen ist PGM schwarz.', target: 'vr120-mv-pgm', advance: 'next' },
    { text: 'Drücke OUTPUT FADE erneut, um wieder einzublenden.', target: 'vr120-output-fade', advance: 'click' }
  ]
};
