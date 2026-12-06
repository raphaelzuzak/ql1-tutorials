/**
 * midas/m32/device.js – Einstieg für das Midas M32.
 *
 * Noch eine minimale Platzhalter-Oberfläche.
 * Wird später mit echter Config, Tutorials und Erklärfenstern erweitert.
 */

export const device = {
  id: 'midas-m32',
  label: 'Midas M32',
  title: 'Midas M32 – Interactive Tutorials',
  subtitle: 'Digitalmischpult · 32 Kanäle, 25 Busse, Touchscreen',
  category: 'audio',
  subcategory: 'consoles',
  manufacturer: 'Midas',
  keywords: ['midas', 'm32', 'm32r', 'mischpult', 'digital mixer'],
  hashes: ['midas-m32', 'm32'],
  linkHash: 'midas-m32',

  // Platzhalter – echte Oberfläche folgt
  mount(container) {
    container.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:center;height:100%;color:#aaa;font-size:1.1rem;">
        Midas M32 – Oberfläche wird aufgebaut
      </div>
    `;
  }
};
