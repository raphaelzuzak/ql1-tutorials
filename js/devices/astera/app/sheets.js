/**
 * astera/app/sheets.js – Dialoge (Sheets) der Astera App: Menü, Bridges, Koppeln,
 * Targets anlegen, Farbdialog, DMX-Konfiguration usw. Jede Funktion liefert
 * { title, body, footer } für den Rahmen in build.js.
 */
import { el } from '../../../dom.js';
import {
  ACTIONS_ITEMS, BEHAVIOR, COLORS, COLOR_MODES, DMX, EFFECT_KINDS, GELS, GEL_SOURCES, HSI_SLIDERS,
  INPUT_SOURCES, MENU_ITEMS, NEW_PROGRAM_KINDS, QUICK_COLORS, TARGET_TYPES, TEXT
} from './config.js';
import { displayRgb, gelColor, parseHex, rgbToColor, rgbToXy, toHex } from './color.js';
import { createButton, createChips, createSlider, setControl } from './components.js';
import { icon } from './icons.js';
import { colourCss, slug } from './views.js';

const footerButtons = (...buttons) => buttons;

/** Zeile in einer Auswahlliste (Menü, Bridge-Typen …). */
function optionRow({ control, title, hint, iconName, onClick, selected }) {
  const row = createButton({ control, label: title, className: `aa-row ${selected ? 'is-selected' : ''}`, onClick });
  row.innerHTML = `<span class="aa-row__icon">${icon(iconName ?? 'chevron')}</span><span class="aa-row__main"><b>${title}</b><small>${hint ?? ''}</small></span>${icon('chevron')}`;
  return row;
}

const cancelButton = (app) => createButton({ control: 'aa-sheet-cancel', text: TEXT.cancel, onClick: () => app.closeSheet() });

function menuSheet(app) {
  const body = el('div', 'aa-list');
  const handlers = {
    bridges: () => app.openSheet({ id: 'bridges' }),
    actions: () => app.openSheet({ id: 'actions' }),
    runtime: () => app.openSheet({ id: 'runtime' }),
    manuals: () => { app.closeSheet(); app.toast('Manuals open offline in the real app.'); }
  };
  MENU_ITEMS.forEach((item) => body.append(optionRow({ control: `aa-menu-${item.id}`, title: item.label, hint: item.hint, iconName: item.icon, onClick: handlers[item.id] })));
  return { title: TEXT.menuTitle, body, footer: [] };
}

function actionsSheet(app) {
  const body = el('div', 'aa-list');
  const handlers = {
    dmx: () => app.openDmx(),
    reset: () => { app.closeSheet(); app.toast('Lights reset to red.'); },
    standby: () => { app.closeSheet(); app.toast('Lights in standby.'); }
  };
  ACTIONS_ITEMS.forEach((item) => body.append(optionRow({ control: `aa-action-${item.id}`, title: item.label, hint: item.hint, iconName: item.id === 'dmx' ? 'sliders' : 'wand', onClick: handlers[item.id] })));
  return { title: TEXT.actionsTitle, body, footer: [] };
}

function runtimeSheet() {
  const body = el('div', 'aa-info');
  body.append(el('p', '', 'Minimum Runtime keeps the lights alive for at least this time. MAX is full brightness; the lights dim to reach the runtime.'));
  return { title: TEXT.runtimeTitle, body, footer: [] };
}

function bridgesSheet(app, s) {
  const body = el('div', 'aa-list');
  if (!s.bridges.length) body.append(el('p', 'aa-empty', TEXT.noBridge));
  s.bridges.forEach((bridge) => {
    const row = el('div', 'aa-row aa-row--static');
    row.innerHTML = `<span class="aa-row__icon">${icon('bluetooth')}</span>
      <span class="aa-row__main"><b>${bridge.name}</b><small>${bridge.kind} · ${TEXT.radioPin} ${bridge.pin}</small></span>
      <span class="aa-status aa-status--${bridge.status}">${bridge.status === 'connected' ? TEXT.bridgeConnected : TEXT.bridgeConnecting}</span>`;
    setControl(row, `aa-bridge-${bridge.id}`, bridge.name);
    body.append(row);
  });
  const add = createButton({ control: 'aa-bridge-add', text: '+ ' + TEXT.addBridgeTitle, onClick: () => app.openSheet({ id: 'add-bridge' }) });
  const pair = createButton({ control: 'aa-pair', text: TEXT.pairWithLights, className: 'aa-btn--accent', disabled: !s.bridges.length, onClick: () => { app.closeSheet(); app.pairLights(); } });
  return { title: TEXT.bridgeLabel + 's', body, footer: footerButtons(add, pair) };
}

