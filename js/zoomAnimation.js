/**
 * zoomAnimation.js – Mathematik und Zeitsteuerung der Zoom-Fahrt.
 *
 * Eine Ansicht ist {f, x, y}: Gesamtfaktor f (Design-Pixel → Bildschirm-Pixel)
 * und Bildschirmposition (x, y) der oberen linken Ecke des Bezugsrahmens.
 * Die Fahrt von einer Ansicht zur anderen läuft ausschließlich über diese
 * drei Werte (siehe js/zoomCamera.js, die sie als EINE Transform ausgibt).
 *
 * Weg: Zwei Ansichten mit verschiedenem Faktor haben genau einen Inhalts-
 * punkt, der auf dem Bildschirm stehen bleibt (Fixpunkt). Gezoomt wird um
 * ihn herum, der Faktor geometrisch (gleiche Wahrnehmungsgeschwindigkeit).
 * Jeder Inhaltspunkt – auch das Ziel – bewegt sich so auf einer Geraden und
 * ohne Richtungswechsel; Zoom und Verschieben können sich nie „bekämpfen“.
 * Bei (fast) gleichem Faktor wird linear verschoben.
 */

/** Benannte Easing-Kurven (t, Ergebnis jeweils 0…1). */
export const EASINGS = {
  linear: (t) => t,
  easeInOutCubic: (t) => (t < 0.5 ? 4 * t * t * t : 1 - ((-2 * t + 2) ** 3) / 2),
  easeInOutQuad: (t) => (t < 0.5 ? 2 * t * t : 1 - ((-2 * t + 2) ** 2) / 2),
  easeOutCubic: (t) => 1 - (1 - t) ** 3
};

/** Unterhalb dieses relativen Faktorunterschieds gilt die Fahrt als reines Verschieben. */
const SAME_FACTOR_EPSILON = 1e-4;

/**
 * @typedef {{ f: number, x: number, y: number }} View
 * Ansicht zum Fortschritt e (0…1) der Fahrt `from` → `to`. Reine Funktion.
 * @param {View} from
 * @param {View} to
 * @param {number} e  bereits eased
 * @returns {View}
 */
export function poseAt(from, to, e) {
  const f = from.f * (to.f / from.f) ** e;
  const df = from.f - to.f;
  if (Math.abs(df) < SAME_FACTOR_EPSILON * from.f) {
    return { f, x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e };
  }
  // Fixpunkt q (Design-Pixel): from.x + q·from.f = to.x + q·to.f.
  const qx = (to.x - from.x) / df;
  const qy = (to.y - from.y) / df;
  return { f, x: from.x + qx * (from.f - f), y: from.y + qy * (from.f - f) };
}

/** Unterscheiden sich zwei Ansichten sichtbar? (Pixeltoleranz für die Lage, relativ für den Faktor) */
export function viewsDiffer(a, b, tolerancePx) {
  return Math.abs(a.x - b.x) > tolerancePx || Math.abs(a.y - b.y) > tolerancePx || Math.abs(a.f / b.f - 1) > SAME_FACTOR_EPSILON;
}

/**
 * Zeitsteuerung: ruft `onFrame(e)` pro Animationsframe mit eased Fortschritt.
 * Der erste Frame zeigt noch den Startzustand (e = 0): keine Sprünge.
 * @returns {{ run: Function, cancel: () => void, isRunning: () => boolean }}
 */
export function createTween() {
  let frame = 0;
  let running = false;

  const cancel = () => {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    running = false;
  };

  /**
   * @param {{ durationMs: number, easing: string, onFrame: (e: number) => void, onDone?: () => void }} options
   */
  function run({ durationMs, easing, onFrame, onDone }) {
    cancel();
    const ease = EASINGS[easing] ?? EASINGS.easeInOutCubic;
    running = true;
    let start = null;
    const tick = (now) => {
      start ??= now;
      const t = Math.min(1, Math.max(0, (now - start) / durationMs));
      onFrame(ease(t));
      if (t < 1) frame = requestAnimationFrame(tick);
      else { frame = 0; running = false; onDone?.(); }
    };
    frame = requestAnimationFrame(tick);
  }

  return { run, cancel, isRunning: () => running };
}
