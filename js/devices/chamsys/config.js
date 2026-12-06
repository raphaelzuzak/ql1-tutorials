/**
 * chamsys/config.js – Gemeinsame Konstanten der Chamsys-Bausteine
 * (Bedienverhalten von Fadern/Encodern, Tastendruck). Positionen und Größen
 * der Bedienelemente stehen in der config.js des jeweiligen Pults.
 */

/** Fader (Fixture-, Playback-, Grand-Master-, Crossfader). */
export const FADER_BEHAVIOR = {
  /** Schrittweite für Pfeiltasten (Anteil 0..1). */
  keyboardStep: 0.05,
  /** Schrittweite mit gedrückter Umschalttaste bzw. Bild auf/ab. */
  keyboardPageStep: 0.25,
  /** Anzeige in Prozent: Faktor von 0..1 nach 0..100. */
  percentFactor: 100
};

/** Encoder (Drehgeber): Ziehen nach oben/unten dreht. */
export const ENCODER_BEHAVIOR = {
  /** Drehwinkel in Grad pro gezogenem Designpixel. */
  degreesPerPixel: 2,
  /** Drehwinkel pro Pfeiltaste. */
  keyboardDegrees: 15,
  /** Volle Umdrehung. */
  fullTurnDegrees: 360
};

/** Kurzes Aufleuchten nach einem Tastendruck (ms). */
export const KEY_FLASH_MS = 180;
