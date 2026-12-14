/**
 * explain/index.js – Erklärfenster beim Antippen von Bedienelementen.
 *
 * Tippt man (Maus, Finger, Tastatur) auf ein Element mit data-control, zu dem
 * ein Text registriert ist (registry.js), erscheint ein kleines Fenster mit
 * Erklärung. Ohne Text passiert in QL1-Ansichten nichts, in Geräteansichten gibt es einen allgemeinen Text nach Elementtyp (fallback.js). Gilt für alle Ansichten und Geräte.
 *
 * Zusammenspiel mit dem Rest (nichts davon wird blockiert):
 *  - Alle Listener liegen am window in der Capture-Phase und stoppen nichts;
 *    eigene Klick-Handler der Elemente und die Tutorial-Weiterschaltung laufen
 *    wie bisher.
 *  - Ziehen (Fader, Regler), Wischen und Pinch zählen nicht als Tippen
 *    (EXPLAIN.tap.slopPx); ein Tipp in die Zoom-Zone wird von js/layout.js
 *    vorher abgefangen und erreicht dieses Modul nicht.
 *  - Auf das markierte Tutorial-Ziel zu tippen zeigt kein Fenster (der Schritt
 *    geht weiter). Wechselt die Markierung, schließt das Fenster.
 *  - Schließen: Tippen außerhalb, Esc, ×-Knopf, erneutes Tippen auf dasselbe
 *    Element, Wechsel der Ansicht oder wenn das Element aus dem Bild scrollt.
 *
 * Texte registrieren: registerExplanations(tabelle, quelle) (Geräte tun das über
 * `explanations` in ihrem device.js, siehe js/devices/index.js).
 */
import { EXPLAIN } from './config.js';
import { registerExplanations, resolveExplanation } from './registry.js';
import { createPopover } from './popover.js';
import { fallbackExplanation } from './fallback.js';
import { isExplainEnabled, setExplainEnabled, onExplainEnabledChange } from './state.js';
import { onZoomChange } from '../zoom.js';
import { el } from '../dom.js';
import QL1_FRONT from '../explanations/ql1.js';
import QL1_REAR from '../rear/explanations.js';
import QL1_STAGEMIX from '../stagemix/explanations.js';

export { registerExplanations, resolveExplanation } from './registry.js';
export { isExplainEnabled, setExplainEnabled } from './state.js';

/** Event am document, sobald ein Erklärfenster aufgeht (z. B. um andere Info-Labels zu schließen). */
export const EXPLAIN_OPEN_EVENT = 'explain:open';

/** QL1-Texte (Vorderseite, Rückseite, StageMix) – Gerätetexte kommen über registerExplanations. */
let ql1Registered = false;
function registerQl1() {
  if (ql1Registered) return;
  ql1Registered = true;
  registerExplanations(QL1_FRONT, 'ql1-front');
  registerExplanations(QL1_REAR, 'ql1-rear');
  registerExplanations(QL1_STAGEMIX, 'ql1-stagemix');
}

let api = null;

/** Zeigt den Text zu einem Element (z. B. per Tastatur); false, wenn keiner vorhanden/aus. */
export function showExplanationFor(node, options = {}) {
  return api ? api.showFor(node, options) : false;
}

export function closeExplanation() {
  api?.close();
}

/**
 * Startet das Erklärfenster (einmalig, nach dem Aufbau der Seite).
 * @returns {{ close: () => void, showFor: Function, toggle: HTMLButtonElement }}
 */
