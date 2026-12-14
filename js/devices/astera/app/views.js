/**
 * astera/app/views.js – Die fünf Seiten der Astera App (Reiter): Lights, Targets,
 * Programs, Edit, Brightness. Jede Funktion bekommt (app, state) und liefert einen
 * Knoten; sie kennt nur die Aktionen aus state.js, keine Maße (die stehen in config.js).
 */
import { el } from '../../../dom.js';
import { BEHAVIOR, COLORS, EFFECT_KINDS, STROBE_OPTIONS, TARGET_TYPES, TEXT } from './config.js';
import { displayRgb, rgbCss } from './color.js';
import { createButton, createChips, createDots, createIconButton, createSlider, setControl } from './components.js';
import { icon } from './icons.js';

/** Beschriftung → ID-Teil (klein, ohne Sonderzeichen), z. B. „Dim RGB“ → „dim-rgb“. */
export const slug = (text) => String(text).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const fill = (template, values) => template.replace(/\{(\w+)\}/g, (m, key) => values[key] ?? m);

/** Farbe (HSI-Objekt oder COLORS-Schlüssel) → CSS-Farbe für Farbfelder. */
export function colourCss(colour) {
  const value = typeof colour === 'string' ? { int: 100, ...COLORS[colour] } : colour;
  return rgbCss(displayRgb(value, value.int ?? 100));
}

/** Seitenkopf einer Seite: Titel, Hinweis und Aktionen rechts. */
function pageHead(title, hint, ...actions) {
  const head = el('div', 'aa-pagehead');
  const text = el('div', 'aa-pagehead__text');
  text.append(el('h2', 'aa-pagehead__title', title));
  if (hint) text.append(el('p', 'aa-pagehead__hint', hint));
  const side = el('div', 'aa-pagehead__actions');
  side.append(...actions);
  head.append(text, side);
  return head;
}

function signalBars(level) {
  const bars = el('span', 'aa-signal');
  bars.setAttribute('aria-label', `Signal ${level} / 4`);
  for (let i = 1; i <= 4; i++) bars.append(el('i', i <= level ? 'is-on' : ''));
  return bars;
}

/** Reiter „Lights“: gekoppelte Leuchten, Auswahl, Koppeln, Zauberstab (Eingangsquelle). */
export function lightsView(app, s) {
  const page = el('section', 'aa-page aa-page--lights');
  const pair = createButton({ control: 'aa-lights-pair', text: TEXT.pairWithLights, className: 'aa-btn--accent', onClick: () => (s.bridges.length ? app.pairLights() : app.openSheet({ id: 'bridges' })) });
  const all = createButton({ control: 'aa-lights-all', text: TEXT.selectAll, onClick: () => app.selectAllLights() });
  const wand = createIconButton({
    control: 'aa-wand', label: TEXT.wand, iconName: 'wand', active: s.selectedLights.length > 0,
    onClick: () => (s.selectedLights.length ? app.openSheet({ id: 'input' }) : app.toast('Select lights first.'))
  });
  page.append(pageHead('Lights', fill(TEXT.lightsCount, { n: s.lights.length }), all, wand, pair));
  const list = el('div', 'aa-list');
  setControl(list, 'aa-lights-list', 'Lights');
  if (!s.lights.length) list.append(el('p', 'aa-empty', TEXT.noLights));
  s.lights.forEach((light) => {
    const row = createButton({
      control: `aa-light-${light.id}`, label: light.name, className: `aa-row ${s.selectedLights.includes(light.id) ? 'is-selected' : ''}`,
      pressed: s.selectedLights.includes(light.id), onClick: () => app.toggleLight(light.id)
    });
    row.innerHTML = `<span class="aa-row__icon aa-model aa-model--${light.model.family}">${icon('bulb')}</span>
      <span class="aa-row__main"><b>${light.name}</b><small>${light.model.name}</small></span>`;
    const meta = el('span', 'aa-row__meta');
    meta.append(el('span', 'aa-chip aa-chip--small', light.input), signalBars(light.signal), el('span', 'aa-battery', `${light.battery} %`));
    row.append(meta);
    list.append(row);
  });
  page.append(list);
  return page;
}

/** Programm eines Targets (oder null). */
const programOf = (s, target) => s.programs.find((p) => p.id === target.program) ?? null;