function addBridgeSheet(app) {
  const body = el('div', 'aa-list');
  body.append(
    optionRow({ control: 'aa-add-asterabox', title: TEXT.addBridgeAsterabox, hint: TEXT.addBridgeAsteraboxHint, iconName: 'bluetooth', onClick: () => app.addBridge('AsteraBox') }),
    optionRow({ control: 'aa-add-light', title: TEXT.addBridgeLight, hint: TEXT.addBridgeLightHint, iconName: 'bulb', onClick: () => app.addBridge('Light') })
  );
  return { title: TEXT.addBridgeTitle, body, footer: [cancelButton(app)] };
}

function inputSheet(app, s) {
  const body = el('div', 'aa-info');
  body.append(el('p', '', `${TEXT.inputSelect} for ${s.selectedLights.length} selected light(s):`));
  const chips = el('div', 'aa-chips aa-chips--wrap');
  setControl(chips, 'aa-input-sources', TEXT.inputSelect);
  INPUT_SOURCES.forEach((source) => chips.append(createButton({ control: `aa-input-${slug(source)}`, text: source, className: 'aa-chip', onClick: () => app.setInput(s.selectedLights, source) })));
  body.append(chips);
  return { title: TEXT.inputSelect, body, footer: [cancelButton(app)] };
}

function newTargetSheet(app) {
  const body = el('div', 'aa-list');
  Object.values(TARGET_TYPES).forEach((type) => body.append(optionRow({ control: `aa-newtype-${type.id}`, title: type.label, hint: type.hint, iconName: type.icon, onClick: () => app.startNewTarget(type.id) })));
  return { title: TEXT.newTargetTitle, body, footer: [cancelButton(app)] };
}

function pickLightsSheet(app, s) {
  const { picked } = s.sheet;
  const body = el('div', 'aa-list');
  body.append(el('p', 'aa-hint', TEXT.pickLightsHint));
  const list = el('div', 'aa-list aa-list--inner');
  setControl(list, 'aa-pick-list', TEXT.pickLightsTitle);
  s.lights.forEach((light) => {
    const on = picked.includes(light.id);
    const row = createButton({ control: `aa-pick-${light.id}`, label: light.name, className: `aa-row ${on ? 'is-selected' : ''}`, pressed: on, onClick: () => app.togglePicked(light.id) });
    row.innerHTML = `<span class="aa-row__icon">${icon('bulb')}</span><span class="aa-row__main"><b>${light.name}</b><small>${light.model.name}</small></span>${on ? icon('check') : ''}`;
    list.append(row);
  });
  body.append(list);
  const ok = createButton({ control: 'aa-pick-ok', text: TEXT.ok, className: 'aa-btn--accent', onClick: () => app.confirmPicked() });
  return { title: TEXT.pickLightsTitle, body, footer: [cancelButton(app), ok] };
}

function nameSheet(app, s) {
  const body = el('div', 'aa-info');
  const input = el('input', 'aa-input');
  input.value = s.sheet.value;
  input.maxLength = BEHAVIOR.nameMaxLength;
  setControl(input, 'aa-name-input', TEXT.nameLabel);
  body.append(el('label', 'aa-field__label', TEXT.nameLabel), input);
  const ok = createButton({ control: 'aa-name-ok', text: TEXT.ok, className: 'aa-btn--accent', onClick: () => app.renameTarget(s.sheet.targetId, input.value) });
  input.addEventListener('keydown', (event) => { if (event.key === 'Enter') ok.click(); });
  return { title: TEXT.nameTitle, body, footer: [ok] };
}

