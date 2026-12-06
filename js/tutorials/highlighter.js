/**
 * tutorials/highlighter.js – Markiert ein Bedienelement mit einem
 * pulsierenden Overlay-Rahmen.
 *
 * Das Overlay liegt als <div> im skalierten Bezugsrahmen der Ansicht
 * ([data-tut-root], z. B. .ql1-console) und wird in DESIGN-Pixeln positioniert:
 * Position und Größe des Zielelements werden gemessen und durch den aktuellen
 * Skalierfaktor geteilt. Dadurch ist das Ergebnis unabhängig von Skalierung,
 * Zoom und Scrollen. Pro Ziel lässt es sich in targets.js nachjustieren
 * (offset, padding, size, rect – siehe dort).
 *
 * Das Zielelement bekommt zusätzlich data-tut-target="true" (für Tests und
 * die Klick-Weiterschaltung).
 */
import { HIGHLIGHT } from './config.js';

/**
 * Berechnet die Rahmenfläche aus Elementmaß und Feinabstimmung.
 * Reine Funktion (testbar). Alle Werte in Design-Pixeln.
 * @param {{x: number, y: number, width: number, height: number}} box  gemessenes Element
 * @param {import('./targets.js').HighlightTuning} [tuning]
 */
export function computeBox(box, tuning = {}) {
  if (tuning.rect) return { ...tuning.rect };
  let { x, y, width, height } = box;
  if (tuning.size) {
    const nextWidth = tuning.size.width ?? width;
    const nextHeight = tuning.size.height ?? height;
    x += (width - nextWidth) / 2;
    y += (height - nextHeight) / 2;
    width = nextWidth;
    height = nextHeight;
  }
  const padding = tuning.padding ?? HIGHLIGHT.paddingPx;
  x -= padding;
  y -= padding;
  width += padding * 2;
  height += padding * 2;
  if (tuning.offset) {
    x += tuning.offset.x ?? 0;
    y += tuning.offset.y ?? 0;
  }
  return { x, y, width, height };
}

export function createHighlighter(root = document) {
  const style = document.documentElement.style;
  style.setProperty('--tut-highlight-color', HIGHLIGHT.color);
  style.setProperty('--tut-highlight-width', `${HIGHLIGHT.outlineWidthScreenPx}px`);
  style.setProperty('--tut-highlight-radius', `${HIGHLIGHT.radiusScreenPx}px`);
  style.setProperty('--tut-highlight-glow', `${HIGHLIGHT.glowScreenPx}px`);
  style.setProperty('--tut-highlight-pulse', `${HIGHLIGHT.pulseMs}ms`);

  /** @type {HTMLElement|null} */
  let current = null;
  /** @type {HTMLElement|null} */
  let overlay = null;

  function clear() {
    current?.removeAttribute('data-tut-target');
    overlay?.remove();
    current = null;
    overlay = null;
  }

  /**
   * @param {{ control: string, highlight?: import('./targets.js').HighlightTuning }|null} target
   * @returns {HTMLElement|null} das markierte Element
   */
  function highlight(target) {
    clear();
    if (!target) return null;
    const node = root.querySelector(`[data-control="${CSS.escape(target.control)}"]`);
    if (!node) {
      console.warn(`Highlight-Ziel nicht gefunden: ${target.control}`);
      return null;
    }
    const frame = node.closest('[data-tut-root]');
    if (!frame) {
      console.warn(`Kein Bezugsrahmen [data-tut-root] für: ${target.control}`);
      return null;
    }
    // Skalierfaktor aus dem tatsächlichen Layout (robust gegenüber der Berechnung).
    const frameRect = frame.getBoundingClientRect();
    const scale = frameRect.width / frame.offsetWidth;
    const rect = node.getBoundingClientRect();
    const box = computeBox({
      x: (rect.left - frameRect.left) / scale,
      y: (rect.top - frameRect.top) / scale,
      width: rect.width / scale,
      height: rect.height / scale
    }, target.highlight);

    overlay = document.createElement('div');
    overlay.className = HIGHLIGHT.overlayClass;
    overlay.dataset.tutFor = target.control;
    overlay.style.left = `${box.x}px`;
    overlay.style.top = `${box.y}px`;
    overlay.style.width = `${box.width}px`;
    overlay.style.height = `${box.height}px`;
    frame.append(overlay);

    node.setAttribute('data-tut-target', 'true');
    current = node;
    return node;
  }

  return { highlight, clear, current: () => current };
}
