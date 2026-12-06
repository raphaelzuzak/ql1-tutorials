/**
 * wireless/ewdx/device.js – Sennheiser EW-DX (Platzhalter, korrektes Modulformat).
 */

export default {
  id: 'ewdx',
  design: { width: 1000, height: 600 },
  build(content) {
    content.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#aaa;">Sennheiser EW-DX – Oberfläche wird aufgebaut</div>';
    return {};
  },
  targets: {},
  tutorials: [],
  intents: [],
  greeting: 'EW-DX – Tutorials folgen.',
  placeholder: 'Frag etwas zur Funkstrecke…'
};
