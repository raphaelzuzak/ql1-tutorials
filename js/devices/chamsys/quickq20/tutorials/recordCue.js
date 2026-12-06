/**
 * Tutorial QuickQ 20: Cue aufnehmen und mit dem Playback-Fader starten.
 * Quellen (QuickQ-Handbuch v13, docs.chamsys.co.uk/quickq/13.0/manual/):
 *  - recordingcues.html, "Recording a Cue → Recording a cue on a Playback"
 *  - recorded-cues.html, "Control Fixtures with Recorded Cues" und
 *    "Activating Cues and Releasing Cues"
 *  - Datenblatt QuickQ 20: Modus-Tasten FIX/GRP/CUE, Bump-Tasten wählen
 *    Fixtures im Fixture-Modus
 * Schritt-Schema wie bei den QL1-Tutorials (js/tutorials/data/automixer.js).
 */
export default {
  id: 'qq20-record-cue',
  title: 'Cue aufnehmen & starten',
  summary: 'Fixture einstellen, mit Record auf ein Playback speichern und per Fader starten.',
  params: { fixture: 1, playback: 1 },
  steps: [
    // Datenblatt: Modus der Multifunktions-Fader über FIX/GRP/CUE
    { text: 'Drücke FIX, damit die 20 Multifunktions-Fader einzelne Fixtures steuern.', target: 'qq20-mode-fix', advance: 'click', screen: null },
    // Datenblatt: Bump-Tasten wählen im Fixture-Modus Fixtures aus
    { text: 'Wähle Fixture {fixture}: Drücke die Bump-Taste unter Fixture-Fader {fixture}.', target: 'qq20-fixture-bump', advance: 'click' },
    // Handbuch "Recording a cue on a Playback": "Select and modify some attributes, Intensity …"
    { text: 'Ziehe Fixture-Fader {fixture} hoch, um die Intensität einzustellen. Dann „Weiter“.', target: 'qq20-fixture-fader', advance: 'next' },
    { text: 'Optional: Mit HUE und SAT (COL MIX) stellst du die Farbe ein. Dann „Weiter“.', target: 'qq20-col-hue', advance: 'next' },
    // Handbuch: "… and press record"
    { text: 'Drücke oben im Touchscreen auf Record.', target: 'qq20-screen-record', advance: 'click' },
    // Handbuch: "QuickQ will indicate where you can record a cue to with a red shading. Select the Fader Preview …"
    { text: 'Mögliche Ziele sind jetzt rot schattiert. Tippe auf die Vorschau von Playback {playback} – der Cue wird dort gespeichert.', target: 'qq20-screen-preview', advance: 'click' },
    // Handbuch: "Once you have recorded a cue you should press Clear to release all captured attributes."
    { text: 'Drücke Clear, damit die eingestellten Werte nicht mehr direkt ausgegeben werden.', target: 'qq20-screen-clear', advance: 'click' },
    // Handbuch: "The cue can then be played back by raising the fader."
    { text: 'Ziehe jetzt Playback-Fader {playback} hoch: Der Cue startet, der Fader regelt seine Intensität. Dann „Weiter“.', target: 'qq20-playback-fader', advance: 'next' },
    // Handbuch "Activating Cues and Releasing Cues"
    { text: 'Zum Stoppen ziehst du den Fader wieder ganz nach unten („released“). Die Bump-Taste darunter blitzt den Cue kurz voll auf.', target: 'qq20-playback-bump', advance: 'next' }
  ]
};
