/**
 * capture/device.js – Gerätemodul „Capture“ (id: capture), Licht / Software.
 * Licht-Planung und -Visualisierung: Oberfläche, Tutorials, Chat und Erklärtexte.
 */
import { DESIGN } from './config.js';
import { buildCapture } from './build.js';
import { TARGETS } from './targets.js';
import { INTENTS, FALLBACK, EXAMPLES } from './intents.js';
import { TUTORIALS } from './tutorials/index.js';
import EXPLANATIONS from './explanations.js';

export default {
  id: 'capture',
  design: { width: DESIGN.width, height: DESIGN.height },
  build(content) {
    const { screenWindows, store } = buildCapture(content);
    return { screenWindows, store };
  },
  targets: TARGETS,
  tutorials: TUTORIALS,
  intents: INTENTS,
  fallback: FALLBACK,
  examples: EXAMPLES,
  explanations: EXPLANATIONS,
  greeting: 'Hallo! Ich zeige dir Capture Schritt für Schritt: Scheinwerfer platzieren, Licht steuern und die Visualisierung einstellen. Zum Beispiel:',
  placeholder: 'Frag z. B. „Wie platziere ich Scheinwerfer?“'
};
