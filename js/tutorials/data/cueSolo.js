/**
 * Tutorial: Vorhören mit CUE.
 * Quelle: QL Owner's Manual S. 12 ([CUE]-Taste je Kanal) und S. 20 (METER-Feld).
 */
// UNSICHER: CUE-Modus (MIX CUE/LAST CUE) ist in der Simulation nicht abgebildet.
export default {
  id: 'cue-solo',
  title: 'Vorhören (CUE)',
  summary: 'Kanal im Kopfhörer vorhören, ohne den Mix zu ändern.',
  params: { channel: 1 },
  steps: [
    { text: 'Drücke [CUE] auf Kanal {channel}. Der Kanal liegt jetzt auf dem Kopfhörer/Monitor-Ausgang.', target: 'strip-cue', advance: 'click', screen: null },
    { text: 'Der CUE-Pegel wird im METER-Feld des Touchscreens angezeigt. Dann "Weiter".', target: 'screen-meter', advance: 'next' },
    { text: 'Der Saal-Mix bleibt unverändert – CUE ist nur zum Abhören. Dann "Weiter".', advance: 'next' },
    { text: 'Drücke [CUE] erneut, um das Vorhören zu beenden. Fertig!', target: 'strip-cue', advance: 'click' }
  ]
};
