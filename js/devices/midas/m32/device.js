/**
 * midas/m32/device.js – Gerätemodul Midas M32.
 *
 * Schnittstelle: { id, design, build(content), targets, tutorials, intents,
 * fallback, examples, extractParams, explanations, greeting, placeholder }.
 */
import { DESIGN } from './config.js';
import { createM32State } from './state.js';
import { buildM32Console } from './app.js';
import { SCREENS } from './screens.js';
import { TARGETS } from './targets.js';
import { EXPLANATIONS } from './explanations.js';
import { INTENTS, FALLBACK, EXAMPLES, extractParams } from './intents.js';
import { TUTORIALS } from './tutorials/index.js';
import { createScreenWindows } from '../../av/screenWindows.js';

function ensureStylesheet() {
  const href = new URL('./m32.css', import.meta.url).href;
  if (document.querySelector(`link[href="${href}"]`)) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = href;
  document.head.append(link);
}

export default {
  id: 'midas-m32',
  design: DESIGN,
  build(content) {
    ensureStylesheet();
    const store = createM32State();
    const { tftLayer } = buildM32Console(content, store);
    const screenWindows = createScreenWindows(tftLayer, SCREENS);
    return { screenWindows };
  },
  targets: TARGETS,
  tutorials: TUTORIALS,
  intents: INTENTS,
  fallback: FALLBACK,
  examples: EXAMPLES,
  extractParams,
  explanations: EXPLANATIONS,
  greeting: 'Hallo! Frag mich etwas zum Midas M32 – ich zeige dir die Schritte direkt auf der Konsole. Tipp: Halte oder tippe Bedienelemente für Erklärungen an.',
  placeholder: 'Frag etwas zum Midas M32 (z. B. Gain, EQ, Scene, Routing)…'
};
