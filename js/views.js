/**
 * views.js – Umschaltung zwischen den Ansichten (Vorderseite, Rückseite,
 * StageMix) über eine Segment-Steuerung im Header und den URL-Hash
 * (#front, #rear, #stagemix), damit jede Ansicht direkt verlinkbar ist.
 *
 * Jede Ansicht liefert eine scale()-Funktion. Nach dem Einblenden wird sie
 * aufgerufen, weil versteckte Container keine Größe haben.
 */

/**
 * @typedef {Object} ViewDefinition
 * @property {string} id           Hash-Name, z. B. "rear"
 * @property {HTMLElement} container
 * @property {() => void} scale
 */

/**
 * @param {Object} options
 * @param {ViewDefinition[]} options.views   erste Ansicht = Standard
 * @param {HTMLElement} options.switcher     Element mit Buttons [data-view]
 */
export function initViews({ views, switcher }) {
  const buttons = [...switcher.querySelectorAll('[data-view]')];
  const defaultId = views[0].id;
  const byId = new Map(views.map((view) => [view.id, view]));

  let activeId = defaultId;

  const show = (id) => {
    const active = byId.has(id) ? id : defaultId;
    activeId = active;
    views.forEach((view) => { view.container.hidden = view.id !== active; });
    buttons.forEach((button) => {
      const selected = button.dataset.view === active;
      button.classList.toggle('is-active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    document.body.dataset.view = active;
    // Erst nach dem Einblenden hat der Container eine Größe.
    byId.get(active).scale();
  };

  const fromHash = () => location.hash.replace('#', '');

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const id = button.dataset.view;
      if (fromHash() === id) show(id);
      else location.hash = id;
    });
  });
  window.addEventListener('hashchange', () => show(fromHash()));

  return {
    show: () => show(fromHash()),
    /** Aktive Ansicht neu skalieren (z. B. nach Größen- oder Zoomänderung). */
    rescale: () => byId.get(activeId).scale(),
    /** Anpassungs- und Gesamtfaktor der aktiven Ansicht (falls der Skalierer ihn liefert). */
    scaleInfo: () => byId.get(activeId).scale.info?.() ?? null,
    activeContainer: () => byId.get(activeId).container
  };
}
