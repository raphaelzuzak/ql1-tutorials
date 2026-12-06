/**
 * zoomAnimation.js – Weiche Zoom-Fahrt (Skalierung UND Scrollposition) vom
 * aktuellen Blickpunkt des Users zu einem Ziel.
 *
 * Start = tatsächlicher Zustand (Zoomwert + scrollLeft/Top), egal ob der User
 * schon gepincht/gescrollt hat. Zoom wird geometrisch interpoliert (gleiche
 * Wahrnehmungsgeschwindigkeit), das Scrollen linear; beides mit derselben
 * Easing-Kurve. Dauer und Kurve: ZOOM_GUIDE.zone.zoomAnimationMs / zoomEasing.
 */

/** Benannte Easing-Kurven (t, Ergebnis jeweils 0…1). */
export const EASINGS = {
  linear: (t) => t,
  easeInOutCubic: (t) => (t < 0.5 ? 4 * t * t * t : 1 - ((-2 * t + 2) ** 3) / 2),
  easeInOutQuad: (t) => (t < 0.5 ? 2 * t * t : 1 - ((-2 * t + 2) ** 2) / 2),
  easeOutCubic: (t) => 1 - (1 - t) ** 3
};

/**
 * @typedef {{ zoom: number, left: number, top: number }} View
 * @param {Object} options
 * @param {() => HTMLElement} options.getContainer  scrollender Bereich (aktives Gerät)
 * @param {(zoom: number) => void} options.setZoom skaliert synchron neu
 */
export function createZoomAnimator({ getContainer, setZoom }) {
  let frame = 0;
  let running = false;

  const cancel = () => {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    running = false;
  };

  /**
   * @param {View} from
   * @param {View} to
   * @param {{ durationMs: number, easing: string, onFrame?: () => void, onDone?: () => void }} options
   */
  function run(from, to, { durationMs, easing, onFrame, onDone }) {
    cancel();
    const ease = EASINGS[easing] ?? EASINGS.easeInOutCubic;
    const apply = (e) => {
      const container = getContainer();
      setZoom(from.zoom * (to.zoom / from.zoom) ** e);
      container.scrollLeft = from.left + (to.left - from.left) * e;
      container.scrollTop = from.top + (to.top - from.top) * e;
      onFrame?.();
    };
    if (durationMs <= 0) {
      apply(1);
      onDone?.();
      return;
    }
    running = true;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / durationMs);
      apply(ease(t));
      if (t < 1) frame = requestAnimationFrame(tick);
      else { frame = 0; running = false; onDone?.(); }
    };
    // Erster Frame zeigt noch den Startzustand (t = 0): keine Sprünge.
    frame = requestAnimationFrame(tick);
  }

  return { run, cancel, isRunning: () => running };
}
