/**
 * Tutorial: Scene (Szene) am Midas M32 speichern.
 */
export default {
  id: 'm32-scene-store',
  title: 'Scene speichern',
  summary: 'Aktuellen Mix auf einem freien Szenen-Slot sichern und benennen.',
  params: {},
  steps: [
    { text: 'Drücke rechts neben dem Display im SCENES-Bereich auf VIEW.', target: 'm32-scenes-view', advance: 'click', screen: 'scenes' },
    { text: 'Wähle im Display den freien Speicherplatz 04 aus.', target: 'm32-screen-scene-slot', advance: 'click' },
    { text: 'Tippe auf SAVE, um den Speicherdialog zu öffnen.', target: 'm32-screen-scene-save', advance: 'click', screen: 'scenes-save' },
    { text: 'Vergib einen klaren Namen (z. B. „Band Soundcheck“) und prüfe bei Bedarf die Recall Safes. Dann „Weiter“.', target: 'm32-screen-scene-name', advance: 'next' },
    { text: 'Bestätige mit SAVE BESTÄTIGEN – deine Szene ist gespeichert und über PREV/NEXT + GO abrufbar!', target: 'm32-screen-scene-confirm', advance: 'click', screen: 'scenes-saved' }
  ]
};
