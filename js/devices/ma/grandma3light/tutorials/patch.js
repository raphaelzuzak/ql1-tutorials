/**
 * Tutorial grandMA3 light: Fixture patchen.
 * Quelle: grandMA3 User Manual 2.5, "Patch and Fixture Setup » Add Fixtures
 * to the Show" (help.malighting.com/grandMA3/2.5/HTML/patch_add_fixtures.html):
 *  - "Navigate to the Patch Menu: Press the Menu key. Tap the Patch button in
 *    the menu pop-up."
 *  - "Tap Insert New Fixture. This opens the Insert New Fixture wizard pop-up
 *    on the Select DMX Mode to use part." – Reiter Library; "Selecting a
 *    manufacturer lists the fixtures … Selecting a fixture lists the
 *    available modes … tap Select."
 *  - Wizard: "Type the quantity. Type the first ID number. … Type the patch
 *    address for the first fixture." → "Tap Create !"
 *  - "Close the Patch menu and tap Save and Exit to save the changes."
 * Eingaben im Wizard über das Zahlenfeld mit Please als Bestätigung
 * (Please = Enter, Handbuch "Keys » Please").
 */
// UNSICHER: Beispielgerät/Modus sind frei gewählt; die FID wird als Vorschlag
// übernommen (Handbuch: "The required fields have a value suggestion").
export default {
  id: 'ma3-patch',
  title: 'Fixture patchen',
  summary: 'Über Menu → Patch einen Fixture-Typ aus der Library einfügen, Anzahl und DMX-Adresse festlegen und speichern.',
  params: {
    manufacturer: 'Robe',
    fixture: 'Robin T1 Profile',
    mode: 'Mode 1 (Standard)',
    channels: 34,
    quantity: 4,
    fid: 101,
    universe: 1,
    address: 1
  },
  steps: [
    { text: 'Drücke die Taste Menu (rechts oben im Command-Bereich). Auf Screen 1 öffnet sich das Menü-Pop-up.', target: 'ma3-key-menu', advance: 'click', screen: null },
    { text: 'Tippe im Menü-Pop-up auf Patch.', target: 'ma3-menu-patch', advance: 'click', screen: 'menu' },
    { text: 'Das Patch-Menü ist offen. Tippe auf „Insert New Fixture“.', target: 'ma3-patch-insert', advance: 'click', screen: 'patch' },
    { text: 'Im Reiter Library stehen links die Hersteller. Wähle {manufacturer} …', target: 'ma3-lib-manufacturer', advance: 'click', screen: 'library', screenParams: { step: 'manufacturer' } },
    { text: '… dann in der Mitte den Fixture-Typ {fixture} …', target: 'ma3-lib-fixture', advance: 'click', screen: 'library', screenParams: { step: 'fixture' } },
    { text: '… und rechts den Modus {mode} – so, wie er am Scheinwerfer eingestellt ist.', target: 'ma3-lib-mode', advance: 'click', screen: 'library', screenParams: { step: 'mode' } },
    { text: 'Tippe auf Select. Der Wizard „Insert New Fixtures“ öffnet sich.', target: 'ma3-lib-select', advance: 'click', screen: 'library', screenParams: { step: 'select' } },
    { text: 'Tippe ins Feld Quantity …', target: 'ma3-wiz-quantity', advance: 'click', screen: 'wizard', screenParams: { field: 'quantity' } },
    { text: '… gib am Zahlenfeld {quantity} ein …', target: 'ma3-key-quantity', advance: 'click', screen: 'wizard', screenParams: { field: 'quantity' } },
    { text: '… und bestätige mit Please. Die FID ({fid}) übernimmt der Wizard als Vorschlag.', target: 'ma3-key-please', advance: 'click', screen: 'wizard', screenParams: { field: 'quantity', typed: '{quantity}' } },
    { text: 'Tippe ins Feld Patch für die DMX-Adresse der ersten Fixture.', target: 'ma3-wiz-patch', advance: 'click', screen: 'wizard', screenParams: { field: 'fid' } },
    { text: 'Gib „{universe}.{address}“ ein: zuerst das Universe {universe} …', target: 'ma3-key-universe', advance: 'click', screen: 'wizard', screenParams: { field: 'patch' } },
    { text: '… den Punkt als Trennzeichen …', target: 'ma3-key-dot', advance: 'click', screen: 'wizard', screenParams: { field: 'patch', typed: '{universe}' } },
    { text: '… die Adresse {address} …', target: 'ma3-key-address', advance: 'click', screen: 'wizard', screenParams: { field: 'patch', typed: '{universe}.' } },
    { text: '… und Please.', target: 'ma3-key-please', advance: 'click', screen: 'wizard', screenParams: { field: 'patch', typed: '{universe}.{address}' } },
    { text: 'Tippe auf „Create !“. Jede neue Fixture bekommt eine Zeile im Patch; die Folgeadressen ergeben sich aus der Kanalzahl des Modus.', target: 'ma3-wiz-create', advance: 'click', screen: 'wizard', screenParams: { field: 'done' } },
    { text: 'Prüfe die neuen Zeilen und schließe das Patch-Menü.', target: 'ma3-patch-close', advance: 'click', screen: 'patch', screenParams: { patched: true } },
    { text: 'Tippe auf „Save and Exit“, um die Änderungen zu übernehmen. Fertig: {quantity}× {fixture} ab FID {fid}, Adresse {universe}.{address}.', target: 'ma3-save-exit', advance: 'click', screen: 'patch-save' }
  ]
};
