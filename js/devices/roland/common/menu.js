/**
 * roland/common/menu.js – HTML-Bausteine für die Bildschirmmenüs der
 * Roland-Mischer (screens.js der Geräte). Optik: css/roland-devices.css (rl-menu).
 */
const escapeHtml = (text) => String(text).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/** Menürahmen mit Titel, Zeilen (HTML) und Hinweiszeile. */
export function menuFrame(title, rows, hint = 'VALUE drehen = wählen · drücken = bestätigen · EXIT = zurück') {
  return `<div class="rl-menu" role="dialog" aria-label="${escapeHtml(title)}">
    <div class="rl-menu__title">${escapeHtml(title)}</div>
    <div class="rl-menu__rows">${rows}</div>
    <div class="rl-menu__hint">${escapeHtml(hint)}</div>
  </div>`;
}

/** Eine antippbare Menüzeile; data = zusätzliche data-*-Attribute. */
export function menuRow(control, label, value = '', selected = false, data = {}) {
  const attrs = Object.entries(data).map(([key, val]) => `data-${key}="${escapeHtml(val)}"`).join(' ');
  return `<button type="button" class="rl-menu__row ${selected ? 'is-selected' : ''}" data-control="${control}" ${attrs}><span>${escapeHtml(label)}</span><span>${escapeHtml(value)}</span></button>`;
}
