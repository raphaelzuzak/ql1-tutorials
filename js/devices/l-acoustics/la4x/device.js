/**
 * l-acoustics/la4x/device.js – Gerätemodul L-Acoustics LA4X (Audio › Amps).
 *
 * Schnittstelle wie alle Geräte: { id, design, build(content), targets,
 * tutorials, intents, greeting, placeholder }.
 * Bausteine: config.js (Maße, Zeiten, Presets) · state.js (Demo-Zustand) ·
 * panel.js (Frontplatte) · targets.js · intents.js · explanations.js · tutorials/.
 */
// ANNAHME: Erstes L-Acoustics-Gerät ist der Verstärker-Controller LA4X.
import { DESIGN } from './config.js';
import { createLa4xState } from './state.js';
import { buildLa4xPanel } from './panel.js';
import { TARGETS } from './targets.js';
import { INTENTS, FALLBACK, EXAMPLES } from './intents.js';
import { EXPLANATIONS } from './explanations.js';
import { TUTORIALS } from './tutorials/index.js';

export default {
  id: 'la4x',
  design: { width: DESIGN.width, height: DESIGN.height },
  build(content) {
    const store = createLa4xState();
    const panel = buildLa4xPanel(content, store);
    store.onChange(panel.render);
    panel.render();
    // Die Menüs erscheinen im LCD selbst; die Fenster-Ebene setzt nur den
    // Tutorial-Zustand aus screenParams.view.
    let active = false;
    const screenWindows = {
      show(id, params = {}) {
        active = true;
        if (params.view) store.actions.applyView(params.view);
      },
      hide() {
        if (active) active = false;
      }
    };
    return { screenWindows, store };
  },
  targets: TARGETS,
  tutorials: TUTORIALS,
  intents: INTENTS,
  fallback: FALLBACK,
  examples: EXAMPLES,
  explanations: EXPLANATIONS,
  greeting: 'Hallo! Das ist die schematische Frontplatte des L-Acoustics LA4X. Tippe auf ein Element für eine Erklärung oder frag mich, zum Beispiel:',
  placeholder: 'Frag z. B. „Wie lade ich ein Preset?“'
};
