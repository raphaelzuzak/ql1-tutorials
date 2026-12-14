/**
 * Tutorial VR-120HD: Bild-im-Bild mit PinP & KEY.
 * Quelle: Reference Manual, Panel Descriptions 20 (PinP & KEY 1–4: SETUP, PVW, PGM).
 */
export default {
  id: 'vr120-pinp',
  title: 'Bild-im-Bild einblenden (PinP & KEY)',
  summary: 'Quelle im Touchscreen wählen, mit PVW prüfen und mit PGM live schalten.',
  params: { pinp: 1, input: 5 },
  steps: [
    { text: 'Drücke bei PinP & KEY {pinp} die Taste SETUP: Die Einstellungen erscheinen im Touchscreen.', target: 'vr120-pinp-setup', advance: 'click', screen: null },
    { text: 'Tippe die Quelle {input} für das Bildfenster an. Position und Größe stellst du ebenfalls hier ein.', target: 'vr120-touch-pinp-source', advance: 'click', screen: 'pinp-setup' },
    { text: 'Drücke PVW: Das Fenster erscheint zuerst nur im Preview.', target: 'vr120-pinp-pvw', advance: 'click', screen: null },
    { text: 'Drücke PGM: Das Fenster ist jetzt live im Programmbild.', target: 'vr120-pinp-pgm', advance: 'click' },
    { text: 'Kontrolle im Touchscreen (PGM). Zum Ausblenden PGM erneut drücken.', target: 'vr120-mv-pgm', advance: 'next' }
  ]
};
