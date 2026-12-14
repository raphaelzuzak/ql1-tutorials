/**
 * atem-mini-pro/device.js – Gerätemodul Blackmagic Design ATEM Mini Pro.
 * Bündelt Aufbau, Highlight-Ziele, Fenster, Tutorials und Chat-Inhalte
 * (Schnittstelle: js/devices/index.js + deviceTutorials.js).
 */
import { DESIGN } from './config.js';
import { buildAtemMiniPro } from './console.js';
import { SCREENS } from './screens.js';
import { TARGETS } from './targets.js';
import EXPLANATIONS from './explanations.js';
import { INTENTS, FALLBACK, EXAMPLES, extractParams } from './intents.js';
import { TUTORIALS } from './tutorials/index.js';
import { createScreenWindows } from '../../av/screenWindows.js';
import { ensureAvStylesheet } from '../../av/components.js';

export default {
  id: 'atem-mini-pro',
  design: { width: DESIGN.width, height: DESIGN.height },
  build(content) {
    ensureAvStylesheet();
    const { windowLayer } = buildAtemMiniPro(content);
    return { screenWindows: createScreenWindows(windowLayer, SCREENS) };
  },
  targets: TARGETS,
  explanations: EXPLANATIONS,
  tutorials: TUTORIALS,
  intents: INTENTS,
  fallback: FALLBACK,
  examples: EXAMPLES,
  extractParams,
  greeting: 'Hallo! Frag mich etwas zur Videoregie ATEM Mini Pro – ich zeige dir die Schritte direkt am Gerät. Zum Beispiel:',
  placeholder: 'Frag z. B. „Wie lege ich Kamera 2 auf Program?“'
};
