/**
 * software/objektiv-simulator/device.js – Gerätemodul „Objektiv-Simulator“
 * (Video → Software).
 *
 * Bindet die bestehende Seite objektiv-simulator.html unverändert per iframe
 * ein. Das Gerät hat keine Tutorials und keine Erklärtexte; Chat-Inhalte sind
 * deshalb leer, aber vollständig gesetzt, damit das gemeinsame Tutorial-System
 * (deviceTutorials.js) ohne Fehler startet. Das Chat-Panel wird für dieses
 * Gerät ausgeblendet (embed.css).
 */
import { EMBED } from './config.js';

function ensureStylesheet() {
  if (document.querySelector(`link[href="${EMBED.stylesheet}"]`)) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = EMBED.stylesheet;
  document.head.append(link);
}

export default {
  id: 'objektiv-simulator',
  build(content) {
    ensureStylesheet();
    content.closest('.device-view')?.classList.add(EMBED.containerClass);
    const frame = document.createElement('iframe');
    frame.className = 'device-embed__frame';
    frame.src = EMBED.src;
    frame.title = EMBED.title;
    frame.setAttribute('loading', 'eager');
    content.append(frame);
    return {};
  },
  targets: {},
  tutorials: [],
  intents: [],
  fallback: { reply: 'Für den Objektiv-Simulator gibt es noch keine Tutorials.' },
  examples: [],
  greeting: 'Objektiv-Simulator – Tutorials folgen.'
};
