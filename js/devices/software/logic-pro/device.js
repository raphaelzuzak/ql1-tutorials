/**
 * software/logic-pro/device.js – Platzhalter für Logic Pro.
 */
export const device = {
  id: 'logic-pro',
  label: 'Logic Pro',
  title: 'Logic Pro – Interactive Tutorials',
  subtitle: 'DAW · Tracks, Plugins, Bus-Routing',
  category: 'audio',
  subcategory: 'software',
  manufacturer: 'Apple',
  keywords: ['logic', 'logic pro', 'daw', 'recording', 'plugin'],
  hashes: ['logic-pro', 'logic'],
  linkHash: 'logic-pro',
  mount(container) {
    container.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#aaa;">Logic Pro – Oberfläche wird aufgebaut</div>';
  }
};
