/**
 * software/logic-pro/device.js – Gerätemodul Logic Pro (Apple), schematisch.
 *
 * Bausteine: config.js · state.js (Demo-Projekt) · app.js (Oberfläche) ·
 * screens.js (Dialoge/Menüs) · targets.js · intents.js · explanations.js · tutorials/.
 *
 * Schritt-Felder (screenParams), die applyStep auswertet:
 *   scenario     'default' = Demo-Projekt ab Werk (nur bei Wechsel angewendet)
 *   select       Spur-ID auswählen
 *   mixer        true|false Mixer zeigen
 *   ensureTrack  Spurtyp oder Liste: legt je Typ eine neue Spur an, falls noch keine dieses Typs existiert
 *   ensureFx     [strip, slot, plugin]  ('track' = gewählte Spur, 'aux' = Aux der ersten Send)
 *   ensureSend   [spurId, slot, bus]
 *   sendLevel    [spurId, slot, dB]
 *   arm          [spurId, true|false]  Record Enable
 *   stop         true = Transport anhalten
 */
import { DESIGN, INPUTS, DEMO_TRACKS, TRANSPORT } from './config.js';
import { createLogicState } from './state.js';
import { buildLogicApp } from './app.js';
import { createLogicScreens } from './screens.js';
import { TARGETS } from './targets.js';
import { INTENTS, FALLBACK, EXAMPLES, extractParams } from './intents.js';
import { EXPLANATIONS } from './explanations.js';
import { TUTORIALS } from './tutorials/index.js';
import { ensureSoftwareStylesheet, createTutorialScreens } from '../shared/components.js';
import { fillTemplate } from '../../../tutorials/targets.js';
import { initLogicZoomAlign } from './zoomAlign.js';

const resolve = (value, params) => (typeof value === 'string' ? fillTemplate(value, params)
  : Array.isArray(value) ? value.map((item) => resolve(item, params)) : value);

function applyStep(store, raw) {
  const p = Object.fromEntries(Object.entries(raw).map(([key, value]) => [key, resolve(value, raw)]));
  const { actions } = store;
  const state = store.get();
  if (p.select) actions.select(p.select);
  // ensureTrack: ein Typ oder Liste von Typen; legt je Typ höchstens eine neue Spur an
  // (damit „Weiter“ nach einem Klick auf „Erstellen“ keine doppelte Spur erzeugt).
  if (p.ensureTrack) {
    const wanted = Array.isArray(p.ensureTrack) ? p.ensureTrack : [p.ensureTrack];
    wanted.forEach((type) => {
      const exists = store.get().tracks.slice(DEMO_TRACKS.length).some((t) => t.type === type);
      if (!exists) actions.addTrack(type, INPUTS[0]);
    });
  }
  if (p.ensureSend) actions.setSend(...p.ensureSend);
  if (p.ensureFx) actions.insertPlugin(...p.ensureFx);
  if (p.sendLevel) actions.setSendLevel(...p.sendLevel);
  if (p.arm) actions.setTrackFlag(p.arm[0], 'rec', p.arm[1]);
  if (p.stop) actions.stop();
  if ('mixer' in p) actions.setMixer(Boolean(p.mixer));
  // menu: 'track' | 'mix' öffnet das Menü, null schließt es; ohne Angabe wird ein offenes Menü geschlossen
  actions.setMenu(p.menu ?? null);
  if ('automation' in p) actions.setAutomation(Boolean(p.automation));
  if (p.autoParam) actions.setAutomationParameter(p.autoParam[0], p.autoParam[1]);
  if (p.autoPoint) actions.addAutomationPoint(...p.autoPoint);
  if (p.input) actions.setInput(p.input[0], p.input[1]);
}

