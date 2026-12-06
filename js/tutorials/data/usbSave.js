/**
 * Tutorial: Show auf USB-Stick speichern.
 * Quelle: QL Owner's Manual S. 44: USB-Stick einstecken → SETUP → SAVE/LOAD →
 * SAVE → SAVE SELECT (Daten, Name) → SAVE.
 */
export default {
  id: 'usb-save',
  title: 'Show auf USB speichern',
  summary: 'Alle Einstellungen als Datei auf einem USB-Stick sichern.',
  params: {},
  steps: [
    { text: 'Stecke einen USB-Stick in den USB-Anschluss rechts neben dem Touchscreen. Dann "Weiter".', target: 'usb-port', advance: 'next', screen: null },
    { text: 'Tippe im Touchscreen auf SETUP.', target: 'screen-setup', advance: 'click' },
    { text: 'Drücke SAVE/LOAD.', target: 'setup-save-load', advance: 'click', screen: 'setup' },
    { text: 'Drücke SAVE.', target: 'saveload-save', advance: 'click', screen: 'save-load' },
    { text: 'Wähle die Daten (ALL = alles) und gib einen Dateinamen ein. Dann "Weiter".', target: 'savesel-name', advance: 'next', screen: 'save-select' },
    { text: 'Drücke SAVE.', target: 'savesel-save', advance: 'click' },
    { text: 'Gespeichert! Stick erst abziehen, wenn die Anzeige fertig ist.', advance: 'next', screen: 'save-load' }
  ]
};
