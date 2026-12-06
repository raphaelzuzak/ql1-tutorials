/**
 * av/screenWindows.js – Bildschirminhalte der AV-Geräte für Tutorials.
 *
 * Gleiche Schnittstelle wie js/devices/chamsys/screenWindows.js
 * ({ show(id, params), hide() }), die Tutorial-Engine ruft sie bei jedem
 * Schritt auf. Ein "Fenster" ist hier der komplette Inhalt einer Bildfläche
 * (Leinwand des Beamers, Panel des Monitors) bzw. ein Dialog darüber
 * (Videoregie). Ohne Fenster (show(null)) ist wieder der Live-Zustand des
 * Geräts sichtbar.
 *
 * Textwerte in params dürfen {platzhalter} der Tutorial-Parameter enthalten
 * (z. B. banner: '{input}'); sie werden vor dem Zeichnen ersetzt.
 */
import { fillTemplate } from '../../tutorials/targets.js';

/** Ersetzt {name} in allen Textwerten durch die übrigen Parameter. */
function resolveParams(params) {
  return Object.fromEntries(Object.entries(params).map(([key, value]) => [key, typeof value === 'string' ? fillTemplate(value, params) : value]));
}

/**
 * @param {HTMLElement} layer   Ebene über der Bildfläche
 * @param {Record<string, { title: string, render: (params: Object) => string }>} screens
 */
export function createScreenWindows(layer, screens) {
  let currentKey = null;

  function show(id, params = {}) {
    const key = id ? `${id}|${JSON.stringify(params)}` : null;
    if (key === currentKey) return;
    currentKey = key;
    if (!id) {
      layer.hidden = true;
      layer.innerHTML = '';
      return;
    }
    const screen = screens[id];
    if (!screen) {
      console.warn(`Unbekanntes Bildschirmfenster: ${id}`);
      layer.hidden = true;
      return;
    }
    layer.innerHTML = screen.render(resolveParams(params));
    layer.setAttribute('aria-label', screen.title);
    layer.hidden = false;
  }

  return { show, hide: () => show(null) };
}
