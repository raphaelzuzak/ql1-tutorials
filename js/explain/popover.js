/**
 * explain/popover.js – Das Erklärfenster selbst (ein einziges Element, wird
 * wiederverwendet). Liegt direkt im <body> (position: fixed, Bildschirm-Pixel):
 * Größe und Schrift bleiben beim Zoomen der Ansicht gleich; die Position wird
 * bei Zoom, Scrollen und Größenänderung nachgeführt (reposition).
 *
 * Verhalten: ein Fenster zugleich, role="dialog" (nicht modal), blockiert keine
 * Eingaben außerhalb seiner Fläche. Platzierung: placement.js.
 */
import { EXPLAIN } from './config.js';
import { placePopover } from './placement.js';
import { el } from '../dom.js';

let idCounter = 0;

export function createPopover() {
  const cfg = EXPLAIN.popover;
  const uid = `explain-${(idCounter += 1)}`;
  const root = el('div', 'explain');
  root.id = uid;
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-labelledby', `${uid}-title`);
  root.setAttribute('aria-describedby', `${uid}-text`);
  root.tabIndex = -1;
  root.hidden = true;
  const title = el('div', 'explain__title');
  title.id = `${uid}-title`;
  const text = el('p', 'explain__text');
  text.id = `${uid}-text`;
  const tip = el('p', 'explain__tip');
  const close = el('button', 'explain__close', '×');
  close.type = 'button';
  close.setAttribute('aria-label', EXPLAIN.labels.close);
  close.title = EXPLAIN.labels.close;
  const arrow = el('span', 'explain__arrow');
  arrow.setAttribute('aria-hidden', 'true');
  root.append(close, title, text, tip, arrow);
  document.body.append(root);

  const style = document.documentElement.style;
  style.setProperty('--explain-max-width', `${cfg.maxWidthPx}px`);
  style.setProperty('--explain-min-width', `${cfg.minWidthPx}px`);
  style.setProperty('--explain-arrow-size', `${cfg.arrowSizePx}px`);
  style.setProperty('--explain-z', String(cfg.zIndex));

  /** @type {{ node: HTMLElement, point: {x:number,y:number}|null }|null} */
  let current = null;
  let restoreFocusTo = null;

  const viewport = () => ({ width: document.documentElement.clientWidth, height: document.documentElement.clientHeight });

  function anchorBox() {
    if (current.point) {
      const half = cfg.pointAnchorSizePx / 2;
      return { left: current.point.x - half, top: current.point.y - half, width: cfg.pointAnchorSizePx, height: cfg.pointAnchorSizePx };
    }
    const rect = current.node.getBoundingClientRect();
    return { left: rect.left, top: rect.top, width: rect.width, height: rect.height };
  }

  /** Position neu berechnen. @returns {boolean} false, wenn der Anker verschwunden ist. */
  function reposition() {
    if (!current) return false;
    if (!current.node.isConnected) return false;
    const anchor = anchorBox();
    if (!current.point && (anchor.width <= 0 || anchor.height <= 0)) return false;
    const vp = viewport();
    root.style.maxWidth = `${Math.min(cfg.maxWidthPx, vp.width - cfg.viewportMarginPx * 2)}px`;
    const size = { width: root.offsetWidth, height: root.offsetHeight };
    const spot = placePopover({
      anchor, size, viewport: vp,
      options: { marginPx: cfg.viewportMarginPx, gapPx: cfg.anchorGapPx, arrowEdgePx: cfg.arrowEdgePx, order: cfg.placementOrder }
    });
    root.style.left = `${Math.round(spot.left)}px`;
    root.style.top = `${Math.round(spot.top)}px`;
    root.dataset.side = spot.side;
    root.style.setProperty('--explain-arrow-offset', `${Math.round(spot.arrowOffset)}px`);
    return true;
  }

  /**
   * @param {Object} options
   * @param {HTMLElement} options.node       Element, auf das sich der Text bezieht
   * @param {{ title?: string, text: string, tip?: string }} options.explanation
   * @param {{x:number,y:number}|null} [options.point]  bei sehr großem Element: Tippstelle
   * @param {boolean} [options.focus]        Fokus ins Fenster (Tastaturbedienung)
   */
  function show({ node, explanation, point = null, focus = false }) {
    hideInternal(false);
    title.textContent = explanation.title ?? '';
    title.hidden = !explanation.title;
    text.textContent = explanation.text;
    tip.textContent = explanation.tip ? `${EXPLAIN.labels.tip}: ${explanation.tip}` : '';
    tip.hidden = !explanation.tip;
    current = { node, point };
    root.hidden = false;
    if (!reposition()) { hideInternal(false); return; }
    node.setAttribute('aria-describedby', [node.getAttribute('aria-describedby'), `${uid}-text`].filter(Boolean).join(' '));
    if (focus) {
      restoreFocusTo = node;
      root.focus({ preventScroll: true });
    }
  }

  function hideInternal(restoreFocus) {
    if (current) {
      const ids = (current.node.getAttribute('aria-describedby') ?? '').split(' ').filter((id) => id && id !== `${uid}-text`);
      if (ids.length) current.node.setAttribute('aria-describedby', ids.join(' '));
      else current.node.removeAttribute('aria-describedby');
    }
    current = null;
    root.hidden = true;
    if (restoreFocus && restoreFocusTo?.isConnected && typeof restoreFocusTo.focus === 'function') restoreFocusTo.focus({ preventScroll: true });
    restoreFocusTo = null;
  }

  const hide = ({ restoreFocus = false } = {}) => hideInternal(restoreFocus);
  close.addEventListener('click', () => hide({ restoreFocus: true }));

  return {
    element: root,
    show,
    hide,
    reposition,
    isOpen: () => current !== null,
    current: () => current,
    contains: (target) => root.contains(target)
  };
}
