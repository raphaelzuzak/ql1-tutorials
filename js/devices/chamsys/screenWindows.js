/**
 * chamsys/screenWindows.js – Zeigt ein Fenster eines Chamsys-Touchscreens
 * (Patch, Cue-Stack …) in der Fensterebene des Pults an.
 *
 * Gleiche Schnittstelle wie js/tutorials/screenWindows.js ({ show, hide }),
 * damit die gemeinsame Tutorial-Engine sie nutzen kann. Die Fenster selbst
 * kommen aus der screens.js des Pults: { [id]: { title, render(params) } }.
 * render() liefert HTML; jedes antippbare Feld hat eine data-control-ID.
 */

/**
 * @param {HTMLElement} layer     Fensterebene im Touchscreen des Pults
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
    layer.innerHTML = `<div class="cs-win" role="dialog" aria-label="${screen.title}">
      <div class="cs-win__title">${screen.title}</div>
      <div class="cs-win__body">${screen.render(params)}</div>
    </div>`;
    layer.hidden = false;
  }

  return { show, hide: () => show(null) };
}
