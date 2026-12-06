/**
 * zoomZone.js – Rot blinkende „Zoom-Zone“ um ein Tutorial-Ziel.
 *
 * Statt automatisch zu zoomen, umrandet ein Schritt den Bereich, der beim
 * Hineinzoomen sichtbar würde. Erst ein Klick/Tipp in diese Zone zoomt hinein
 * (js/layout.js). Die Zone liegt wie der Highlight-Rahmen als Overlay im
 * skalierten Bezugsrahmen [data-tut-root] und wird in DESIGN-Pixeln
 * positioniert; sie folgt deshalb Skalierung, Zoom und Scrollen.
 *
 * Zustände: aktiv (sichtbar, Tipp zoomt) ↔ ruhend (gezoomt, ausgeblendet).
 * Alle Werte stehen in ZOOM_GUIDE.zone (js/config.js).
 */
import { ZOOM_GUIDE } from './config.js';

/**
 * Rechteck der Zone (Design-Pixel): Sichtfläche nach dem Zoom, mittig um das
 * Ziel, in den Rahmen geschoben. Reine Funktion (testbar).
 * @param {{ cx: number, cy: number }} center       Zielmitte (Design-Pixel)
 * @param {{ width: number, height: number }} view  sichtbare Fläche nach dem Zoom (Design-Pixel)
 * @param {{ width: number, height: number }} frame Größe des Bezugsrahmens (Design-Pixel)
 */
export function computeZoneRect(center, view, frame) {
  const axis = (c, size, max) => {
    const length = Math.min(size, max);
    const start = Math.min(Math.max(c - length / 2, 0), max - length);
    return [start, length];
  };
  const [x, width] = axis(center.cx, view.width, frame.width);
  const [y, height] = axis(center.cy, view.height, frame.height);
  return { x, y, width, height };
}

export function createZoomZone() {
  const cfg = ZOOM_GUIDE.zone;
  const style = document.documentElement.style;
  style.setProperty('--zoom-zone-color', cfg.color);
  style.setProperty('--zoom-zone-width', `${cfg.outlineWidthScreenPx}px`);
  style.setProperty('--zoom-zone-radius', `${cfg.radiusScreenPx}px`);
  style.setProperty('--zoom-zone-blink', `${cfg.blinkMs}ms`);
  style.setProperty('--zoom-zone-blink-min', String(cfg.blinkMinOpacity));
  style.setProperty('--zoom-zone-fill', `${cfg.fillOpacity * 100}%`);
  style.setProperty('--zoom-zone-label-size', `${cfg.labelFontScreenPx}px`);

  /** @type {{ overlay: HTMLElement, node: HTMLElement, zoom: number }|null} */
  let zone = null;

  function clear() {
    zone?.overlay.remove();
    zone = null;
  }

  /**
   * @param {HTMLElement} node   markiertes Bedienelement
   * @param {number} zoom        Zoomwert, der beim Tippen gesetzt wird
   * @param {{ width: number, height: number }} viewPx  sichtbare Fläche nach dem Zoom (Bildschirm-Pixel)
   * @param {number} factorAfter Gesamtfaktor nach dem Zoom
   */
  function show(node, zoom, viewPx, factorAfter) {
    clear();
    const frame = node.closest('[data-tut-root]');
    if (!frame) return null;
    const frameRect = frame.getBoundingClientRect();
    const scale = frameRect.width / frame.offsetWidth;
    const rect = node.getBoundingClientRect();
    const box = computeZoneRect(
      { cx: (rect.left + rect.width / 2 - frameRect.left) / scale, cy: (rect.top + rect.height / 2 - frameRect.top) / scale },
      { width: viewPx.width / factorAfter, height: viewPx.height / factorAfter },
      { width: frame.offsetWidth, height: frame.offsetHeight }
    );
    const overlay = document.createElement('div');
    overlay.className = cfg.overlayClass;
    overlay.setAttribute('aria-hidden', 'true');
    overlay.style.left = `${box.x}px`;
    overlay.style.top = `${box.y}px`;
    overlay.style.width = `${box.width}px`;
    overlay.style.height = `${box.height}px`;
    const label = document.createElement('span');
    label.className = `${cfg.overlayClass}__label`;
    label.textContent = cfg.label;
    overlay.append(label);
    frame.append(overlay);
    zone = { overlay, node, zoom };
    return zone;
  }

  /** Ein-/ausblenden ohne die Zone zu vergessen (gezoomt = ruhend). */
  function setArmed(armed) {
    zone?.overlay.classList.toggle('is-resting', !armed);
  }

  const isArmed = () => Boolean(zone && !zone.overlay.classList.contains('is-resting') && zone.overlay.isConnected);

  /** Liegt der Bildschirmpunkt in der aktiven, sichtbaren Zone? */
  function hit(x, y) {
    if (!isArmed()) return false;
    const r = zone.overlay.getBoundingClientRect();
    return r.width > 0 && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
  }

  return { show, clear, setArmed, isArmed, hit, current: () => zone };
}
