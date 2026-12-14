/**
 * pinchZoom.js – Zwei-Finger-Zoom (Pinch) und Verschieben auf der Pult-Fläche.
 *
 * Nur bei genau zwei Fingern wird eingegriffen (preventDefault auf touchmove);
 * ein Finger bleibt beim Browser: Tippen auf Bedienelemente und Wischen zum
 * Scrollen funktionieren unverändert. Der Chat liegt außerhalb und ist nicht
 * betroffen.
 *
 * Während der Geste ändert sich nur eine Transform (js/zoomCamera.js): kein
 * Layout, keine Messung pro Ereignis, höchstens ein Update pro Frame. Der
 * Inhaltspunkt unter der Fingermitte bleibt exakt unter der Fingermitte
 * (Bewegen beider Finger verschiebt also auch) – berechnet aus dem Zustand
 * beim Start, deshalb ohne Abdriften. Beim Loslassen wird das Layout
 * gesetzt und weich in die erreichbare Lage ausgeglichen.
 * Am Desktop zoomt Strg/⌘ + Mausrad (bzw. Trackpad-Pinch) um den Mauszeiger.
 * Werte: ZOOM_GUIDE.pinch / ZOOM_GUIDE.motion (js/config.js).
 */
import { ZOOM_GUIDE } from './config.js';
import { gesturePose } from './zoomCamera.js';

/**
 * @param {Object} options
 * @param {HTMLElement} options.stage
 * @param {{ activeContainer: () => HTMLElement }} options.views
 * @param {ReturnType<import('./zoomCamera.js').createZoomCamera>} options.camera
 */
export function initPinchZoom({ stage, views, camera }) {
  const cfg = ZOOM_GUIDE.pinch;
  if (!cfg.enabled) return;
  /** @type {{ gesture: ReturnType<typeof camera.beginGesture>, view0: object, mid0: {x:number,y:number}, distance: number }|null} */
  let pinch = null;

  const hasFrame = (container) => Boolean(container?.querySelector('[data-tut-root]'));
  const geometry = (touches) => {
    const [a, b] = [touches[0], touches[1]];
    return {
      distance: Math.max(cfg.minFingerDistancePx, Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY)),
      x: (a.clientX + b.clientX) / 2,
      y: (a.clientY + b.clientY) / 2
    };
  };

  stage.addEventListener('touchstart', (event) => {
    if (event.touches.length !== 2 || pinch) return;
    const container = views.activeContainer();
    if (!container?.contains(event.target) || !hasFrame(container)) return;
    const g = geometry(event.touches);
    const gesture = camera.beginGesture();
    pinch = { gesture, view0: gesture.view(), mid0: { x: g.x, y: g.y }, distance: g.distance };
    stage.classList.add('is-pinching');
  }, { passive: true });

  stage.addEventListener('touchmove', (event) => {
    if (!pinch || event.touches.length !== 2) return;
    event.preventDefault();
    const g = geometry(event.touches);
    pinch.gesture.set(gesturePose(pinch.view0, pinch.mid0, g, g.distance / pinch.distance, pinch.gesture.limits()));
  }, { passive: false });

  const end = (event) => {
    if (pinch && event.touches.length < 2) {
      pinch.gesture.end();
      pinch = null;
      stage.classList.remove('is-pinching');
    }
  };
  stage.addEventListener('touchend', end, { passive: true });
  stage.addEventListener('touchcancel', end, { passive: true });

  // Desktop: Strg/⌘ + Mausrad bzw. Trackpad-Pinch; der Punkt unter dem
  // Mauszeiger bleibt stehen. Ohne Strg/⌘ scrollt das Rad normal. Die Geste
  // endet, wenn wheelIdleMs lang kein Ereignis mehr kam.
  if (cfg.wheel) {
    let wheel = null;
    let idleTimer = 0;
    stage.addEventListener('wheel', (event) => {
      const container = views.activeContainer();
      if (!(event.ctrlKey || event.metaKey) || !container?.contains(event.target) || !hasFrame(container)) return;
      event.preventDefault();
      if (pinch) return;
      wheel ??= camera.beginGesture();
      const view = wheel.view();
      const anchor = { x: event.clientX, y: event.clientY };
      wheel.set(gesturePose(view, anchor, anchor, Math.exp(-event.deltaY * cfg.wheelSensitivity), wheel.limits()));
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => { wheel?.end(); wheel = null; }, ZOOM_GUIDE.motion.wheelIdleMs);
    }, { passive: false });
  }
}
