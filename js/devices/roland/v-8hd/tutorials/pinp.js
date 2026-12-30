/**
 * Tutorial V-8HD: Bild-im-Bild (PinP 1) einblenden.
 * Quelle: Reference Manual, Panel Descriptions 5 (PinP 1), 7 (MODE), 8 (AUX / PinP SOURCE / MEMORY).
 */
export default {
  id: 'v8hd-pinp',
  title: 'Bild-im-Bild einblenden (PinP)',
  summary: 'Quelle für PinP 1 wählen, Position einstellen, in PVW prüfen und live schalten.',
  params: { input: 5, pinp: 1 },
  steps: [
    { text: 'Drücke MODE, bis die LED „PinP1 SOURCE“ leuchtet. Die Tasten 1–8 darüber wählen dann die Quelle für das Bildfenster.', target: 'v8hd-mode', advance: 'click', screen: null },
    { text: 'Wähle mit Taste {input} die Quelle für das Fenster (z. B. Laptop oder zweite Kamera).', target: 'v8hd-src', advance: 'click' },
    { text: 'Mit POSITION H und POSITION V verschiebst du das Fenster (drehen). Drückst du den jeweiligen Regler beim Drehen, ändert POSITION H die Größe des Fensters und POSITION V den Zoom des Bildes darin.', target: 'v8hd-pinp-h', advance: 'next' },
    { text: 'Drücke PVW: Das Fenster erscheint nur im PVW-Bild – so prüfst du es, bevor das Publikum es sieht.', target: 'v8hd-pinp-pvw', advance: 'click' },
    { text: 'Drücke ON: Das Bildfenster liegt jetzt live im Program-Bild (Taste leuchtet rot).', target: 'v8hd-pinp-on', advance: 'click' },
    { text: 'Kontrolle im Monitor: PGM zeigt das Fenster. Zum Ausblenden ON erneut drücken.', target: 'v8hd-mv-pgm', advance: 'next' }
  ]
};
