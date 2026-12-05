/**
 * tutorials/highlighter.js – Markiert ein Bedienelement per CSS-Klasse.
 *
 * Die Klasse sitzt direkt am Element mit der passenden data-control-ID.
 * Weil das Element Teil der skalierten Konsole ist, folgt die Markierung
 * automatisch der Skalierung (shared scaler) – es müssen keine Positionen
 * nachgerechnet werden. Farbe/Puls kommen aus HIGHLIGHT (config.js) und
 * werden als CSS-Variablen gesetzt (Darstellung in css/tutorial.css).
 */
import { HIGHLIGHT } from './config.js';

export function createHighlighter(root = document) {
  const style = document.documentElement.style;
  style.setProperty('--tut-highlight-color', HIGHLIGHT.color);
  style.setProperty('--tut-highlight-width', `${HIGHLIGHT.outlineWidthPx}px`);
  style.setProperty('--tut-highlight-offset', `${HIGHLIGHT.outlineOffsetPx}px`);
  style.setProperty('--tut-highlight-glow', `${HIGHLIGHT.glowPx}px`);
  style.setProperty('--tut-highlight-pulse', `${HIGHLIGHT.pulseMs}ms`);

  /** @type {HTMLElement|null} */
  let current = null;

  function clear() {
    current?.classList.remove(HIGHLIGHT.className);
    current?.removeAttribute('data-tut-target');
    current = null;
  }

  /**
   * @param {string|null} control data-control-ID oder null = nichts markieren
   * @returns {HTMLElement|null} das markierte Element
   */
  function highlight(control) {
    clear();
    if (!control) return null;
    const node = root.querySelector(`[data-control="${CSS.escape(control)}"]`);
    if (!node) {
      console.warn(`Highlight-Ziel nicht gefunden: ${control}`);
      return null;
    }
    node.classList.add(HIGHLIGHT.className);
    node.setAttribute('data-tut-target', 'true');
    current = node;
    return node;
  }

  return { highlight, clear, current: () => current };
}
