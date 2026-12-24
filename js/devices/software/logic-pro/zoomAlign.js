/**
 * logic-pro/zoomAlign.js – Nur Logic Pro: Nach dem Vergrößern mit „+“ bzw. „−“
 * der Zoom-Leiste bleibt der linke Rand des Fensters (Inspector) sichtbar.
 *
 * Hintergrund: „+“ vergrößert um die Mitte des sichtbaren Bereichs. Auf dem
 * Handy ist die Logic-Fläche danach breiter als der Bildschirm und der
 * Inspector links abgeschnitten. Hier wird nach der Zoom-Fahrt so weit nach
 * links gescrollt, dass der linke Rand wieder im Bild ist – aber nur, wenn
 * das markierte Tutorial-Ziel dabei sichtbar bleibt.
 *
 * Unverändert bleiben: Zonen-Tipp, Pinch, Wischen, Gesamtansicht und alle
 * anderen Geräte (der Listener greift nur, solange Logic Pro aktiv ist).
 */

export const ZOOM_ALIGN = {
  /** Wartezeit (ms) nach dem Klick auf +/−, bis die Zoom-Fahrt (stepAnimationMs 350) sicher beendet ist. */
  settleMs: 650,
  /** Toleranz (px), ab der der linke Rand als abgeschnitten gilt. */
  tolerancePx: 1
};

export function initLogicZoomAlign(appRoot) {
  const active = () => document.body.dataset.device === 'logic-pro' && appRoot.isConnected;
  const container = () => appRoot.closest('.view-container');

  function align() {
    if (!active()) return;
    const box = container();
    if (!box) return;
    const app = appRoot.getBoundingClientRect();
    const view = box.getBoundingClientRect();
    const style = getComputedStyle(box);
    const padLeft = parseFloat(style.paddingLeft) || 0;
    const wanted = view.left + padLeft;
    if (app.left >= wanted - ZOOM_ALIGN.tolerancePx) return;
    if (app.width <= box.clientWidth - padLeft) return;
    const shift = wanted - app.left; // so viele Pixel muss der Inhalt nach rechts
    const target = [...document.querySelectorAll('.tut-overlay')].find((o) => !o.hidden && o.getBoundingClientRect().width > 0);
    if (target) {
      const t = target.getBoundingClientRect();
      if (t.right + shift > view.right - ZOOM_ALIGN.tolerancePx) return; // Ziel würde rechts hinauswandern
    }
    box.scrollLeft = Math.max(0, box.scrollLeft - shift);
  }

  document.addEventListener('click', (event) => {
    const button = event.target.closest?.('.zoom-bar__btn');
    if (!button || !active()) return;
    const label = button.getAttribute('aria-label');
    if (label !== 'Vergrößern' && label !== 'Verkleinern') return;
    setTimeout(align, ZOOM_ALIGN.settleMs);
  }, true);
}
