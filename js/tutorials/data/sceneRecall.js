/**
 * Tutorial: Szene abrufen.
 * Quelle: QL Owner's Manual S. 42 "Recalling a scene": SCENE-Feld → TOUCH AND
 * TURN → RECALL.
 */
// ANNAHME: Bestätigungsdialog nach RECALL (abhängig von PREFERENCE "CONFIRMATION").
export default {
  id: 'scene-recall',
  title: 'Szene abrufen',
  summary: 'Gespeicherte Szene laden (RECALL).',
  params: { scene: 3 },
  steps: [
    { text: 'Tippe im Touchscreen auf das SCENE-Feld.', target: 'screen-scene', advance: 'click', screen: null },
    { text: 'Wähle mit [TOUCH AND TURN] die Szene, z. B. {scene}. Dann "Weiter".', target: 'touch-and-turn', advance: 'next', screen: 'scene-list', screenParams: { stored: 4 } },
    { text: 'Drücke RECALL.', target: 'scene-recall', advance: 'click' },
    { text: 'Falls gefragt: mit OK bestätigen.', target: 'dialog-ok', advance: 'click', screen: 'confirm', screenParams: { dialogText: 'RECALL SCENE?' } },
    { text: 'Die Szene ist geladen. Fertig!', advance: 'next', screen: null }
  ]
};
