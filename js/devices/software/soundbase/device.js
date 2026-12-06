/**
 * software/soundbase/device.js – Soundbase (Platzhalter, korrektes Modulformat).
 */

export default {
  id: 'soundbase',
  design: { width: 1100, height: 700 },
  build(content) {
    content.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#aaa;">Soundbase – Oberfläche wird aufgebaut</div>';
    return {};
  },
  targets: {},
  tutorials: [],
  intents: [],
  greeting: 'Soundbase – Tutorials folgen.',
  placeholder: 'Frag etwas zu Soundbase…'
};
