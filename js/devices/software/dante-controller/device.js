/**
 * software/dante-controller/device.js – Gerätemodul Dante Controller (Audinate).
 *
 * Schnittstelle wie alle Geräte (js/devices/index.js + deviceTutorials.js):
 * { id, design, build(content), targets, tutorials, intents, fallback, examples,
 *   extractParams, explanations, greeting, placeholder }.
 *
 * Bausteine: config.js (Maße, Demo-Daten) · state.js (Demo-Netz) · app.js
 * (Oberfläche) · screens.js (Menü/Dialoge) · scenarios.js (Tutorial-Zustände) ·
 * targets.js · intents.js · explanations.js · tutorials/.
 */
import { DESIGN, DEVICES } from './config.js';
import { createDanteState } from './state.js';
import { buildDanteApp } from './app.js';
import { createDanteScreens } from './screens.js';
import { SCENARIOS } from './scenarios.js';
import { TARGETS } from './targets.js';
import { INTENTS, FALLBACK, EXAMPLES, extractParams } from './intents.js';
import { EXPLANATIONS } from './explanations.js';
import { TUTORIALS } from './tutorials/index.js';
import { ensureSoftwareStylesheet, createTutorialScreens } from '../shared/components.js';
import { fillTemplate } from '../../../tutorials/targets.js';

const DANTE_STYLESHEET = 'css/dante-controller.css';
/** Eigenes Stylesheet nur für Dante Controller (nach dem gemeinsamen geladen). */
function ensureDanteStylesheet() {
  if (document.querySelector('link[href="' + DANTE_STYLESHEET + '"]')) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = DANTE_STYLESHEET;
  document.head.append(link);
}

/** {platzhalter} in allen Texten (auch in Listen/Objekten) durch Tutorial-Parameter ersetzen. */
function resolveDeep(value, params) {
  if (typeof value === 'string') return fillTemplate(value, params);
  if (Array.isArray(value)) return value.map((item) => resolveDeep(item, params));
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, resolveDeep(item, params)]));
  return value;
}
const num = (value) => (typeof value === 'string' && value.trim() !== '' && !Number.isNaN(Number(value)) ? Number(value) : value);

/** Wendet Schritt-/Szenario-Felder auf den Demo-Zustand an (Felder: scenarios.js). */
function applyStep(store, raw) {
  const p = resolveDeep(raw, raw);
  const { actions } = store;
  const state = store.get();
  if (p.tab) actions.setTab(p.tab);
  Object.entries(p.expandRx ?? {}).forEach(([device, open]) => actions.setExpanded('rx', device, open));
  Object.entries(p.expandTx ?? {}).forEach(([device, open]) => actions.setExpanded('tx', device, open));
  (p.unsubscribe ?? []).forEach(([rx, rxCh]) => {
    const sub = store.subscriptionOf(rx, num(rxCh));
    if (sub) actions.ensureSubscription(rx, num(rxCh), sub.txDevice, sub.txChannel, false);
  });
  (p.ensure ?? []).forEach(([rx, rxCh, tx, txCh, on = true]) => actions.ensureSubscription(rx, num(rxCh), tx, num(txCh), on));
  Object.entries(p.sampleRate ?? {}).forEach(([device, rate]) => actions.setSampleRate(device, num(rate)));
  Object.entries(p.latency ?? {}).forEach(([device, ms]) => actions.setLatency(device, num(ms)));
  Object.entries(p.preferred ?? {}).forEach(([device, on]) => actions.setPreferredLeader(device, on));
  if (p.txLabelDefault) {
    const [device, channel, label] = p.txLabelDefault;
    const index = num(channel) - 1;
    if (state.devices[device]?.txLabels[index] === String(num(channel)).padStart(2, '0')) actions.renameTxChannel(device, num(channel), label);
  }
  if (p.deviceNameIf) {
    const [device, name] = p.deviceNameIf;
    const original = DEVICES.find((item) => item.id === device);
    if (original && state.devices[device]?.name === original.name) actions.renameDevice(device, name);
  }
  if (p.savePresetIf && state.savedPreset?.file !== p.savePresetIf) actions.savePreset(p.savePresetIf);
  if ('deviceView' in p) {
    if (p.deviceView) actions.openDeviceView(p.deviceView, p.dvTab ?? state.ui.deviceView.tab);
    else actions.closeDeviceView();
  } else if (p.dvTab) {
    actions.setDeviceViewTab(p.dvTab);
  }
  actions.setDropdown(p.dropdown ?? null);
}

