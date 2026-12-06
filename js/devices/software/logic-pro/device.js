/**
 * software/logic-pro/device.js – Logic Pro (Platzhalter, korrektes Modulformat).
 */

export default {
  id: 'logic-pro',
  design: { width: 1280, height: 800 },
  build(content) {
    content.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#aaa;">Logic Pro – Oberfläche wird aufgebaut</div>';
    return {};
  },
  targets: {},
  tutorials: [],
  intents: [],
  greeting: 'Logic Pro – Tutorials folgen.',
  placeholder: 'Frag etwas zu Logic…'
};
