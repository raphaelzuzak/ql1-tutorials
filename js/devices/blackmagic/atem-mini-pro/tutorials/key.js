/**
 * Tutorial ATEM Mini Pro: Upstream Key (KEY) ein- und ausschalten.
 * Quelle: ATEM Mini Manual, „Using the Upstream Keyer“: Der Key legt Grafik
 * oder Bild per Chroma-/Luma-/Linear-Key über das Programmbild; am Bedienfeld
 * wird er mit „key on / off“ ein- bzw. ausgeschaltet. Einrichten: ATEM Software Control.
 */
export default {
  id: 'atem-key',
  title: 'Upstream Key ein/aus (Titel einblenden)',
  summary: 'Den vorbereiteten Key (z. B. Titel/Grafik) über das Programmbild legen und wieder wegnehmen.',
  params: {},
  steps: [
    { text: 'Der Upstream Key legt eine Grafik (z. B. einen Titel aus PowerPoint, Hintergrund grün = transparent) über das Programmbild. Quelle und Key-Art stellst du vorher einmalig in ATEM Software Control ein. Hier ist ein Titel vorbereitet.', target: 'atem-mv-program', advance: 'next', screen: null },
    { text: 'Drücke ON im Bereich KEY. Der Titel erscheint über dem Programmbild.', target: 'atem-key-on', advance: 'click' },
    { text: 'Im PROGRAM-Fenster siehst du die Grafik über dem Bild. Der Key ist jetzt live.', target: 'atem-mv-program', advance: 'next' },
    { text: 'Drücke OFF im Bereich KEY, um die Grafik wieder wegzunehmen.', target: 'atem-key-off', advance: 'click' }
  ]
};
