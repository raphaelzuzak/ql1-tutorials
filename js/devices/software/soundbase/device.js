/**
 * software/soundbase/device.js – Platzhalter für Soundbase.
 * Annahme: Software für Sound-Management / Show-Files.
 */
export const device = {
  id: 'soundbase',
  label: 'Soundbase',
  title: 'Soundbase – Interactive Tutorials',
  subtitle: 'Sound-Management und Show-Files',
  category: 'audio',
  subcategory: 'software',
  manufacturer: 'Soundbase',
  keywords: ['soundbase', 'show', 'management'],
  hashes: ['soundbase'],
  linkHash: 'soundbase',
  mount(container) {
    container.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#aaa;">Soundbase – Oberfläche wird aufgebaut</div>';
  }
};
