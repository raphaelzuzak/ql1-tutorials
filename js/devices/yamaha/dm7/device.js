/**
 * yamaha/dm7/device.js – Modul-Einstieg für Yamaha DM7.
 */
import { ensureYamahaDmStylesheet, createDmScreens } from '../dm-common/components.js';
import { DESIGN } from './config.js';
import { createDm7State } from './state.js';
import { createDm7Screens } from './screens.js';
import { buildDm7Console } from './console.js';
import { TARGETS } from './targets.js';
import { TUTORIALS } from './tutorials/index.js';
import { INTENTS, EXAMPLES, FALLBACK, extractParams } from './intents.js';
import { EXPLANATIONS } from './explanations.js';

export default {
  id: 'dm7',
  design: { width: DESIGN.width, height: DESIGN.height },
  build(content) {
    ensureYamahaDmStylesheet();
    const store = createDm7State();
    const ui = buildDm7Console(content, store);
    let currentScreen = null;

    const screens = createDmScreens({
      layer: ui.layer,
      screens: createDm7Screens(store),
      onScenario: () => store.actions.reset(),
      onStep: (params, screenId) => {
        if (params.channel) store.actions.selectChannel(params.channel);
        if (params.scene) store.actions.selectScene(params.scene);
        currentScreen = screenId ?? null;
        store.actions.setTab(screenId ?? 'ch-view');
      },
      onEnd: () => {
        currentScreen = null;
        store.actions.setTab('ch-view');
      }
    });

    const refreshOverlay = () => {
      if (currentScreen) screens.user.show(currentScreen);
    };

    ui.onAction((action, payload) => {
      switch (action) {
        case 'sel': store.actions.selectChannel(payload.chId); break;
        case 'on': store.actions.toggleOn(payload.chId); break;
        case 'cue': store.actions.toggleCue(payload.chId); break;
        case 'fader': store.actions.setFader(payload.chId, payload.val); break;
        case 'set-bank': store.actions.setBank(payload.bank); break;
        case 'toggle-sof': store.actions.toggleSof(); break;
        case 'open-tab':
          store.actions.setTab(payload.tab);
          if (payload.tab === 'ch-view') {
            currentScreen = null;
            screens.user.hide();
          } else {
            currentScreen = payload.tab;
            screens.user.show(currentScreen);
          }
          break;
        case 'close-screen':
          currentScreen = null;
          store.actions.setTab('ch-view');
          screens.user.hide();
          break;
        case 'enc-gain':
        case 'enc-hpf':
          currentScreen = 'ha-gain';
          store.actions.setTab('ha-gain');
          screens.user.show('ha-gain');
          break;
        case 'enc-eq':
          currentScreen = 'eq';
          store.actions.setTab('eq');
          screens.user.show('eq');
          break;
        case 'enc-tnt':
          store.actions.adjustGain(1);
          break;
        case 'gain-delta': store.actions.adjustGain(Number(payload.val)); break;
        case 'toggle-48v': store.actions.togglePhantom(); break;
        case 'toggle-hpf': store.actions.toggleHpf(); break;
        case 'hpf-delta': store.actions.adjustHpfFreq(Number(payload.val)); break;
        case 'toggle-eq': store.actions.toggleEq(); break;
        case 'eq-band': store.actions.selectEqBand(payload.val); break;
        case 'eq-gain': store.actions.adjustEqBand('gain', Number(payload.val)); break;
        case 'eq-freq': store.actions.adjustEqBand('freq', Number(payload.val)); break;
        case 'select-scene': store.actions.selectScene(payload.val); break;
        case 'store-scene': store.actions.storeScene(); break;
        case 'recall-scene': store.actions.recallScene(); break;
        case 'dante-patch': store.actions.setDantePatch(payload.ch, payload.rio); break;
        default: break;
      }
      refreshOverlay();
    });

    store.onChange(ui.render);
    ui.render();
    return { screenWindows: screens.engine, store };
  },
  targets: TARGETS,
  tutorials: TUTORIALS,
  intents: INTENTS,
  fallback: FALLBACK,
  examples: EXAMPLES,
  extractParams,
  explanations: EXPLANATIONS,
  greeting: 'Willkommen an der Yamaha DM7 (schematische Oberfläche mit Dual-12,1″-Touchscreens & 7″-Utility-Screen). Tippe auf ein Bedienelement für eine Erklärung oder starte direkt ein Tutorial:',
  placeholder: 'Frag z. B. „Gain & HPF auf Kanal 7“ oder „Scene speichern“'
};
