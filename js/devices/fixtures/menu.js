/**
 * fixtures/menu.js – Datengetriebene Menü-Simulation für Leuchten-Displays.
 *
 * Ein Menübaum (config.js der Gerätefamilie) beschreibt Einträge:
 *   { id, label, type: 'menu', items: [...] }          Untermenü
 *   { id, label, type: 'number', key, min, max, step, wrap?, digits? }  Zahl
 *   { id, label, type: 'list', key, values: [...] }   Auswahlliste
 *   { id, label, type: 'info', text }                 nur Anzeige
 *   { id, label, type: 'action', action }             Aktion (z. B. Reset)
 * Die Wurzel ist selbst ein 'menu' (Hauptmenü).
 *
 * Eine Tastenbelegung (keymap) ordnet je Ansicht physischen Tasten
 * Operationen zu, z. B. { status: { menu: 'open' }, menu: { plus: 'prev' } }:
 *   open | prev | next | enter | back | inc | dec | confirm | cancel |
 *   power | shortcut:<id> (Zahl/Liste direkt bearbeiten) |
 *   special:<name> (Sonderseite, z. B. Farbe) | line (nächste Zeile einer Sonderseite)
 * Ansichten: status | menu | edit | special. Für 'edit' kann die Belegung je
 * Typ abweichen (editNumber / editList, sonst edit).
 *
 * Der Zustand wird als „Snapshot“ beschrieben ({ view, at, value, values,
 * special, page, line, on }); derselbe Snapshot dient dem Live-Betrieb und den
 * festen Tutorial-Bildern (snapshotFromParams), so sehen beide gleich aus.
 */

/** Index: id → { node, parent, index }. */
export function indexTree(tree) {
  const index = new Map();
  const walk = (node, parent, position) => {
    index.set(node.id, { node, parent, index: position });
    (node.items ?? []).forEach((child, i) => walk(child, node, i));
  };
  walk(tree, null, 0);
  return index;
}

/** Weg von der Wurzel zu einem Eintrag (ohne Wurzel), als Liste von Knoten. */
export function pathTo(index, id) {
  const path = [];
  let entry = index.get(id);
  while (entry && entry.parent) {
    path.unshift(entry.node);
    entry = index.get(entry.parent.id);
  }
  return path;
}

function cycle(list, current, delta) {
  const position = Math.max(0, list.indexOf(current));
  return list[(position + delta + list.length) % list.length];
}

/** Ändert einen Wert eines Zahlen- oder Listen-Eintrags (bzw. Feldes einer Sonderseite). */
export function stepValue(field, value, delta) {
  if (field.type === 'list' || field.values) return cycle(field.values, value, delta);
  const step = field.step ?? 1;
  const next = Number(value) + delta * step;
  if (next > field.max) return field.wrap ? field.min : field.max;
  if (next < field.min) return field.wrap ? field.max : field.min;
  return next;
}

/**
 * Tutorial-Bild → Snapshot. params: { view, at, value, special, page, line, on, ...werte }
 * Alle übrigen Schlüssel überschreiben die Startwerte (values).
 */
export function snapshotFromParams(params, defaults) {
  const { view = 'status', at = null, value, special = null, page = 0, line = 0, on = true, toast = '', ...rest } = params;
  const values = { ...defaults };
  Object.entries(rest).forEach(([key, raw]) => {
    if (key in defaults) values[key] = typeof defaults[key] === 'number' && raw !== '' && !Number.isNaN(Number(raw)) ? Number(raw) : raw;
  });
  return { view, at, value: value ?? null, values, special, page: Number(page), line: Number(line), on: on !== false && on !== 'false', toast };
}

/**
 * Live-Menü.
 * @param {{ tree: Object, keymap: Object, defaults: Object,
 *           specials?: Record<string, { pages: Array<{ id: string, title?: string, fields: Array<Object> }> }>,
 *           hooks?: { onConfirm?: (node, value, values) => void, onSpecialChange?: (name, page, field, values) => void,
 *                     onAction?: (action, values) => string|void, onPower?: (on) => void } }} options
 */
