/**
 * vr-120hd/device.js – Gerätemodul Roland VR-120HD (Direct Streaming AV Mixer).
 * Schnittstelle: js/devices/index.js + deviceTutorials.js; Erklärtexte über explanations.
 */
import { DESIGN } from './config.js';
import { buildVr120hd } from './console.js';
import { SCREENS } from './screens.js';
import { TARGETS, CONNECTORS } from './targets.js';
import { INTENTS, FALLBACK, EXAMPLES, extractParams } from './intents.js';
import { TUTORIALS } from './tutorials/index.js';
import EXPLANATIONS from './explanations.js';
import { createScreenWindows } from '../../av/screenWindows.js';
import { ensureRolandStylesheet } from '../common/components.js';

export default {
  id: 'roland-vr120hd',
  design: { width: DESIGN.width, height: DESIGN.height },
  build(content) {
    ensureRolandStylesheet();
    const built = buildVr120hd(content);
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
  greeting: 'Hallo! Frag mich etwas zum Roland VR-120HD – ich zeige dir die Schritte direkt am Gerät. Zum Beispiel:',
  placeholder: 'Frag z. B. „Wie starte ich den Stream?“'
};