/** Reiter „Targets“: Gruppen (Sync/Flow/Individual) als Kacheln oder Liste. */
export function targetsView(app, s) {
  const page = el('section', 'aa-page aa-page--targets');
  const views = createChips({
    control: 'aa-targets-view', label: 'View', value: s.targetsView, onChange: (id) => app.setTargetsView(id),
    options: [{ id: 'tiles', label: TEXT.viewTiles }, { id: 'list', label: TEXT.viewList }]
  });
  const add = createIconButton({ control: 'aa-target-add', label: 'New target', iconName: 'plus', className: 'aa-iconbtn--accent', onClick: () => app.openSheet({ id: 'new-target' }) });
  page.append(pageHead('Targets', TEXT.targetHint, views, add));
  const grid = el('div', `aa-tiles aa-tiles--${s.targetsView}`);
  setControl(grid, 'aa-targets-list', 'Targets');
  if (!s.targets.length) grid.append(el('p', 'aa-empty', TEXT.targetsEmpty));
  s.targets.forEach((target) => {
    const type = TARGET_TYPES[target.type];
    const program = programOf(s, target);
    const selected = s.selectedTargets.includes(target.id);
    const tile = createButton({ control: `aa-target-${target.id}`, label: target.name, className: `aa-tile ${selected ? 'is-selected' : ''}`, pressed: selected, onClick: () => app.toggleTarget(target.id) });
    const head = el('span', 'aa-tile__head');
    head.innerHTML = `<span class="aa-tile__type">${icon(type.icon)}<small>${type.label}</small></span>${selected ? icon('check') : ''}`;
    const name = el('b', 'aa-tile__name', target.name);
    const info = el('small', 'aa-tile__info', `${fill(TEXT.targetLights, { n: target.lights.length })} · ${program ? program.name : TEXT.noProgram} · ${target.brightness} %`);
    tile.append(head, name, info, createDots(program, TILE_DOTS, target.brightness));
    grid.append(tile);
  });
  page.append(grid);
  // Vorschau der gewählten Targets (Leuchtpunkte, wie die Vorschau-Leiste der App).
  const preview = el('div', 'aa-preview');
  setControl(preview, 'aa-preview', PREVIEW_LABEL);
  preview.append(el('span', 'aa-preview__label', PREVIEW_LABEL));
  const chosen = s.targets.filter((t) => s.selectedTargets.includes(t.id));
  if (!chosen.length) preview.append(el('small', 'aa-preview__empty', 'No target selected'));
  chosen.forEach((target) => {
    const cell = el('div', 'aa-preview__cell');
    cell.append(createDots(programOf(s, target), 8, target.brightness * s.master / 100), el('small', '', target.name));
    preview.append(cell);
  });
  page.append(preview);
  return page;
}
const PREVIEW_LABEL = 'Preview';
/** Anzahl Leuchtpunkte in einer Kachel. */
const TILE_DOTS = 6;

/** Reiter „Programs“: Effekte als Kacheln mit Vorschau; Antippen startet sie auf den gewählten Targets. */
export function programsView(app, s) {
  const page = el('section', 'aa-page aa-page--programs');
  const chosen = s.targets.filter((t) => s.selectedTargets.includes(t.id)).map((t) => t.name);
  const add = createIconButton({ control: 'aa-program-add', label: 'New program', iconName: 'plus', className: 'aa-iconbtn--accent', onClick: () => app.openSheet({ id: 'new-program' }) });
  page.append(pageHead(TEXT.programsTitle, chosen.length ? `Run on: ${chosen.join(', ')}` : TEXT.programsHint, add));
  const grid = el('div', 'aa-tiles aa-tiles--programs');
  setControl(grid, 'aa-programs-list', 'Programs');
  s.programs.forEach((program) => {
    const running = s.targets.some((t) => t.program === program.id);
    const tile = createButton({ control: `aa-program-${program.id}`, label: program.name, className: `aa-tile aa-tile--program ${running ? 'is-running' : ''}`, onClick: () => app.runProgram(program.id) });
    const head = el('span', 'aa-tile__head');
    head.append(el('small', 'aa-tile__type', EFFECT_KINDS[program.kind].label));
    const edit = createIconButton({ control: `aa-program-edit-${program.id}`, label: `Edit ${program.name}`, iconName: 'pencil', className: 'aa-iconbtn--small', onClick: (event) => { event.stopPropagation(); app.editProgram(program.id); } });
    head.append(edit);
    tile.append(head, el('b', 'aa-tile__name', program.name), createDots(program, TILE_DOTS));
    grid.append(tile);
  });
  page.append(grid);
  return page;
}

/** Farbfeld C1…Cn im Editor. */
function colourSlot(app, colour, index) {
  const button = createButton({ control: `aa-edit-colour-${index}`, label: `Colour C${index + 1}`, className: 'aa-colourslot', onClick: () => app.openColour(index) });
  const swatch = el('span', 'aa-colourslot__swatch');
  swatch.style.background = colourCss(colour);
  button.append(swatch, el('small', '', `C${index + 1}`));
  return button;
}

