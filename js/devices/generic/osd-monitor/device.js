/**
 * osd-monitor/device.js – Gerätemodul Monitor mit OSD (generisches Modell).
 * Bündelt Aufbau, Highlight-Ziele, Fenster, Tutorials und Chat-Inhalte
 * (Schnittstelle: js/devices/index.js + deviceTutorials.js).
 */
import { DESIGN } from './config.js';
import { buildMonitor } from './monitor.js';
import { SCREENS } from './screens.js';
import { TARGETS } from './targets.js';
import EXPLANATIONS from './explanations.js';
import { INTENTS, FALLBACK, EXAMPLES } from './intents.js';
import { TUTORIALS } from './tutorials/index.js';
import { createScreenWindows } from '../../av/screenWindows.js';
import { ensureAvStylesheet } from '../../av/components.js';

export default {
  id: 'monitor',
  design: { width: DESIGN.width, height: DESIGN.height },
  build(content) {
    ensureAvStylesheet();
    const { windowLayer } = buildMonitor(content);
    return { screenWindows: createScreenWindows(windowLayer, SCREENS) };
  },
  targets: TARGETS,
  explanations: EXPLANATIONS,
  tutorials: TUTORIALS,
  intents: INTENTS,
  fallback: FALLBACK,
  examples: EXAMPLES,
  greeting: 'Hallo! Frag mich etwas zum Monitor (OSD-Menü, generisches Modell) – ich zeige dir die Schritte direkt an den Tasten und im Menü. Zum Beispiel:',
  placeholder: 'Frag z. B. „Wie kalibriere ich den Screen?“'
};
