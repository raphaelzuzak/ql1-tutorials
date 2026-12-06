/**
 * layout.js – Seitenlayout und Zoom-Steuerung.
 *
 *  - Setzt aus LAYOUT.breakpoints die Attribute body[data-layout]
 *    ("wide" = Chat rechts, "stacked" = Chat unten) und body[data-height]
 *    ("short" = niedriger Bildschirm, z. B. Handy quer). Das CSS fragt nur
 *    diese Attribute ab.
 *  - Setzt Maße aus LAYOUT (Chatbreite …) als CSS-Variablen.
 *  - Skaliert die aktive Ansicht neu, wenn sich der Bereich ändert
 *    (Fenstergröße, Chat ein-/ausgeklappt, Drehen des Geräts).
 *  - Zoom-Leiste (+, −, Gesamtansicht, Auto-Zoom) und Zoom auf ein Ziel.
 */
import { LAYOUT } from './config.js';
import { getZoom, setZoom, onZoomChange } from './zoom.js';
import { el } from './dom.js';

/** Breakpoint-Attribute am <body> setzen und bei Änderung aktualisieren. */
export function initLayoutMode() {
  const { stackedMaxWidthPx, shortMaxHeightPx } = LAYOUT.breakpoints;
  const root = document.documentElement.style;
  root.setProperty('--tutorial-panel-width', `${LAYOUT.chat.widthPx}px`);
  root.setProperty('--tut-panel-width-short', `${LAYOUT.chat.widthShortPx}px`);
  root.setProperty('--tut-panel-collapsed-width', `${LAYOUT.chat.collapsedWidthPx}px`);
  root.setProperty('--tutorial-panel-mobile-max-height', `${LAYOUT.chat.stackedMaxHeightFraction * 100}dvh`);

  const stacked = window.matchMedia(`(max-width: ${stackedMaxWidthPx}px)`);
  const short = window.matchMedia(`(max-height: ${shortMaxHeightPx}px)`);
  const apply = () => {
    document.body.dataset.layout = stacked.matches ? 'stacked' : 'wide';
    document.body.dataset.height = short.matches ? 'short' : 'normal';
  };
  stacked.addEventListener('change', apply);
  short.addEventListener('change', apply);
  apply();
}

/**
 * @param {Object} options
 * @param {HTMLElement} options.stage   Bereich um die Ansichten (Zoom-Leiste liegt darin)
 * @param {{ rescale: () => void, activeContainer: () => HTMLElement, scaleInfo: () => ({ fit: number }|null) }} options.views
 */
export function initZoom({ stage, views }) {
  let auto = LAYOUT.zoom.autoDefault;

  const bar = el('div', 'zoom-bar');
  bar.setAttribute('role', 'toolbar');
  bar.setAttribute('aria-label', 'Zoom');
  const button = (label, text, action, extra = '') => {
    const node = el('button', `zoom-bar__btn ${extra}`, text);
    node.type = 'button';
    node.setAttribute('aria-label', label);
    node.title = label;
    node.addEventListener('click', action);
    return node;
  };
  const rescale = () => views.rescale();
  const out = button('Verkleinern', '−', () => { setZoom(getZoom() / LAYOUT.zoom.step); });
  const inn = button('Vergrößern', '+', () => { setZoom(getZoom() * LAYOUT.zoom.step); });
  const overview = button('Gesamtansicht', '⤢', () => overviewNow(), 'zoom-bar__overview');
  const autoBtn = button('Auto-Zoom auf das markierte Element', 'Auto', () => { auto = !auto; refresh(); }, 'zoom-bar__auto');
  const level = el('span', 'zoom-bar__level');
  level.setAttribute('aria-live', 'off');
  bar.append(out, level, inn, overview, autoBtn);
  stage.append(bar);

  function refresh() {
    const zoom = getZoom();
    out.disabled = zoom <= LAYOUT.zoom.min;
    inn.disabled = zoom >= LAYOUT.zoom.max;
    overview.disabled = zoom <= LAYOUT.zoom.min;
    autoBtn.setAttribute('aria-pressed', String(auto));
    autoBtn.classList.toggle('is-on', auto);
    level.textContent = `${Math.round(zoom * 100)} %`;
  }

  function centerOnContent() {
    const container = views.activeContainer();
    container.scrollTo({ left: (container.scrollWidth - container.clientWidth) / 2, top: (container.scrollHeight - container.clientHeight) / 2 });
  }

  function overviewNow() {
    setZoom(LAYOUT.zoom.min);
    rescale();
    centerOnContent();
  }

  onZoomChange(() => { refresh(); rescale(); });
  refresh();

  // Bereichsgröße ändert sich (Fenster, Chat ein-/ausgeklappt, Drehen) → neu skalieren.
  let queued = false;
  new ResizeObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; rescale(); });
  }).observe(stage);

  // Ansichtswechsel von Hand: Zoom zurücksetzen.
  window.addEventListener('hashchange', () => { setZoom(LAYOUT.zoom.min); rescale(); });

  /**
   * Zoom und Scrollen auf ein Element (Tutorial-Ziel). Der Zoom wächst nur
   * (kein Hin- und Herspringen zwischen Schritten); zurück geht es mit
   * overview() oder am Tutorialende.
   * @param {HTMLElement} node
   */
  function focus(node) {
    if (!auto) return;
    const container = views.activeContainer();
    const size = (rect) => Math.max(rect.width, rect.height);
    const before = node.getBoundingClientRect();
    if (size(before) > 0) {
      const minPx = LAYOUT.zoom.targetMinPx[document.body.dataset.layout === 'stacked' ? 'stacked' : 'wide'];
      const area = container.getBoundingClientRect();
      const maxPx = LAYOUT.zoom.targetMaxViewportFraction * Math.min(area.width, area.height);
      // Zielgröße: mindestens minPx, aber höchstens maxPx (Kontext bleibt sichtbar).
      const wantedPx = Math.min(Math.max(minPx, size(before)), Math.max(maxPx, size(before)));
      if (wantedPx > size(before)) {
        // Mehr als LAYOUT.scale.totalMax wird nicht skaliert; den Zoomwert nicht darüber treiben.
        const fit = views.scaleInfo()?.fit;
        const zoomCap = fit ? LAYOUT.scale.totalMax / fit : LAYOUT.zoom.max;
        const wantedZoom = Math.min(getZoom() * (wantedPx / size(before)), zoomCap);
        if (wantedZoom > getZoom()) setZoom(wantedZoom); // rescale läuft über onZoomChange
      }
    }
    const rect = node.getBoundingClientRect();
    const area = container.getBoundingClientRect();
    container.scrollBy({
      left: rect.left + rect.width / 2 - (area.left + area.width / 2),
      top: rect.top + rect.height / 2 - (area.top + area.height / 2),
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    });
  }

  return { focus, overview: overviewNow, isAuto: () => auto };
}
