/**
 * devices/index.js – Geräteauswahl und Geräte-Router.
 *
 * Das QL1 (Vorderseite/Rückseite/StageMix) wird unverändert von js/app.js
 * aufgebaut. Dieses Modul ergänzt weitere Geräte (Chamsys QuickQ 20,
 * MagicQ MQ250M, MA Lighting grandMA3 light), ohne den QL1-Code umzubauen:
 *  - Geräte-Schalter im Header (Optik wie der Ansichts-Schalter)
 *  - pro Gerät ein eigener Ansichts-Container (in #stage) und ein eigenes
 *    Chat-Panel (gleiche Bausteine wie beim QL1, siehe deviceTutorials.js)
 *  - Routing über den URL-Hash (#quickq20, #mq250m, #gma3light); alle anderen Hashes
 *    gehören zum QL1 und werden weiter von js/views.js behandelt
 *  - body[data-device] steuert per CSS (css/devices.css), welche Teile
 *    sichtbar sind
 *  - `views`: dieselbe Schnittstelle wie js/views.js (rescale, scaleInfo,
 *    activeContainer), zeigt aber auf das aktive Gerät. Zoom-Leiste und
 *    Auto-Zoom (js/layout.js) wirken so auch auf die weiteren Pulte.
 *
 * Ablauf in app.js: createDeviceRouter() → initZoom({ views: router.views })
 * → router.mount({ zoom }) → nach dem Einblenden router.show().
 */
import { DEVICES, DEFAULT_DEVICE, DEVICE_VIEW } from './config.js';
import { el } from '../dom.js';
import { createScaler } from '../scaling.js';
import { initDeviceTutorials } from './deviceTutorials.js';

const STYLESHEET = 'css/devices.css';
/** ID, die das Chat-Panel des aktiven Geräts trägt (Optik/Layout aus app.css + tutorial.css). */
const PANEL_ID = 'tutorial-panel';

/** Gerät zu einem Hash-Namen (ohne #). */
function deviceForHash(hash) {
  return DEVICES.find((device) => device.hashes.includes(hash))
    ?? DEVICES.find((device) => device.id === DEFAULT_DEVICE);
}

/** Desktop-Maße der Pulte (DEVICE_VIEW) als CSS-Variablen; css/devices.css wertet sie aus. */
function applyViewVariables() {
  const root = document.documentElement.style;
  const { chat, viewPaddingPx, headerPaddingYPx } = DEVICE_VIEW;
  root.setProperty('--device-chat-width', `clamp(${chat.minPx}px, ${chat.widthVw}vw, ${chat.maxPx}px)`);
  root.setProperty('--device-view-padding', `${viewPaddingPx}px`);
  root.setProperty('--device-header-pad-y', `${headerPaddingYPx}px`);
}

function ensureStylesheet() {
  if (document.querySelector(`link[href="${STYLESHEET}"]`)) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = STYLESHEET;
  document.head.append(link);
}

/**
 * Segment-Schalter für die Geräte, vor dem Ansichts-Schalter des QL1.
 * Bewusst ohne Klasse .view-switch (Selektoren auf den QL1-Schalter bleiben
 * eindeutig); die Optik übernimmt css/devices.css.
 */
function createSwitcher(header) {
  const nav = el('nav', 'device-switch');
  nav.id = 'device-switch';
  nav.setAttribute('aria-label', 'Gerät wählen');
  DEVICES.forEach((device) => {
    const button = el('button', '');
    if (device.shortLabel) {
      // Kurzform bei Platzmangel (nav.is-compact bzw. Layout "stacked", css/devices.css).
      button.append(el('span', 'device-switch__full', device.label), el('span', 'device-switch__short', device.shortLabel));
      button.setAttribute('aria-label', device.label);
    } else {
      button.textContent = device.label;
    }
    button.type = 'button';
    button.dataset.device = device.id;
    button.dataset.control = `device-${device.id}`;
    button.addEventListener('click', () => {
      if (location.hash.replace('#', '') !== device.linkHash) location.hash = device.linkHash;
    });
    nav.append(button);
  });
  const viewSwitch = header.querySelector('#view-switch');
  if (viewSwitch) viewSwitch.before(nav);
  else header.append(nav);
  return nav;
}

/**
 * Kurzbeschriftungen einschalten, sobald der Header im breiten Layout sonst
 * in eine zweite Zeile umbrechen würde (gemessen statt fester Breakpoints).
 * @returns {() => void}  erneut prüfen (nach Titelwechsel)
 */
function fitSwitcher(header, nav) {
  const check = () => {
    nav.classList.remove('is-compact');
    if (document.body.dataset.layout === 'stacked') return;
    const tops = [...header.children].filter((node) => node.offsetParent !== null).map((node) => node.getBoundingClientRect().top);
    if (Math.max(...tops) > Math.min(...tops)) nav.classList.add('is-compact');
  };
  window.addEventListener('resize', check);
  document.fonts?.ready.then(check);
  return check;
}

/**
 * Baut Ansicht + Chat eines Geräts.
 * @param {Object} device   Eintrag aus DEVICES
 * @param {Object} module   Gerätemodul (device.js, default export)
 * @param {HTMLElement} viewAnchor   neuer Container wird dahinter eingefügt
 * @param {HTMLElement} panelAnchor  neues Panel wird dahinter eingefügt
 * @param {Object} [zoom]   Zoom-Steuerung aus js/layout.js (focus/overview)
 */
