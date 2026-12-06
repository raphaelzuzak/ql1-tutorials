/**
 * overviewButton.js – Knopf „Gesamtansicht“, der nichts Wichtiges verdeckt.
 *
 * Er sitzt standardmäßig unten rechts im sichtbaren Bereich der Pult-Fläche
 * (über der Zoom-Leiste, die dort sitzt) und weicht aus: Er wählt die erste Ecke/Kante aus
 * ZOOM_GUIDE.overviewButton.positions, deren Rechteck das markierte Ziel
 * (plus Abstand) und die Zoom-Leiste nicht überlappt. Passt keine, wird der
 * Knopf kompakt (nur Symbol); passt auch das nicht, gewinnt die Position mit
 * der kleinsten Überdeckung. Neu berechnet bei Zoom, Scrollen, Größenänderung.
 */
import { ZOOM_GUIDE } from './config.js';
import { el } from './dom.js';

/** @typedef {{ left: number, top: number, right: number, bottom: number }} Box */

export const overlapArea = (a, b) =>
  Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left)) * Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));

export const grow = (box, by) => ({ left: box.left - by, top: box.top - by, right: box.right + by, bottom: box.bottom + by });

/** Rechteck einer benannten Position (z. B. 'bottom-right') in `bounds`. Reine Funktion. */
export function placeAt(position, size, bounds, margin) {
  const [vertical, horizontal] = position.split('-');
  const left = horizontal === 'left' ? bounds.left + margin
    : horizontal === 'right' ? bounds.right - margin - size.width
      : (bounds.left + bounds.right - size.width) / 2;
  const top = vertical === 'top' ? bounds.top + margin : bounds.bottom - margin - size.height;
  return { left, top, right: left + size.width, bottom: top + size.height };
}

/**
 * Wählt die erste Position ohne Überlappung. Reine Funktion (testbar).
 * @param {Object} o
 * @param {string[]} o.positions
 * @param {{ width: number, height: number }[]} o.sizes  Größen, vom größten (voll) zum kleinsten (kompakt)
 * @param {Box} o.bounds     sichtbarer Bereich
 * @param {Box[]} o.avoid    freizuhaltende Rechtecke (Ziel + Abstand, Zoom-Leiste)
 * @param {number} o.margin
 * @param {Box} [o.shelf]    Zoom-Leiste: untere Positionen, die sie berühren, rücken darüber
 * @returns {{ box: Box, sizeIndex: number, overlap: number }}
 */
export function choosePlacement({ positions, sizes, bounds, avoid, margin, shelf }) {
  let best = null;
  for (let sizeIndex = 0; sizeIndex < sizes.length; sizeIndex++) {
    for (const position of positions) {
      let box = placeAt(position, sizes[sizeIndex], bounds, margin);
      if (shelf && position.startsWith('bottom') && overlapArea(box, shelf) > 0) {
        const height = box.bottom - box.top;
        box = { ...box, top: shelf.top - height, bottom: shelf.top };
        if (box.top < bounds.top + margin) continue; // passt nicht über die Leiste
      }
      const overlap = avoid.reduce((sum, other) => sum + overlapArea(box, other), 0);
      if (overlap === 0) return { box, sizeIndex, overlap };
      if (!best || overlap < best.overlap) best = { box, sizeIndex, overlap };
    }
  }
  return best;
}

/**
 * @param {Object} options
 * @param {HTMLElement} options.stage
 * @param {() => HTMLElement} options.getContainer   aktiver, scrollender Bereich
 * @param {() => HTMLElement|null} options.getTarget markiertes Ziel (oder null)
 * @param {HTMLElement} options.zoomBar
 * @param {() => void} options.onClick
 */
export function createOverviewButton({ stage, getContainer, getTarget, zoomBar, onClick }) {
  const cfg = ZOOM_GUIDE.overviewButton;
  const button = el('button', 'zoom-overview', cfg.label);
  button.type = 'button';
  button.hidden = true;
  button.setAttribute('aria-label', 'Zurück zur Gesamtansicht');
  button.title = 'Gesamtansicht';
  button.addEventListener('click', onClick);
  stage.append(button);

  const toBox = (rect) => ({ left: rect.left, top: rect.top, right: rect.right, bottom: rect.bottom });
  let sizes = null;

  /** Maße (voll, kompakt) einmal messen. */
  function measure() {
    const wasHidden = button.hidden;
    button.hidden = false;
    const read = (label) => {
      button.textContent = label;
      button.classList.toggle('is-compact', label === cfg.compactLabel);
      const r = button.getBoundingClientRect();
      return { width: r.width, height: r.height };
    };
    sizes = [read(cfg.label), read(cfg.compactLabel)];
    button.hidden = wasHidden;
    return sizes;
  }

  function update() {
    if (button.hidden) return;
    sizes ??= measure();
    const container = getContainer();
    const stageRect = stage.getBoundingClientRect();
    // Sichtbarer Bereich der Pult-Fläche (ohne Scrollleisten).
    const view = container.getBoundingClientRect();
    const bounds = { left: view.left, top: view.top, right: view.left + container.clientWidth, bottom: view.top + container.clientHeight };
    const shelf = grow(toBox(zoomBar.getBoundingClientRect()), cfg.zoomBarGapPx);
    const avoid = [shelf];
    const target = getTarget();
    if (target?.isConnected) {
      const rect = target.getBoundingClientRect();
      if (rect.width > 0) avoid.push(grow(toBox(rect), cfg.targetClearancePx));
    }
    const { box, sizeIndex } = choosePlacement({ positions: cfg.positions, sizes, bounds, avoid, margin: cfg.marginPx, shelf });
    const compact = sizeIndex === 1;
    const label = compact ? cfg.compactLabel : cfg.label;
    if (button.textContent !== label) button.textContent = label;
    button.classList.toggle('is-compact', compact);
    button.style.left = `${box.left - stageRect.left}px`;
    button.style.top = `${box.top - stageRect.top}px`;
    button.dataset.placement = `${Math.round(box.left - bounds.left)},${Math.round(box.top - bounds.top)}`;
  }

  let queued = false;
  const schedule = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; update(); });
  };

  return {
    button,
    /** Knopf ein-/ausblenden (sichtbar, wenn gezoomt) und neu platzieren. */
    setVisible(visible) {
      button.hidden = !visible;
      if (visible) update();
    },
    update,
    schedule
  };
}
