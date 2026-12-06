/**
 * wireless/ewdx/device.js – Platzhalter für Sennheiser EW-DX.
 */
export const device = {
  id: 'ewdx',
  label: 'EW-DX',
  title: 'Sennheiser EW-DX – Interactive Tutorials',
  subtitle: 'Funkstrecke · Empfänger, Handsender, Taschensender',
  category: 'audio',
  subcategory: 'wireless',
  manufacturer: 'Sennheiser',
  keywords: ['ewdx', 'ew-dx', 'sennheiser', 'wireless', 'funk', 'mikro'],
  hashes: ['ewdx', 'ew-dx'],
  linkHash: 'ewdx',
  mount(container) {
    container.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#aaa;">Sennheiser EW-DX – Oberfläche wird aufgebaut</div>';
  }
};
