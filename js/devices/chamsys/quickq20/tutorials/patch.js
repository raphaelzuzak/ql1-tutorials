/**
 * Tutorial QuickQ 20: Fixture patchen.
 * Quelle: QuickQ-Handbuch v13, newshows.html, "Setting Up Your Show →
 * Patching Step by Step" (Main Menu → Patch, "+" unten rechts, Find
 * Fixtures, Manufacturer/Fixture/Mode, Universe, Start Address, Anzahl,
 * Patch-Taste unten rechts; Folgeadressen werden automatisch berechnet).
 * Beispielgerät aus dem Handbuch ("Entering Chauvet Mav …"); 29-Kanal-Modus
 * wie im MagicQ-Handbuch-Beispiel (Maverick Force X Spot).
 */
export default {
  id: 'qq20-patch',
  title: 'Fixture patchen',
  summary: 'Scheinwerfer im Patch-Fenster suchen, Modus, Universe und DMX-Adresse festlegen.',
  params: {
    search: 'Chauvet Mav',
    manufacturer: 'Chauvet Professional',
    fixture: 'Maverick Force X Spot',
    mode: '29 Channel',
    channels: 29,
    universe: 1,
    address: 1,
    quantity: 4
  },
  steps: [
    { text: 'Vorher: Stelle an den Scheinwerfern Modus und DMX-Startadresse ein und notiere sie. Dann „Weiter“.', advance: 'next', screen: null },
    // Handbuch: "open the Patch Window from the main menu"
    { text: 'Tippe oben im Touchscreen auf das Menü-Symbol (Main Menu).', target: 'qq20-screen-menu', advance: 'click' },
    { text: 'Wähle Patch.', target: 'qq20-menu-patch', advance: 'click', screen: 'menu' },
    // Handbuch: "Press the + button on the lower right-hand side of the Patch Window."
    { text: 'Drücke „+“ unten rechts im Patch-Fenster.', target: 'qq20-patch-add', advance: 'click', screen: 'patch' },
    // Handbuch: "Find your fixtures … by using the Find view"
    { text: 'Gib im Suchfeld „Find Fixtures“ z. B. „{search}“ ein.', target: 'qq20-patch-search', advance: 'click', screen: 'patch-add' },
    // Handbuch: "Select the Manufacturer, Fixture and Mode from the 3 boxes below the search box."
    { text: 'Wähle den Hersteller {manufacturer} …', target: 'qq20-patch-manufacturer', advance: 'click' },
    { text: '… das Gerät {fixture} …', target: 'qq20-patch-fixture', advance: 'click' },
    { text: '… und den Modus {mode} – genau wie am Scheinwerfer eingestellt.', target: 'qq20-patch-mode', advance: 'click' },
    // Handbuch: "Enter the console universe that the fixtures are connected to."
    { text: 'Trage das Universe ein, an dem die Scheinwerfer hängen (hier {universe}).', target: 'qq20-patch-universe', advance: 'click' },
    // Handbuch: "QuickQ will automatically assign the fixtures into the lowest available DMX address … Start Address field"
    { text: 'Start Address: QuickQ schlägt die niedrigste freie Adresse vor. Für eine andere Adresse hier eintragen (hier {address}).', target: 'qq20-patch-address', advance: 'click' },
    // Handbuch: "enter the quantity … QuickQ will automatically calculate the incremental DMX address offsets"
    { text: 'Trage die Anzahl ein (hier {quantity}). Die Folgeadressen rechnet QuickQ automatisch aus dem Modus aus.', target: 'qq20-patch-quantity', advance: 'click' },
    // Handbuch: "press the Patch button on the lower right of the window"
    { text: 'Drücke Patch unten rechts.', target: 'qq20-patch-confirm', advance: 'click' },
    { text: 'Fertig: {quantity}× {fixture} ab Adresse {universe}-{address}. Die Fixtures liegen jetzt auf den Fixture-Fadern (FIX-Modus).', target: 'qq20-section-fixtures', advance: 'next', screen: 'patch', screenParams: { patched: true } }
  ]
};
