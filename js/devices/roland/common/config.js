/**
 * roland/common/config.js – Gemeinsame Konstanten der Roland-Videomischer
 * (V-1HD, V-8HD, VR-120HD): Bedienverhalten von Drehreglern, Fadern und
 * Menüs sowie das Stylesheet. Positionen und Größen stehen ausschließlich in
 * der config.js des jeweiligen Geräts (js/devices/roland/<gerät>/config.js).
 */

/** Stylesheet der Roland-Geräte (zusätzlich zu css/av-devices.css, wird zur Laufzeit geladen). */
export const ROLAND_STYLESHEET = 'css/roland-devices.css';

/** Drehregler (Poti oder Endlos-Encoder wie VALUE). */
export const KNOB = {
  /** Zeigerwinkel bei Wert 0 bzw. 1 (Grad, 0 = 12 Uhr). */
  minAngleDeg: -135,
  maxAngleDeg: 135,
  /** Wertänderung (Anteil 0..1) pro gezogenem Designpixel. */
  valuePerPixel: 0.005,
  /** Wertänderung pro Pfeiltaste. */
  keyboardStep: 0.05,
  /** Ab so vielen Designpixeln Bewegung gilt ein Zug als Drehen (sonst als Drücken/Tippen). */
  dragThresholdPx: 4,
  /** Endlos-Encoder: gezogene Designpixel pro Rastschritt. */
  stepPx: 18,
  /** Endlos-Encoder: sichtbare Drehung des Zeigers pro Rastschritt (Grad). */
  degPerStep: 15
};

/** Fader (Audiofader, Video-/A/B-Fader). */
export const FADER = {
  /** Wertänderung pro Pfeiltaste (Anteil 0..1). */
  keyboardStep: 0.05,
  /** Ab so vielen Designpixeln Bewegung gilt ein Zug als Schieben (sonst als Antippen). */
  dragThresholdPx: 4
};

/** Video-Fader: Loslassen jenseits dieses Anteils des Weges schließt den Übergang ab, sonst zurück. */
export const VIDEO_FADER = { completeFraction: 0.5 };

/** Umrechnung Übergangszeit (s) → ms. */
export const MS_PER_SECOND = 1000;

/** Sekundentakt für Stream-/Aufnahmezeit (ms). */
export const CLOCK_TICK_MS = 1000;