function mountDevice(device, module, viewAnchor, panelAnchor, zoom) {
  // Klasse view-container: gleiche Container-Regeln wie die QL1-Ansichten
  // (Scrollen beim Zoomen, Abstände je Layout). Ohne data-view-id, damit
  // js/views.js und die QL1-Regeln in devices.css ihn nicht erfassen.
  const container = el('div', 'view-container device-view');
  container.id = `${device.id}-container`;
  container.dataset.deviceView = device.id;
  container.hidden = true;
  const viewport = el('div', 'device-viewport');
  const content = el('div', 'device-console');
  content.dataset.tutRoot = ''; // Bezugsrahmen für Tutorial-Highlights
  content.style.width = `${module.design.width}px`;
  content.style.height = `${module.design.height}px`;
  viewport.append(content);
  container.append(viewport);
  viewAnchor.after(container);

  const built = module.build(content);
  const scale = createScaler({
    container, viewport, content,
    width: module.design.width,
    height: module.design.height,
    maxScale: DEVICE_VIEW.maxScale
  });

  const panel = el('aside', 'device-panel');
  panel.dataset.devicePanel = device.id;
  panel.hidden = true;
  panelAnchor.after(panel);

  // Chat + Tutorials erst beim ersten Einblenden aufbauen: bis dahin bleibt
  // das Panel leer (keine zweiten Eingabefelder/Chatverläufe neben dem QL1).
  const entry = { device, container, panel, scale, tutorials: null };
  entry.activate = () => {
    entry.tutorials ??= initDeviceTutorials({
      device: module,
      root: content,
      panel,
      screenWindows: built.screenWindows,
      rescale: scale,
      zoom
    });
  };
  return entry;
}

/**
 * @param {Object} options
 * @param {ReturnType<import('../views.js').initViews>} options.ql1  QL1-Router
 */
export function createDeviceRouter({ ql1 }) {
  ensureStylesheet();
  applyViewVariables();
  const header = document.querySelector('#app header');
  const qlContainer = document.getElementById('console-container');
  const qlPanel = document.getElementById(PANEL_ID);
  const titleEl = header.querySelector('h1');
  const subtitleEl = header.querySelector('.header-title p');
  const baseDocumentTitle = document.title;
  const switcher = createSwitcher(header);
  const fitHeader = fitSwitcher(header, switcher);
  const mounted = new Map();
  let activeId = DEFAULT_DEVICE;

  const activeEntry = () => mounted.get(activeId);

  /** views-Schnittstelle (wie js/views.js) für das aktive Gerät. */
  const views = {
    rescale: () => (activeEntry() ? activeEntry().scale() : ql1.rescale()),
    scaleInfo: () => (activeEntry() ? activeEntry().scale.info?.() ?? null : ql1.scaleInfo()),
    activeContainer: () => (activeEntry() ? activeEntry().container : ql1.activeContainer()),
    show: () => show()
  };

  /** Chat-Panel des aktiven Geräts bekommt die ID #tutorial-panel, die anderen sind versteckt. */
  function activatePanel(panel) {
    [qlPanel, ...[...mounted.values()].map((entry) => entry.panel)].forEach((node) => {
      const active = node === panel;
      node.hidden = !active;
      if (active) node.id = PANEL_ID;
      else node.removeAttribute('id');
    });
  }

  function show() {
    const device = deviceForHash(location.hash.replace('#', ''));
    const changed = device.id !== activeId;
    const previous = activeEntry();
    activeId = device.id;
    document.body.dataset.device = device.id;
    if (titleEl) titleEl.textContent = device.title;
    if (subtitleEl) subtitleEl.textContent = device.subtitle;
    document.title = device.id === DEFAULT_DEVICE ? baseDocumentTitle : `${device.label} Tutorials`;
    switcher.querySelectorAll('[data-device]').forEach((button) => {
      const selected = button.dataset.device === device.id;
      button.classList.toggle('is-active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    fitHeader();
    // Ein laufendes Tutorial eines anderen Pults beenden (Markierung/Fenster).
    if (changed && previous) previous.tutorials?.engine.stop();
    mounted.forEach((entry, id) => { entry.container.hidden = id !== device.id; });
    const entry = activeEntry();
    entry?.activate();
    activatePanel(entry ? entry.panel : qlPanel);
    if (entry) entry.scale();
    // Zurück zum QL1: Ansicht neu einblenden/skalieren (sie war per CSS
    // versteckt und konnte beim Hash-Wechsel nicht skaliert werden).
    else if (changed) ql1.show();
  }

  /**
   * Lädt und baut alle Gerätemodule.
   * @param {{ zoom?: Object }} [options]
   */
  async function mount({ zoom } = {}) {
    const withModules = DEVICES.filter((device) => device.module);
    const modules = await Promise.all(withModules.map((device) => import(device.module)));
    // Neue Container hinter den letzten QL1-Container (gleicher Flex-Bereich, z. B. #stage).
    const qlViews = [...qlContainer.parentElement.querySelectorAll(':scope > .view-container')];
    let viewAnchor = qlViews[qlViews.length - 1] ?? qlContainer;
    let panelAnchor = qlPanel;
    withModules.forEach((device, index) => {
      const entry = mountDevice(device, modules[index].default, viewAnchor, panelAnchor, zoom);
      panelAnchor = entry.panel;
      viewAnchor = entry.container;
      mounted.set(device.id, entry);
    });
    // Wird NACH dem Listener von js/views.js registriert → läuft danach.
    window.addEventListener('hashchange', show);
  }

  return { views, mount, show, active: () => activeId };
}