/** Reiter „Edit“: Programm bearbeiten (Effektart, Farben, Speed, Crossfade, Stroboskop, Helligkeit). */
export function editorView(app, s) {
  const { draft, isNew } = s.editor;
  const spec = EFFECT_KINDS[draft.kind];
  const page = el('section', 'aa-page aa-page--editor');
  const save = createButton({ control: 'aa-edit-save', text: TEXT.save, className: 'aa-btn--accent', onClick: () => app.saveDraft() });
  page.append(pageHead(isNew ? TEXT.newProgramTitle : TEXT.editorTitle, spec.hint, save));
  const form = el('div', 'aa-form');

  const nameRow = el('label', 'aa-field');
  nameRow.append(el('span', 'aa-field__label', TEXT.nameLabel));
  const name = el('input', 'aa-input');
  name.value = draft.name;
  name.maxLength = BEHAVIOR.nameMaxLength;
  setControl(name, 'aa-edit-name', TEXT.nameLabel);
  name.addEventListener('change', () => app.patchDraft({ name: name.value.trim() || draft.name }));
  nameRow.append(name);

  const kind = createChips({
    control: 'aa-edit-kind', label: TEXT.editorEffect, value: draft.kind, onChange: (id) => app.setDraftKind(id),
    options: Object.entries(EFFECT_KINDS).map(([id, k]) => ({ id, label: k.label }))
  });
  const kindRow = el('div', 'aa-field');
  kindRow.append(el('span', 'aa-field__label', TEXT.editorEffect), kind);

  const colours = el('div', 'aa-field');
  colours.append(el('span', 'aa-field__label', TEXT.editorColours));
  const slots = el('div', 'aa-colourslots');
  setControl(slots, 'aa-edit-colours', TEXT.editorColours);
  if (!draft.colours.length || !spec.slots) slots.append(el('small', 'aa-muted', 'This effect uses its own colours.'));
  else draft.colours.slice(0, spec.slots).forEach((colour, index) => slots.append(colourSlot(app, colour, index)));
  colours.append(slots);

  form.append(nameRow, kindRow, colours);
  const sliders = el('div', 'aa-sliders');
  if (spec.hasSpeed) {
    sliders.append(createSlider({ control: 'aa-edit-speed', label: TEXT.editorSpeed, range: BEHAVIOR.speed, value: draft.speed, onCommit: (v) => app.patchDraft({ speed: v }) }));
  }
  if (spec.hasCrossfade) {
    sliders.append(createSlider({ control: 'aa-edit-crossfade', label: TEXT.editorCrossfade, range: BEHAVIOR.percent, value: draft.crossfade, onCommit: (v) => app.patchDraft({ crossfade: v }) }));
  }
  sliders.append(createSlider({ control: 'aa-edit-brightness', label: TEXT.editorBrightness, range: BEHAVIOR.percent, value: draft.brightness, onCommit: (v) => app.patchDraft({ brightness: v }) }));
  const strobe = createChips({
    control: 'aa-edit-strobe', label: TEXT.editorStrobe, value: slug(draft.strobe), onChange: (id) => app.patchDraft({ strobe: STROBE_OPTIONS.find((o) => slug(o) === id) }),
    options: STROBE_OPTIONS.map((o) => ({ id: slug(o), label: o }))
  });
  const strobeRow = el('div', 'aa-field');
  strobeRow.append(el('span', 'aa-field__label', TEXT.editorStrobe), strobe);
  form.append(sliders, strobeRow);

  const preview = el('div', 'aa-preview aa-preview--editor');
  setControl(preview, 'aa-edit-preview', PREVIEW_LABEL);
  preview.append(el('span', 'aa-preview__label', PREVIEW_LABEL), createDots(draft, 10));
  page.append(form, preview);
  return page;
}

/** Reiter „Brightness“: Master und Helligkeit je Target. */
export function brightnessView(app, s) {
  const page = el('section', 'aa-page aa-page--brightness');
  page.append(pageHead(TEXT.brightnessTitle, TEXT.controlsBrightness));
  const box = el('div', 'aa-sliders aa-sliders--big');
  box.append(createSlider({ control: 'aa-master', label: TEXT.brightnessMaster, range: BEHAVIOR.percent, value: s.master, onCommit: (v) => app.setMaster(v) }));
  box.append(el('h3', 'aa-subtitle', TEXT.brightnessTargets));
  s.targets.forEach((target) => {
    box.append(createSlider({ control: `aa-brightness-${target.id}`, label: target.name, range: BEHAVIOR.percent, value: target.brightness, onCommit: (v) => app.setTargetBrightness(target.id, v) }));
  });
  page.append(box);
  return page;
}
