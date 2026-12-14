/**
 * software/shared/components.js – Bausteine der Software-Ansichten.
 *
 *  - ensureSoftwareStylesheet()  lädt css/software-devices.css einmalig
 *  - applyCssVars()              Maße aus der config.js als CSS-Variablen
 *  - swButton()                  Schaltfläche mit data-control-ID
 *  - createTutorialScreens()     Fenster-Ebene (Menüs, Dialoge) mit getrennter
 *                                Steuerung für Tutorial-Engine und eigene Bedienung
 *  - escapeHtml()                Namen aus dem Demo-Zustand sicher in HTML
 *
 * Alle Maße kommen aus der config.js des Programms; hier stehen keine Zahlen
 * außer CLICK_FLASH_MS (shared/config.js).
 */
import { SOFTWARE_STYLESHEET, CLICK_FLASH_MS } from './config.js';
import { createScreenWindows } from '../../av/screenWindows.js';
import { el } from '../../../dom.js';

export { el };

export function ensureSoftwareStylesheet() {
  if (document.querySelector(`link[href="${SOFTWARE_STYLESHEET}"]`)) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = SOFTWARE_STYLESHEET;
  document.head.append(link);
}

/**
 * Setzt Maße als CSS-Variablen (Zahlen bekommen „px“).
 * @param {HTMLElement} node
 * @param {Record<string, number|string>} vars  z. B. { 'dc-cell': 24 }
 */
export function applyCssVars(node, vars) {
  Object.entries(vars).forEach(([name, value]) => {
    node.style.setProperty(`--${name}`, typeof value === 'number' ? `${value}px` : value);
  });
}

/**
 * Schaltfläche (Layout per CSS im Elternelement).
 * @param {{ label?: string, control: string, ariaLabel?: string, className?: string,
 *           title?: string, onPress?: (event: MouseEvent) => void }} options
 */
export function swButton({ label = '', control, ariaLabel, className = '', title, onPress }) {
  const button = el('button', `sw-btn ${className}`.trim(), label);
  button.type = 'button';
  button.dataset.control = control;
  button.setAttribute('aria-label', ariaLabel ?? (label || control));
  if (title) button.title = title;
  let timer = null;
  button.addEventListener('click', (event) => {
    button.classList.add('is-flash');
    clearTimeout(timer);
    timer = setTimeout(() => button.classList.remove('is-flash'), CLICK_FLASH_MS);
    onPress?.(event);
  });
  return button;
}

/**
 * Fenster-Ebene für Menüs und Dialoge.
 *
 * Die Tutorial-Engine bekommt `engine` (gleiche Schnittstelle wie
 * av/screenWindows.js: show(id, params) / hide()). Vor dem Zeichnen werden die
 * Schritt-Parameter ausgewertet, damit das Ziel jedes Schritts auch dann
 * existiert, wenn jemand „Weiter“ statt der Aktion gedrückt hat:
 *  - params.scenario  benannter Demo-Zustand (onScenario); nur bei Wechsel
 *                     angewendet (Tutorial-Start oder Schritt mit neuem Szenario)
 *  - alle Parameter gehen danach an onStep (z. B. aktiver Reiter, offenes Fenster)
 * Die eigene Bedienung (Menü öffnen, Dialog schließen …) nutzt `user`.
 *
 * @param {{ layer: HTMLElement, screens: Record<string, { title: string, render: Function }>,
 *           onScenario?: (name: string, params: Object) => void,
 *           onStep?: (params: Object) => void, onEnd?: () => void }} options
 */
export function createTutorialScreens({ layer, screens, onScenario, onStep, onEnd }) {
  const inner = createScreenWindows(layer, screens);
  let tutorialActive = false;
  let lastScenario = null;
  let currentId = null;
  return {
    engine: {
      show(id, params = {}) {
        tutorialActive = true;
        if (params.scenario && params.scenario !== lastScenario) {
          lastScenario = params.scenario;
          onScenario?.(params.scenario, params);
        }
        onStep?.(params);
        currentId = id ?? null;
        inner.show(id, params);
      },
      hide() {
        tutorialActive = false;
        lastScenario = null;
        currentId = null;
        inner.hide();
        onEnd?.();
      }
    },
    user: {
      show(id, params = {}) { currentId = id ?? null; inner.show(id, params); },
      hide() { currentId = null; inner.hide(); }
    },
    isTutorialActive: () => tutorialActive,
    current: () => currentId
  };
}

/** HTML-Sonderzeichen maskieren. */
export function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}

/** Ein Tutorial-Schritt mit Fensterzustand (Kurzform für die Tutorial-Dateien). */
export function step(text, target, screen = null, screenParams = {}, extra = {}) {
  return { text, ...(target ? { target } : {}), screen, screenParams, ...extra };
}
