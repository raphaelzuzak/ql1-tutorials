/**
 * Tutorial: Szene speichern.
 * Quelle: QL Owner's Manual S. 42 "Storing a scene": SCENE-Feld → TOUCH AND
 * TURN (Nummer) → STORE → Titel/Kommentar im SCENE STORE-Fenster → STORE →
 * OK im Bestätigungsdialog.
 */
export default {
  id: 'scene-store',
  title: 'Szene speichern',
  summary: 'Aktuelle Einstellungen als Szene ablegen (STORE).',
  params: { scene: 5 },
  featured: true,
  steps: [
    { text: 'Tippe im Touchscreen auf das SCENE-Feld (oben). Die SCENE LIST öffnet sich.', target: 'screen-scene', advance: 'click', screen: null },
    { text: 'Wähle mit [TOUCH AND TURN] die Szenennummer, z. B. {scene} (oder Zeile antippen). Dann "Weiter".', target: 'touch-and-turn', advance: 'next', screen: 'scene-list', screenParams: { stored: 4 } },
    { text: 'Drücke STORE.', target: 'scene-store', advance: 'click' },
    { text: 'Gib im SCENE STORE-Fenster einen Titel ein (Tastatur am Touchscreen), z. B. "Probe". Dann "Weiter".', target: 'scene-title', advance: 'next', screen: 'scene-store', screenParams: { sceneTitle: 'Probe' } },
    { text: 'Drücke STORE.', target: 'scene-store-confirm', advance: 'click' },
    { text: 'Bestätige mit OK.', target: 'dialog-ok', advance: 'click', screen: 'confirm', screenParams: { dialogText: 'STORE TO SCENE?' } },
    { text: 'Gespeichert! Hinweis: Szene 000 ist schreibgeschützt (Grundeinstellung).', advance: 'next', screen: 'scene-list', screenParams: { stored: 5 } }
  ]
};
