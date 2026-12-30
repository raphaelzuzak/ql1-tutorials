/**
 * astera/app/build.js – Baut die Astera App auf einem Tablet in das Gerätefeld
 * und zeichnet sie bei jeder Zustandsänderung neu (nur die geänderten Bereiche).
 *
 * Schnittstelle zu js/devices/index.js: buildAsteraApp(content) → { screenWindows, app }.
 * screenWindows ist hier die „Szenen“-Fassade (scenes.js): Tutorial-Schritte
 * mit `screen: '<szene>'` versetzen die App in den passenden Zustand.
 */
import { el } from '../../../dom.js';
import { applyZoomReserve } from '../zoomReserve.js';
import { DESIGN, METRICS, TABS, TEXT } from './config.js';
import { createAppState } from './state.js';
import { createButton, createIconButton, setControl } from './components.js';
import { icon } from './icons.js';
import { brightnessView, editorView, lightsView, programsView, targetsView } from './views.js';
import { buildSheet } from './sheets.js';
import { createSceneWindows } from './scenes.js';

const STYLESHEET = 'css/astera-app.css';
const PAGES = { lights: lightsView, targets: targetsView, programs: programsView, editor: editorView, brightness: brightnessView };

/** Lädt css/astera-app.css einmalig (gleiches Muster wie css/av-devices.css). */
function ensureStylesheet() {
  if (document.querySelector(`link[href="${STYLESHEET}"]`)) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = STYLESHEET;
  document.head.append(link);
}

/** METRICS (camelCase) → CSS-Variablen --aa-kebab-case in px. */
function applyMetrics(node) {
  Object.entries(METRICS).forEach(([key, value]) => {
    node.style.setProperty(`--aa-${key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}`, `${value}px`);
  });
}

function statusBar() {
  const bar = el('div', 'aa-status-bar');
  bar.append(el('span', '', TEXT.statusTime), el('span', 'aa-status-bar__right', `ᛒ  ${TEXT.statusBattery}`));
  return bar;
}

function header(app, s) {
  const head = el('header', 'aa-header');
  head.append(el('h1', 'aa-header__title', TEXT.appName));
  const bridge = s.bridges[0];
  const chip = createButton({
    control: 'aa-bridge-chip', label: bridge ? `${TEXT.bridgeLabel}: ${bridge.name}` : TEXT.noBridge,
    className: `aa-bridgechip ${bridge ? 'is-ok' : 'is-missing'}`, onClick: () => app.openSheet({ id: 'bridges' })
  });
  if (bridge) {
    chip.innerHTML = `${icon('bluetooth')}<span><b>${bridge.name}</b><small>${bridge.status === 'connected' ? TEXT.bridgeConnected : TEXT.bridgeConnecting}</small></span>`;
  } else {
    chip.textContent = TEXT.noBridge;
  }
  const menu = createIconButton({ control: 'aa-menu', label: TEXT.menuTitle, iconName: 'menu', onClick: () => app.openSheet({ id: 'menu' }) });
  head.append(chip, menu);
  return head;
}

function tabBar(app, s) {
  const bar = el('nav', 'aa-tabbar');
  setControl(bar, 'aa-tabbar', 'Tabs');
  TABS.forEach((tab) => {
    const button = createButton({
      control: `aa-tab-${tab.id}`, label: tab.title, className: `aa-tab ${tab.id === s.tab ? 'is-active' : ''}`,
      pressed: tab.id === s.tab, onClick: () => app.setTab(tab.id)
    });
    button.innerHTML = `${icon(tab.icon)}<span>${tab.label}</span>`;
    bar.append(button);
  });
  return bar;
}

function sheetLayer(app, s) {
  const layer = el('div', 'aa-sheetlayer');
  if (s.pairing) {
    layer.classList.add('is-open');
    const box = el('div', 'aa-sheet aa-sheet--pairing');
    setControl(box, 'aa-pairing', TEXT.pairing);
    box.append(el('h3', 'aa-sheet__title', TEXT.pairing), el('p', 'aa-hint', TEXT.pairHint), el('div', 'aa-progress'));
    layer.append(box);
    return layer;
  }
  const sheet = s.sheet ? buildSheet(app, s) : null;
  if (!sheet) return layer;
  layer.classList.add('is-open');
  layer.addEventListener('click', (event) => { if (event.target === layer) app.closeSheet(); });
  const box = el('div', `aa-sheet ${sheet.wide ? 'aa-sheet--wide' : ''}`);
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-label', sheet.title);
  setControl(box, `aa-sheet-${s.sheet.id}`);
  const bar = el('div', 'aa-sheet__bar');
  bar.append(el('h3', 'aa-sheet__title', sheet.title), createIconButton({ control: 'aa-sheet-close', label: 'Close', iconName: 'close', className: 'aa-iconbtn--small', onClick: () => app.closeSheet() }));
  const body = el('div', 'aa-sheet__body');
  body.append(sheet.body);
  box.append(bar, body);
  if (sheet.footer.length) {
    const footer = el('div', 'aa-sheet__footer');
    footer.append(...sheet.footer);
    box.append(footer);
  }
  layer.append(box);
  return layer;
}

function toast(s) {
  const node = el('div', 'aa-toast');
  if (s.toast) { node.textContent = s.toast; node.classList.add('is-visible'); node.setAttribute('role', 'status'); }
  return node;
}

/**
 * @param {HTMLElement} content  Gerätefeld (Größe = DESIGN)
 */
export function buildAsteraApp(content) {
  ensureStylesheet();
  const app = createAppState();
  const tablet = el('div', 'aa-tablet');
  tablet.style.width = `${DESIGN.width}px`;
  tablet.style.height = `${DESIGN.height}px`;
  applyMetrics(tablet);
  const camera = el('span', 'aa-camera');
  const screen = el('div', 'aa-screen');
  tablet.append(camera, screen);
  content.append(tablet);
  applyZoomReserve(content);

  // Bereiche mit Signatur: nur neu zeichnen, wenn sich ihre Eingaben geändert haben
  // (so bleiben z. B. Erklärfenster-Anker und Eingabefokus erhalten).
  const regions = [
    { key: 'status', build: () => statusBar(), sig: () => '' },
    { key: 'header', build: (s) => header(app, s), sig: (s) => JSON.stringify([s.bridges]) },
    { key: 'main', build: (s) => PAGES[s.tab](app, s), sig: (s) => JSON.stringify([s.tab, s.bridges.length, s.lights, s.selectedLights, s.targets, s.selectedTargets, s.targetsView, s.programs, s.editor, s.favorites, s.master, s.pairing]) },
    { key: 'tabbar', build: (s) => tabBar(app, s), sig: (s) => s.tab },
    { key: 'sheet', build: (s) => sheetLayer(app, s), sig: (s) => JSON.stringify([s.sheet, s.pairing, s.dmx, s.selectedLights, s.favorites, s.lights.map((l) => l.id)]) },
    { key: 'toast', build: (s) => toast(s), sig: (s) => s.toast ?? '' }
  ];
  const slots = new Map();
  regions.forEach((region) => {
    const slot = el('div', `aa-region aa-region--${region.key}`);
    slots.set(region.key, { slot, sig: null, region });
    screen.append(slot);
  });

  function render(s = app.get()) {
    screen.dataset.tab = s.tab;
    slots.forEach((entry) => {
      const sig = entry.region.sig(s);
      if (sig === entry.sig) return;
      entry.sig = sig;
      entry.slot.replaceChildren(entry.region.build(s));
    });
  }
  app.subscribe(render);
  render();
  return { app, screenWindows: createSceneWindows(app) };
}
