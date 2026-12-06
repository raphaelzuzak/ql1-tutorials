/**
 * Tutorial MQ250M: Fixture patchen.
 * Quelle: MagicQ-Handbuch, quick_start.html, Abschnitt "Patching"
 * (docs.chamsys.co.uk/magicq/1.9.9.x/manual/quick_start.html):
 * PATCH-Taste → VIEW HEADS → Soft-Button CHOOSE HEAD → Hersteller/Gerät →
 * Modus → PATCH IT → "Anzahl @ Universe - Adresse" (Beispiel im Handbuch:
 * 12 @ 1 - 1 für Maverick Force X Spot, 29 Kanäle) → ENTER; TEST MODE prüft.
 */
export default {
  id: 'mq-patch',
  title: 'Fixture patchen',
  summary: 'Kopf wählen (CHOOSE HEAD), Modus festlegen und mit PATCH IT auf Universe und Adresse legen.',
  params: {
    manufacturer: 'Chauvet Professional',
    fixture: 'Maverick Force X Spot',
    mode: '29 Channel',
    channels: 29,
    quantity: 4,
    universe: 1,
    address: 1
  },
  steps: [
    // Handbuch: "Open the Patch Window by pressing the PATCH button."
    { text: 'Drücke PATCH, um das Patch-Fenster zu öffnen.', target: 'mq-key-patch', advance: 'click', screen: null },
    // Handbuch: "Choose the fixture … by pressing the CHOOSE HEAD soft button."
    { text: 'Das Patch-Fenster zeigt VIEW HEADS. Drücke oben den Soft-Button CHOOSE HEAD.', target: 'mq-patch-choose-head', advance: 'click', screen: 'patch' },
    // Handbuch: "list of manufacturers and fixtures. Select a fixture by pressing the touch screen."
    { text: 'Wähle den Hersteller {manufacturer} …', target: 'mq-choose-manufacturer', advance: 'click', screen: 'choose-head' },
    { text: '… und das Gerät {fixture}.', target: 'mq-choose-fixture', advance: 'click', screen: 'choose-head', screenParams: { step: 'fixture' } },
    // Handbuch: "a window will view different mode options. Select the correct mode"
    { text: 'Wähle den Modus {mode} – genau wie am Scheinwerfer eingestellt.', target: 'mq-choose-mode', advance: 'click', screen: 'choose-mode' },
    // Handbuch: "Press the PATCH IT soft button to patch the fixture."
    { text: 'Zurück im Patch-Fenster: Drücke den Soft-Button PATCH IT.', target: 'mq-patch-patch-it', advance: 'click', screen: 'patch', screenParams: { chosen: true } },
    // Handbuch: "prompted for the number of fixtures … Use @ to patch at a specific universe and address" (12 @ 1 - 1)
    { text: 'Gib jetzt „{quantity} @ {universe} - {address}“ ein. Zuerst die Anzahl: {quantity}.', target: 'mq-key-quantity', advance: 'click', screen: 'patch-it' },
    { text: 'Dann @ …', target: 'mq-key-at', advance: 'click' },
    { text: '… das Universe {universe} …', target: 'mq-key-universe', advance: 'click' },
    { text: '… das Minus als Trennzeichen …', target: 'mq-key-minus', advance: 'click' },
    { text: '… und die Startadresse {address}.', target: 'mq-key-address', advance: 'click' },
    { text: 'Bestätige mit ENTER. Die Folgeadressen rechnet MagicQ aus der Kanalzahl des Modus.', target: 'mq-key-enter', advance: 'click' },
    // Handbuch "Naming and Numbering Fixtures": TEST MODE
    { text: 'Fertig: {quantity}× {fixture} ab {universe}-{address}. Mit TEST MODE prüfst du einen Kopf; Name und Adresse änderst du direkt in der Liste.', target: 'mq-patch-test', advance: 'next', screen: 'patch', screenParams: { chosen: true, patched: true } }
  ]
};
