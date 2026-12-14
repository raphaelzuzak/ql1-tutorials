/**
 * v-1hd/device.js – Gerätemodul Roland V-1HD (HD Video Switcher).
 * Schnittstelle: js/devices/index.js + deviceTutorials.js; Erklärtexte über explanations.
 */
import { DESIGN } from './config.js';
import { buildV1hd } from './console.js';
import { SCREENS } from './screens.js';
import { TARGETS, CONNECTORS } from './targets.js';
import { INTENTS, FALLBACK, EXAMPLES, extractParams } from './intents.js';
import { TUTORIALS } from './tutorials/index.js';
import EXPLANATIONS from './explanations.js';
import { createScreenWindows } from '../../av/screenWindows.js';
import { ensureRolandStylesheet } from '../common/components.js';

export default {
  id: 'roland-v1hd',
  design: { width: DESIGN.width, height: DESIGN.height },
  build(content) {
    ensureRolandStylesheet();
    const built = buildV1hd(content);
    const screenWindows = createScreenWindows(built.windowLayer, SCREENS);
    built.menu.show = (id, params) => screenWindows.show(id, params);
    built.menu.hide = () => screenWindows.hide();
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
  greeting: 'Hallo! Frag mich etwas zum Roland V-1HD – ich zeige dir die Schritte direkt am Gerät. Zum Beispiel:',
  placeholder: 'Frag z. B. „Wie blende ich auf Kamera 2 über?“'
};