export function createMenuMachine({ tree, keymap, defaults, specials = {}, hooks = {} }) {
  const index = indexTree(tree);
  const state = { view: 'status', at: null, value: null, values: { ...defaults }, special: null, page: 0, line: 0, on: true, toast: '' };

  const node = () => (state.at ? index.get(state.at)?.node : null);
  const siblings = () => index.get(state.at).parent.items;

  function edit(target) {
    state.view = 'edit';
    state.at = target.id;
    state.value = state.values[target.key];
  }

  function openSpecial(name) {
    const special = specials[name];
    if (!special) return;
    if (state.view === 'special' && state.special === name) {
      state.page = (state.page + 1) % special.pages.length;
    } else {
      state.view = 'special';
      state.special = name;
      state.page = 0;
    }
    state.line = 0;
    hooks.onSpecialChange?.(name, special.pages[state.page], null, state.values);
  }

  function changeSpecial(delta) {
    const page = specials[state.special].pages[state.page];
    const field = page.fields[state.line];
    if (!field) return;
    state.values[field.key] = stepValue(field, state.values[field.key], delta);
    hooks.onSpecialChange?.(state.special, page, field, state.values);
  }

  const ops = {
    open() { state.view = 'menu'; state.at = tree.items[0].id; },
    prev() { if (state.view === 'menu') move(-1); },
    next() { if (state.view === 'menu') move(1); },
    enter() {
      const current = node();
      if (!current) return;
      if (current.type === 'menu') { state.at = current.items[0].id; return; }
      if (current.type === 'number' || current.type === 'list') { edit(current); return; }
      if (current.type === 'action') {
        const message = hooks.onAction?.(current.action, state.values);
        if (message) state.toast = message;
      }
    },
    back() {
      if (state.view === 'special') { state.view = 'status'; state.special = null; return; }
      if (state.view === 'edit') { state.view = 'menu'; return; }
      const parent = state.at ? index.get(state.at).parent : null;
      if (!parent || parent === tree) { state.view = 'status'; state.at = null; return; }
      state.at = parent.id;
    },
    inc() { if (state.view === 'edit') state.value = stepValue(node(), state.value, 1); else if (state.view === 'special') changeSpecial(1); },
    dec() { if (state.view === 'edit') state.value = stepValue(node(), state.value, -1); else if (state.view === 'special') changeSpecial(-1); },
    confirm() {
      if (state.view === 'special') { ops.line(); return; }
      if (state.view !== 'edit') return;
      const current = node();
      state.values[current.key] = state.value;
      state.view = 'menu';
      const follow = hooks.onConfirm?.(current, state.value, state.values);
      if (typeof follow === 'string' && follow.startsWith('special:')) openSpecial(follow.slice('special:'.length));
    },
    cancel() { if (state.view === 'edit') state.view = 'menu'; },
    line() {
      if (state.view !== 'special') return;
      const page = specials[state.special].pages[state.page];
      state.line = (state.line + 1) % page.fields.length;
    },
    linePrev() {
      if (state.view !== 'special') return;
      const page = specials[state.special].pages[state.page];
      state.line = (state.line - 1 + page.fields.length) % page.fields.length;
    },
    power() { state.on = !state.on; state.view = 'status'; state.at = null; hooks.onPower?.(state.on); }
  };

  function move(delta) {
    const list = siblings();
    const position = list.findIndex((item) => item.id === state.at);
    const wrap = keymap.wrap ?? false;
    let next = position + delta;
    if (wrap) next = (next + list.length) % list.length;
    else next = Math.min(list.length - 1, Math.max(0, next));
    state.at = list[next].id;
  }

  function opFor(key) {
    let table = keymap[state.view] ?? {};
    if (state.view === 'edit') {
      const type = node()?.type === 'list' ? 'editList' : 'editNumber';
      table = { ...(keymap.edit ?? {}), ...(keymap[type] ?? {}) };
    }
    return table[key] ?? null;
  }

  /** Taste drücken. Gibt true zurück, wenn sich etwas geändert hat. */
  function press(key) {
    if (!state.on && key !== keymap.powerKey) return false;
    const op = opFor(key) ?? (key === keymap.powerKey ? 'power' : null);
    if (!op) return false;
    state.toast = '';
    if (op.startsWith('shortcut:')) {
      const target = index.get(op.slice('shortcut:'.length))?.node;
      if (target) edit(target);
    } else if (op.startsWith('special:')) {
      openSpecial(op.slice('special:'.length));
    } else {
      ops[op]?.();
    }
    return true;
  }

  return {
    press,
    index,
    snapshot: () => ({ ...state, values: { ...state.values } }),
    set(values) { Object.assign(state.values, values); },
    /** Zustand aus einem Snapshot setzen (Tutorial-Schritte zeigen so ein festes Bild). */
    restore(snap) {
      Object.assign(state, { view: snap.view, at: snap.at, value: snap.value, special: snap.special, page: snap.page, line: snap.line, on: snap.on, toast: snap.toast ?? '' });
      state.values = { ...snap.values };
    },
    reset() { Object.assign(state, { view: 'status', at: null, value: null, special: null, page: 0, line: 0, toast: '' }); state.values = { ...defaults }; }
  };
}
