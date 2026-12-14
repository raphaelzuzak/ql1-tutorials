/**
 * Tutorial VR-120HD: Kanal auf Preset legen und mit AUTO/CUT live schalten.
 * Quelle: Reference Manual, Panel Descriptions 26 (VIDEO SWITCHER), 27 (CUT/AUTO), 12 (Display).
 */
export default {
  id: 'vr120-switch',
  title: 'Kamera live schalten (Preset + AUTO)',
  summary: 'Kanal mit der VIDEO-SWITCHER-Taste auf Preset legen, im Touchscreen prüfen und mit AUTO oder CUT live schalten.',
  params: { input: 2 },
  steps: [
    { text: 'Rot = live (PGM), grün = als Nächstes (PVW). Drücke unten in VIDEO SWITCHER die Taste {input}: Sie leuchtet grün.', target: 'vr120-xpt', advance: 'click', screen: null },
    { text: 'Im Touchscreen zeigt PVW jetzt Kanal {input}.', target: 'vr120-mv-pvw', advance: 'next' },
    { text: 'Drücke AUTO: Kanal {input} wird mit dem gewählten Übergang (TRANSITION: MIX, WIPE …) live geschaltet. CUT schaltet ohne Übergang.', target: 'vr120-auto', advance: 'click' },
    { text: 'Fertig: PGM zeigt Kanal {input}, die Taste leuchtet rot.', target: 'vr120-mv-pgm', advance: 'next' }
  ]
};
