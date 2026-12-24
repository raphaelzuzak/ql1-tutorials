/**
 * software/davinci-resolve/device.js – Gerätemodul DaVinci Resolve (Blackmagic Design),
 * Video → Software.
 *
 * Bausteine: config.js · state.js (Demo-Projekt) · app.js (Oberfläche) ·
 * targets.js · intents.js · explanations.js · tutorials/ · css/davinci-resolve.css.
 *
 * Schritt-Felder (screenParams), die applyStep auswertet:
 *   scenario   'default' = Demo-Projekt ab Werk (nur bei Wechsel angewendet)
 *   page       Seite: edit | color | deliver | …
 *   tool       selection | trim | blade
 *   select     Clip-ID auswählen
 *   split      Clip-ID an der Abspielposition teilen, falls noch nicht geteilt
 *   wheels     { lift, gamma, gain, offset } setzen
 *   preset     Render-Preset setzen
 *   format / codec  Render-Format bzw. Codec setzen
 *   queued     true = mindestens ein Job in der Render Queue
 *   rendered   true = alle Jobs fertig gerendert
 */
import { DESIGN, STYLESHEET, DEFAULT_PLAYHEAD } from './config.js';
import { createResolveState } from './state.js';
import { buildResolveApp } from './app.js';
import { TARGETS } from './targets.js';
import { INTENTS, FALLBACK, EXAMPLES } from './intents.js';
import { EXPLANATIONS } from './explanations.js';
import { TUTORIALS } from './tutorials/index.js';
import { ensureSoftwareStylesheet, createTutorialScreens } from '../shared/components.js';

function ensureStylesheet() {
  if (document.querySelector(`link[href="${STYLESHEET}"]`)) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = STYLESHEET;
  document.head.append(link);
}

function applyStep(store, p) {
  const { actions } = store;
  const state = store.get();
  if (p.page) actions.setPage(p.page);
  if (p.tool) actions.setTool(p.tool);
  if (p.select) actions.selectClip(p.select);
  if (p.split && !state.clips.some((c) => c.id.startsWith(`${p.split}-b`))) {
    const clip = store.clip(p.split);
    if (clip) {
      const tool = store.get().tool;
      actions.setTool('blade');
      actions.clipClicked(p.split, DEFAULT_PLAYHEAD);
      actions.setTool(tool);
    }
  }
  if (p.wheels) Object.entries(p.wheels).forEach(([key, value]) => actions.setWheel(key, Number(value)));
  if (p.preset && state.deliver.preset !== p.preset) actions.setPreset(p.preset);
  if (p.format && state.deliver.format !== p.format) actions.setFormat(p.format);
  if (p.codec && state.deliver.codec !== p.codec) actions.setCodec(p.codec);
  if (p.queued && state.deliver.queue.length === 0) actions.addToQueue();
  if (p.rendered && state.deliver.queue.length && state.deliver.queue.some((j) => j.status !== 'Fertig')) {
    state.deliver.queue.forEach((j) => { j.progress = 100; j.status = 'Fertig'; });
  }
  actions.closeMenu();
}

function createActionHandler(store) {
  const { actions } = store;
  return (action, node) => {
    switch (action) {
      case 'page': actions.setPage(node.dataset.page); break;
      case 'tool': actions.setTool(node.dataset.tool); break;
      case 'bin': actions.setBin(node.dataset.bin); break;
      case 'toggle-pool': actions.toggleMediaPool(); break;
      case 'toggle-inspector': actions.toggleInspector(); break;
      case 'play': actions.play(); break;
      case 'stop': actions.stop(); break;
      case 'to-start': actions.toStart(); break;
      case 'to-end': actions.toEnd(); break;
      case 'color-clip': actions.selectClip(node.dataset.clip); break;
      case 'node': actions.selectNode(Number(node.dataset.node)); break;
      case 'scope': actions.setScope(node.dataset.scope); break;
      case 'wheel-minus': actions.nudgeWheel(node.dataset.wheel, -1); break;
      case 'wheel-plus': actions.nudgeWheel(node.dataset.wheel, 1); break;
      case 'wheels-reset': actions.resetWheels(); break;
      case 'preset': actions.setPreset(node.dataset.preset); break;
      case 'menu': actions.toggleMenu(node.dataset.menu); break;
      case 'format': actions.setFormat(node.dataset.value); break;
      case 'codec': actions.setCodec(node.dataset.value); break;
      case 'add-queue': actions.addToQueue(); break;
      case 'render-all': actions.renderAll(); break;
      case 'clear-queue': actions.clearQueue(); break;
      default: break;
    }
  };
}

export default {
  id: 'davinci-resolve',
  design: { width: DESIGN.width, height: DESIGN.height },
  build(content) {
    ensureSoftwareStylesheet();
    ensureStylesheet();
    const store = createResolveState();
    const app = buildResolveApp(content, store);
    const screens = createTutorialScreens({
      layer: app.layer,
      screens: {},
      onScenario: () => store.actions.reset(),
      onStep: (params) => applyStep(store, params),
      onEnd: () => store.actions.stop()
    });
    app.onAction(createActionHandler(store));
    store.onChange(app.render);
    app.render();
    return { screenWindows: screens.engine, store };
  },
  targets: TARGETS,
  tutorials: TUTORIALS,
  intents: INTENTS,
  fallback: FALLBACK,
  examples: EXAMPLES,
  explanations: EXPLANATIONS,
  greeting: 'Hallo! Das ist eine nachgebaute DaVinci-Resolve-Oberfläche mit dem Demo-Projekt „Imagefilm“. Unten wechselst du zwischen den Seiten Edit, Color und Deliver. Tippe auf ein Element für eine Erklärung oder frag mich, zum Beispiel:',
  placeholder: 'Frag z. B. „Wie exportiere ich ein Video?“'
};
