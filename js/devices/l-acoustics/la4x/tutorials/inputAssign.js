/**
 * Tutorial LA4X: Eingang zuordnen (PRESET PARAMETERS › INPUT SELECTION).
 * Quelle: LA4X owner's manual (EN) v16.1, S. 32 (Ausgang/Eingang xx_y),
 * S. 40–41 (PRESET PARAMETERS, Procedure).
 *
 * Beispiel: 011:K2 70, OUT3 (MF_A) soll Eingang B erhalten.
 * // ANNAHME: Beispielwahl OUT3 ← IN B.
 */
import { step } from '../../../software/shared/components.js';

const K2 = { power: 'on', preset: 11 };

export default {
  id: 'la4x-input',
  title: 'Eingang zuordnen',
  summary: 'Einem Ausgang einen Eingang zuordnen (PRESET PARAMETERS › INPUT SELECTION), z. B. OUT3 auf IN B.',
  params: {},
  steps: [
    step('Ausgangslage: Preset 011:K2 70, alle Ausgänge hängen an Eingang A (LF_A, MF_A, HF_A). Drücke den Encoder, um das Hauptmenü zu öffnen.', 'la4x-encoder', null, { view: { ...K2 } }),
    step('Drehe den Encoder nach rechts, bis PRESET PARAMETERS oben steht (nach STORE PRESET und DELETE PRESET).', 'la4x-enc-right', null, { view: { ...K2, screen: 'menu', menu: 'load-user' } }),
    step('Öffne PRESET PARAMETERS mit OK.', 'la4x-ok', null, { view: { ...K2, screen: 'menu', menu: 'preset-params' } }),
    step('Zuerst erscheint GAIN (dB). Drehe den Encoder nach rechts bis INPUT SELECTION.', 'la4x-enc-right', null, { view: { ...K2, screen: 'preset-params', param: 'gain' } }),
    step('Unten steht die Eingangsauswahl je Ausgang: A A A A. Halte die OUT3-Taste gedrückt, um OUT3 auszuwählen. (In der Simulation bleibt die Auswahl nach dem Halten bestehen, bis du OUT3 erneut antippst.)', 'la4x-out-3', null, { view: { ...K2, screen: 'preset-params', param: 'input-selection' } }),
    step('Halte OUT3 weiter und drehe den Encoder, bis bei OUT3 B steht. Möglich sind A, B, A+, A−, C, D, C+, C− und X (Summe aller Eingänge).', 'la4x-enc-right', null, { view: { ...K2, screen: 'preset-params', param: 'input-selection', heldOut: 3 } }),
    step('Lass die OUT3-Taste los (Simulation: OUT3 erneut antippen). Die Änderung wirkt sofort.', 'la4x-out-3', null, { view: { ...K2, screen: 'preset-params', param: 'input-selection', heldOut: 3, inputs: ['A', 'A', 'B', 'A'] } }),
    step('Drücke ESC, bis der Hauptbildschirm erscheint. OUT3 zeigt jetzt MF_B.', 'la4x-esc', null, { view: { ...K2, screen: 'preset-params', param: 'input-selection', inputs: ['A', 'A', 'B', 'A'] } }),
    step('Fertig: OUT3 erhält Eingang B. Änderungen an Preset-Parametern werden nicht automatisch gespeichert; zum Sichern STORE PRESET verwenden.', 'la4x-display', null, { view: { ...K2, inputs: ['A', 'A', 'B', 'A'] } }, { advance: 'next' })
  ]
};