export function initExplain() {
  if (api) return api;
  registerQl1();
  const scope = document.querySelector(EXPLAIN.scopeSelector);
  const popover = createPopover();
  const controlSelector = `[${EXPLAIN.controlAttribute}]`;
  const attr = EXPLAIN.controlAttribute;
  const now = () => performance.now();

  /** @type {{ id: number, x: number, y: number, valid: boolean, up: number }|null} */
  let tap = null;
  /** Zuletzt durch Tippen geschlossenes Element (erneutes Tippen soll nicht neu öffnen). */
  let guard = null;

  /** Nächstes Element ab `start` (nach oben), zu dem ein Text existiert. */
  function findExplained(start) {
    const first = start?.closest?.(controlSelector) ?? null;
    let node = first;
    while (node && scope.contains(node)) {
      const explanation = resolveExplanation(node.getAttribute(attr));
      if (explanation) return { node, explanation };
      node = node.parentElement?.closest(controlSelector) ?? null;
    }
    // Kein Text im ganzen Pfad: allgemeiner Text nach Elementtyp (nur Geräteansichten).
    const generic = first && scope.contains(first) ? fallbackExplanation(first) : null;
    return generic ? { node: first, explanation: generic } : null;
  }

  function open(found, event, keyboard) {
    const { node, explanation } = found;
    const rect = node.getBoundingClientRect();
    const area = scope.getBoundingClientRect();
    const large = rect.width > area.width * EXPLAIN.popover.largeAnchorFraction || rect.height > area.height * EXPLAIN.popover.largeAnchorFraction;
    const point = large ? { x: keyboard ? rect.left + rect.width / 2 : event.clientX, y: keyboard ? rect.top + rect.height / 2 : event.clientY } : null;
    popover.show({ node, explanation, point, focus: keyboard });
    document.dispatchEvent(new CustomEvent(EXPLAIN_OPEN_EVENT, { detail: { control: node.getAttribute(attr) } }));
  }

  function showFor(node, { keyboard = true } = {}) {
    if (!isExplainEnabled()) return false;
    const found = findExplained(node);
    if (!found) return false;
    open(found, null, keyboard);
    return true;
  }

  // --- Tippen erkennen -------------------------------------------------------
  window.addEventListener('pointerdown', (event) => {
    if (popover.contains(event.target)) return;
    if (popover.isOpen()) {
      guard = { node: popover.current().node, at: now() };
      popover.hide();
    }
    // Zweiter Finger (Pinch) oder andere Taste: kein Tippen.
    tap = event.isPrimary && event.button === 0 ? { id: event.pointerId, x: event.clientX, y: event.clientY, valid: true, up: 0 } : null;
  }, true);
  window.addEventListener('pointermove', (event) => {
    if (!tap || tap.id !== event.pointerId || !tap.valid) return;
    if (Math.hypot(event.clientX - tap.x, event.clientY - tap.y) > EXPLAIN.tap.slopPx) tap.valid = false;
  }, { capture: true, passive: true });
  window.addEventListener('pointerup', (event) => {
    if (!tap || tap.id !== event.pointerId) return;
    if (Math.hypot(event.clientX - tap.x, event.clientY - tap.y) > EXPLAIN.tap.slopPx) tap.valid = false;
    tap.up = now();
  }, true);
  window.addEventListener('pointercancel', () => { tap = null; }, true);

  window.addEventListener('click', (event) => {
    const record = tap;
    tap = null;
    if (!isExplainEnabled() || popover.contains(event.target) || !scope.contains(event.target)) return;
    const viaPointer = Boolean(record && record.up && record.valid && now() - record.up <= EXPLAIN.tap.clickWindowMs);
    const viaKeyboard = !record && event.detail === 0;
    if (!viaPointer && !viaKeyboard) return;
    const found = findExplained(event.target);
    if (!found) return;
    // Das markierte Tutorial-Ziel: Schritt geht weiter, kein Fenster.
    if (found.node.closest(EXPLAIN.tutorialTargetSelector)) return;
    const recentlyClosed = guard && guard.node === found.node && now() - guard.at <= EXPLAIN.tap.reopenGuardMs;
    guard = null;
    if (recentlyClosed) return;
    open(found, event, viaKeyboard);
  }, true);

  // --- Schließen / Nachführen --------------------------------------------------
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && popover.isOpen()) popover.hide({ restoreFocus: true });
  });
  window.addEventListener('hashchange', () => popover.hide());

  let queued = false;
  /** @param {boolean} moves  Zoom/Scrollen: eine Tippstelle (großes Element) ist danach nicht mehr gültig. */
  const follow = (moves) => {
    if (!popover.isOpen()) return;
    if (moves && popover.current().point) { popover.hide(); return; }
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      const current = popover.current();
      if (!current) return;
      if (!popover.reposition()) { popover.hide(); return; }
      const rect = current.node.getBoundingClientRect();
      const area = scope.getBoundingClientRect();
      const visible = rect.right > area.left && rect.left < area.right && rect.bottom > area.top && rect.top < area.bottom;
      if (!visible) popover.hide();
    });
  };
  window.addEventListener('scroll', () => follow(true), { capture: true, passive: true });
  window.addEventListener('resize', () => follow(false));
  onZoomChange(() => follow(true));
  new ResizeObserver(() => follow(false)).observe(scope);
  // Neue Markierung eines Tutorial-Schritts: Fenster nicht stehen lassen (könnte das Ziel verdecken).
  new MutationObserver(() => popover.hide()).observe(scope, { subtree: true, attributes: true, attributeFilter: ['data-tut-target'] });

  // --- Schalter im Header ------------------------------------------------------
  const toggle = el('button', 'explain-toggle');
  toggle.type = 'button';
  toggle.title = EXPLAIN.labels.toggleHint;
  toggle.append(el('span', 'explain-toggle__icon', 'ⓘ'), el('span', 'explain-toggle__label', EXPLAIN.labels.toggle));
  const refresh = () => {
    const on = isExplainEnabled();
    toggle.setAttribute('aria-pressed', String(on));
    toggle.setAttribute('aria-label', on ? EXPLAIN.labels.toggleOn : EXPLAIN.labels.toggleOff);
    toggle.classList.toggle('is-on', on);
    if (!on) popover.hide();
  };
  toggle.addEventListener('click', () => setExplainEnabled(!isExplainEnabled()));
  onExplainEnabledChange(refresh);
  refresh();
  document.querySelector('#app header')?.append(toggle);

  api = { close: () => popover.hide(), showFor, toggle, popover };
  return api;
}
