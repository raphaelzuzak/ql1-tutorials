/**
 * tutorials/crossDevice/segments.js – Bausteine für geräteübergreifende Tutorials.
 *
 * Ein geräteübergreifendes Tutorial besteht aus Schritten mit
 *  - device     Geräte-ID der Fläche, auf der der Schritt spielt (Fokus/Tab wechselt dorthin)
 *  - target     Highlight-Ziel aus dem Register des Geräts (js/devices/<…>/targets.js)
 *  - screen     Touchscreen-Fenster des Geräts (wie in den Geräte-Tutorials)
 *  - accessory  Zubehör-ID aus js/devices/connections.js (Sender, Kabel): markiert die
 *               Infokarte in der Verbindungsleiste statt eines Bedienelements
 *
 * segment() übernimmt einen Ausschnitt eines vorhandenen Geräte-Tutorials, damit
 * die Schritte (und ihre Quellenangaben) nur an einer Stelle gepflegt werden.
 */

/** Fenster, das im Geräte-Tutorial bei Schritt index gilt (eigener Wert oder geerbt). */
function screenAt(steps, index) {
  for (let i = index; i >= 0; i--) {
    if ('screen' in steps[i]) return { screen: steps[i].screen, screenParams: steps[i].screenParams };
  }
  return { screen: null };
}

/**
 * Schritte eines Geräte-Tutorials für eine Gerätefläche übernehmen.
 * @param {string} device             Geräte-ID der Fläche
 * @param {{ steps: Object[] }} tutorial  Geräte-Tutorial (default export einer tutorials/*.js)
 * @param {{ from?: number, to?: number, replace?: Record<number, Object>, params?: Object }} [options]
 *   from/to: Ausschnitt (wie Array.slice), replace: Schritt-Index → Felder, die ersetzt werden,
 *   params: Parameter nur für diese Schritte (z. B. Fixture-Nummer statt Gerätename)
 */
export function segment(device, tutorial, { from = 0, to, replace = {}, params } = {}) {
  const end = to ?? tutorial.steps.length;
  return tutorial.steps.slice(from, end).map((step, offset) => {
    const index = from + offset;
    const copy = { ...step, ...(replace[index] ?? {}), device, ...(params ? { params: { ...(step.params ?? {}), ...params } } : {}) };
    // Erster Schritt des Ausschnitts: geerbtes Fenster ausdrücklich setzen.
    if (offset === 0 && !('screen' in copy)) Object.assign(copy, screenAt(tutorial.steps, index));
    return copy;
  });
}

/** Hinweisschritt zu Zubehör (Sender, Kabel): markiert die Infokarte in der Verbindungsleiste. */
export const accessoryStep = (accessory, text) => ({ accessory, text, advance: 'next' });

/** Reiner Textschritt auf einer Gerätefläche (z. B. solange das Gerät noch keine Ziele hat). */
export const deviceNote = (device, text, extra = {}) => ({ device, text, advance: 'next', ...extra });
