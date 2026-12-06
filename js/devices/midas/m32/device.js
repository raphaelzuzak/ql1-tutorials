/**
 * midas/m32/device.js – Midas M32 (Platzhalter, korrektes Modulformat).
 */

export default {
  id: 'midas-m32',
  design: { width: 1200, height: 700 },
  build(content) {
    content.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#aaa;font-size:1.1rem;">Midas M32 – Oberfläche wird aufgebaut</div>';
    return {};
  },
  targets: {},
  tutorials: [],
  intents: [],
  greeting: 'Midas M32 – Tutorials folgen.',
  placeholder: 'Frag etwas zum M32…'
};
