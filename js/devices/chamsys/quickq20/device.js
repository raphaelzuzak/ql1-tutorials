/**
 * quickq20/device.js – Gerätemodul Chamsys QuickQ 20.
 * Bündelt Aufbau, Highlight-Ziele, Fenster, Tutorials und Chat-Inhalte
 * (Schnittstelle: js/devices/index.js + deviceTutorials.js).
 */
import { CONSOLE } from './config.js';
import { buildQuickQ20 } from './console.js';
import { SCREENS } from './screens.js';
import { TARGETS } from './targets.js';
import { INTENTS, FALLBACK, EXAMPLES } from './intents.js';
import { TUTORIALS } from './tutorials/index.js';
import EXPLANATIONS from './explanations.js';
import { createScreenWindows } from '../screenWindows.js';

export default {
  id: 'quickq20',
  design: { width: CONSOLE.width, height: CONSOLE.height },
  build(content) {
    const { windowLayer } = buildQuickQ20(content);
    return { screenWindows: createScreenWindows(windowLayer, SCREENS) };
  },
  targets: TARGETS,
  tutorials: TUTORIALS,
  explanations: EXPLANATIONS,
  intents: INTENTS,
  fallback: FALLBACK,
  examples: EXAMPLES,
  greeting: 'Hallo! Frag mich etwas zum Chamsys QuickQ 20 – ich zeige dir die Schritte direkt auf dem Pult. Zum Beispiel:',
  placeholder: 'Frag z. B. „Wie starte ich einen Cue?“'
};