function newProgramSheet(app) {
  const body = el('div', 'aa-list');
  NEW_PROGRAM_KINDS.forEach((kind) => body.append(optionRow({ control: `aa-newprog-${kind}`, title: EFFECT_KINDS[kind].label, hint: EFFECT_KINDS[kind].hint, iconName: 'grid', onClick: () => app.newProgram(kind) })));
  return { title: TEXT.newProgramTitle, body, footer: [cancelButton(app)] };
}

/** Farbrad: Farbton = Winkel, Sättigung = Abstand vom Mittelpunkt. */
function colourWheel(app, color) {
  const wheel = el('div', 'aa-wheel');
  setControl(wheel, 'aa-wheel', 'Colour wheel');
  const marker = el('div', 'aa-wheel__marker');
  const angle = (color.hue - 90) * Math.PI / 180;
  const radius = color.sat / 100 * 50;
  marker.style.left = `${50 + Math.cos(angle) * radius}%`;
  marker.style.top = `${50 + Math.sin(angle) * radius}%`;
  marker.style.background = colourCss({ ...color, int: 100 });
  wheel.append(marker);
  const pick = (event) => {
    const rect = wheel.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const dy = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    const hue = (Math.atan2(dy, dx) * 180 / Math.PI + 90 + 360) % 360;
    const sat = Math.min(1, Math.hypot(dx, dy)) * 100;
    const next = { hue: Math.round(hue), sat: Math.round(sat) };
    app.patchColourSilent(next);
    const shown = { ...color, ...next };
    const a = (shown.hue - 90) * Math.PI / 180;
    marker.style.left = `${50 + Math.cos(a) * shown.sat / 2}%`;
    marker.style.top = `${50 + Math.sin(a) * shown.sat / 2}%`;
    marker.style.background = colourCss({ ...shown, int: 100 });
    const preview = wheel.closest('.aa-colour')?.querySelector('.aa-colour__preview');
    if (preview) preview.style.background = colourCss({ ...shown, int: color.int });
  };
  wheel.addEventListener('pointerdown', (event) => {
    wheel.setPointerCapture?.(event.pointerId);
    pick(event);
    const move = (e) => pick(e);
    // Neu zeichnen erst nach dem click-Ereignis (siehe components.js, Schieber).
    const end = () => { wheel.removeEventListener('pointermove', move); wheel.removeEventListener('pointerup', end); setTimeout(() => app.patchColour({}), 0); };
    wheel.addEventListener('pointermove', move);
    wheel.addEventListener('pointerup', end);
  });
  return wheel;
}

