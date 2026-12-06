/**
 * Tutorial QuickQ 20: Gruppe erstellen.
 * Quelle (QuickQ-Handbuch v13, recordingcues.html, "Recording a Group"):
 *  - "Recording a New Group": Select some fixtures. Press the GRP mode button.
 *    Press Record. Press a select button under one of the multifunction faders.
 *  - Gruppen lassen sich über die Multifunktions-Fader im Group Mode oder aus
 *    dem Layout-/Home-Fenster (Group-Symbole) wählen.
 */
export default {
  id: 'qq20-group',
  title: 'Gruppe erstellen',
  summary: 'Mehrere Fixtures wählen und auf einer Select-Taste als Gruppe speichern.',
  params: { fixture: 1, fixtureB: 2, slot: 3 },
  steps: [
    { text: 'Drücke FIX, damit die Multifunktions-Fader einzelne Fixtures wählen.', target: 'qq20-mode-fix', advance: 'click', screen: null },
    // Handbuch: "Select some fixtures."
    { text: 'Wähle Fixture {fixture}: Bump-Taste unter Fixture-Fader {fixture}.', target: 'qq20-fixture-bump', advance: 'click' },
    { text: 'Wähle auch Fixture {fixtureB}: Bump-Taste unter Fixture-Fader {fixtureB}.', target: 'qq20-fixture-bump-b', advance: 'click' },
    // Handbuch: "Press the GRP mode button."
    { text: 'Drücke GRP. Die Multifunktions-Fader schalten auf Gruppen um.', target: 'qq20-mode-grp', advance: 'click' },
    // Handbuch: "Press Record."
    { text: 'Drücke oben im Touchscreen auf Record.', target: 'qq20-screen-record', advance: 'click' },
    // Handbuch: "Press a select button under one of the multifunction faders."
    { text: 'Drücke die Select-Taste unter Multifunktions-Fader {slot}. Dort liegt jetzt deine Gruppe.', target: 'qq20-slot-bump', advance: 'click' },
    // Handbuch: Gruppen im Group Mode über die Fader abrufen
    { text: 'Zum Abrufen bleibst du im GRP-Modus und drückst dieselbe Select-Taste: Die Fixtures der Gruppe sind gewählt. Dann „Weiter“.', target: 'qq20-slot-bump', advance: 'next' },
    // Handbuch: "select one of the Group Icons in the Home Window"
    { text: 'Alternativ wählst du Gruppen im Home-Fenster über „Groups“ in der Ablage. Dann „Weiter“.', target: 'qq20-screen-groups', advance: 'next' }
  ]
};
