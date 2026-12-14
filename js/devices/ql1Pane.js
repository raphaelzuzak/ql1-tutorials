/**
 * devices/ql1Pane.js – Das QL1 als Fläche der Setup-Ansicht (#setup=…).
 *
 * Das QL1 ist kein Gerätemodul (js/devices/index.js), sondern besteht aus drei
 * festen Ansichten: Vorderseite, Rückseite, StageMix (js/app.js). Für die
 * Setup-Ansicht (setupView.js) tritt es wie ein Geräte-Eintrag auf:
 *   container        Hülle, die für die Dauer des Setups die drei Ansichten aufnimmt
 *   scrollContainer  gerade sichtbare Ansicht (Zoom/Scrollen wirken dort)
 *   root / frame     Bezugsrahmen für Highlights ([data-tut-root] der Ansichten)
 *   design           Designgröße der gezeigten Ansicht
 *   scale            Skalierer der gezeigten Ansicht
 *   screenWindows    Touchscreen-Fenster der Vorderseite (gemeinsam mit dem QL1-Chat)
 *   views/setView    Ansicht im Fenster wechseln (front, rear, stagemix)
 *   enter/leave      Ansichten in die Hülle hängen bzw. an ihren Platz zurücksetzen
 * Die Ansichten werden nicht neu gebaut; Zustand, Erklärfenster und Skalierer
 * bleiben dieselben wie in der Einzelansicht.
 */
import { DEVICES } from './config.js';
import { el } from '../dom.js';

/**
 * @param {Object} options
 * @param {{ id: string, container: HTMLElement, scale: Function }[]} options.views   wie in app.js an initViews übergeben
 * @param {{ show: Function, hide: Function }|null} [options.screenWindows]
 */
export function createQl1Pane({ views, screenWindows = null }) {
  const byId = new Map(views.map((view) => [view.id, view]));
  const wrapper = el('div', 'view-container device-view setup-ql1-pane');
  wrapper.id = 'ql1-setup-container';
  wrapper.hidden = true;
  let current = views[0].id;
  let anchor = null;
  let entered = false;

  const currentView = () => byId.get(current);
  const frameOf = (container) => container.querySelector('[data-tut-root]');

  /** Highlighter sucht über alle drei Ansichten (Ziele tragen ihre eigene Ansicht). */
  const root = {
    querySelector: (selector) => views.map((view) => view.container.querySelector(selector)).find(Boolean) ?? null,
    querySelectorAll: (selector) => views.flatMap((view) => [...view.container.querySelectorAll(selector)])
  };

  const scale = () => currentView().scale();
  scale.info = () => currentView().scale.info?.() ?? null;

  function setView(id) {
    if (!byId.has(id)) return;
    current = id;
    views.forEach((view) => { view.container.hidden = !entered || view.id !== id; });
    document.body.dataset.view = id;
    if (entered) scale();
  }

  const entry = {
    device: DEVICES.find((device) => device.id === 'ql1'),
    container: wrapper,
    scrollContainer: () => currentView().container,
    root,
    frame: () => frameOf(currentView().container),
    get design() {
      const frame = frameOf(currentView().container);
      return frame ? { width: frame.offsetWidth || 1, height: frame.offsetHeight || 1 } : { width: 1, height: 1 };
    },
    scale,
    screenWindows,
    panel: null,
    tutorials: null,
    activate() {},
    views: views.map((view) => view.id),
    view: () => current,
    setView,
    enter() {
      if (entered) return;
      anchor = views[views.length - 1].container.nextSibling;
      const stage = views[0].container.parentElement;
      stage.append(wrapper);
      views.forEach((view) => wrapper.append(view.container));
      entered = true;
      setView(current);
    },
    leave() {
      if (!entered) return;
      entered = false;
      const stage = wrapper.parentElement;
      views.forEach((view) => {
        if (anchor?.isConnected && anchor.parentElement === stage) anchor.before(view.container);
        else stage.append(view.container);
      });
      wrapper.remove();
      wrapper.hidden = true;
    }
  };
  return entry;
}
