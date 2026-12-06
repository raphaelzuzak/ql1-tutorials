/**
 * pinchZoom.js – Zwei-Finger-Zoom (Pinch) und Verschieben auf der Pult-Fläche.
 *
 * Nur bei genau zwei Fingern wird eingegriffen (preventDefault auf touchmove);
 * ein Finger bleibt beim Browser: Tippen auf Bedienelemente und Wischen zum
 * Scrollen funktionieren unverändert. Der Chat liegt außerhalb und ist nicht
 * betroffen. Der Punkt unter der Fingermitte bleibt beim Zoomen unter der
 * Fingermitte (Bewegen beider Finger verschiebt also auch).
 * Am Desktop zoomt Strg/⌘ + Mausrad (bzw. Trackpad-Pinch) um den Mauszeiger.
 * Werte: ZOOM_GUIDE.pinch (js/config.js).
 */
import { ZOOM_GUIDE } from './config.js';

/**
 * @param {Object} options
 * @param {HTMLElement} options.stage
 * @param {{ activeContainer: () => HTMLElement }} options.views
 * @param {() => number} options.getZoom
 * @param {(value: number) => void} options.setZoom  skaliert synchron neu (onZoomChange)
 */
export function initPinchZoom({ stage, views, getZoom, setZoom }) {
  const cfg = ZOOM_GUIDE.pinch;
  if (!cfg.enabled) return;
  /** @type {{ distance: number, zoom: number, u: number, v: number, frame: HTMLElement }|null} */
  let pinch = null;

  const frameOf = () => views.activeContainer()?.querySelector('[data-tut-root]');
  const geometry = (touches) => {
    const [a, b] = [touches[0], touches[1]];
    return {
      distance: Math.max(cfg.minFingerDistancePx, Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY)),
      x: (a.clientX + b.clientX) / 2,
      y: (a.clientY + b.clientY) / 2
    };
  };

  stage.addEventListener('touchstart', (event) => {
    if (event.touches.length !== 2) return;
    const container = views.activeContainer();
    const frame = frameOf();
    if (!container?.contains(event.target) || !frame) return;
    const g = geometry(event.touches);
    const rect = frame.getBoundingClientRect();
    // Ankerpunkt als Anteil der Rahmengröße (unabhängig vom Faktor).
    pinch = { distance: g.distance, zoom: getZoom(), u: (g.x - rect.left) / rect.width, v: (g.y - rect.top) / rect.height, frame };
    stage.classList.add('is-pinching');
  }, { passive: true });

  stage.addEventListener('touchmove', (event) => {
    if (!pinch || event.touches.length !== 2) return;
    event.preventDefault();
    const g = geometry(event.touches);
    setZoom(Math.min(cfg.maxZoom, Math.max(cfg.minZoom, pinch.zoom * (g.distance / pinch.distance))));
    const rect = pinch.frame.getBoundingClientRect();
    views.activeContainer().scrollBy(rect.left + pinch.u * rect.width - g.x, rect.top + pinch.v * rect.height - g.y);
  }, { passive: false });

  const end = (event) => {
    if (pinch && event.touches.length < 2) {
      pinch = null;
      stage.classList.remove('is-pinching');
    }
  };
  stage.addEventListener('touchend', end, { passive: true });
  stage.addEventListener('touchcancel', end, { passive: true });

  // Desktop: Strg/⌘ + Mausrad bzw. Trackpad-Pinch; der Punkt unter dem
  // Mauszeiger bleibt stehen. Ohne Strg/⌘ scrollt das Rad normal.
  if (cfg.wheel) {
    stage.addEventListener('wheel', (event) => {
      const container = views.activeContainer();
      const frame = frameOf();
      if (!(event.ctrlKey || event.metaKey) || !container?.contains(event.target) || !frame) return;
      event.preventDefault();
      const before = frame.getBoundingClientRect();
      const u = (event.clientX - before.left) / before.width;
      const v = (event.clientY - before.top) / before.height;
      setZoom(Math.min(cfg.maxZoom, Math.max(cfg.minZoom, getZoom() * Math.exp(-event.deltaY * cfg.wheelSensitivity))));
      const after = frame.getBoundingClientRect();
      container.scrollBy(after.left + u * after.width - event.clientX, after.top + v * after.height - event.clientY);
    }, { passive: false });
  }
}
