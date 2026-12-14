/**
 * tutorials/tutorialEngine.js – Führt ein Tutorial Schritt für Schritt aus.
 *
 * Pro Schritt: (1) ggf. in die richtige Ansicht wechseln (#front …),
 * (2) das passende Touchscreen-Fenster zeigen, (3) das Ziel markieren.
 * Weiter geht es mit next() ("Weiter") oder – bei advance: 'click' – durch
 * einen Klick auf das markierte Element.
 */
import { FLOW } from './config.js';
import { resolveTarget, fillTemplate } from './targets.js';

/**
 * @typedef {Object} EngineSnapshot
 * @property {boolean} active
 * @property {Object} [tutorial]
 * @property {number} [index]
 * @property {number} [total]
 * @property {string} [text]
 * @property {string} [targetLabel]
 * @property {'click'|'next'} [advance]
 * @property {'step'|'finished'|'stopped'} [reason]
 */

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * @param {Object} deps
 * @param {ReturnType<import('../state.js').createState>} deps.state
 * @param {ReturnType<import('./screenWindows.js').createScreenWindows>} deps.screenWindows
 * @param {ReturnType<import('./highlighter.js').createHighlighter>} deps.highlighter
 * @param {(id: string) => Object|null} deps.getTutorial
 * @param {(snapshot: EngineSnapshot) => void} deps.onChange
 * @param {(node: HTMLElement|null) => void} [deps.onTarget]  bei JEDEM Schritt nach dem Markieren
 *   (node = markiertes Element oder null): Zoom-Führung, siehe ZOOM_GUIDE in js/config.js
 * @param {() => void} [deps.onFinish]                   Tutorial beendet/abgebrochen
 */
export function createTutorialEngine({ state, screenWindows, highlighter, getTutorial, onChange, onTarget, onFinish }) {
  let tutorial = null;
  let params = {};
  let index = 0;
  /** Erhöht sich bei jedem Schrittwechsel; verhindert doppelte Klick-Weiterschaltung. */
  let token = 0;

  const step = () => tutorial?.steps[index];
  /** Parameter eines Schritts: Tutorial-Parameter, optional überschrieben durch step.params (geräteübergreifende Tutorials). */
  const paramsOf = (current) => (current?.params ? { ...params, ...current.params } : params);

  /** Fenster des Schritts: eigener Wert oder der des letzten Schritts davor, der eines setzt. */
  function screenFor(stepIndex) {
    for (let i = stepIndex; i >= 0; i--) {
      if ('screen' in tutorial.steps[i]) return { id: tutorial.steps[i].screen, params: tutorial.steps[i].screenParams ?? {} };
    }
    return { id: null, params: {} };
  }

  function snapshot(reason = 'step') {
    if (!tutorial) return { active: false, reason };
    const current = step();
    const target = current.target ? resolveTarget(current.target, paramsOf(current)) : null;
    return {
      active: true,
      reason,
      tutorial,
      index,
      total: tutorial.steps.length,
      text: fillTemplate(current.text, paramsOf(current)),
      targetLabel: target?.label,
      advance: current.advance ?? (target ? 'click' : 'next')
    };
  }

  async function ensureView(view) {
    if (!view || document.body.dataset.view === view) return;
    const switched = new Promise((resolve) => window.addEventListener('hashchange', resolve, { once: true }));
    location.hash = view;
    await switched;
    await wait(FLOW.viewSwitchSettleMs);
  }

  async function render() {
    const myToken = ++token;
    const current = step();
    const target = current.target ? resolveTarget(current.target, paramsOf(current)) : null;
    if (current.target && !target) console.warn(`Unbekanntes Ziel im Register: ${current.target}`);
    onChange(snapshot());
    if (target) await ensureView(target.view);
    if (myToken !== token) return;
    const screen = screenFor(index);
    screenWindows.show(screen.id, { ...paramsOf(current), ...screen.params });
    const node = highlighter.highlight(target);
    // Auch ohne Ziel melden: die Zoom-Führung setzt pro Schritt auf die Gesamtansicht zurück.
    onTarget?.(node ?? null);
  }

  /** Nebenwirkungen beim Abschließen eines Schritts (auch per "Weiter"). */
  function complete(current) {
    if (current.selectChannel && params.channel !== undefined) {
      const id = String(params.channel);
      if (state.get().selectedId !== id) state.select(id);
    }
  }

  function finish(reason) {
    token++;
    const finished = tutorial;
    highlighter.clear();
    screenWindows.hide();
    tutorial = null;
    onChange({ active: false, reason, tutorial: finished });
    onFinish?.();
  }

  function next() {
    if (!tutorial) return;
    complete(step());
    if (index >= tutorial.steps.length - 1) {
      finish('finished');
      return;
    }
    index++;
    render();
  }

  function prev() {
    if (!tutorial || index === 0) return;
    index--;
    render();
  }

  /**
   * @param {string} id
   * @param {Record<string, any>} [overrides]
   */
  function start(id, overrides = {}) {
    const found = getTutorial(id);
    if (!found) {
      console.warn(`Unbekanntes Tutorial: ${id}`);
      return false;
    }
    tutorial = found;
    params = { ...found.params, ...overrides };
    index = 0;
    render();
    return true;
  }

  // Klick auf das markierte Element → nächster Schritt (Capture-Phase, damit
  // auch Elemente zählen, deren eigener Handler die Weitergabe stoppt).
  document.addEventListener('click', (event) => {
    if (!tutorial) return;
    const current = step();
    if (!current.target || (current.advance ?? 'click') !== 'click') return;
    const target = resolveTarget(current.target, paramsOf(current));
    if (!target || !event.target.closest?.(`[data-control="${CSS.escape(target.control)}"]`)) return;
    const myToken = token;
    setTimeout(() => { if (myToken === token) next(); }, FLOW.advanceDelayMs);
  }, true);

  return { start, next, prev, stop: () => tutorial && finish('stopped'), snapshot, isActive: () => Boolean(tutorial) };
}
