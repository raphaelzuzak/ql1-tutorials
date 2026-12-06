/**
 * av/config.js – Gemeinsame Konstanten der AV-Geräte (Videoregie, Beamer,
 * Monitor): Bedienverhalten von Tasten, Drehringen und Schiebern sowie das
 * Stylesheet. Positionen und Größen stehen in der config.js des jeweiligen
 * Geräts (js/devices/<hersteller>/<gerät>/config.js).
 */

/** Stylesheet der AV-Geräte; wird wie css/devices.css zur Laufzeit geladen. */
export const AV_STYLESHEET = 'css/av-devices.css';

/** Kurzes Aufleuchten nach einem Tastendruck (ms). */
export const KEY_FLASH_MS = 180;

/** Drehring (Fokus, Zoom): Ziehen nach oben/unten bzw. links/rechts dreht. */
export const RING_BEHAVIOR = {
  /** Wertänderung (Anteil 0..1) pro gezogenem Designpixel. */
  valuePerPixel: 0.006,
  /** Wertänderung pro Pfeiltaste. */
  keyboardStep: 0.05,
  /** Sichtbare Verschiebung der Riffelung (px) pro voller Wertspanne. */
  ridgeTravelPx: 60
};

/** Schieber (z. B. H-Keystone am Beamer). */
export const SLIDER_BEHAVIOR = {
  /** Wertänderung pro Pfeiltaste (Anteil −1..1). */
  keyboardStep: 0.1
};