/** Klicks der Oberfläche (data-action) → Demo-Zustand / Fenster. */
function createActionHandler(store, app, screens) {
  const { actions } = store;
  const closeLayer = () => screens.user.hide();
  return (action, node) => {
    const state = store.get();
    const view = state.ui.deviceView;
    switch (action) {
      case 'menu-file': screens.user.show(screens.current() === 'file-menu' ? null : 'file-menu'); break;
      case 'file-save-preset': screens.user.show('preset-dialog', {}); break;
      case 'file-load-preset': actions.loadPreset(); closeLayer(); break;
      case 'file-exit': closeLayer(); break;
      case 'preset-save': actions.savePreset(app.readInput('.dc-preset-input').trim() || 'Preset.xml'); closeLayer(); break;
      case 'preset-cancel': case 'rename-cancel': closeLayer(); break;
      case 'rename-ok': {
        const input = app.root.querySelector('.dc-rename-input');
        if (input) actions.renameTxChannel(input.dataset.device, Number(input.dataset.channel), input.value);
        closeLayer();
        break;
      }
      case 'tool-device-view': actions.openDeviceView(); break;
      case 'tool-refresh': actions.refresh(); break;
      case 'tool-filter': actions.toggleFilter(); break;
      case 'tool-clock-monitor': case 'status-clock': actions.setTab('clock'); break;
      case 'tool-events': case 'status-events': actions.setTab('events'); break;
      case 'tab': actions.setTab(node.dataset.tab); break;
      case 'toggle-rx': actions.toggleExpanded('rx', node.dataset.device); break;
      case 'toggle-tx': actions.toggleExpanded('tx', node.dataset.device); break;
      case 'xp': actions.toggle(node.dataset.rx, Number(node.dataset.rxCh), node.dataset.tx, Number(node.dataset.txCh)); break;
      case 'clock-pref': actions.setPreferredLeader(node.dataset.device, !state.devices[node.dataset.device].preferredLeader); break;
      case 'dv-close': actions.closeDeviceView(); break;
      case 'dv-tab': actions.setDeviceViewTab(node.dataset.tab); break;
      case 'dv-dd': actions.setDropdown(state.ui.dropdown === node.dataset.dd ? null : node.dataset.dd); break;
      case 'dv-device-opt': actions.setDeviceViewDevice(node.dataset.device); break;
      case 'dv-sr-opt': actions.setSampleRate(view.device, Number(node.dataset.value)); actions.setDropdown(null); break;
      case 'dv-lat-opt': actions.setLatency(view.device, Number(node.dataset.value)); actions.setDropdown(null); break;
      case 'dv-rename-apply': actions.renameDevice(view.device, app.readInput('[data-control="dc-dv-rename-input"]')); break;
      case 'dv-tx-label': screens.user.show('rename-dialog', { device: view.device, channel: node.dataset.channel }); break;
      default: break; // Menüs ohne Inhalt (Device, View, Help): nur Aufleuchten
    }
  };
}

export default {
  id: 'dante-controller',
  design: { width: DESIGN.width, height: DESIGN.height },
  build(content) {
    ensureSoftwareStylesheet();
    ensureDanteStylesheet();
    const store = createDanteState();
    const app = buildDanteApp(content, store);
    const screens = createTutorialScreens({
      layer: app.layer,
      screens: createDanteScreens(store),
      onScenario: (name, params) => {
        store.actions.reset();
        applyStep(store, { ...params, ...(SCENARIOS[name] ?? {}) });
      },
      onStep: (params) => applyStep(store, params),
      onEnd: () => store.actions.setDropdown(null)
    });
    app.onAction(createActionHandler(store, app, screens));
    store.onChange(app.render);
    app.render();
    return { screenWindows: screens.engine, store };
  },
  targets: TARGETS,
  tutorials: TUTORIALS,
  intents: INTENTS,
  fallback: FALLBACK,
  examples: EXAMPLES,
  extractParams,
  explanations: EXPLANATIONS,
  greeting: 'Hallo! Hier lernst du Dante Controller (Audinate) an einem Demo-Netz mit QL1, Rio1608-D2 und einem Laptop mit Dante Virtual Soundcard. Tippe auf ein Element für eine Erklärung oder frag mich, zum Beispiel:',
  placeholder: 'Frag z. B. „Rio Eingang 1 auf QL1 Kanal 1 routen“'
};
