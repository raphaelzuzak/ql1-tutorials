/**
 * fixtures/glow.js – Farbrechnung für die leuchtende Linse (reine Funktionen).
 * Nur eine grobe Vorschau, kein farbechtes Abbild der Leuchte.
 */
const to255 = (value) => Math.round(Math.max(0, Math.min(255, value)));
const toHex = (r, g, b) => `#${[r, g, b].map((v) => to255(v).toString(16).padStart(2, '0')).join('')}`;

/** Hue 0–360, Sättigung 0–1, Wert 0–1 → '#rrggbb'. */
export function hsvToHex(hue, saturation, value = 1) {
  const h = ((hue % 360) + 360) % 360 / 60;
  const c = value * saturation;
  const x = c * (1 - Math.abs((h % 2) - 1));
  const [r, g, b] = [[c, x, 0], [x, c, 0], [0, c, x], [0, x, c], [x, 0, c], [c, 0, x]][Math.floor(h) % 6];
  const m = value - c;
  return toHex((r + m) * 255, (g + m) * 255, (b + m) * 255);
}

/** CMY-Einschub (0 = offen … 1 = voll eingeschwenkt) → Farbe von weißem Licht. */
export function cmyToHex(cyan, magenta, yellow) {
  return toHex((1 - cyan) * 255, (1 - magenta) * 255, (1 - yellow) * 255);
}

/** Farbtemperatur (Kelvin) → ungefähre Lichtfarbe (Näherung nach Tanner Helland). */
export function cctToHex(kelvin) {
  const t = Math.max(1000, Math.min(40000, kelvin)) / 100;
  const r = t <= 66 ? 255 : 329.698727446 * ((t - 60) ** -0.1332047592);
  const g = t <= 66 ? 99.4708025861 * Math.log(t) - 161.1195681661 : 288.1221695283 * ((t - 60) ** -0.0755148492);
  const b = t >= 66 ? 255 : t <= 19 ? 0 : 138.5177312231 * Math.log(t - 10) - 305.0447927307;
  return toHex(r, g, b);
}

export { toHex };