function createActionHandler(store, screens, dialog) {
  const { actions } = store;
  const hide = () => screens.user.hide();
  const stripRef = (node) => {
    const ref = node.dataset.strip;
    return /^\d+$/.test(ref) ? Number(ref) : ref;
  };
  return (action, node) => {
    if (action !== 'menu-open' && store.get().ui.menu) actions.setMenu(null);
    switch (action) {
      case 'menu-open': actions.setMenu(store.get().ui.menu === node.dataset.menu ? null : node.dataset.menu); break;
      case 'menu-new-audio': actions.addTrack('audio', INPUTS[0]); actions.setMenu(null); break;
      case 'menu-new-instrument': actions.addTrack('instrument', INPUTS[0]); actions.setMenu(null); break;
      case 'ui-library': actions.toggleUi('library'); break;
      case 'ui-browser': actions.toggleUi('browser'); break;
      case 'track-input': actions.toggleTrackFlag(node.dataset.track, 'inputMonitor'); break;
      case 'lib-patch': actions.setPatch(node.dataset.patch); break;
      case 'ui-none': break;
      case 'ui-editors': actions.toggleUi('editors'); break;
      case 'ui-inspector': actions.toggleUi('inspector'); break;
      case 'ui-mixer': actions.setMixer(!store.get().ui.mixer); actions.setMenu(null); break;
      case 'tr-play': store.get().ui.playing ? actions.stop() : actions.play(); break;
      case 'tr-stop': actions.stop(); break;
      case 'tr-record': actions.play({ record: true }); break;
      case 'tr-rewind': actions.rewind(); break;
      case 'tr-forward': actions.forward(); break;
      case 'tr-cycle': actions.toggleUi('cycle'); break;
      case 'tr-metronome': actions.toggleUi('metronome'); break;
      case 'track-new': actions.setMenu(null); screens.user.show('new-track', { type: dialog.type, inputIndex: dialog.input }); break;
      case 'track-select': actions.select(node.dataset.track); break;
      case 'track-mute': actions.toggleTrackFlag(node.dataset.track, 'mute'); break;
      case 'track-solo': actions.toggleTrackFlag(node.dataset.track, 'solo'); break;
      case 'track-rec': actions.toggleTrackFlag(node.dataset.track, 'rec'); break;
      case 'strip-mute': actions.toggleStripFlag(stripRef(node), 'mute'); break;
      case 'strip-solo': actions.toggleStripFlag(stripRef(node), 'solo'); break;
      case 'nt-type': dialog.type = node.dataset.type; screens.user.show('new-track', { type: dialog.type, inputIndex: dialog.input }); break;
      case 'nt-input': dialog.input = (dialog.input + 1) % INPUTS.length; screens.user.show('new-track', { type: dialog.type, inputIndex: dialog.input }); break;
      case 'nt-cancel': case 'layer-close': hide(); break;
      case 'nt-create': actions.addTrack(node.dataset.type, node.dataset.input); hide(); break;
      case 'fx-slot': {
        const ref = stripRef(node);
        const plugin = store.strip(ref)?.fx[Number(node.dataset.slot) - 1];
        if (plugin) screens.user.show('plugin-window', { plugin, strip: ref });
        else screens.user.show('plugin-menu', { strip: ref, slot: node.dataset.slot });
        break;
      }
      case 'plugin-cat': screens.user.show('plugin-menu', { strip: node.dataset.strip, slot: node.dataset.slot, open: node.dataset.cat }); break;
      case 'plugin-pick': {
        const ref = stripRef(node);
        actions.insertPlugin(ref, node.dataset.slot, node.dataset.plugin);
        screens.user.show('plugin-window', { plugin: node.dataset.plugin, strip: ref });
        break;
      }
      case 'input-slot': {
        const t = store.track(node.dataset.strip);
        if (t?.type === 'audio') screens.user.show('input-menu', { track: t.id });
        break;
      }
      case 'input-pick': actions.setInput(node.dataset.track, node.dataset.input); hide(); break;
      case 'ui-automation': actions.setAutomation(!store.get().ui.automation); actions.setMenu(null); break;
      case 'auto-param': screens.user.show('auto-menu', { track: Number(node.dataset.track) }); break;
      case 'auto-param-pick': actions.setAutomationParameter(node.dataset.track, node.dataset.param); hide(); break;
      case 'auto-spot': actions.addAutomationPoint(node.dataset.track, Number(node.dataset.bar), Number(node.dataset.value)); break;
      case 'auto-lane': {
        const lane = node.getBoundingClientRect();
        const x = (event.clientX - lane.left) / lane.width;
        const y = (event.clientY - lane.top) / lane.height;
        const bar = Math.round((x * TRANSPORT.bars + 1) * 4) / 4;
        actions.addAutomationPoint(node.dataset.track, bar, Math.max(0, Math.min(1, 1 - y)));
        break;
      }
      case 'send-slot': screens.user.show('send-menu', { strip: node.dataset.strip, slot: node.dataset.slot }); break;
      case 'send-pick': {
        const ref = stripRef(node);
        const id = ref === 'track' ? store.get().selected : ref;
        actions.setSend(id, node.dataset.slot, node.dataset.bus);
        hide();
        break;
      }
      default: break;
    }
  };
}

export default {
  id: 'logic-pro',
  design: { width: DESIGN.width, height: DESIGN.height },
  build(content) {
    ensureSoftwareStylesheet();
    const store = createLogicState();
    const app = buildLogicApp(content, store);
    const dialog = { type: 'instrument', input: 0 };
    const screens = createTutorialScreens({
      layer: app.layer,
      screens: createLogicScreens(store, dialog),
      onScenario: () => store.actions.reset(),
      onStep: (params) => applyStep(store, params),
      onEnd: () => store.actions.stop()
    });
    app.onAction(createActionHandler(store, screens, dialog));
    initLogicZoomAlign(app.root);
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
  greeting: 'Hallo! Das ist eine schematische Logic-Pro-Oberfläche mit einem Demo-Projekt (Kick, Vocals, Guitar, Keys). Tippe auf ein Element für eine Erklärung oder frag mich, zum Beispiel:',
  placeholder: 'Frag z. B. „Hall auf einen Bus legen“'
};
