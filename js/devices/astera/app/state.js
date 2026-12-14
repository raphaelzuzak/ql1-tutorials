/**
 * astera/app/state.js – Zustand der Astera App (Bridges, Leuchten, Targets,
 * Programme, Editor, Dialoge) und alle Aktionen darauf.
 *
 * Der Zustand ist die einzige Quelle der Anzeige: jede Aktion ändert ihn und
 * ruft danach die Abonnenten (build.js zeichnet neu). Zeitverzögerte Abläufe
 * (Koppeln, Verbinden, DMX senden) prüfen eine „Generation“, damit ein
 * Szenenwechsel (Tutorial) sie verwerfen kann.
 */
import {
  BEHAVIOR, COLORS, DEFAULT_COLOR, DEFAULT_TAB, DEMO_BRIDGE, DEMO_LIGHTS, DEMO_PROGRAMS, DEMO_TARGETS,
  DMX, NEW_PROGRAM_COLOURS, NEW_PROGRAM_NAME, NEW_TARGET_NAME, EFFECT_KINDS, TEXT
} from './config.js';
import { clamp } from './color.js';

/** Programmfarben können als Schlüssel (COLORS) oder als Objekt kommen. */
const asColour = (value) => ({ int: 100, ...(typeof value === 'string' ? COLORS[value] : value) });
const asProgram = (program) => ({ ...program, colours: program.colours.map(asColour) });
const clone = (value) => JSON.parse(JSON.stringify(value));

/** Ausgangszustand (Live-Zustand der App: alles gekoppelt, drei Targets). */
export function initialState() {
  return {
    tab: DEFAULT_TAB,
    sheet: null,
    toast: null,
    bridges: [{ ...DEMO_BRIDGE, status: 'connected' }],
    pairing: null,
    lights: clone(DEMO_LIGHTS).map((light) => ({ ...light })),
    selectedLights: [],
    targets: clone(DEMO_TARGETS),
    selectedTargets: [],
    targetsView: 'tiles',
    programs: DEMO_PROGRAMS.map(asProgram),
    editor: { programId: DEMO_PROGRAMS[2].id, draft: asProgram(DEMO_PROGRAMS[2]), isNew: false },
    favorites: [asColour('pink'), asColour('warmWhite')],
    master: 100,
    // Nur lesbar für Rückmeldungen (Zählung neu angelegter Targets/Programme).
    counters: { target: 0, program: 0 },
    dmx: { ...DMX.defaults, phase: 'form', applied: {} }
  };
}

/**
 * Wendet ein Szenen-Patch auf den Ausgangszustand an. Mengen und Listen werden
 * ersetzt, `lights`/`targets` dürfen als Kurzform (IDs) angegeben werden.
 * @param {Object} base
 * @param {Object} [patch]
 */
export function applyPatch(base, patch = {}) {
  const next = { ...base, ...clone(patch) };
  if (patch.programs) next.programs = patch.programs.map(asProgram);
  if (patch.editor?.draft) next.editor = { ...base.editor, ...patch.editor, draft: asProgram(patch.editor.draft) };
  else if (patch.editor?.programId) {
    const program = next.programs.find((p) => p.id === patch.editor.programId);
    if (program) next.editor = { ...base.editor, ...patch.editor, draft: clone(program) };
  }
  if (patch.dmx) next.dmx = { ...base.dmx, ...patch.dmx };
  return next;
}

