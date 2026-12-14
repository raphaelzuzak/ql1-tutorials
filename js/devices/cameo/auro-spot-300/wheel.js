/**
 * cameo/auro-spot-300/wheel.js – Farbrad des AURO SPOT 300 (Werte 0–255 → Farbe).
 * Quelle: DMX-Wertebereiche der Farbradkanäle im Handbuch (Static-Tabelle: Colour).
 * Zwischenbereiche („Split Colour“) und der Lauf (129–255) werden als Weiß gezeigt.
 */
export const COLOUR_WHEEL = [
  { from: 0, to: 5, name: 'Open (Weiß)', color: '#ffffff' },
  { from: 11, to: 15, name: 'Red (Rot)', color: '#ff2a1a' },
  { from: 21, to: 28, name: 'Orange', color: '#ff8a1a' },
  { from: 36, to: 43, name: 'Yellow (Gelb)', color: '#ffe11a' },
  { from: 51, to: 58, name: 'Green (Grün)', color: '#22d84a' },
  { from: 66, to: 73, name: 'Cyan', color: '#1ad8e8' },
  { from: 81, to: 88, name: 'Blue (Blau)', color: '#2a4cff' },
  { from: 96, to: 103, name: 'Lavender', color: '#a58cff' },
  { from: 111, to: 118, name: 'Magenta', color: '#e41ad0' }
];

const SPLIT = { name: 'Split / Lauf', color: '#ffffff' };

/** @param {number} value  Farbradwert 0–255 */
export function hexToWheel(value) {
  return COLOUR_WHEEL.find((slot) => value >= slot.from && value <= slot.to) ?? SPLIT;
}
