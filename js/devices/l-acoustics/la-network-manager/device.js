/**
 * l-acoustics/la-network-manager/device.js – Gerätemodul LA Network Manager (Audio › Software), schematisch.
 */
import { DESIGN } from './config.js';
import { createLnmState } from './state.js';
import { buildLnmApp } from './app.js';
import { TARGETS } from './targets.js';
import { INTENTS, FALLBACK, EXAMPLES } from './intents.js';
import { EXPLANATIONS } from './explanations.js';
import { TUTORIALS } from './tutorials/index.js';

export default {
  id: 'la-network-manager',
  design: { width: DESIGN.width, height: DESIGN.height },
  build(content) {
    const store = createLnmState();
    const app = buildLnmApp(content, store);
    store.onChange(app.render);
    app.render();
    const screenWindows = {
      show(id, params = {}) { if (params.view) store.actions.applyView(params.view); },
      hide() {}
    };
    return { screenWindows, store };
  },
  targets: TARGETS,
  tutorials: TUTORIALS,
  intents: INTENTS,
  fallback: FALLBACK,
  examples: EXAMPLES,
  explanations: EXPLANATIONS,
  greeting: 'Hallo! Das ist eine schematische Oberfläche von LA Network Manager. Tippe auf ein Element für eine Erklärung oder frag mich, zum Beispiel:',
  placeholder: 'Frag z. B. „Wie gehe ich online?“'
};
