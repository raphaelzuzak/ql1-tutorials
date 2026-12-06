/**
 * video/pixelhue/device.js – Platzhalter für PixelHue Videoregier.
 */
export const device = {
  id: 'pixelhue',
  label: 'PixelHue',
  title: 'PixelHue – Interactive Tutorials',
  subtitle: 'Videoregier / Pixel-Mapping',
  category: 'video',
  subcategory: 'regien',
  manufacturer: 'PixelHue',
  keywords: ['pixelhue', 'pixel', 'mapping', 'led', 'videoregie'],
  hashes: ['pixelhue'],
  linkHash: 'pixelhue',
  mount(container) {
    container.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#aaa;">PixelHue – Oberfläche wird aufgebaut</div>';
  }
};
