/**
 * yamaha/dm3/device.js – Modul-Einstieg für Yamaha DM3.
 */
import { ensureYamahaDmStylesheet, createDmScreens } from '../dm-common/components.js';
import { DESIGN } from './config.js';
import { createDm3State } from './state.js';
import { createDm3Screens } from './screens.js';
import { buildDm3Console } from './console.js';
import { TARGETS } from './targets.js';
import { TUTORIALS } from './tutorials/index.js';
import { INTENTS, EXAMPLES, FALLBACK, extractParams } from './intents.js';
import { EXPLANATIONS } from './explanations.js';

export default {
  id: 'dm3',
  design: { width: DESIGN.width, height: DESIGN.height },
  build(content) {
    ensureYamahaDmStylesheet();
    const store = createDm3State();
    const ui = buildDm3Console(content, store);
    let currentScreen = null;

    const screens = createDmScreens({
      layer: ui.layer,
      screens: createDm3Screens(store),
      onScenario: () => store.actions.reset(),
      onStep: (params, screenId) => {
        if (params.channel) store.actions.selectChannel(params.channel);
        if (params.scene) store.actions.selectScene(params.scene);
        currentScreen = screenId ?? null;
        store.actions.setTab(screenId ?? 'home');
      },
      onEnd: () => {
        currentScreen = null;
        store.actions.setTab('home');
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
          if (payload.tab === 'home') {
            currentScreen = null;
            screens.user.hide();
          } else {
            currentScreen = payload.tab;
            screens.user.show(currentScreen);
          }
          break;
        case 'close-screen':
          currentScreen = null;
          store.actions.setTab('home');
          screens.user.hide();
          break;
        case 'enc-tnt': store.actions.turnTnt(); break;
        case 'enc-phones': store.actions.turnPhones(); break;
        case 'gain-delta': store.actions.adjustGain(Number(payload.val)); break;
        case 'toggle-48v': store.actions.togglePhantom(); break;
        case 'toggle-hpf': store.actions.toggleHpf(); break;
        case 'focus-hpf': store.actions.setTntTarget('hpf'); break;
        case 'hpf-delta': store.actions.adjustHpfFreq(Number(payload.val)); break;
        case 'toggle-eq': store.actions.toggleEq(); break;
        case 'eq-band': store.actions.selectEqBand(payload.val); break;
        case 'eq-gain': store.actions.adjustEqBand('gain', Number(payload.val)); break;
        case 'select-scene': store.actions.selectScene(payload.val); break;
        case 'store-scene': store.actions.storeScene(); break;
        case 'recall-scene': store.actions.recallScene(); break;
        case 'dante-patch': store.actions.setDantePatch(payload.ch, payload.tio); break;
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
  greeting: 'Willkommen an der Yamaha DM3 (schematische Oberfläche mit 9″-Touchscreen, TOUCH AND TURN & 8+1 Motorfadern). Hinweis: Dante ist nur auf der DM3 (Dante-Version) vorhanden. Tippe auf ein Element für eine Erklärung oder starte ein Tutorial:',
  placeholder: 'Frag z. B. „Gain & HPF auf Kanal 6“ oder „Scene speichern“'
};
