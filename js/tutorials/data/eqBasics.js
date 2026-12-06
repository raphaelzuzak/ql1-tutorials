/**
 * Tutorial: 4-Band-EQ bedienen (PEQ).
 * Quelle: QL Owner's Manual S. 13 (EQ-Bandtasten, Q/FREQUENCY/GAIN) und S. 36
 * ("Using the EQ": SEL → Regler → Feinjustierung im HPF/EQ-Fenster).
 */
// UNSICHER: EQ ON und FLAT als Tasten im HPF/EQ-Fenster vereinfacht dargestellt.
export default {
  id: 'eq-basics',
  title: 'EQ bedienen (4 Bänder)',
  summary: 'Band wählen, Frequenz/Q/Gain drehen, EQ an/aus, Flat.',
  params: { channel: 1 },
  featured: true,
  steps: [
    { text: 'Drücke [SEL] auf Kanal {channel}.', target: 'strip-sel', advance: 'click', screen: null, selectChannel: true },
    { text: 'Tippe im Touchscreen auf das EQ-Feld. Das HPF/EQ-Fenster zeigt alle 4 Bänder und die Kurve.', target: 'screen-eq', advance: 'click' },
    { text: 'EQ ON muss leuchten, sonst wirkt der EQ nicht. Dann "Weiter".', target: 'eq-window-on', advance: 'next', screen: 'eq-window' },
    { text: 'Wähle mit den Bandtasten das Band, z. B. [LOW-MID]. LOW, LOW-MID, HIGH-MID und HIGH lassen sich so einzeln bearbeiten.', target: 'sc-eq-low-mid', advance: 'click' },
    { text: 'FREQUENCY: verschiebt die Mittenfrequenz des Bandes (z. B. 300 Hz). Dann "Weiter".', target: 'sc-eq-frequency', advance: 'next', screen: 'eq-window', screenParams: { band: 'lmid', freqs: { lmid: '300 Hz' } } },
    { text: 'Q: Breite des Bandes. Hoher Q = schmal (gezielt), niedriger Q = breit (musikalisch). Dann "Weiter".', target: 'sc-eq-q', advance: 'next' },
    { text: 'GAIN: anheben oder absenken, z. B. −3 dB. Lieber absenken als anheben. Dann "Weiter".', target: 'sc-eq-gain', advance: 'next' },
    { text: 'Feinjustierung: einen Wert im Fenster antippen und mit [TOUCH AND TURN] drehen. Dann "Weiter".', target: 'touch-and-turn', advance: 'next', screen: 'eq-window', screenParams: { band: 'lmid', lmid: -3, freqs: { lmid: '300 Hz' } } },
    { text: 'FLAT setzt alle Bänder wieder auf 0 dB (Neustart). Dann "Weiter".', target: 'eq-window-flat', advance: 'next' },
    { text: 'Vergleiche mit EQ ON aus/an, ob es besser klingt. Fertig!', target: 'eq-window-on', advance: 'next' }
  ]
};
