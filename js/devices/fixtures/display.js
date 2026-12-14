/**
 * fixtures/display.js – Zeichnet das Display einer Leuchte aus einem Menü-Snapshot.
 *
 * Zwei Darstellungen (model.display.style):
 *  - 'list'  Titelzeile und bis zu `rows` Einträge mit Wert (Cameo-Farbdisplay)
 *  - 'lcd'   zwei Zeilen wie ein kleines Textdisplay (Astera, „Main menu: / DMX ADDRESS“)
 * Sonderseiten (z. B. Static-Werte, HSI) erscheinen immer als Liste.
 */
import { el } from '../../dom.js';

/** Wert eines Zahlen- oder Listenfeldes als Text. */
export function formatValue(field, value) {
  if (field.type === 'number' || typeof value === 'number') {
    const text = field.digits ? String(value).padStart(field.digits, '0') : String(value);
    const withUnit = field.unit ? `${text} ${field.unit}` : text;
    return field.describe ? `${withUnit} ${field.describe(value)}` : withUnit;
  }
  return String(value ?? '');
}

function row(label, value, classes = '') {
  const line = el('div', `fx-line fx-line--row ${classes}`.trim());
  line.append(el('span', 'fx-line__label', label), el('span', 'fx-line__value', value ?? ''));
  return line;
}

function text(content, classes = '') {
  return el('div', `fx-line ${classes}`.trim(), content);
}

/** Fenster von höchstens `size` Zeilen, in dem die Auswahl sichtbar bleibt. */
function windowOf(list, selected, size) {
  const start = Math.max(0, Math.min(selected - Math.floor(size / 2), list.length - size));
  return list.slice(start, start + size).map((item, offset) => ({ item, selected: start + offset === selected }));
}

function listRows(snap, model, machine) {
  const { rows } = model.display;
  const entry = machine.index.get(snap.at);
  const siblings = entry.parent.items;
  const selected = siblings.findIndex((item) => item.id === snap.at);
  const lines = [text(entry.parent.label, 'is-title')];
  windowOf(siblings, selected, rows).forEach(({ item, selected: isSel }) => {
    const hasValue = item.type === 'number' || item.type === 'list';
    const editing = isSel && snap.view === 'edit';
    const value = editing ? formatValue(item, snap.value) : hasValue ? formatValue(item, snap.values[item.key]) : item.type === 'menu' ? '›' : '';
    lines.push(row(item.label, value, `${isSel ? 'is-sel' : ''} ${editing ? 'is-edit' : ''}`.trim()));
  });
  return lines;
}

function lcdRows(snap, model, machine) {
  const entry = machine.index.get(snap.at);
  const parentLabel = entry.parent.id === 'root' ? entry.parent.label : entry.parent.label;
  if (snap.view === 'edit') {
    return [text(`${entry.node.label}:`), text(`${formatValue(entry.node, snap.value)}_`, 'is-edit')];
  }
  const node = entry.node;
  const hint = node.type === 'menu' ? ' ›' : '';
  return [text(`${parentLabel}:`), text(`${node.label}${hint}`, 'is-sel')];
}

function specialRows(snap, model) {
  const page = model.specials[snap.special].pages[snap.page];
  const lines = page.title ? [text(page.title, 'is-title')] : [];
  page.fields.forEach((field, index) => {
    const isSel = index === snap.line;
    lines.push(row(field.label, formatValue(field, snap.values[field.key]), isSel ? 'is-sel is-edit' : ''));
  });
  return lines;
}

/**
 * @param {HTMLElement} node  Display-Element
 * @param {Object} snap       Snapshot der Menü-Maschine
 * @param {Object} model      Modell-Konfiguration (display, specials, status)
 * @param {Object} machine    Menü-Maschine (index)
 */
export function renderDisplay(node, snap, model, machine) {
  node.classList.toggle('is-off', !snap.on);
  node.classList.toggle('is-nosignal', snap.on && snap.view === 'status' && Boolean(model.noSignal?.(snap.values)));
  if (!snap.on) { node.replaceChildren(text('', 'is-blank')); return; }
  let lines;
  if (snap.view === 'status') lines = model.status(snap.values).map((line) => text(line.text, line.cls ?? ''));
  else if (snap.view === 'special') lines = specialRows(snap, model);
  else lines = model.display.style === 'lcd' ? lcdRows(snap, model, machine) : listRows(snap, model, machine);
  node.replaceChildren(...lines);
}
