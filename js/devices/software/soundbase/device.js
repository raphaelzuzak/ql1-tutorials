/**
 * software/soundbase/device.js – Gerätemodul SoundBase (soundbase.app), App Coord.
 *
 * Recherche-Ergebnis und Annahmen: siehe config.js. Die Oberfläche ist eine
 * schematische Nachbildung nach der öffentlichen Doku; die Info-Karte rechts
 * erklärt, was SoundBase ist, und bittet um Rückmeldung, falls ein anderes
 * Produkt gemeint ist.
 *
 * Schritt-Felder (screenParams), die applyStep auswertet:
 *   scenario     'fresh' = Start-Inventar ohne Frequenzen, 'coordinated' = schon koordiniert
 *   app, view    App (coord …) und Ansicht (inventory, spectrum, monitoring, reports)
 *   ensureAdded  Modell: fügt das Gerät hinzu, falls noch nicht geschehen
 *   coordinated, discovered, deployed  true = Schritt als erledigt sicherstellen
 */
import { DESIGN } from './config.js';
import { createSoundbaseState } from './state.js';
import { buildSoundbaseApp } from './app.js';
import { createSoundbaseScreens } from './screens.js';
import { TARGETS } from './targets.js';
import { INTENTS, FALLBACK, EXAMPLES } from './intents.js';
import { EXPLANATIONS } from './explanations.js';
import { TUTORIALS } from './tutorials/index.js';
import { ensureSoftwareStylesheet, createTutorialScreens } from '../shared/components.js';

function applyScenario(store, name) {
  store.actions.reset();
  if (name === 'coordinated') store.actions.coordinate();
}

function applyStep(store, p) {
  const { actions } = store;
  const state = store.get();
  if (p.app) actions.setApp(p.app);
  if (p.view) actions.setView(p.view);
  if (p.ensureAdded && !state.added.includes(p.ensureAdded)) actions.addDevice(p.ensureAdded);
  if (p.coordinated && state.channels.some((c) => !c.freq)) actions.coordinate();
  if (p.discovered) actions.discover();
  if (p.deployed && state.channels.some((c) => c.freq && c.status !== 'deployed')) actions.deploy();
}

function createActionHandler(store, screens, dialog) {
  const { actions } = store;
  return (action, node) => {
    switch (action) {
      case 'app': actions.setApp(node.dataset.app); break;
      case 'view': actions.setView(node.dataset.view); break;
      case 'add': dialog.model = null; screens.user.show('add-dialog', {}); break;
      case 'add-model': dialog.model = node.dataset.model; screens.user.show('add-dialog', { model: dialog.model }); break;
      case 'add-confirm': if (node.dataset.model) actions.addDevice(node.dataset.model); screens.user.hide(); break;
      case 'layer-close': screens.user.hide(); break;
      case 'coordinate': actions.coordinate(); break;
      case 'discover': actions.discover(); break;
      case 'deploy': actions.deploy(); break;
      default: break;
    }
  };
}

export default {
  id: 'soundbase',
  design: { width: DESIGN.width, height: DESIGN.height },
  build(content) {
    ensureSoftwareStylesheet();
    const store = createSoundbaseState();
    const app = buildSoundbaseApp(content, store);
    const dialog = { model: null };
    const screens = createTutorialScreens({
      layer: app.layer,
      screens: createSoundbaseScreens(dialog),
      onScenario: (name) => applyScenario(store, name),
      onStep: (params) => applyStep(store, params)
    });
    app.onAction(createActionHandler(store, screens, dialog));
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
  greeting: 'Hallo! „Soundbase“ habe ich als SoundBase (soundbase.app) eingeordnet – eine Plattform für Audio-Teams; nachgebaut ist die App Coord (Funkfrequenzen) als schematische Demo. Meinst du etwas anderes, schreib mir Hersteller oder Link. Frag z. B.:',
  placeholder: 'Frag z. B. „Frequenzen koordinieren“'
};
