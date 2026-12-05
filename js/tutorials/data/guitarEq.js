/**
 * Tutorial: Gitarre klingt zu höhenlastig → wärmer/bassiger per EQ.
 * Bedienweg laut QL Owner's Manual S. 13 (Selected Channel: EQ-Bandtasten
 * und Regler Q/FREQUENCY/GAIN) und S. 36 (EQ im SELECTED CHANNEL VIEW).
 * Schritt-Schema: siehe data/automixer.js.
 */
// ANNAHME: Die dB-/Hz-Werte sind übliche Startwerte für eine E-/A-Gitarre,
// keine Herstellerangabe. Immer mit dem Gehör prüfen.
export default {
  id: 'guitar-eq',
  title: 'Gitarre wärmer (EQ)',
  summary: 'Höhen absenken, Bässe anheben – mit HIGH- und LOW-Band.',
  params: { channel: 2 },
  steps: [
    { text: 'Drücke [SEL] auf Kanal {channel}, damit der Kanal im Touchscreen und in der Selected Channel section erscheint.', target: 'strip-sel', advance: 'click', screen: null, selectChannel: true },
    { text: 'Tippe im Touchscreen auf das EQ-Feld. Das Fenster HPF/EQ öffnet sich.', target: 'screen-eq', advance: 'click' },
    { text: 'Drücke die EQ-Bandtaste [HIGH].', target: 'sc-eq-high', advance: 'click', screen: 'eq-window' },
    { text: 'Drehe EQ GAIN nach links auf etwa −4 dB. Mit FREQUENCY kannst du den Bereich um 5–8 kHz treffen. Dann "Weiter".', target: 'sc-eq-gain', advance: 'next' },
    { text: 'Drücke die EQ-Bandtaste [LOW].', target: 'sc-eq-low', advance: 'click', screen: 'eq-window', screenParams: { high: -4 } },
    { text: 'Drehe EQ GAIN nach rechts auf etwa +3 dB (Bereich ca. 100–200 Hz). Dann "Weiter".', target: 'sc-eq-gain', advance: 'next' },
    { text: 'Prüfe den HPF: Steht er zu hoch (über ca. 100 Hz), fehlt Bass. Bei Bedarf mit HPF FREQUENCY tiefer stellen. Fertig!', target: 'sc-hpf', advance: 'next', screen: 'eq-window', screenParams: { high: -4, low: 3 } }
  ]
};
