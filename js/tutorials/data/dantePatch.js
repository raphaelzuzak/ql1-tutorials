/**
 * Tutorial: Dante-Eingänge patchen.
 * Quellen: QL Owner's Manual S. 35 "Patching the input port" (I/O DEVICE →
 * DANTE PATCH → DANTE INPUT PATCH → AUTO SETUP → OK → schließen) und
 * Rückseite (Dante PRIMARY/SECONDARY).
 */
// UNSICHER: Darstellung der I/O-Gerätliste und PORT SELECT vereinfacht;
// Beispielgerät Rio3224-D.
export default {
  id: 'dante-patch',
  title: 'Dante-Patch',
  summary: 'Rückseite verkabeln, Dante-Eingänge per AUTO SETUP, Kanal patchen.',
  params: { channel: 1 },
  featured: true,
  steps: [
    { text: 'Rückseite: Verbinde Dante PRIMARY mit dem Switch bzw. der Stagebox (z. B. Rio). Dann "Weiter".', target: 'rear-dante-primary', advance: 'next', screen: null },
    { text: 'SECONDARY ist für ein redundantes zweites Netz (optional). Dann "Weiter".', target: 'rear-dante-secondary', advance: 'next' },
    { text: 'Vorderseite: Tippe im Touchscreen auf I/O DEVICE.', target: 'screen-io-device', advance: 'click' },
    { text: 'Das I/O-Gerät erscheint in der Liste (grün = verbunden). Dann "Weiter".', target: 'io-device-1', advance: 'next', screen: 'io-device' },
    { text: 'Wähle den Reiter DANTE PATCH.', target: 'io-tab-dante-patch', advance: 'click' },
    { text: 'Drücke DANTE INPUT PATCH.', target: 'io-dante-input-patch', advance: 'click', screen: 'io-device-dante-patch' },
    { text: 'Drücke AUTO SETUP: Die Eingänge des Geräts werden automatisch DANTE 1, 2, … zugewiesen.', target: 'io-auto-setup', advance: 'click', screen: 'dante-input-patch' },
    { text: 'Bestätige mit OK.', target: 'dialog-ok', advance: 'click', screen: 'confirm', screenParams: { dialogText: 'AUTO SETUP?' } },
    { text: 'Schließe das Fenster (CLOSE).', target: 'io-close', advance: 'click', screen: 'dante-input-patch' },
    { text: 'Jetzt den Kanal patchen: [SEL] auf Kanal {channel} drücken.', target: 'strip-sel', advance: 'click', screen: null, selectChannel: true },
    { text: 'GAIN-Regler drücken → GAIN/PATCH öffnet sich.', target: 'sc-gain', advance: 'click' },
    { text: 'Tippe auf INPUT PATCH.', target: 'gainpatch-patch', advance: 'click', screen: 'gain-patch' },
    { text: 'Wähle im Reiter DANTE den Port DANTE {channel}.', target: 'patch-dante-port', advance: 'click', screen: 'port-select' },
    { text: 'Mit CLOSE schließen.', target: 'patch-close', advance: 'click' },
    { text: 'Kanal {channel} hört jetzt auf DANTE {channel}. Fertig!', target: 'gainpatch-patch', advance: 'next', screen: 'gain-patch', screenParams: { patched: true } }
  ]
};
