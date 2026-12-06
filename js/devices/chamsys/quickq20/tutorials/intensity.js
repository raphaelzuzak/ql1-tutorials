/**
 * Tutorial QuickQ 20: Fixtures live auswählen und Intensität setzen.
 * Quelle (QuickQ-Handbuch v13, controllingfixtures.html):
 *  - "Quick Steps: Live": FIX-Modus, Fader auf einen Pegel ziehen, Colour
 *    wählen und die Farbe ändern
 *  - "Control Fixtures Live" / "Clear Fixtures": captured Werte bleiben, bis
 *    die Fader unten sind und Clear gedrückt wurde (Rule 1: Live hat Vorrang)
 */
export default {
  id: 'qq20-intensity',
  title: 'Fixtures auswählen & Intensität setzen',
  summary: 'Fixture live ansteuern: wählen, Intensität und Farbe einstellen, danach mit Clear freigeben.',
  params: { fixture: 1 },
  steps: [
    // Handbuch: "Put the multifunction faders on the left in FIX mode by pressing the FIX mode button."
    { text: 'Drücke FIX, damit die 20 Multifunktions-Fader die Fixtures steuern.', target: 'qq20-mode-fix', advance: 'click', screen: null },
    { text: 'Wähle Fixture {fixture}: Drücke die Bump-Taste unter Fixture-Fader {fixture}.', target: 'qq20-fixture-bump', advance: 'click' },
    // Handbuch: "Raise one or more faders to an intensity level."
    { text: 'Ziehe Fixture-Fader {fixture} auf die gewünschte Intensität. Dann „Weiter“.', target: 'qq20-fixture-fader', advance: 'next' },
    // Handbuch: "Select Colour and change the colour."
    { text: 'Ändere die Farbe mit dem HUE-Encoder (Farbton) und SAT (Sättigung). Dann „Weiter“.', target: 'qq20-col-hue', advance: 'next' },
    // Handbuch: "Live Fixtures always have priority over recorded cues. … lower all the multifunction faders and then press Clear."
    { text: 'Wenn du fertig bist: Ziehe Fixture-Fader {fixture} wieder ganz nach unten. Dann „Weiter“.', target: 'qq20-fixture-fader', advance: 'next' },
    { text: 'Drücke Clear. Erst jetzt gibt QuickQ die live gesetzten (captured) Werte frei – vorher haben sie Vorrang vor allen Cues.', target: 'qq20-screen-clear', advance: 'click' }
  ]
};
