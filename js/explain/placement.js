/**
 * explain/placement.js – Platzierung des Erklärfensters (reine Funktion).
 *
 * Wählt die erste Seite aus `order`, auf der das Fenster ganz in den
 * sichtbaren Bereich passt; sonst die Seite mit dem meisten Platz. Quer zur
 * Seite wird es am Anker zentriert und in den Bereich geschoben. Der Pfeil
 * zeigt auf die Mitte des Ankers (soweit das Fenster reicht).
 */

/**
 * @typedef {{ left: number, top: number, width: number, height: number }} Box
 * @param {Object} input
 * @param {Box} input.anchor    Anker (Element oder Tippstelle), Bildschirmkoordinaten
 * @param {{ width: number, height: number }} input.size  Größe des Fensters
 * @param {{ width: number, height: number }} input.viewport
 * @param {{ marginPx: number, gapPx: number, arrowEdgePx: number, order: string[] }} input.options
 * @returns {{ left: number, top: number, side: string, arrowOffset: number }}
 *   arrowOffset: Abstand des Pfeils von der Fensterkante (links bzw. oben) in px
 */
export function placePopover({ anchor, size, viewport, options }) {
  const { marginPx, gapPx, arrowEdgePx, order } = options;
  const minLeft = marginPx;
  const minTop = marginPx;
  const maxLeft = Math.max(minLeft, viewport.width - size.width - marginPx);
  const maxTop = Math.max(minTop, viewport.height - size.height - marginPx);
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const centerX = anchor.left + anchor.width / 2;
  const centerY = anchor.top + anchor.height / 2;

  const candidate = (side) => {
    switch (side) {
      case 'top': return { left: centerX - size.width / 2, top: anchor.top - gapPx - size.height, room: anchor.top - gapPx - marginPx - size.height };
      case 'bottom': return { left: centerX - size.width / 2, top: anchor.top + anchor.height + gapPx, room: viewport.height - marginPx - (anchor.top + anchor.height + gapPx) - size.height };
      case 'left': return { left: anchor.left - gapPx - size.width, top: centerY - size.height / 2, room: anchor.left - gapPx - marginPx - size.width };
      default: return { left: anchor.left + anchor.width + gapPx, top: centerY - size.height / 2, room: viewport.width - marginPx - (anchor.left + anchor.width + gapPx) - size.width };
    }
  };

  const candidates = order.map((side) => ({ side, ...candidate(side) }));
  // Ohne Platz auf irgendeiner Seite: die mit dem größten Rest (am wenigsten negativ).
  const chosen = candidates.find((item) => item.room >= 0) ?? candidates.reduce((best, item) => (item.room > best.room ? item : best));
  const vertical = chosen.side === 'top' || chosen.side === 'bottom';
  const left = clamp(chosen.left, minLeft, maxLeft);
  const top = clamp(chosen.top, minTop, maxTop);
  const arrowOffset = vertical
    ? clamp(centerX - left, arrowEdgePx, Math.max(arrowEdgePx, size.width - arrowEdgePx))
    : clamp(centerY - top, arrowEdgePx, Math.max(arrowEdgePx, size.height - arrowEdgePx));
  return { left, top, side: chosen.side, arrowOffset };
}
