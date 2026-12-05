/**
 * Tutorial: Octaver-Effekt (HQ.PITCH −12) als Insert auf einen Gitarrenkanal.
 * Quellen: QL Owner's Manual S. 38–40 ("Applying effects",
 * "Setting up INSERT or DIRECT OUT") und Library-Hinweis zu "HQ.Pitch"
 * (nur in Rack 1, 3, 5 oder 7).
 * Schritt-Schema: siehe data/automixer.js.
 */
// UNSICHER: Die QL hat keinen Effekttyp "Octaver"; HQ.PITCH mit −12
// Halbtönen ist die nächstliegende Lösung. Die Insert-Zuweisung (OUT/IN
// auf FX1) ist vereinfacht dargestellt.
export default {
  id: 'guitar-pitch',
  title: 'Gitarre: Octaver (HQ.PITCH)',
  summary: 'Effekt HQ.PITCH auf −12 einstellen und als Insert einschleifen.',
  params: { channel: 2 },
  steps: [
    { text: 'Drücke [SEL] auf Kanal {channel}.', target: 'strip-sel', advance: 'click', screen: null, selectChannel: true },
    { text: 'Drücke auf dem Touchscreen auf RACK.', target: 'screen-rack', advance: 'click' },
    { text: 'Wähle den Reiter EFFECT.', target: 'rack-tab-effect', advance: 'click', screen: 'virtual-rack-geq' },
    { text: 'Drücke den Rack-Container FX 1 (HQ.PITCH geht nur in Rack 1, 3, 5 oder 7).', target: 'fx-container-1', advance: 'click', screen: 'virtual-rack-effect' },
    { text: 'Im Fenster EFFECT EDIT: Drücke das Feld mit dem Effekttyp.', target: 'fx-type', advance: 'click', screen: 'effect-edit' },
    { text: 'Wähle HQ.PITCH.', target: 'fx-type-pitch', advance: 'click', screen: 'effect-type' },
    { text: 'Stelle PITCH auf −12 (eine Oktave tiefer), z. B. mit dem [TOUCH AND TURN]-Regler. Mit MIX regelst du den Anteil. Dann "Weiter".', target: 'fx-pitch-param', advance: 'next', screen: 'effect-edit-pitch' },
    { text: 'Drücke einen beliebigen Regler in der Selected Channel section, um zum SELECTED CHANNEL VIEW zurückzukehren.', target: 'sc-gain', advance: 'click' },
    { text: 'Tippe im Touchscreen auf das Popup-Feld INSERT.', target: 'screen-insert', advance: 'click', screen: null },
    { text: 'Weise INSERT 1 als OUT/IN den Effekt FX 1 zu.', target: 'insert-ins1', advance: 'click', screen: 'insert-1ch' },
    { text: 'Schalte den Insert mit ON ein. Fertig – die Gitarre läuft jetzt durch den Octaver.', target: 'insert-ins1-on', advance: 'click' }
  ]
};
