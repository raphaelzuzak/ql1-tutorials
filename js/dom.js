/**
 * dom.js – Kleine Helfer zum Erzeugen und Positionieren von Elementen.
 * Keine Abhängigkeiten, keine Layoutwerte (die stehen in config.js).
 */

const SVG_NS = 'http://www.w3.org/2000/svg';

/**
 * Erzeugt ein HTML-Element.
 * @param {string} tag
 * @param {string} [className]
 * @param {string} [text]
 */
export function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

/**
 * Erzeugt ein SVG-Element mit Attributen.
 * @param {string} tag
 * @param {Record<string, string|number>} [attrs]
 */
export function svg(tag, attrs = {}) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, String(value));
  return node;
}

/**
 * Positioniert ein Element absolut im Konsolen-Koordinatensystem.
 * Breite/Höhe sind optional.
 */
export function place(node, x, y, width, height) {
  node.style.position = 'absolute';
  node.style.left = `${x}px`;
  node.style.top = `${y}px`;
  if (width !== undefined) node.style.width = `${width}px`;
  if (height !== undefined) node.style.height = `${height}px`;
  return node;
}

/** Positioniert ein Element zentriert um (cx, cy). */
export function placeCentered(node, cx, cy, width, height) {
  return place(node, cx - width / 2, cy - height / 2, width, height);
}

/** Begrenzt einen Wert auf [min, max]. */
export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

/**
 * Generische Zieh-Logik für Pointer (Maus, Touch, Stift).
 * Ruft onMove(event, startEvent) während des Ziehens auf.
 */
export function onDrag(node, { onStart, onMove, onEnd } = {}) {
  node.addEventListener('pointerdown', (startEvent) => {
    startEvent.preventDefault();
    node.setPointerCapture(startEvent.pointerId);
    onStart?.(startEvent);
    const move = (event) => onMove?.(event, startEvent);
    const end = (event) => {
      node.removeEventListener('pointermove', move);
      node.removeEventListener('pointerup', end);
      node.removeEventListener('pointercancel', end);
      onEnd?.(event);
    };
    node.addEventListener('pointermove', move);
    node.addEventListener('pointerup', end);
    node.addEventListener('pointercancel', end);
  });
}
