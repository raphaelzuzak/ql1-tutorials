/**
 * Tutorial VR-120HD: Aufnahme mit der REC-Taste starten und stoppen.
 * Quelle: Reference Manual, Panel Descriptions 13 ([REC]).
 */
export default {
  id: 'vr120-record',
  title: 'Aufnahme starten (REC)',
  summary: 'USB-Speicher einstecken, mit REC aufnehmen, im Touchscreen prüfen und wieder stoppen.',
  params: {},
  steps: [
    { text: 'Stecke einen USB-Speicher (vorher im VR-120HD formatiert) in den USB-Anschluss.', target: 'vr120-usb-host', advance: 'next', screen: null },
    { text: 'Drücke REC: Die Aufnahme des Programmbilds mit Ton startet, die Taste leuchtet rot.', target: 'vr120-rec', advance: 'click' },
    { text: 'Der Touchscreen zeigt oben rechts „● REC“.', target: 'vr120-touchscreen', advance: 'next' },
    { text: 'Drücke REC erneut, um die Aufnahme zu beenden.', target: 'vr120-rec', advance: 'click' }
  ]
};
