/**
 * eb-projector/device.js – Gerätemodul Beamer (Referenz: Epson EB-Serie).
 * Bündelt Aufbau, Highlight-Ziele, Fenster, Tutorials und Chat-Inhalte
 * (Schnittstelle: js/devices/index.js + deviceTutorials.js).
 */
import { DESIGN } from './config.js';
import { buildProjector } from './projector.js';
import { SCREENS } from './screens.js';
import { TARGETS } from './targets.js';
import EXPLANATIONS from './explanations.js';
import { INTENTS, FALLBACK, EXAMPLES } from './intents.js';
import { TUTORIALS } from './tutorials/index.js';
import { createScreenWindows } from '../../av/screenWindows.js';
import { ensureAvStylesheet } from '../../av/components.js';

export default {
  id: 'beamer',
  design: { width: DESIGN.width, height: DESIGN.height },
  build(content) {
    ensureAvStylesheet();
    const { windowLayer } = buildProjector(content);
    return { screenWindows: createScreenWindows(windowLayer, SCREENS) };
  },
  targets: TARGETS,
  explanations: EXPLANATIONS,
  tutorials: TUTORIALS,
  intents: INTENTS,
  fallback: FALLBACK,
  examples: EXAMPLES,
  greeting: 'Hallo! Frag mich etwas zum Beamer (Epson EB-Serie) – ich zeige dir die Schritte direkt an Gerät und Fernbedienung. Zum Beispiel:',
  placeholder: 'Frag z. B. „Wie richte ich den Beamer ein?“'
};
