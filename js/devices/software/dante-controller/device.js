/**
 * software/dante-controller/device.js – Platzhalter für Dante Controller.
 */
export const device = {
  id: 'dante-controller',
  label: 'Dante Controller',
  title: 'Dante Controller – Interactive Tutorials',
  subtitle: 'Routing und Patching für Dante-Netzwerke',
  category: 'audio',
  subcategory: 'software',
  manufacturer: 'Audinate',
  keywords: ['dante', 'controller', 'routing', 'patch', 'network'],
  hashes: ['dante-controller', 'dante'],
  linkHash: 'dante-controller',
  mount(container) {
    container.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#aaa;">Dante Controller – Oberfläche wird aufgebaut</div>';
  }
};
