/**
 * Tutorial: Automixer – Kurzfassung (ein Kanal).
 * Quelle: QL Owner's Manual, Quick Guide S. 38 "Using Automixer" (verkürzt).
 * Für alle Details (INPUT PATCH, Pegel, WEIGHT) siehe automixer.js.
 */
export default {
  id: 'automixer-quick',
  title: 'Automixer – Kurzfassung',
  summary: 'Automixer ins GEQ-Rack und einen Kanal einschleifen (8 Schritte).',
  params: { channel: 1 },
  steps: [
    { text: 'Drücke auf dem Touchscreen auf RACK.', target: 'screen-rack', advance: 'click', screen: null },
    { text: 'Reiter GEQ wählen.', target: 'rack-tab-geq', advance: 'click', screen: 'virtual-rack-geq' },
    { text: 'MOUNT von GEQ RACK 1 drücken.', target: 'rack-mount-1', advance: 'click' },
    { text: '"8ch Automixer" wählen.', target: 'mounter-automixer-8ch', advance: 'click', screen: 'rack-mounter' },
    // ANNAHME: Bestätigung mit OK (wie in automixer.js).
    { text: 'Mit OK bestätigen.', target: 'mounter-ok', advance: 'click' },
    { text: 'Drücke [SEL] auf Kanal {channel} (dein Mikrofon).', target: 'strip-sel', advance: 'click', screen: null, selectChannel: true },
    { text: 'Tippe im Touchscreen auf das INSERT-Feld.', target: 'screen-insert', advance: 'click' },
    // UNSICHER: Feldname im Fenster INSERT/DIRECT OUT wie in automixer.js angenommen.
    { text: 'Feld ganz rechts (Automixer, POST FADER) drücken. Für weitere Mikrofone [SEL] → INSERT wiederholen. Fertig!', target: 'insert-automixer', advance: 'click', screen: 'insert-1ch' }
  ]
};
