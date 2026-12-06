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
 *  - Zoom-Leiste (+, −, Gesamtansicht), Knopf „Gesamtansicht“, Pinch-Zoom.
 *  - Zoom-Führung bei Tutorial-Schritten (ZOOM_GUIDE in js/config.js):
 *    zurück zur Gesamtansicht → Zoom-Zone (js/zoomZone.js) rot blinkend →
 *    Tippen in die Zone zoomt auf das Ziel.
 */
import { LAYOUT, ZOOM_GUIDE } from './config.js';
import { getZoom, setZoom, onZoomChange } from './zoom.js';
import { el } from './dom.js';
import { createZoomZone } from './zoomZone.js';
import { initPinchZoom } from './pinchZoom.js';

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
 * @returns {{ focus: (node: HTMLElement|null) => void, overview: () => void, isAuto: () => boolean }}
 *   focus: von den Tutorial-Engines bei JEDEM Schritt aufgerufen (node = Ziel oder null)
 *   overview: Tutorial beendet → Zone weg, Gesamtansicht
 */
export function initZoom({ stage, views }) {
  let auto = ZOOM_GUIDE.autoZoomOnStep;
  const zone = createZoomZone();
  const isOverview = () => getZoom() <= LAYOUT.zoom.min + Number.EPSILON;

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
  const level = el('span', 'zoom-bar__level');
  level.setAttribute('aria-live', 'off');
  bar.append(out, level, inn, overview);
  let autoBtn = null;
  if (ZOOM_GUIDE.showAutoToggle) {
    autoBtn = button('Auto-Zoom auf das markierte Element', 'Auto', () => { auto = !auto; refresh(); }, 'zoom-bar__auto');
    bar.append(autoBtn);
  }
  stage.append(bar);

  // Großer Knopf „Gesamtansicht“ oben in der Ansicht, nur sichtbar, wenn gezoomt.
  let overviewFab = null;
  if (ZOOM_GUIDE.overviewButton.enabled) {
    overviewFab = el('button', 'zoom-overview', ZOOM_GUIDE.overviewButton.label);
    overviewFab.type = 'button';
    overviewFab.setAttribute('aria-label', 'Zurück zur Gesamtansicht');
    overviewFab.addEventListener('click', () => overviewNow());
    stage.append(overviewFab);
  }

  function refresh() {
    const zoom = getZoom();
    out.disabled = zoom <= LAYOUT.zoom.min;
    inn.disabled = zoom >= LAYOUT.zoom.max;
    overview.disabled = isOverview();
    if (overviewFab) overviewFab.hidden = isOverview();
    autoBtn?.setAttribute('aria-pressed', String(auto));
    autoBtn?.classList.toggle('is-on', auto);
    level.textContent = `${Math.round(zoom * 100)} %`;
    // Zone nur in der Gesamtansicht aktiv; gezoomt ruht sie (Tippen bedient wieder).
    zone.setArmed(isOverview());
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

  // Bereichsgröße ändert sich (Fenster, Chat ein-/ausgeklappt, Drehen) → neu skalieren
  // und eine aktive Zone neu vermessen (ihre Größe hängt vom Bereich ab).
  let queued = false;
  new ResizeObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      rescale();
      const current = zone.current();
      if (current && isOverview()) showZone(current.node);
    });
  }).observe(stage);

  // Ansichtswechsel von Hand: Zoom zurücksetzen.
  window.addEventListener('hashchange', () => { setZoom(LAYOUT.zoom.min); rescale(); });

  const area = () => {
    const container = views.activeContainer();
    const style = getComputedStyle(container);
    return {
      width: container.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight),
      height: container.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom)
    };
  };

  /**
   * Zoomwert, bei dem das Ziel gut bedienbar ist (LAYOUT.zoom.targetMinPx,
   * höchstens targetMaxViewportFraction), optional mindestens minFactor × aktuell.
   * Nie über LAYOUT.scale.totalMax bzw. LAYOUT.zoom.max.
   */
  function zoomFor(node, minFactor = 1) {
    const size = (rect) => Math.max(rect.width, rect.height);
    const before = size(node.getBoundingClientRect());
    if (before <= 0) return getZoom();
    const minPx = LAYOUT.zoom.targetMinPx[document.body.dataset.layout === 'stacked' ? 'stacked' : 'wide'];
    const { width, height } = views.activeContainer().getBoundingClientRect();
    const maxPx = LAYOUT.zoom.targetMaxViewportFraction * Math.min(width, height);
    // Zielgröße: mindestens minPx, aber höchstens maxPx (Kontext bleibt sichtbar).
    const wantedPx = Math.min(Math.max(minPx, before), Math.max(maxPx, before));
    const fit = views.scaleInfo()?.fit;
    const zoomCap = Math.min(LAYOUT.zoom.max, fit ? LAYOUT.scale.totalMax / fit : LAYOUT.zoom.max);
    return Math.min(Math.max(getZoom() * (wantedPx / before), getZoom() * minFactor), zoomCap);
  }

  /** Zoomen und das Element (Ziel oder Zone) in die Mitte scrollen. */
  function zoomOnto(node, zoom) {
    if (zoom > getZoom()) setZoom(zoom); // rescale läuft über onZoomChange
    const container = views.activeContainer();
    const rect = node.getBoundingClientRect();
    const box = container.getBoundingClientRect();
    container.scrollBy({
      left: rect.left + rect.width / 2 - (box.left + box.width / 2),
      top: rect.top + rect.height / 2 - (box.top + box.height / 2),
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    });
  }

  /** Zone um das Ziel zeichnen (in der Gesamtansicht). */
  function showZone(node) {
    zone.clear();
    if (!ZOOM_GUIDE.zone.enabled || !node.isConnected) return;
    const zoom = zoomFor(node, ZOOM_GUIDE.zone.minZoomFactor);
    if (zoom / getZoom() < ZOOM_GUIDE.zone.minUsefulZoomFactor) return;
    const fit = views.scaleInfo()?.fit ?? 1;
    const factorAfter = Math.min(fit * zoom, Math.max(fit, LAYOUT.scale.totalMax));
    zone.show(node, zoom, area(), factorAfter);
    refresh();
  }

  function zoomIntoZone() {
    const current = zone.current();
    if (!current) return;
    zoomOnto(current.overlay, current.zoom);
  }

  // Tipp in die aktive Zone → hineinzoomen. Capture am window, damit es vor
  // Bedienelementen und der Klick-Weiterschaltung der Engines (document) läuft.
  // Andere Bedienelemente in der Zone werden dabei NICHT ausgelöst; das
  // markierte Ziel selbst bleibt (targetTapPassesThrough) normal bedienbar.
  const intercepts = (event) => {
    if (!zone.isArmed() || !views.activeContainer()?.contains(event.target)) return false;
    if (ZOOM_GUIDE.zone.targetTapPassesThrough && event.target.closest?.('[data-tut-target]')) return false;
    return zone.hit(event.clientX, event.clientY);
  };
  window.addEventListener('pointerdown', (event) => {
    if (intercepts(event)) event.stopImmediatePropagation();
  }, true);
  window.addEventListener('click', (event) => {
    if (!intercepts(event)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    zoomIntoZone();
  }, true);

  initPinchZoom({ stage, views, getZoom, setZoom });

  /**
   * Neuer Tutorial-Schritt (auch ohne Ziel): zuerst Gesamtansicht, dann Zone
   * um das Ziel. Mit autoZoomOnStep direkt auf das Ziel (altes Verhalten).
   * @param {HTMLElement|null} node
   */
  function focus(node) {
    zone.clear();
    if (ZOOM_GUIDE.resetToOverviewOnStep) overviewNow();
    if (!node) return;
    if (auto) zoomOnto(node, zoomFor(node));
    else showZone(node);
  }

  return {
    focus,
    overview: () => { zone.clear(); overviewNow(); },
    zoomIntoZone,
    isAuto: () => auto
  };
}
