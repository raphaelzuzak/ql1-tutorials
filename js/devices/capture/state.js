/**
 * capture/state.js – Zustand und Aktionen des Capture-Moduls.
 * Reine Datenhaltung mit subscribe/notify; die Darstellung macht build.js.
 */
import { INITIAL, LIBRARY, STAGE, PLACEMENT, RANGES, COLOR_PRESETS, SNAPSHOTS, MENU_TEXT } from './config.js';

export const LIBRARY_ITEMS = LIBRARY.flatMap((category) => category.items);
export const itemById = (id) => LIBRARY_ITEMS.find((item) => item.id === id) ?? null;
export const colorById = (id) => COLOR_PRESETS.find((c) => c.id === id) ?? COLOR_PRESETS[0];

const clone = (value) => JSON.parse(JSON.stringify(value));
const clamp = (value, range) => Math.min(range.max, Math.max(range.min, Number(value)));

export function createCaptureState() {
  let state = clone(INITIAL);
  const listeners = new Set();
  const undoStack = [];
  const redoStack = [];
  let savedProject = null;
  const remember = () => { undoStack.push(clone(state)); if (undoStack.length > MENU_TEXT.historyLimit) undoStack.shift(); redoStack.length = 0; };
  const notify = () => listeners.forEach((fn) => fn(state));
  const selected = () => state.fixtures.find((f) => f.id === state.selectedId) ?? null;

  /** Nächste freie DMX-Adresse im Universum. */
  function nextAddress(type) {
    const item = itemById(type);
    const end = state.fixtures.reduce((max, f) => Math.max(max, f.address + (itemById(f.type)?.channels ?? 1) - 1), 0);
    const address = end + 1;
    return address + (item?.channels ?? 1) - 1 <= STAGE.dmxMax ? address : STAGE.dmxMax;
  }

  const actions = {
    get: () => state,
    subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    reset(patch = {}) { remember(); state = { ...clone(INITIAL), ...clone(patch) }; notify(); },
    set(patch) { state = { ...state, ...patch }; notify(); },
    selected,

    setPanelTab(tab) { state.panelTab = tab; if (tab !== 'stage') state.mobileTab = tab; notify(); },
    setMobileTab(tab) { state.mobileTab = tab; if (tab !== 'stage') state.panelTab = tab; notify(); },
    setLibraryCategory(id) { state.libraryCategory = id; notify(); },
    toggleMenu(id) { state.openMenu = state.openMenu === id ? null : id; notify(); },
    closeMenu() { if (state.openMenu) { state.openMenu = null; notify(); } },

    setTool(tool) { state.tool = tool; notify(); },
    toggleSnap() { state.snap = !state.snap; notify(); },
    setViewMode(mode) { state.viewMode = mode; notify(); },
    setCamera(camera) { state.camera = camera; notify(); },
    toggleWireframe() { state.wireframe = !state.wireframe; notify(); },
    toggleLayer(id) { state.layersVisible = { ...state.layersVisible, [id]: !state.layersVisible[id] }; notify(); },
    setQuality(quality) { state.quality = quality; notify(); },

    select(id) { state.selectedId = id; if (id) state.armedType = null; notify(); },

    /** Bibliothekseintrag wählen: Der Eintrag wird „scharf“ und beim nächsten Tipp auf die Bühne (Scheinwerfer auch auf die Traverse) gesetzt. */
    armLibraryItem(type) {
      const item = itemById(type);
      if (!item) return;
      if (item.kind === 'fixture') {
        state.armedType = state.armedType === type ? null : type;
        notify();
        return;
      }
      // Traversen und Bühnenobjekte werden wie Scheinwerfer „scharf“ und per Tipp auf die Bühne gesetzt.
      state.armedType = state.armedType === type ? null : type;
      notify();
    },

    /** Traverse oder Bühnenobjekt auf die Bühne setzen (x in Metern, auf dem Boden). */
    placeProp(xM) {
      remember();
      const type = state.armedType;
      const item = itemById(type);
      if (!item || item.kind === 'fixture') return null;
      let x = clamp(xM, { min: 0.5, max: STAGE.widthM - 0.5 });
      if (state.snap) x = Math.round(x / state.snapStepM) * state.snapStepM;
      const prop = { id: 'p' + (state.placeCounter + 1) + '-' + type, type, x, y: PLACEMENT.propY[item.kind] };
      state.placeCounter += 1;
      state.props = [...state.props, prop];
      state.armedType = null;
      notify();
      return prop;
    },

    /** Auf Traverse oder Bühne platzieren (x in Metern). */
    place(where, xM) {
      remember();
      const type = state.armedType;
      const item = itemById(type);
      if (!item || item.kind !== 'fixture') return null;
      let x = clamp(xM, { min: STAGE.trussFromX * 0.5, max: STAGE.widthM - STAGE.trussFromX * 0.5 });
      if (state.snap) x = Math.round(x / state.snapStepM) * state.snapStepM;
      const onTruss = where === 'truss';
      const fixture = {
        id: 'n' + (state.placeCounter + 1) + '-' + type,
        type,
        x,
        y: onTruss ? STAGE.trussY : STAGE.depthM * 0.62,
        z: onTruss ? PLACEMENT.defaultZ : PLACEMENT.floorZ,
        intensity: PLACEMENT.intensity,
        color: PLACEMENT.color,
        pan: PLACEMENT.pan,
        tilt: PLACEMENT.tilt,
        beam: Math.round(item.beam * 100),
        address: nextAddress(type),
        layer: 'fixtures',
        placedOn: onTruss ? 'truss' : 'stage'
      };
      state.placeCounter += 1;
      state.fixtures = [...state.fixtures, fixture];
      state.selectedId = fixture.id;
      state.armedType = null;
      notify();
      return fixture;
    },

    updateSelected(patch) {
      const fixture = selected();
      if (!fixture) return;
      state.fixtures = state.fixtures.map((f) => (f.id === fixture.id ? { ...fixture, ...patch } : f));
      notify();
    },
    setIntensity(v) { actions.updateSelected({ intensity: clamp(v, RANGES.intensity) }); },
    setColor(id) { if (COLOR_PRESETS.some((c) => c.id === id)) actions.updateSelected({ color: id }); },
    setPan(v) { actions.updateSelected({ pan: clamp(v, RANGES.pan) }); },
    setTilt(v) { actions.updateSelected({ tilt: clamp(v, RANGES.tilt) }); },
    setBeam(v) { actions.updateSelected({ beam: clamp(v, RANGES.beam) }); },
    setAddress(v) { actions.updateSelected({ address: Math.round(clamp(v, RANGES.address)) }); },
    setPositionX(v) {
      let x = clamp(v, RANGES.position);
      if (state.snap) x = Math.round(x / state.snapStepM) * state.snapStepM;
      actions.updateSelected({ x });
    },
    deleteSelected() {
      if (!state.selectedId) return;
      remember();
      state.fixtures = state.fixtures.filter((f) => f.id !== state.selectedId);
      state.selectedId = state.fixtures[0]?.id ?? null;
      notify();
    },

    /** Snapshot aufrufen: setzt Farbe und Intensität aller Scheinwerfer sowie Haze, Umgebungslicht und Exposure. */
    applySnapshot(id) {
      remember();
      const snap = SNAPSHOTS.find((x) => x.id === id);
      if (!snap) return;
      state.fixtures = state.fixtures.map((f, i) => ({ ...f, ...snap.fixture, color: snap.colors[i % snap.colors.length] }));
      state.haze = snap.haze;
      state.ambient = snap.ambient;
      state.exposure = snap.exposure;
      state.activeSnapshot = id;
      notify();
    },

    duplicateSelected() {
      const fixture = selected();
      if (!fixture) return null;
      remember();
      let x = clamp(fixture.x + MENU_TEXT.duplicateOffsetM, RANGES.position);
      if (state.snap) x = Math.round(x / state.snapStepM) * state.snapStepM;
      const copy = { ...clone(fixture), id: 'n' + (state.placeCounter + 1) + '-' + fixture.type, x, address: nextAddress(fixture.type) };
      state.placeCounter += 1;
      state.fixtures = [...state.fixtures, copy];
      state.selectedId = copy.id;
      notify();
      return copy;
    },
    undo() {
      if (!undoStack.length) return false;
      redoStack.push(clone(state));
      state = undoStack.pop();
      state.openMenu = null;
      notify();
      return true;
    },
    redo() {
      if (!redoStack.length) return false;
      undoStack.push(clone(state));
      state = redoStack.pop();
      state.openMenu = null;
      notify();
      return true;
    },
    saveProject() { savedProject = clone(state); },
    openProject() {
      if (!savedProject) return false;
      remember();
      state = { ...clone(savedProject), openMenu: null };
      notify();
      return true;
    },
    newProject() { actions.reset({ fixtures: [], props: [], selectedId: null, notice: MENU_TEXT.newProject }); },
    setNotice(text) { state.notice = text; notify(); },

    setHaze(v) { state.haze = clamp(v, RANGES.haze); notify(); },
    setAmbient(v) { state.ambient = clamp(v, RANGES.ambient); notify(); },
    setExposure(v) { state.exposure = clamp(v, RANGES.exposure); notify(); }
  };
  return actions;
}
