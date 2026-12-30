/**
 * Tutorial: Scene (Szene) am Midas M32 speichern.
 */
export default {
  id: 'm32-scene-store',
  title: 'Scene speichern',
  summary: 'Aktuellen Mix auf einem freien Szenen-Slot sichern und benennen.',
  params: {},
  steps: [
    { text: 'Drücke rechts neben dem Display im SCENES-Bereich auf VIEW.', target: 'm32-scenes-view', advance: 'click', screen: null },
    { text: 'Wähle im Display den freien Speicherplatz 04 aus.', target: 'm32-screen-scene-slot', advance: 'click', screen: 'scenes' },
    { text: 'Tippe auf SAVE, um den Speicherdialog zu öffnen.', target: 'm32-screen-scene-save', advance: 'click', screen: 'scenes' },
    { text: 'Vergib einen klaren Namen (z. B. „Band Soundcheck“) und prüfe bei Bedarf die Recall Safes. Dann „Weiter“.', target: 'm32-screen-scene-name', advance: 'next', screen: 'scenes-save' },
    { text: 'Bestätige mit SAVE BESTÄTIGEN, um die Szene dauerhaft im internen Speicher abzulegen.', target: 'm32-screen-scene-confirm', advance: 'click', screen: 'scenes-save' },
    { text: 'Deine Szene 04 „Band Soundcheck“ ist gespeichert und lässt sich jederzeit mit PREV/NEXT und GO abrufen. Fertig!', target: 'm32-scenes-go', advance: 'next', screen: 'scenes-saved' }
  ]
};
