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
import { createZoomCamera } from './zoomCamera.js';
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
  const out = button('Verkleinern', '−', () => zoomStep(1 / LAYOUT.zoom.step));
  const inn = button('Vergrößern', '+', () => zoomStep(LAYOUT.zoom.step));
  const overview = button('Gesamtansicht', '⤢', () => overviewNow({ animate: true }), 'zoom-bar__overview');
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
      onClick: () => overviewNow({ animate: true })
    })
    : null;
  // Alle Zoom-Bewegungen laufen über die Kamera (js/zoomCamera.js): Layout
  // einmal auf den Endzustand, die Fahrt selbst ist nur eine Transform.
  const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const camera = createZoomCamera({
    getContainer: () => views.activeContainer(),
    getFit: () => views.scaleInfo(),
    applyFactor: (factor) => setZoom(factor / (views.scaleInfo()?.fit ?? 1)),
    rescale: () => views.rescale(),
    zoomRange: { min: ZOOM_GUIDE.pinch.minZoom, max: ZOOM_GUIDE.pinch.maxZoom },
    totalMax: LAYOUT.scale.totalMax,
    onIdle: () => { refresh(); overviewFab?.update(); },
    reducedMotion
  });
  const motionMs = (ms) => (reducedMotion() ? 0 : ms);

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
    zone.setArmed(Boolean(current) && !camera.isBusy() && zoom < current.zoom - ZOOM_GUIDE.zone.restZoomTolerance);
  }

  function centerOnContent() {
    const container = views.activeContainer();
    container.scrollTo({ left: (container.scrollWidth - container.clientWidth) / 2, top: (container.scrollHeight - container.clientHeight) / 2 });
  }

  /**
   * Zurück zur Gesamtansicht. animate: weiche Fahrt (Knopf „Gesamtansicht“);
   * sonst sofort (neuer Tutorial-Schritt, Ende, Ansichtswechsel).
   */
  function overviewNow({ animate = false } = {}) {
    const change = () => { setZoom(LAYOUT.zoom.min); rescale(); centerOnContent(); };
    if (animate) {
      camera.transition(change, { durationMs: motionMs(ZOOM_GUIDE.zone.zoomAnimationMs), easing: ZOOM_GUIDE.zone.zoomEasing });
    } else {
      camera.finish();
      change();
    }
  }

  /** + / −: um die Mitte des sichtbaren Bereichs, weich. */
  function zoomStep(multiplier) {
    const container = views.activeContainer();
    const from = camera.current();
    const box = container.getBoundingClientRect();
    const center = { x: box.left + container.clientWidth / 2, y: box.top + container.clientHeight / 2 };
    // Inhaltspunkt unter der Mitte (Design-Pixel) bleibt dort.
    const q = { x: (center.x - from.x) / from.f, y: (center.y - from.y) / from.f };
    camera.transition(() => {
      setZoom(getZoom() * multiplier);
      rescale();
      const layout = camera.current();
      container.scrollBy({ left: layout.x + q.x * layout.f - center.x, top: layout.y + q.y * layout.f - center.y, behavior: 'instant' });
    }, { durationMs: motionMs(ZOOM_GUIDE.motion.stepAnimationMs), easing: ZOOM_GUIDE.motion.stepEasing });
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
      camera.finish(); // Layout ändert sich: Transform beenden
      rescale();
      const current = zone.current();
      if (current && !camera.isBusy()) showZone(current.node);
      overviewFab?.update();
    });
  }).observe(stage);

  // Ansichtswechsel von Hand: Zoom zurücksetzen.
  window.addEventListener('hashchange', () => { camera.finish(); setZoom(LAYOUT.zoom.min); rescale(); });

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
    // Ziel muss nach dem Zoomen ganz in den Bereich passen (targetFitFraction), nie unter den aktuellen Zoom.
    const rect = node.getBoundingClientRect();
    const fitZoom = getZoom() * LAYOUT.zoom.targetFitFraction * Math.min(width / rect.width, height / rect.height);
    const cap = Math.min(zoomCap, Math.max(fitZoom, getZoom()));
    return Math.min(Math.max(getZoom() * (wantedPx / before), floorZoom), cap);
  }

  /**
   * Zoomt weich vom AKTUELLEN Zoom/Scroll des Users aus auf `zoom` und
   * scrollt das Element (Ziel oder Zone) in die Mitte. Das Layout springt
   * einmal auf den Endzustand, die Kamera fährt dorthin (eine Transform).
   */
  function zoomOnto(node, zoom) {
    const container = views.activeContainer();
    const centerOnNode = () => {
      const rect = node.getBoundingClientRect();
      const box = container.getBoundingClientRect();
      container.scrollBy({
        left: rect.left + rect.width / 2 - (box.left + box.width / 2),
        top: rect.top + rect.height / 2 - (box.top + box.height / 2),
        behavior: 'instant'
      });
    };
    zone.setArmed(false);
    camera.transition(() => {
      setZoom(Math.max(zoom, getZoom()));
      rescale();
      centerOnNode();
    }, { durationMs: motionMs(ZOOM_GUIDE.zone.zoomAnimationMs), easing: ZOOM_GUIDE.zone.zoomEasing });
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
  // Die angezeigte Ansicht bleibt dabei stehen (Layout wird auf sie gesetzt).
  ['touchstart', 'wheel', 'pointerdown'].forEach((type) => {
    stage.addEventListener(type, () => camera.interrupt(), { capture: true, passive: true });
  });
  // Scrollen verschiebt das Ziel → Knopf neu platzieren (nicht während einer Fahrt).
  stage.addEventListener('scroll', () => { if (!camera.isBusy()) overviewFab?.schedule(); }, { capture: true, passive: true });

  initPinchZoom({ stage, views, camera });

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
