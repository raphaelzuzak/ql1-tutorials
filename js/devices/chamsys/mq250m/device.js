/**
 * mq250m/device.js – Gerätemodul Chamsys MagicQ MQ250M.
 * Bündelt Aufbau, Highlight-Ziele, Fenster, Tutorials und Chat-Inhalte
 * (Schnittstelle: js/devices/index.js + deviceTutorials.js).
 */
import { CONSOLE } from './config.js';
import { buildMQ250M } from './console.js';
import { SCREENS } from './screens.js';
import { TARGETS } from './targets.js';
import { INTENTS, FALLBACK, EXAMPLES } from './intents.js';
import { TUTORIALS } from './tutorials/index.js';
import EXPLANATIONS from './explanations.js';
import { createScreenWindows } from '../screenWindows.js';

export default {
  id: 'mq250m',
  design: { width: CONSOLE.width, height: CONSOLE.height },
  build(content) {
    const { windowLayer } = buildMQ250M(content);
    return { screenWindows: createScreenWindows(windowLayer, SCREENS) };
  },
  targets: TARGETS,
  tutorials: TUTORIALS,
  explanations: EXPLANATIONS,
  intents: INTENTS,
  fallback: FALLBACK,
  examples: EXAMPLES,
  greeting: 'Hallo! Frag mich etwas zum Chamsys MagicQ MQ250M – ich zeige dir die Schritte direkt auf dem Pult. Zum Beispiel:',
  placeholder: 'Frag z. B. „Wie patche ich eine Fixture?“'
};
