/**
 * Tutorial Astera App: DMX-Adresse und DMX-Modus (DMX-Tabelle) setzen.
 * Quelle: Astera-Handbücher, Kap. „DMX Settings“ (DMX Configuration → Einstellungen → Send →
 * Leuchten antippen → Done) und Big Tick „Easiest way to set up Astera products“.
 */
export default {
  id: 'astera-dmx',
  title: 'DMX-Adresse & DMX-Modus setzen',
  summary: 'Mit „DMX Configuration“ Modus (Tabelle) und Startadresse an die Leuchten senden.',
  steps: [
    { screen: 'lights', text: 'Öffne das Menü oben rechts.', target: 'aa-menu', advance: 'click' },
    { screen: 'menu', text: 'Wähle „Actions for all lights“.', target: 'aa-menu-actions', advance: 'click' },
    { screen: 'actions', text: 'Tippe auf „DMX Configuration“.', target: 'aa-action-dmx', advance: 'click' },
    { screen: 'dmx-form', text: 'Wähle den Leuchtentyp, z. B. Titan Tube. Antippen, dann geht es weiter.', target: 'aa-dmx-lamp', advance: 'click' },
    { text: 'Wähle den DMX-Modus (die „DMX table“), z. B. Dim RGB mit Dimmer, Rot, Grün, Blau. Er muss zum Modus der Fixture im Lichtpult passen.', target: 'aa-dmx-table', advance: 'click' },
    { text: 'Stelle die Startadresse (1–512) mit − und + oder per Eingabe ein. Unten siehst du, welcher Kanal was steuert. Dann „Weiter“.', target: 'aa-dmx-address', advance: 'next' },
    { text: 'Tippe auf „Send“: Die Einstellungen gehen an alle Leuchten, die Leuchten blinken.', target: 'aa-dmx-send', advance: 'click' },
    { screen: 'dmx-flicker', text: 'Tippe jetzt die Leuchten an, die diese Einstellung bekommen sollen. Jede bekommt die nächste freie Adresse.', target: 'aa-dmx-lights', advance: 'click' },
    { text: 'Mit „Done“ ist die DMX-Konfiguration abgeschlossen.', target: 'aa-dmx-done', advance: 'click' },
    { screen: 'dmx-done', text: 'Im Lichtpult patchst du die Fixture mit demselben Modus auf dieselbe Adresse (und das passende Universe). Dann reagiert die Leuchte auf das Pult.', advance: 'next' }
  ]
};
