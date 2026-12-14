/**
 * astera/app/scenes.js – Szenen für die Tutorials: Ein Tutorial-Schritt mit
 * `screen: '<szene>'` versetzt die App in den passenden Zustand (Reiter, Dialog,
 * gewählte Targets …). Die Engine kennt nur die Schnittstelle { show, hide } der
 * Touchscreen-Fenster der anderen Geräte; createSceneWindows() liefert sie hier.
 *
 * Zwei Arten von Szenen:
 *  - fresh(patch, danach?)  setzt die App auf den Ausgangszustand + Patch (deterministisch)
 *  - ensure…(…)             ergänzt nur, was fehlt, und lässt Eingaben des Nutzers
 *                           stehen (z. B. gewählte Farbe, DMX-Adresse)
 * Dieselbe Szene wird nicht zweimal hintereinander angewendet (Schritte ohne eigenes
 * `screen` erben die vorige Szene).
 */
import { DEMO_BRIDGE, DEMO_LIGHTS } from './config.js';

/** Leere App ohne Bridge und Leuchten (Anfang von „Koppeln“). */
const EMPTY = { bridges: [], lights: [], targets: [], tab: 'lights' };
const BRIDGE_READY = { ...EMPTY, bridges: [{ ...DEMO_BRIDGE, status: 'connected' }] };
/** Beispiel-Gruppe „Front“ (Target t2) und Programm „Just Red“ für das Farb-Tutorial. */
const FRONT = { tab: 'editor', selectedTargets: ['t2'], editor: { programId: 'just-red' } };
/** Leuchten, die im Gruppen-Tutorial gewählt werden (zwei LightDrops). */
const GROUP_PICK = ['ax3a', 'ax3b'];

const fresh = (patch, after) => (app) => { app.reset(patch); after?.(app); };

/** Farbdialog öffnen (falls nicht offen) und optional den Modus setzen. */
const ensureColour = (mode) => (app) => {
  if (app.get().sheet?.id !== 'colour') {
    app.reset(FRONT);
    app.openColour(0);
  }
  if (mode) app.patchSheet({ mode });
};

function ensurePicking(app) {
  if (app.get().sheet?.id !== 'pick-lights') app.reset({ tab: 'targets', sheet: { id: 'pick-lights', type: 'sync', picked: [] } });
  if (app.get().sheet.picked.length < GROUP_PICK.length) app.patchSheet({ picked: [...GROUP_PICK] });
}

/** @type {Record<string, (app: ReturnType<import('./state.js').createAppState>) => void>} */
export const SCENES = {
  // Live-Zustand
  live: fresh({}),
  lights: fresh({ tab: 'lights' }),
  targets: fresh({ tab: 'targets' }),
  brightness: fresh({ tab: 'brightness' }),

  // Bridge verbinden und Leuchten koppeln
  'pair-empty': fresh(EMPTY),
  'pair-bridges-empty': fresh({ ...EMPTY, sheet: { id: 'bridges' } }),
  'pair-add-bridge': fresh({ ...EMPTY, sheet: { id: 'add-bridge' } }),
  'pair-bridge-ready': fresh(BRIDGE_READY),
  'pair-bridge-sheet': fresh({ ...BRIDGE_READY, sheet: { id: 'bridges' } }),
  'pair-done': fresh({ bridges: BRIDGE_READY.bridges, lights: DEMO_LIGHTS, targets: [], tab: 'lights' }),

  // DMX-Adresse und -Modus (Menü → Actions for all lights → DMX Configuration)
  menu: fresh({ tab: 'lights', sheet: { id: 'menu' } }),
  actions: fresh({ tab: 'lights', sheet: { id: 'actions' } }),
  'dmx-form': fresh({ tab: 'lights', sheet: { id: 'dmx' } }),
  'dmx-flicker': (app) => {
    if (app.get().sheet?.id !== 'dmx') app.openDmx();
    app.patchDmx({ phase: 'flicker' });
  },
  'dmx-done': (app) => { if (app.get().sheet?.id === 'dmx') app.finishDmx(); },

  // Farbe einstellen (Target wählen → Edit → Farbfeld → Farbdialog → Save → Programm starten)
  'targets-front': fresh({ tab: 'targets', selectedTargets: ['t2'] }),
  'editor-red': fresh(FRONT),
  'colour-open': ensureColour(),
  'colour-wheel': ensureColour('wheel'),
  'colour-hsi': ensureColour('hsi'),
  'colour-applied': (app) => { if (app.get().sheet?.id === 'colour') app.applyColour(); },
  'programs-saved': (app) => {
    if (app.get().tab === 'editor' && !app.get().sheet) app.saveDraft();
    else if (app.get().tab !== 'programs') app.reset({ tab: 'programs', selectedTargets: ['t2'] });
  },

  // Gruppe (Target) anlegen
  'new-target': fresh({ tab: 'targets', sheet: { id: 'new-target' } }),
  'pick-lights': (app) => { if (app.get().sheet?.id !== 'pick-lights') app.reset({ tab: 'targets', sheet: { id: 'pick-lights', type: 'sync', picked: [] } }); },
  'pick-two': ensurePicking,
  'name-target': (app) => {
    ensurePicking(app);
    if (app.get().sheet?.id === 'pick-lights') app.confirmPicked();
  },
  'target-created': (app) => {
    const { sheet } = app.get();
    if (sheet?.id === 'name') app.renameTarget(sheet.targetId, sheet.value);
  },

  // Effekt starten und anpassen
  'targets-t1': fresh({ tab: 'targets', selectedTargets: ['t1'] }),
  'programs-t1': fresh({ tab: 'programs', selectedTargets: ['t1'] }),
  'programs-running': (app) => {
    if (app.get().tab !== 'programs') app.reset({ tab: 'programs', selectedTargets: ['t1'] });
    if (!app.get().targets.some((t) => t.id === 't1' && t.program === 'rainbow')) app.runProgram('rainbow');
  },
  'editor-rainbow': (app) => { if (app.get().tab !== 'editor' || app.get().editor.programId !== 'rainbow') app.editProgram('rainbow'); }
};

/**
 * Schnittstelle der Tutorial-Engine ({ show, hide }), siehe chamsys/screenWindows.js.
 * @param {ReturnType<import('./state.js').createAppState>} app
 */
export function createSceneWindows(app) {
  let current = null;
  function show(id) {
    if (!id) { hide(); return; }
    if (id === current) return;
    const scene = SCENES[id];
    if (!scene) { console.warn(`Unbekannte Astera-Szene: ${id}`); return; }
    current = id;
    scene(app);
  }
  function hide() {
    if (current === null) return;
    current = null;
    app.reset();
  }
  return { show, hide };
}
