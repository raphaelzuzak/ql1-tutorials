/**
 * capture/scenes.js – Szenen für Tutorial-Schritte (`screen: '<szene>'`).
 * Liefert der Tutorial-Engine die Schnittstelle { show, hide }.
 */
const fresh = (patch) => (store) => store.reset(patch);

export const SCENES = {
  start: fresh({}),
  'library-fixtures': fresh({ panelTab: 'library', mobileTab: 'library', libraryCategory: 'fixtures', selectedId: null }),
  'library-armed-spot': fresh({ panelTab: 'library', mobileTab: 'stage', libraryCategory: 'fixtures', armedType: 'mh-spot', selectedId: null }),
  placed: (store) => {
    const s = store.get();
    if (!s.fixtures.some((f) => f.id.startsWith('n'))) {
      store.reset({ armedType: 'mh-spot' });
      store.place('truss', 6);
    }
    store.set({ panelTab: 'design', mobileTab: 'design' });
  },
  'select-fixture': fresh({ selectedId: null, panelTab: 'live', mobileTab: 'stage' }),
  'live-selected': (store) => {
    if (!store.selected()) store.reset({});
    store.set({ panelTab: 'live', mobileTab: 'live', selectedId: store.get().selectedId ?? 'f1' });
  },
  'vis-start': fresh({ viewMode: 'plan', panelTab: 'live', mobileTab: 'stage' }),
  'vis-live': (store) => store.set({ viewMode: 'live', mobileTab: 'stage' }),
  'vis-camera': (store) => store.set({ viewMode: 'live', mobileTab: 'stage' }),
  'vis-sliders': (store) => store.set({ viewMode: 'live', panelTab: 'live', mobileTab: 'live' })
};

export function createSceneWindows(store) {
  let current = null;
  return {
    show(id) {
      if (!id) { this.hide(); return; }
      if (id === current) return;
      const scene = SCENES[id];
      if (!scene) { console.warn('Unbekannte Capture-Szene: ' + id); return; }
      current = id;
      scene(store);
    },
    hide() {
      if (current === null) return;
      current = null;
      store.reset();
    }
  };
}
