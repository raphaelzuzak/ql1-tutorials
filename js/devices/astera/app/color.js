/**
 * astera/app/color.js – Farbrechnung der Astera App (reine Funktionen, ohne DOM).
 *
 * HSI-Modell wie im HSI-Editor der App: CCT (Weißanteil), Hue, Saturation,
 * Green/Magenta und Dimming. Die Umrechnung ist eine Anzeige-Näherung, keine
 * Kalibrierung der Leuchten (die echte App nutzt die TruColor-Kalibrierung).
 */
// ANNAHME: CCT → RGB nach der gängigen Näherung (Tanner Helland); Mischung Weiß/Farbton linear in Saturation.
import { BEHAVIOR, GEL_TUNGSTEN_CCT } from './config.js';

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const KELVIN_DIVISOR = 100;
const RGB_MAX = 255;

/** Farbtemperatur (K) → [r, g, b] 0…255. */
export function cctToRgb(kelvin) {
  const t = clamp(kelvin, 1000, 40000) / KELVIN_DIVISOR;
  const red = t <= 66 ? RGB_MAX : 329.698727446 * ((t - 60) ** -0.1332047592);
  const green = t <= 66 ? 99.4708025861 * Math.log(t) - 161.1195681661 : 288.1221695283 * ((t - 60) ** -0.0755148492);
  const blue = t >= 66 ? RGB_MAX : t <= 19 ? 0 : 138.5177312231 * Math.log(t - 10) - 305.0447927307;
  return [red, green, blue].map((v) => clamp(Math.round(v), 0, RGB_MAX));
}

/** HSV (h in °, s/v 0…1) → [r, g, b] 0…255. */
export function hsvToRgb(h, s, v) {
  const hue = ((h % 360) + 360) % 360;
  const c = v * s;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = v - c;
  const [r, g, b] = hue < 60 ? [c, x, 0] : hue < 120 ? [x, c, 0] : hue < 180 ? [0, c, x] : hue < 240 ? [0, x, c] : hue < 300 ? [x, 0, c] : [c, 0, x];
  return [r + m, g + m, b + m].map((n) => Math.round(n * RGB_MAX));
}

/** [r, g, b] 0…255 → { hue, sat (%), val (%) }. */
export function rgbToHsv(r, g, b) {
  const [rn, gn, bn] = [r, g, b].map((n) => n / RGB_MAX);
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  let hue = 0;
  if (d) {
    if (max === rn) hue = ((gn - bn) / d) % 6;
    else if (max === gn) hue = (bn - rn) / d + 2;
    else hue = (rn - gn) / d + 4;
    hue *= 60;
    if (hue < 0) hue += 360;
  }
  return { hue: Math.round(hue), sat: Math.round(max ? (d / max) * 100 : 0), val: Math.round(max * 100) };
}

/**
 * HSI-Farbe → [r, g, b] (volle Helligkeit; Dimming gesondert über `int`, siehe displayRgb).
 * @param {{ hue: number, sat: number, cct: number, green?: number }} color
 */
export function hsiToRgb({ hue, sat, cct, green = 0 }) {
  const white = cctToRgb(cct);
  const tone = hsvToRgb(hue, 1, 1);
  const mix = clamp(sat, 0, 100) / 100;
  const rgb = white.map((w, i) => w * (1 - mix) + tone[i] * mix);
  // Green/Magenta: Grünkanal anheben bzw. absenken.
  rgb[1] *= 1 + clamp(green, -100, 100) / 200;
  return rgb.map((v) => clamp(Math.round(v), 0, RGB_MAX));
}

/**
 * Anzeigefarbe auf dem Bildschirm: Dimming skaliert, ein kleiner Mindestanteil
 * bleibt sichtbar (BEHAVIOR.displayFloor).
 * @param {{ hue: number, sat: number, cct: number, green?: number, off?: boolean }} color
 * @param {number} [intensity]  0…100
 */
export function displayRgb(color, intensity = 100) {
  if (color.off) return [0, 0, 0];
  const floor = BEHAVIOR.displayFloor;
  const level = floor + (1 - floor) * (clamp(intensity, 0, 100) / 100);
  return hsiToRgb(color).map((v) => Math.round(v * level));
}

export const rgbCss = ([r, g, b]) => `rgb(${r}, ${g}, ${b})`;
export const toHex = ([r, g, b]) => `#${[r, g, b].map((n) => clamp(Math.round(n), 0, RGB_MAX).toString(16).padStart(2, '0')).join('').toUpperCase()}`;

/** Hex ("#RRGGBB" oder "RRGGBB") → [r, g, b] oder null. */
export function parseHex(text) {
  const match = /^#?([0-9a-f]{6})$/i.exec(String(text).trim());
  if (!match) return null;
  const n = parseInt(match[1], 16);
  return [(n >> 16) & RGB_MAX, (n >> 8) & RGB_MAX, n & RGB_MAX];
}

/** sRGB → CIE-1931-xy (D65, sRGB-Primärvalenzen). */
export function rgbToXy([r, g, b]) {
  const lin = (c) => { const v = c / RGB_MAX; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
  const [lr, lg, lb] = [r, g, b].map(lin);
  const X = lr * 0.4124 + lg * 0.3576 + lb * 0.1805;
  const Y = lr * 0.2126 + lg * 0.7152 + lb * 0.0722;
  const Z = lr * 0.0193 + lg * 0.1192 + lb * 0.9505;
  const sum = X + Y + Z;
  return sum ? { x: X / sum, y: Y / sum } : { x: 0.3127, y: 0.329 };
}

/** RGB → HSI-Farbe (volle Sättigung/Farbton, Weißanteil von der Vorlage `base`). */
export function rgbToColor(rgb, base) {
  const { hue, sat } = rgbToHsv(...rgb);
  return { hue, sat, cct: base.cct, green: 0 };
}

/** Folienfarbe: bei Wolfram-Lichtquelle zur warmen Weißfarbe hin gemischt. */
export function gelColor(color, base) {
  if (base !== 'tungsten') return { ...color };
  return { ...color, cct: GEL_TUNGSTEN_CCT };
}

/** Position (0…1) eines Werts in [min, max]. */
export const toFraction = (value, { min, max }) => (clamp(value, min, max) - min) / (max - min);
/** Wert zu Position, auf Schrittweite gerundet. */
export function fromFraction(fraction, { min, max, step }) {
  const raw = min + clamp(fraction, 0, 1) * (max - min);
  const decimals = (String(step).split('.')[1] ?? '').length;
  return Number((Math.round(raw / step) * step).toFixed(decimals));
}
export { clamp };
