/**
 * tutorials/toneTutorial.js – Baukasten für Klang-Tutorials (EQ-Rezepte).
 *
 * Ein Rezept beschreibt nur die EQ-Bewegungen; die Schritte (SEL, EQ-Fenster,
 * Bandtaste, FREQUENCY, GAIN, Vergleich) entstehen hier einheitlich. Platzhalter
 * {instrument} und {channel} kommen aus params (Chat: "Kick auf Kanal 1 …").
 * Bedienweg: QL Owner's Manual S. 13 (Selected Channel: EQ-Bandtasten,
 * Q/FREQUENCY/GAIN) und S. 36 (EQ im SELECTED CHANNEL VIEW).
 */
// ANNAHME: Frequenz-/dB-Werte sind übliche Startwerte, keine Herstellerangabe.
// Immer mit dem Gehör prüfen.

/** Bandtaste (targets.js) und Parameter-Schlüssel im EQ-Fenster (screens.js) je Band. */
const BANDS = {
  low: { key: 'sc-eq-low', label: 'LOW' },
  lmid: { key: 'sc-eq-low-mid', label: 'LOW-MID' },
  hmid: { key: 'sc-eq-high-mid', label: 'HIGH-MID' },
  high: { key: 'sc-eq-high', label: 'HIGH' }
};

const signed = (db) => `${db > 0 ? '+' : '−'}${Math.abs(db)} dB`;

/**
 * @param {Object} recipe
 * @param {string} recipe.id
 * @param {string} recipe.title
 * @param {string} recipe.summary
 * @param {{ channel: number, instrument: string }} recipe.params  Standard (Chat überschreibt)
 * @param {Array<{ band: 'low'|'lmid'|'hmid'|'high', gain: number, freq: string, why: string }>} recipe.moves
 * @param {string} [recipe.hpf]  Hinweistext zum Hochpass (eigener Schritt)
 * @param {boolean} [recipe.featured]
 */
export function createToneTutorial({ id, title, summary, params, moves, hpf, featured = false }) {
  const steps = [
    { text: 'Drücke [SEL] auf Kanal {channel} ({instrument}), damit der Kanal im Touchscreen und in der Selected Channel section erscheint.', target: 'strip-sel', advance: 'click', screen: null, selectChannel: true },
    { text: 'Tippe im Touchscreen auf das EQ-Feld. Das Fenster HPF/EQ öffnet sich (Feinjustierung und Überblick über alle 4 Bänder).', target: 'screen-eq', advance: 'click' }
  ];
  const gains = {};
  moves.forEach((move) => {
    const band = BANDS[move.band];
    steps.push(
      { text: `Drücke die EQ-Bandtaste [${band.label}].`, target: band.key, advance: 'click', screen: 'eq-window', screenParams: { ...gains, band: move.band } },
      { text: `Drehe FREQUENCY auf etwa ${move.freq}. ${move.why} Dann "Weiter".`, target: 'sc-eq-frequency', advance: 'next' },
      { text: `Drehe GAIN auf etwa ${signed(move.gain)}. Dann "Weiter".`, target: 'sc-eq-gain', advance: 'next' }
    );
    gains[move.band] = move.gain;
  });
  if (hpf) steps.push({ text: `${hpf} Dann "Weiter".`, target: 'sc-hpf', advance: 'next', screen: 'eq-window', screenParams: { ...gains } });
  steps.push({ text: 'Vergleiche: Tippe auf EQ ON, um den EQ kurz aus- und wieder einzuschalten. Klingt {instrument} besser? Fertig!', target: 'eq-window-on', advance: 'next', screen: 'eq-window', screenParams: { ...gains } });
  return { id, title, summary, params, featured, steps };
}
