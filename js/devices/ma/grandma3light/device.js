/**
 * grandma3light/device.js – Gerätemodul MA Lighting grandMA3 light.
 * Bündelt Aufbau, Highlight-Ziele, Fenster, Tutorials und Chat-Inhalte
 * (Schnittstelle: js/devices/index.js + deviceTutorials.js).
 */
import { CONSOLE } from './config.js';
import { buildGrandMA3Light } from './console.js';
import { SCREENS } from './screens.js';
import { TARGETS } from './targets.js';
import { INTENTS, FALLBACK, EXAMPLES } from './intents.js';
import { TUTORIALS } from './tutorials/index.js';
import EXPLANATIONS from './explanations.js';
import { createScreenWindows } from '../../chamsys/screenWindows.js';
import { fillTemplate } from '../../../tutorials/targets.js';

/** Platzhalter wie "{quantity}" in screenParams mit den Tutorial-Parametern füllen. */
function withFilledParams(windows) {
  return {
    show(id, params = {}) {
      const filled = Object.fromEntries(Object.entries(params).map(([key, value]) => [key, typeof value === 'string' ? fillTemplate(value, params) : value]));
      windows.show(id, filled);
    },
    hide: windows.hide
  };
}

export default {
  id: 'gma3light',
  design: { width: CONSOLE.width, height: CONSOLE.height },
  build(content) {
    const { windowLayer } = buildGrandMA3Light(content);
    return { screenWindows: withFilledParams(createScreenWindows(windowLayer, SCREENS)) };
  },
  targets: TARGETS,
  tutorials: TUTORIALS,
  explanations: EXPLANATIONS,
  intents: INTENTS,
  fallback: FALLBACK,
  examples: EXAMPLES,
  greeting: 'Hallo! Frag mich etwas zum MA Lighting grandMA3 light – ich zeige dir die Schritte direkt auf dem Pult. Zum Beispiel:',
  placeholder: 'Frag z. B. „Wie patche ich eine Fixture?“'
};
