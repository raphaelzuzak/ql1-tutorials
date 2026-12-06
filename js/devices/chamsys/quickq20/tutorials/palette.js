/**
 * Tutorial QuickQ 20: Farb-Palette erstellen.
 * Quelle (QuickQ-Handbuch v13, docs.chamsys.co.uk/quickq/13.0/manual/recordingcues.html):
 *  - "Recording a Palette" / "Recording a New Palette": "Select some fixtures.
 *    Turn them on and make a change to their position, colour or beam
 *    attributes. To record a colour palette, select the colour window.
 *    Press Record. Press the green +."
 *  - "Editing a Palette" (Änderung wirkt in jedem Cue, der die Palette nutzt)
 *  - controllingfixtures.html: Fader runter + Clear nach dem Programmieren
 */
export default {
  id: 'qq20-palette',
  title: 'Farb-Palette erstellen',
  summary: 'Fixture einschalten, Farbe einstellen und im Colour-Fenster als Palette speichern.',
  params: { fixture: 1 },
  steps: [
    // Datenblatt: Modus der Multifunktions-Fader über FIX/GRP/CUE
    { text: 'Drücke FIX, damit die Multifunktions-Fader einzelne Fixtures steuern.', target: 'qq20-mode-fix', advance: 'click', screen: null },
    // Handbuch: "Select some fixtures."
    { text: 'Wähle Fixture {fixture}: Drücke die Bump-Taste unter Fixture-Fader {fixture}.', target: 'qq20-fixture-bump', advance: 'click' },
    // Handbuch: "Turn them on …" (Paletten sind grau, bis ein Fixture gewählt ist)
    { text: 'Schalte das Fixture ein: Ziehe Fixture-Fader {fixture} hoch. Dann „Weiter“.', target: 'qq20-fixture-fader', advance: 'next' },
    // Handbuch: "… and make a change to their … colour … attributes."
    { text: 'Stelle die Farbe ein: Drehe den HUE-Encoder (und bei Bedarf SAT). Dann „Weiter“.', target: 'qq20-col-hue', advance: 'next' },
    // Handbuch: "To record a colour palette, select the colour window"
    { text: 'Öffne im Touchscreen den Reiter Colour. Dort liegen die Paletten ganz oben.', target: 'qq20-screen-tab-colour', advance: 'click' },
    // Handbuch: "Press Record"
    { text: 'Drücke Record. Die Palettenfläche ist jetzt bereit für die neue Farbe.', target: 'qq20-screen-record', advance: 'click', screen: 'colour' },
    // Handbuch: "Press the green +"
    { text: 'Tippe auf das grüne + – die aktuelle Farbe wird als neue Palette gespeichert.', target: 'qq20-palette-add', advance: 'click', screen: 'colour' },
    // Handbuch "Editing a Palette": Änderung wirkt in jedem Cue mit dieser Palette
    { text: 'Die neue Palette ist da. Mit einem Tipp rufst du die Farbe jederzeit ab. Ändert man sie später (Record auf die Palette), ändert sie sich in allen Cues, die sie nutzen. Dann „Weiter“.', target: 'qq20-palette-saved', advance: 'next', screen: 'colour', screenParams: { saved: true } },
    // Handbuch controllingfixtures: "lower all the faders … and press Clear"
    { text: 'Zum Abschluss: Fader {fixture} wieder nach unten und Clear drücken, damit die Werte nicht mehr direkt ausgegeben werden.', target: 'qq20-screen-clear', advance: 'click', screen: null }
  ]
};
