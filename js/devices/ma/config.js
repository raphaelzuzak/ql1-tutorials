/**
 * ma/config.js – Gemeinsame Konstanten der MA-Lighting-Pulte.
 *
 * Die Bausteine (Taste, Fader, Encoder …) kommen aus
 * js/devices/chamsys/components.js und sind herstellerneutral; deren
 * Bedienverhalten steht in js/devices/chamsys/config.js. Hier nur, was für
 * MA zusätzlich gebraucht wird.
 */

/** Befehlszeile (grandMA3-Syntax): Eingabeaufforderung und Zeichen. */
export const COMMAND_LINE = {
  /** Text vor der Eingabe, wie in der grandMA3-Befehlszeile ("User name[Fixture]>"). */
  prompt: 'admin[Fixture]>',
  /** Markierung für eine ausgeführte Eingabe (nach Please). */
  executedMark: ' ✓',
  /** Anzahl Einträge im Befehlsverlauf (linker Command Screen). */
  historyLength: 6
};
