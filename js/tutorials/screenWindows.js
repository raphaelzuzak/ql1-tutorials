/**
 * tutorials/screenWindows.js – Zeigt ein Fenster aus screens.js in der
 * Fensterebene des Touchscreens an (oder blendet es aus).
 * Die Ebene wird in js/components/touchscreen.js angelegt und liegt über
 * dem Hauptbereich (Sends + Mitte); die Function Access Area bleibt frei,
 * damit z. B. die RACK-Taste weiterhin erreichbar ist.
 */
import { SCREENS } from './screens.js';

/**
 * @param {HTMLElement} layer  .ql1-screen__window-layer
 */
export function createScreenWindows(layer) {
  let currentKey = null;

  /**
   * @param {string|null} id      Fenster-ID oder null = SELECTED CHANNEL VIEW
   * @param {Record<string, any>} params
   */
  function show(id, params = {}) {
    const key = id ? `${id}|${JSON.stringify(params)}` : null;
    if (key === currentKey) return;
    currentKey = key;
    if (!id) {
      layer.hidden = true;
      layer.innerHTML = '';
      return;
    }
    const screen = SCREENS[id];
    if (!screen) {
      console.warn(`Unbekanntes Bildschirmfenster: ${id}`);
      layer.hidden = true;
      return;
    }
    layer.innerHTML = `<div class="tut-sw" role="dialog" aria-label="${screen.title}">
      <div class="tut-sw__title">${screen.title}</div>
      <div class="tut-sw__body">${screen.render(params)}</div>
    </div>`;
    layer.hidden = false;
  }

  return { show, hide: () => show(null) };
}
