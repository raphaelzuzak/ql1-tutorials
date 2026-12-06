/**
 * Tutorial: Show vom USB-Stick laden.
 * Quelle: QL Owner's Manual S. 44: SETUP → SAVE/LOAD → Datei wählen → LOAD →
 * LOAD SELECT → LOAD.
 */
// ANNAHME: LOAD SELECT vereinfacht als Bestätigungsdialog dargestellt.
export default {
  id: 'usb-load',
  title: 'Show von USB laden',
  summary: 'Gespeicherte Show-Datei vom USB-Stick laden.',
  params: {},
  steps: [
    { text: 'USB-Stick mit der Show-Datei einstecken. Dann "Weiter".', target: 'usb-port', advance: 'next', screen: null },
    { text: 'Tippe im Touchscreen auf SETUP.', target: 'screen-setup', advance: 'click' },
    { text: 'Drücke SAVE/LOAD.', target: 'setup-save-load', advance: 'click', screen: 'setup' },
    { text: 'Datei antippen (oder mit [TOUCH AND TURN] wählen) und LOAD drücken.', target: 'saveload-load', advance: 'click', screen: 'save-load' },
    { text: 'Mit LOAD bzw. OK bestätigen. Achtung: Die aktuellen Einstellungen werden überschrieben!', target: 'dialog-ok', advance: 'click', screen: 'confirm', screenParams: { dialogText: 'LOAD SHOW_2026.CLF?' } }
  ]
};
