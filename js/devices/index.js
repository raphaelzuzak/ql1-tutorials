/**
 * devices/index.js – Geräteauswahl und Geräte-Router.
 */
import { DEVICES, DEFAULT_DEVICE, DEVICE_VIEW } from './config.js';
import { validateCatalog } from './catalog.js';
import { el } from '../dom.js';
import { createScaler } from '../scaling.js';
import { initDeviceTutorials } from './deviceTutorials.js';
import { createDevicePicker } from './picker.js';
import { registerExplanations } from '../explain/registry.js';

const STYLESHEET = 'css/devices.css';
const PANEL_ID = 'tutorial-panel';

function isLive(device) {
  return device.status !== 'soon';
}

function deviceForHash(hash) {
  return DEVICES.find((device) => isLive(device) && device.hashes?.includes(hash))
    ?? DEVICES.find((device) => isLive(device) && device.id === DEFAULT_DEVICE);
}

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

function mountDevice(device, module, viewAnchor, panelAnchor, zoom) {
  const design = module?.design ?? { width: 1000, height: 600 };
  const container = el('div', 'view-container device-view');
  container.id = `${device.id}-container`;
  container.dataset.deviceView = device.id;
  container.hidden = true;
  const viewport = el('div', 'device-viewport');
  const content = el('div', 'device-console');
  content.dataset.tutRoot = '';
  content.style.width = `${design.width}px`;
  content.style.height = `${design.height}px`;
  viewport.append(content);
  container.append(viewport);
  viewAnchor.after(container);

  if (module?.explanations) registerExplanations(module.explanations, device.id);

  let built = {};
  try {
    if (typeof module?.build === 'function') {
      built = module.build(content) ?? {};
    } else {
      content.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#aaa;">${device.label} – Modul unvollständig</div>`;
    }
  } catch (err) {
    console.error(`Fehler beim Aufbau von ${device.id}:`, err);
    content.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#f88;">Fehler bei ${device.label}</div>`;
  }

  const scale = createScaler({
    container, viewport, content,
    width: design.width,
    height: design.height,
    maxScale: DEVICE_VIEW.maxScale
  });

  const panel = el('aside', 'device-panel');
  panel.dataset.devicePanel = device.id;
  panel.hidden = true;
  panelAnchor.after(panel);

  const entry = { device, container, panel, scale, tutorials: null };
  entry.activate = () => {
    try {
      entry.tutorials ??= initDeviceTutorials({
        device: module ?? {},
        root: content,
        panel,
        screenWindows: built.screenWindows,
        rescale: scale,
        zoom
      });
    } catch (err) {
      console.error(`Tutorial-Init für ${device.id} fehlgeschlagen:`, err);
    }
  };
  return entry;
}

export function createDeviceRouter({ ql1 }) {
  ensureStylesheet();
  applyViewVariables();
  const header = document.querySelector('#app header');
  const qlContainer = document.getElementById('console-container');
  const qlPanel = document.getElementById(PANEL_ID);
  const titleEl = header.querySelector('h1');
  const subtitleEl = header.querySelector('.header-title p');
  const baseDocumentTitle = document.title;
  const picker = createDevicePicker(header);
  validateCatalog(DEVICES).forEach((problem) => console.warn(`Gerätekatalog: ${problem}`));
  const mounted = new Map();
  let activeId = DEFAULT_DEVICE;

  const activeEntry = () => mounted.get(activeId);

  const views = {
    rescale: () => (activeEntry() ? activeEntry().scale() : ql1.rescale()),
    scaleInfo: () => (activeEntry() ? activeEntry().scale.info?.() ?? null : ql1.scaleInfo()),
    activeContainer: () => (activeEntry() ? activeEntry().container : ql1.activeContainer()),
    show: () => show()
  };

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
    picker.setActive(device.id);
    if (changed) picker.close();
    if (changed && previous) previous.tutorials?.engine.stop();
    mounted.forEach((entry, id) => { entry.container.hidden = id !== device.id; });
    const entry = activeEntry();
    entry?.activate();
    activatePanel(entry ? entry.panel : qlPanel);
    if (entry) entry.scale();
    else if (changed) ql1.show();
  }

  async function mount({ zoom } = {}) {
    const withModules = DEVICES.filter((device) => isLive(device) && device.module);
    const modules = await Promise.all(withModules.map(async (device) => {
      try {
        return await import(device.module);
      } catch (err) {
        console.error(`Modul ${device.id} konnte nicht geladen werden:`, err);
        return { default: null };
      }
    }));
    const qlViews = [...qlContainer.parentElement.querySelectorAll(':scope > .view-container')];
    let viewAnchor = qlViews[qlViews.length - 1] ?? qlContainer;
    let panelAnchor = qlPanel;
    withModules.forEach((device, index) => {
      const mod = modules[index]?.default;
      const entry = mountDevice(device, mod, viewAnchor, panelAnchor, zoom);
      panelAnchor = entry.panel;
      viewAnchor = entry.container;
      mounted.set(device.id, entry);
    });
    window.addEventListener('hashchange', show);
  }

  return { views, mount, show, active: () => activeId };
}
