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
import { createZoomAnimator } from './zoomAnimation.js';
import { createOverviewButton } from './overviewButton.js';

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

  // Knopf „Gesamtansicht“: sichtbar, sobald gezoomt ist; weicht dem Ziel aus.
  const overviewFab = ZOOM_GUIDE.overviewButton.enabled
    ? createOverviewButton({
      stage,
      zoomBar: bar,
      getContainer: () => views.activeContainer(),
      getTarget: () => document.querySelector('[data-tut-target]'),
      onClick: () => overviewNow()
    })
    : null;
  const animator = createZoomAnimator({ getContainer: () => views.activeContainer(), setZoom });
  const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function refresh() {
    const zoom = getZoom();
    out.disabled = zoom <= LAYOUT.zoom.min;
    inn.disabled = zoom >= LAYOUT.zoom.max;
    overview.disabled = isOverview();
    overviewFab?.setVisible(!isOverview());
    autoBtn?.setAttribute('aria-pressed', String(auto));
    autoBtn?.classList.toggle('is-on', auto);
    level.textContent = `${Math.round(zoom * 100)} %`;
    // Zone antippbar, solange noch nicht so weit gezoomt wie das Zonen-Ziel
    // (auch teilweise gezoomt); sonst oder während der Fahrt ruht sie.
    const current = zone.current();
    zone.setArmed(Boolean(current) && !animator.isRunning() && zoom < current.zoom - ZOOM_GUIDE.zone.restZoomTolerance);
  }

  function centerOnContent() {
    const container = views.activeContainer();
    container.scrollTo({ left: (container.scrollWidth - container.clientWidth) / 2, top: (container.scrollHeight - container.clientHeight) / 2 });
  }

  function overviewNow() {
    animator.cancel();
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
      if (current && !animator.isRunning()) showZone(current.node);
      overviewFab?.update();
    });
  }).observe(stage);

  // Ansichtswechsel von Hand: Zoom zurücksetzen.
  window.addEventListener('hashchange', () => { animator.cancel(); setZoom(LAYOUT.zoom.min); rescale(); });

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
   * höchstens targetMaxViewportFraction), mindestens floorZoom. Funktioniert
   * von jedem aktuellen Zoom aus (die Zielgröße wird mit dem Zoom mitgemessen).
   * Nie über LAYOUT.scale.totalMax bzw. LAYOUT.zoom.max.
   */
  function zoomFor(node, floorZoom = getZoom()) {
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
    return Math.min(Math.max(getZoom() * (wantedPx / before), floorZoom), zoomCap);
  }

  const scrollOf = () => {
    const container = views.activeContainer();
    return { left: container.scrollLeft, top: container.scrollTop };
  };

  /**
   * Zoomt weich vom AKTUELLEN Zoom/Scroll des Users aus auf `zoom` und
   * scrollt das Element (Ziel oder Zone) in die Mitte. Der Endzustand wird
   * vorab gemessen (kurz anwenden, lesen, zurücksetzen – ohne Zeichnen),
   * damit Zoom und Scroll gemeinsam interpoliert werden können.
   */
  function zoomOnto(node, zoom) {
    animator.cancel();
    const container = views.activeContainer();
    const from = { zoom: getZoom(), ...scrollOf() };
    const centerOnNode = (behavior) => {
      const rect = node.getBoundingClientRect();
      const box = container.getBoundingClientRect();
      container.scrollBy({
        left: rect.left + rect.width / 2 - (box.left + box.width / 2),
        top: rect.top + rect.height / 2 - (box.top + box.height / 2),
        behavior
      });
    };
    setZoom(Math.max(zoom, from.zoom));
    centerOnNode('instant');
    const to = { zoom: getZoom(), ...scrollOf() };
    setZoom(from.zoom);
    container.scrollTo({ left: from.left, top: from.top, behavior: 'instant' });
    const durationMs = reducedMotion() ? 0 : ZOOM_GUIDE.zone.zoomAnimationMs;
    zone.setArmed(false);
    animator.run(from, to, {
      durationMs,
      easing: ZOOM_GUIDE.zone.zoomEasing,
      onFrame: () => overviewFab?.update(),
      onDone: () => { refresh(); overviewFab?.update(); }
    });
  }

  /** Zone um das Ziel zeichnen (in der Gesamtansicht). */
  function showZone(node) {
    zone.clear();
    if (!ZOOM_GUIDE.zone.enabled || !node.isConnected) return;
    const zoom = zoomFor(node, LAYOUT.zoom.min * ZOOM_GUIDE.zone.minZoomFactor);
    if (zoom / LAYOUT.zoom.min < ZOOM_GUIDE.zone.minUsefulZoomFactor) return;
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

  // Tipp in die aktive Zone → hineinzoomen. Erkannt über Pointer-Ereignisse
  // (Rohkoordinaten): Das nachfolgende click-Ereignis kann auf Touchgeräten
  // vom Browser auf ein nahes kleines Bedienelement „korrigiert“ werden und
  // läge dann außerhalb der Zone. Capture am window, damit es vor den
  // Bedienelementen und der Klick-Weiterschaltung der Engines läuft.
  // Andere Bedienelemente in der Zone werden dabei NICHT ausgelöst; das
  // markierte Ziel selbst bleibt (targetTapPassesThrough) normal bedienbar.
  /** @type {{ id: number, x: number, y: number }|null} */
  let pendingTap = null;
  let swallowClickUntil = 0;
  const intercepts = (event) => {
    if (!zone.isArmed() || !views.activeContainer()?.contains(event.target)) return false;
    if (ZOOM_GUIDE.zone.targetTapPassesThrough && event.target.closest?.('[data-tut-target]')) return false;
    return zone.hit(event.clientX, event.clientY);
  };
  window.addEventListener('pointerdown', (event) => {
    pendingTap = null;
    if (!event.isPrimary || !intercepts(event)) return; // zweiter Finger (Pinch) oder außerhalb
    event.stopImmediatePropagation();
    pendingTap = { id: event.pointerId, x: event.clientX, y: event.clientY };
  }, true);
  window.addEventListener('pointerup', (event) => {
    const tap = pendingTap;
    pendingTap = null;
    if (!tap || tap.id !== event.pointerId) return;
    if (Math.hypot(event.clientX - tap.x, event.clientY - tap.y) > ZOOM_GUIDE.zone.tapSlopPx) return;
    swallowClickUntil = performance.now() + ZOOM_GUIDE.zone.clickSwallowMs;
    zoomIntoZone();
  }, true);
  window.addEventListener('pointercancel', () => { pendingTap = null; }, true); // Wischen/Scrollen
  window.addEventListener('click', (event) => {
    if (performance.now() > swallowClickUntil) return;
    swallowClickUntil = 0;
    event.preventDefault();
    event.stopImmediatePropagation();
  }, true);

  // Eigene Eingabe (Finger, Rad, Maus) bricht eine laufende Zoom-Fahrt ab.
  ['touchstart', 'wheel', 'pointerdown'].forEach((type) => {
    stage.addEventListener(type, () => { if (animator.isRunning()) { animator.cancel(); refresh(); } }, { capture: true, passive: true });
  });
  // Scrollen verschiebt das Ziel → Knopf neu platzieren.
  stage.addEventListener('scroll', () => overviewFab?.schedule(), { capture: true, passive: true });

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