export function createAppState() {
  let state = initialState();
  let generation = 0;
  const listeners = new Set();
  let toastTimer = null;

  const emit = () => listeners.forEach((listener) => listener(state));
  const set = (patch) => { state = { ...state, ...patch }; emit(); };
  const later = (ms, fn) => {
    const mine = generation;
    return setTimeout(() => { if (mine === generation) fn(); }, ms);
  };

  const lightById = (id) => state.lights.find((light) => light.id === id);
  const targetById = (id) => state.targets.find((target) => target.id === id);
  const programById = (id) => state.programs.find((program) => program.id === id);

  const actions = {
    get: () => state,
    subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener); },
    /** Zurück zum Live-Zustand, optional mit Szene (Patch). */
    reset(patch) {
      generation++;
      clearTimeout(toastTimer);
      state = applyPatch(initialState(), patch);
      emit();
    },
    lightById, targetById, programById,

    // --- Navigation, Dialoge, Hinweise -----------------------------------
    setTab(tab) { set({ tab, sheet: null }); },
    openSheet(sheet) { set({ sheet }); },
    closeSheet() { set({ sheet: null }); },
    patchSheet(patch) { set({ sheet: { ...state.sheet, ...patch } }); },
    toast(message) {
      clearTimeout(toastTimer);
      set({ toast: message });
      toastTimer = later(BEHAVIOR.toastMs, () => set({ toast: null }));
    },

    // --- Bridge und Koppeln ---------------------------------------------
    addBridge(kind) {
      const bridge = { ...DEMO_BRIDGE, id: 'ab' + (state.bridges.length + 1), kind, name: kind === 'AsteraBox' ? DEMO_BRIDGE.name : 'Titan Tube (BTB)', pin: DEMO_BRIDGE.defaultPin, status: 'connecting' };
      set({ bridges: [...state.bridges, bridge], sheet: null });
      later(BEHAVIOR.bridgeConnectMs, () => set({ bridges: state.bridges.map((b) => (b.id === bridge.id ? { ...b, status: 'connected' } : b)) }));
    },
    setRadioPin(bridgeId, pin) {
      set({ bridges: state.bridges.map((b) => (b.id === bridgeId ? { ...b, pin } : b)), sheet: null });
    },
    pairLights() {
      if (state.pairing || !state.bridges.length) return;
      set({ pairing: { progress: 0 } });
      later(BEHAVIOR.pairingMs, () => {
        const known = new Set(state.lights.map((l) => l.id));
        const found = clone(DEMO_LIGHTS).filter((light) => !known.has(light.id)).map((light) => ({ ...light, input: 'AUTO' }));
        set({ pairing: null, lights: [...state.lights, ...found] });
      });
    },
    toggleLight(id) {
      const has = state.selectedLights.includes(id);
      set({ selectedLights: has ? state.selectedLights.filter((x) => x !== id) : [...state.selectedLights, id] });
    },
    selectAllLights() {
      const all = state.lights.map((light) => light.id);
      set({ selectedLights: state.selectedLights.length === all.length ? [] : all });
    },
    setInput(ids, source) {
      set({ lights: state.lights.map((light) => (ids.includes(light.id) ? { ...light, input: source } : light)), sheet: null });
    },

    // --- Targets ---------------------------------------------------------
    toggleTarget(id) {
      const has = state.selectedTargets.includes(id);
      set({ selectedTargets: has ? state.selectedTargets.filter((x) => x !== id) : [...state.selectedTargets, id] });
    },
    setTargetsView(view) { set({ targetsView: view }); },
    startNewTarget(type) {
      if (type === 'single') {
        // Individual lights: ein Target pro Leuchte (die App legt alle Leuchten einzeln an).
        const existing = new Set(state.targets.flatMap((t) => (t.type === 'single' ? t.lights : [])));
        const created = state.lights.filter((l) => !existing.has(l.id)).map((l) => ({ id: `s-${l.id}`, name: l.name, type: 'single', lights: [l.id], program: null, brightness: 100 }));
        set({ targets: [...state.targets, ...created], sheet: null });
        return;
      }
      set({ sheet: { id: 'pick-lights', type, picked: [] } });
    },
    togglePicked(id) {
      const picked = state.sheet.picked.includes(id) ? state.sheet.picked.filter((x) => x !== id) : [...state.sheet.picked, id];
      set({ sheet: { ...state.sheet, picked } });
    },
    confirmPicked() {
      const { type, picked } = state.sheet;
      if (!picked.length) { actions.toast('Select at least one light.'); return; }
      const counters = { ...state.counters, target: state.counters.target + 1 };
      const sameType = state.targets.filter((t) => t.type === type).length + 1;
      const target = { id: `n${counters.target}`, name: `${NEW_TARGET_NAME[type]} ${sameType}`, type, lights: [...picked], program: null, brightness: 100 };
      set({ counters, targets: [...state.targets, target], selectedTargets: [target.id], sheet: { id: 'name', targetId: target.id, value: target.name } });
    },
    renameTarget(id, name) {
      const clean = name.trim().slice(0, BEHAVIOR.nameMaxLength);
      set({ targets: state.targets.map((t) => (t.id === id && clean ? { ...t, name: clean } : t)), sheet: null });
    },
    setTargetBrightness(id, value) {
      set({ targets: state.targets.map((t) => (t.id === id ? { ...t, brightness: clamp(value, 0, 100) } : t)) });
    },
    setMaster(value) { set({ master: clamp(value, 0, 100) }); },

    // --- Programme -------------------------------------------------------
    runProgram(id) {
      if (!state.selectedTargets.length) { actions.toast(TEXT.selectTargetFirst); return false; }
      set({ targets: state.targets.map((t) => (state.selectedTargets.includes(t.id) ? { ...t, program: id } : t)) });
      return true;
    },
    stopProgram(targetId) {
      set({ targets: state.targets.map((t) => (t.id === targetId ? { ...t, program: null } : t)) });
    },
    /** Editor mit vorhandenem Programm öffnen. */
    editProgram(id) {
      const program = programById(id);
      if (!program) return;
      set({ editor: { programId: id, draft: clone(program), isNew: false }, tab: 'editor', sheet: null });
    },
    /** Editor mit neuem Programm (Vorlage = Effektart). */
    newProgram(kind) {
      const spec = EFFECT_KINDS[kind];
      const counters = { ...state.counters, program: state.counters.program + 1 };
      const draft = {
        id: `p${counters.program}`, name: `${NEW_PROGRAM_NAME} ${counters.program}`, kind,
        colours: NEW_PROGRAM_COLOURS.slice(0, Math.max(spec.slots, 1)).map(asColour),
        speed: 2, crossfade: spec.hasCrossfade ? 50 : 0, strobe: 'Off', brightness: 100
      };
      set({ counters, editor: { programId: draft.id, draft, isNew: true }, tab: 'editor', sheet: null });
    },
    patchDraft(patch) { set({ editor: { ...state.editor, draft: { ...state.editor.draft, ...patch } } }); },
    setDraftKind(kind) {
      const spec = EFFECT_KINDS[kind];
      const colours = [...state.editor.draft.colours];
      while (colours.length < spec.slots) colours.push(asColour(NEW_PROGRAM_COLOURS[colours.length % NEW_PROGRAM_COLOURS.length]));
      set({ editor: { ...state.editor, draft: { ...state.editor.draft, kind, colours: colours.slice(0, Math.max(spec.slots, colours.length)) } } });
    },
    setDraftColour(slot, colour) {
      const colours = state.editor.draft.colours.map((c, i) => (i === slot ? { ...colour } : c));
      set({ editor: { ...state.editor, draft: { ...state.editor.draft, colours } } });
    },
    saveDraft() {
      const { draft, isNew } = state.editor;
      const exists = state.programs.some((p) => p.id === draft.id);
      const programs = exists ? state.programs.map((p) => (p.id === draft.id ? clone(draft) : p)) : [...state.programs, clone(draft)];
      set({ programs, editor: { programId: draft.id, draft: clone(draft), isNew: false }, tab: 'programs' });
      actions.toast(TEXT.editorSaved);
      return isNew;
    },

    // --- Farbdialog ------------------------------------------------------
    openColour(slot) {
      const colour = state.editor.draft.colours[slot] ?? asColour('white');
      set({ sheet: { id: 'colour', slot, mode: 'wheel', color: { ...DEFAULT_COLOR, ...colour }, gelSource: 'lee-day' } });
    },
    patchColour(patch) { set({ sheet: { ...state.sheet, color: { ...state.sheet.color, ...patch } } }); },
    /** Farbe ohne Neuzeichnen ändern (beim Ziehen eines Schiebers). */
    patchColourSilent(patch) { state.sheet.color = { ...state.sheet.color, ...patch }; },
    applyColour() {
      const { slot, color } = state.sheet;
      actions.setDraftColour(slot, color);
      set({ sheet: null });
    },
    addFavorite(color) {
      const { hue, sat, cct, green, int } = color;
      set({ favorites: [...state.favorites, { hue, sat, cct, green, int }] });
      actions.toast(TEXT.favoriteSaved);
    },

    // --- DMX-Konfiguration -----------------------------------------------
    openDmx() { set({ sheet: { id: 'dmx' }, dmx: { ...state.dmx, phase: 'form', applied: {} } }); },
    patchDmx(patch) {
      const dmx = { ...state.dmx, ...patch };
      dmx.start = clamp(dmx.start, BEHAVIOR.dmxAddress.min, BEHAVIOR.dmxAddress.max);
      set({ dmx });
    },
    sendDmx() {
      set({ dmx: { ...state.dmx, phase: 'sending' } });
      later(BEHAVIOR.dmxSendMs, () => set({ dmx: { ...state.dmx, phase: 'flicker' } }));
    },
    /** Leuchte antippen: übernimmt die Einstellungen mit der aktuellen Startadresse. */
    assignDmx(lightId) {
      if (state.dmx.phase !== 'flicker') return;
      const used = DMX.channels[state.dmx.table].length + (state.dmx.strobe === 'Off' ? 0 : 1);
      // Die nächste Leuchte bekommt die folgende freie Adresse.
      const next = clamp(state.dmx.start + used, BEHAVIOR.dmxAddress.min, BEHAVIOR.dmxAddress.max);
      set({ dmx: { ...state.dmx, applied: { ...state.dmx.applied, [lightId]: state.dmx.start }, start: next } });
    },
    finishDmx() { set({ sheet: null, dmx: { ...state.dmx, phase: 'form' } }); }
  };
  return actions;
}