function colourBody(app, s) {
  const { color, mode, gelSource } = s.sheet;
  const body = el('div', 'aa-colour');
  const top = el('div', 'aa-colour__top');
  const preview = el('div', 'aa-colour__preview');
  setControl(preview, 'aa-colour-preview', 'Colour preview');
  preview.style.background = colourCss(color);
  const quick = el('div', 'aa-quick');
  setControl(quick, 'aa-colour-quick', 'Quick colours');
  QUICK_COLORS.forEach((q) => {
    const button = createButton({ control: `aa-quick-${q.id.toLowerCase()}`, label: q.label, className: 'aa-quickcolour', onClick: () => app.patchColour({ ...COLORS[q.id], int: color.int }) });
    button.style.background = colourCss({ ...COLORS[q.id], int: 100 });
    quick.append(button);
  });
  top.append(preview, quick);

  const modes = createChips({ control: 'aa-colour-mode', label: 'Colour mode', value: mode, onChange: (id) => app.patchSheet({ mode: id }), options: COLOR_MODES.map((m) => ({ id: m.id, label: m.label })) });
  const panel = el('div', 'aa-colour__panel');
  if (mode === 'wheel') {
    panel.append(colourWheel(app, color));
  } else if (mode === 'gels') {
    const sources = createChips({ control: 'aa-gel-source', label: 'Gel source', value: gelSource, onChange: (id) => app.patchSheet({ gelSource: id }), options: GEL_SOURCES.map((g) => ({ id: g.id, label: g.label })) });
    const source = GEL_SOURCES.find((g) => g.id === gelSource);
    const grid = el('div', 'aa-gels');
    setControl(grid, 'aa-gel-list', 'Gels');
    GELS[source.brand].forEach((gel) => {
      const button = createButton({ control: `aa-gel-${gel.id.toLowerCase()}`, label: `${gel.id} ${gel.name}`, className: 'aa-gel', onClick: () => app.patchColour({ ...gelColor(gel.color, source.base), int: color.int }) });
      const swatch = el('span', 'aa-gel__swatch');
      swatch.style.background = colourCss({ ...gel.color, int: 100 });
      button.append(swatch, el('small', '', `${gel.id}`), el('span', '', gel.name));
      grid.append(button);
    });
    panel.append(sources, grid);
  } else if (mode === 'hsi') {
    const sliders = el('div', 'aa-sliders');
    HSI_SLIDERS.forEach((slider) => {
      const range = slider.range === 'cct' ? BEHAVIOR.cct : slider.range === 'hue' ? BEHAVIOR.hue : slider.range === 'green' ? BEHAVIOR.green : BEHAVIOR.percent;
      sliders.append(createSlider({
        control: `aa-hsi-${slider.id}`, label: slider.label, range, value: color[slider.field],
        onInput: (v) => app.patchColourSilent({ [slider.field]: v }),
        onCommit: (v) => app.patchColour({ [slider.field]: v })
      }));
    });
    panel.append(sliders);
  } else {
    const rgb = displayRgb({ ...color }, 100);
    const xy = rgbToXy(rgb);
    const hex = el('input', 'aa-input');
    hex.value = toHex(rgb);
    setControl(hex, 'aa-custom-hex', 'sRGB hex');
    hex.addEventListener('change', () => {
      const parsed = parseHex(hex.value);
      if (parsed) app.patchColour({ ...rgbToColor(parsed, color) });
    });
    const info = el('div', 'aa-info');
    info.append(el('label', 'aa-field__label', TEXT.customRgb), hex, el('p', 'aa-muted', `${TEXT.customXy}: ${xy.x.toFixed(3)}, ${xy.y.toFixed(3)}`));
    panel.append(info);
  }
  const favs = el('div', 'aa-favs');
  setControl(favs, 'aa-favorites', TEXT.favorites);
  favs.append(el('small', 'aa-muted', TEXT.favorites));
  s.favorites.forEach((fav, index) => {
    const button = createButton({ control: `aa-fav-${index}`, label: `${TEXT.favorites} ${index + 1}`, className: 'aa-quickcolour', onClick: () => app.patchColour({ ...fav }) });
    button.style.background = colourCss(fav);
    favs.append(button);
  });
  favs.append(createButton({ control: 'aa-colour-fav', text: '♥ ' + TEXT.favoriteSave, className: 'aa-btn--small', onClick: () => app.addFavorite(color) }));
  body.append(top, modes, panel, favs);
  return body;
}

function colourSheet(app, s) {
  const ok = createButton({ control: 'aa-colour-ok', text: TEXT.ok, className: 'aa-btn--accent', onClick: () => app.applyColour() });
  return { title: TEXT.colourTitle, body: colourBody(app, s), footer: [cancelButton(app), ok], wide: true };
}

