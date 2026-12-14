/**
 * v-8hd/device.js – Gerätemodul Roland V-8HD (HD Video Switcher).
 * Schnittstelle: js/devices/index.js + deviceTutorials.js; Erklärtexte über
 * explanations (js/explain/). connectors nennt die Anschluss-IDs für Setups.
 */
import { DESIGN } from './config.js';
import { buildV8hd } from './console.js';
import { SCREENS } from './screens.js';
import { TARGETS, CONNECTORS } from './targets.js';
import { INTENTS, FALLBACK, EXAMPLES, extractParams } from './intents.js';
import { TUTORIALS } from './tutorials/index.js';
import EXPLANATIONS from './explanations.js';
import { createScreenWindows } from '../../av/screenWindows.js';
import { ensureRolandStylesheet } from '../common/components.js';

export default {
  id: 'roland-v8hd',
  design: { width: DESIGN.width, height: DESIGN.height },
  build(content) {
    ensureRolandStylesheet();
    const built = buildV8hd(content);
    const screenWindows = createScreenWindows(built.windowLayer, SCREENS);
    built.menu.show = () => { built.menu.open = true; screenWindows.show('menu', {}); };
    built.menu.hide = () => { built.menu.open = false; screenWindows.hide(); };
    return { screenWindows };
  },
  targets: TARGETS,
  connectors: CONNECTORS,
  tutorials: TUTORIALS,
  intents: INTENTS,
  fallback: FALLBACK,
  examples: EXAMPLES,
  extractParams,
  explanations: EXPLANATIONS,
  greeting: 'Hallo! Frag mich etwas zum Roland V-8HD – ich zeige dir die Schritte direkt am Gerät. Zum Beispiel:',
  placeholder: 'Frag z. B. „Wie schalte ich Kamera 3 live?“'
};
