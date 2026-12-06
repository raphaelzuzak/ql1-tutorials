/**
 * video/pixelhue/device.js – PixelHue (Platzhalter, korrektes Modulformat).
 */

export default {
  id: 'pixelhue',
  design: { width: 1200, height: 750 },
  build(content) {
    content.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#aaa;">PixelHue – Oberfläche wird aufgebaut</div>';
    return {};
  },
  targets: {},
  tutorials: [],
  intents: [],
  greeting: 'PixelHue – Tutorials folgen.',
  placeholder: 'Frag etwas zur Videoregier…'
};