/** DMX-Konfiguration (Actions for all lights → DMX Configuration). */
function dmxSheet(app, s) {
  const dmx = s.dmx;
  const body = el('div', 'aa-dmx');
  const channels = DMX.channels[dmx.table];
  if (dmx.phase === 'form') {
    const chipsFor = (control, label, values, key) => {
      const field = el('div', 'aa-field');
      field.append(el('span', 'aa-field__label', label), createChips({ control, label, value: slug(dmx[key]), onChange: (id) => app.patchDmx({ [key]: values.find((v) => slug(v) === id) }), options: values.map((v) => ({ id: slug(v), label: v })) }));
      return field;
    };
    body.append(chipsFor('aa-dmx-lamp', TEXT.dmxLamp, DMX.lampTypes, 'lamp'), chipsFor('aa-dmx-table', TEXT.dmxTable, DMX.tables, 'table'));
    body.append(chipsFor('aa-dmx-strobe', TEXT.dmxStrobe, DMX.strobeOptions, 'strobe'), chipsFor('aa-dmx-input', TEXT.dmxInput, DMX.inputSelect, 'input'));
    const address = el('div', 'aa-field aa-address');
    setControl(address, 'aa-dmx-address', TEXT.dmxAddress);
    const minus = createButton({ control: 'aa-dmx-address-minus', text: '−', className: 'aa-btn--step', onClick: () => app.patchDmx({ start: dmx.start - 1 }) });
    const plus = createButton({ control: 'aa-dmx-address-plus', text: '+', className: 'aa-btn--step', onClick: () => app.patchDmx({ start: dmx.start + 1 }) });
    const input = el('input', 'aa-input aa-input--number');
    input.type = 'number';
    input.min = String(BEHAVIOR.dmxAddress.min);
    input.max = String(BEHAVIOR.dmxAddress.max);
    input.value = String(dmx.start);
    setControl(input, 'aa-dmx-address-input', TEXT.dmxAddress);
    input.addEventListener('change', () => app.patchDmx({ start: Number(input.value) || BEHAVIOR.dmxAddress.min }));
    address.append(el('span', 'aa-field__label', TEXT.dmxAddress), minus, input, plus);
    const assignment = el('div', 'aa-channels');
    setControl(assignment, 'aa-dmx-channels', TEXT.dmxChannels);
    channels.forEach((name, index) => {
      const cell = el('span', 'aa-channel');
      cell.innerHTML = `<small>${dmx.start + index}</small><b>${name}</b>`;
      assignment.append(cell);
    });
    if (dmx.strobe !== 'Off') {
      const cell = el('span', 'aa-channel');
      cell.innerHTML = `<small>${dmx.start + channels.length}</small><b>${DMX.strobeChannelLabel}</b>`;
      assignment.append(cell);
    }
    body.append(address, el('span', 'aa-field__label', TEXT.dmxChannels), assignment);
    const send = createButton({ control: 'aa-dmx-send', text: TEXT.send, className: 'aa-btn--accent', onClick: () => app.sendDmx() });
    return { title: TEXT.dmxTitle, body, footer: [cancelButton(app), send], wide: true };
  }
  if (dmx.phase === 'sending') {
    body.append(el('p', 'aa-info', 'Sending settings to the lights …'));
    return { title: TEXT.dmxTitle, body, footer: [] };
  }
  body.append(el('p', 'aa-hint', TEXT.dmxFlicker));
  const list = el('div', 'aa-list aa-list--inner aa-flicker');
  setControl(list, 'aa-dmx-lights', 'Lights');
  s.lights.forEach((light) => {
    const applied = dmx.applied[light.id];
    const row = createButton({ control: `aa-dmx-light-${light.id}`, label: light.name, className: `aa-row ${applied ? 'is-selected' : ''}`, onClick: () => app.assignDmx(light.id) });
    row.innerHTML = `<span class="aa-row__icon">${icon('bulb')}</span><span class="aa-row__main"><b>${light.name}</b><small>${light.model.name}</small></span>${applied ? `<span class="aa-status aa-status--connected">${TEXT.dmxApplied.replace('{address}', applied)}</span>` : ''}`;
    list.append(row);
  });
  body.append(list, el('p', 'aa-muted', `Next address: ${dmx.start}`));
  const done = createButton({ control: 'aa-dmx-done', text: TEXT.done, className: 'aa-btn--accent', onClick: () => app.finishDmx() });
  return { title: TEXT.dmxTitle, body, footer: [done], wide: true };
}

const SHEETS = {
  menu: menuSheet, actions: actionsSheet, runtime: runtimeSheet, bridges: bridgesSheet, 'add-bridge': addBridgeSheet,
  input: inputSheet, 'new-target': newTargetSheet, 'pick-lights': pickLightsSheet, name: nameSheet,
  'new-program': newProgramSheet, colour: colourSheet, dmx: dmxSheet
};

/** @returns {{ title: string, body: HTMLElement, footer: HTMLElement[], wide?: boolean }|null} */
export function buildSheet(app, s) {
  const make = SHEETS[s.sheet?.id];
  return make ? make(app, s) : null;
}
