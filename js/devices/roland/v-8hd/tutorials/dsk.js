/**
 * Tutorial V-8HD: Titel / Logo mit dem Downstream Keyer (DSK) einblenden.
 * Quelle: Reference Manual, Panel Descriptions 4 (DSK: LEVEL, GAIN, PVW, ON).
 */
export default {
  id: 'v8hd-dsk',
  title: 'Titel einblenden (DSK)',
  summary: 'Titel in PVW prüfen, Stanzung mit LEVEL/GAIN einstellen und mit ON live schalten.',
  params: {},
  steps: [
    { text: 'Drücke im Bereich DSK die Taste PVW: Der Titel erscheint zuerst nur im PVW-Bild.', target: 'v8hd-dsk-pvw', advance: 'click', screen: null },
    { text: 'Mit LEVEL stellst du ein, ab welcher Helligkeit der Hintergrund des Titels verschwindet (drehen, bis nur noch Schrift/Logo sichtbar ist).', target: 'v8hd-dsk-level', advance: 'next' },
    { text: 'GAIN macht die Kante weicher oder härter. Für gut lesbare Schrift eher niedrig lassen.', target: 'v8hd-dsk-gain', advance: 'next' },
    { text: 'Drücke ON: Der Titel liegt jetzt live über dem Program-Bild – auch bei jedem Quellwechsel.', target: 'v8hd-dsk-on', advance: 'click' },
    { text: 'Kontrolle: PGM zeigt den Titel. Zum Ausblenden drückst du ON gleich noch einmal.', target: 'v8hd-mv-pgm', advance: 'next' },
    { text: 'Drücke ON erneut, um den Titel wieder auszublenden.', target: 'v8hd-dsk-on', advance: 'click' }
  ]
};
