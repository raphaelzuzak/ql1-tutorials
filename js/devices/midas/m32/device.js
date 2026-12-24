/**
 * midas/m32/device.js – Gerätemodul Midas M32.
 */
import { DESIGN } from './config.js';
import { createM32State } from './state.js';
import { buildM32Console } from './app.js';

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
    buildM32Console(content, store);
    return {
      screenWindows: { show() {}, hide() {} }
    };
  },
  targets: {},
  tutorials: [],
  intents: [],
  examples: [],
  explanations: {},
  fallback: {
    reply: 'Frag mich zum Midas M32 – z. B. zu Gain/Low Cut, EQ, Scene speichern oder Routing.'
  },
  greeting: 'Hallo! Ich bin das Midas-M32-Modul. Die Oberfläche ist bereit – Tutorials folgen gleich.',
  placeholder: 'Frag etwas zum Midas M32…'
};
