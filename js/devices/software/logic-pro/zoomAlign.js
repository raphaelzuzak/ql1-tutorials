/**
 * logic-pro/zoomAlign.js – Nur Logic Pro, nur gestapeltes Layout (Handy):
 * Nach dem Vergrößern bleibt der linke Rand des Fensters (Inspector) sichtbar.
 *
 * Hintergrund: „+“ vergrößert um die Mitte des sichtbaren Bereichs, der
 * Zonen-Tipp zentriert die Zoom-Zone, Pinch zoomt um die Fingermitte. Auf dem
 * Handy ist die Logic-Fläche danach breiter als der Bildschirm und der
 * Inspector links abgeschnitten.
 *
 * „+“/„−“: Klick auf die Zoom-Leiste. Zonen-Tipp: touchstart/mousedown,
 * während die Zone aktiv ist, danach pointerup/touchend. Pinch: zweiter
 * Finger, dann Ende der Zwei-Finger-Geste. Nach der Zoom-Fahrt (Zonen-Zoom
 * 1100 ms) wird so weit nach links gescrollt, dass der linke Rand wieder im
 * Bild ist. Reicht das nicht, ohne das markierte Tutorial-Ziel rechts
 * hinauszuschieben, wird nur so weit geschoben, wie das Ziel sichtbar bleibt
 * (teilweiser Ausgleich statt gar keinem).
 *
 * Nicht ausgelöst wird der Ausgleich durch Scrollen/Wischen mit einem Finger.
 * Desktop und Tablet (breites Layout) bleiben unverändert,
 * ebenso alle anderen Geräte.
 */

export const ZOOM_ALIGN = {
  /** Wartezeit (ms) nach dem Klick auf +/−, bis die Zoom-Fahrt (stepAnimationMs 350) sicher beendet ist. */
  settleMs: 650,
  /** Wartezeit (ms) nach einem Zonen-Tipp (Zonen-Fahrt 1100 ms + Pinch-Ausgleich). */
  gestureSettleMs: 1300,
  /** Toleranz (px), ab der der linke Rand als abgeschnitten gilt. */
  tolerancePx: 1,
  /** Abstand (px) zwischen markiertem Ziel und rechtem Bildrand, der frei bleibt. */
  targetGapPx: 4,
  /** Wartezeit (ms) nach Pinch-Ende (Ausgleich settleMs 220 ms). */
  pinchSettleMs: 900,
  /** Bewegung (px), bis zu der ein Zonen-Tipp noch als Tipp gilt (wie ZOOM_GUIDE.zone.tapSlopPx). */
  tapSlopPx: 10
};

export function initLogicZoomAlign(appRoot) {
  const active = () => document.body.dataset.device === 'logic-pro' && appRoot.isConnected;
  /** Nur Handy (gestapeltes Layout, Chat unten). */
  const phone = () => document.body.dataset.layout === 'stacked';
  const container = () => appRoot.closest('.view-container');

  /**
   * @param {boolean} partial  true: so weit wie möglich schieben, ohne das Ziel zu verdecken
   */
  function align(partial = false) {
    if (!active() || !phone()) return;
    const box = container();
    if (!box) return;
    const app = appRoot.getBoundingClientRect();
    const view = box.getBoundingClientRect();
    const style = getComputedStyle(box);
    const padLeft = parseFloat(style.paddingLeft) || 0;
    const wanted = view.left + padLeft;
    if (app.left >= wanted - ZOOM_ALIGN.tolerancePx) return;
    if (app.width <= box.clientWidth - padLeft) return;
    let shift = wanted - app.left; // so viele Pixel muss der Inhalt nach rechts
    const target = [...document.querySelectorAll('.tut-overlay')].find((o) => !o.hidden && o.getBoundingClientRect().width > 0);
    if (target) {
      const t = target.getBoundingClientRect();
      const room = view.right - ZOOM_ALIGN.targetGapPx - t.right; // so weit darf geschoben werden
      if (t.right + shift > view.right - ZOOM_ALIGN.tolerancePx) {
        if (!partial || room <= ZOOM_ALIGN.tolerancePx) return; // Ziel würde rechts hinauswandern
        shift = Math.min(shift, room);
      }
    }
    box.scrollLeft = Math.max(0, box.scrollLeft - shift);
  }

  document.addEventListener('click', (event) => {
    const button = event.target.closest?.('.zoom-bar__btn');
    if (!button || !active()) return;
    const label = button.getAttribute('aria-label');
    if (label !== 'Vergrößern' && label !== 'Verkleinern') return;
    setTimeout(() => align(true), ZOOM_ALIGN.settleMs);
  }, true);

  // Zonen-Tipp / Pinch: erkannt über die Eingabe (die Logic-Fläche behält ihre
  // Layoutgröße, der Zoom wirkt über Transform/Skalierung – ResizeObserver sieht ihn nicht).
  let timer = null;
  const later = (ms) => {
    if (!active() || !phone()) return;
    clearTimeout(timer);
    timer = setTimeout(() => align(true), ms);
  };
  // pointerdown erreicht in der Zone keine Listener (die Zoom-Steuerung fängt es
  // beim Tipp in die Zone ab). touchstart bzw. mousedown kommen aber an.
  let zoneTap = null;
  const zoneArmed = () => {
    const zone = document.querySelector('.zoom-zone');
    return Boolean(zone && !zone.classList.contains('is-resting'));
  };
  const noteStart = (target, x, y) => {
    zoneTap = null;
    if (!active() || !phone() || !zoneArmed()) return;
    const box = container();
    if (!box || !(target instanceof Node) || !box.contains(target)) return;
    zoneTap = { x, y };
  };
  document.addEventListener('touchstart', (event) => {
    if (event.touches.length !== 1) { zoneTap = null; return; }
    const t = event.touches[0];
    noteStart(event.target, t.clientX, t.clientY);
  }, { capture: true, passive: true });
  document.addEventListener('mousedown', (event) => noteStart(event.target, event.clientX, event.clientY), true);
  const noteEnd = (x, y) => {
    const tap = zoneTap;
    zoneTap = null;
    if (!tap) return;
    if (Number.isFinite(x) && Math.hypot(x - tap.x, y - tap.y) > ZOOM_ALIGN.tapSlopPx) return;
    later(ZOOM_ALIGN.gestureSettleMs);
  };
  document.addEventListener('pointerup', (event) => noteEnd(event.clientX, event.clientY), false);
  document.addEventListener('touchend', (event) => {
    const t = event.changedTouches[0];
    if (t) noteEnd(t.clientX, t.clientY); else noteEnd(NaN, NaN);
  }, { capture: true, passive: true });
  window.addEventListener('pointercancel', () => { zoneTap = null; }, true);

  let pinching = false;
  window.addEventListener('touchstart', (event) => { if (event.touches.length >= 2) pinching = true; }, { capture: true, passive: true });
  const pinchEnd = (event) => {
    if (!pinching || event.touches.length >= 2) return;
    pinching = false;
    later(ZOOM_ALIGN.pinchSettleMs);
  };
  window.addEventListener('touchend', pinchEnd, { capture: true, passive: true });
  window.addEventListener('touchcancel', pinchEnd, { capture: true, passive: true });
}
