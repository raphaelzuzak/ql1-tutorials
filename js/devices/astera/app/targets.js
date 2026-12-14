/**
 * astera/app/targets.js – Highlight-Ziele der Astera App.
 *
 * Schema wie js/tutorials/targets.js ({ control, label }); die Einträge werden beim
 * Start ins zentrale Register übernommen. Alle Schlüssel beginnen mit "aa-" und sind
 * zugleich die data-control-IDs (stabil: Verbindungen und Tutorials anderer Geräte
 * dürfen sich darauf beziehen). Ein `view` fehlt absichtlich: die App hat nur eine Ansicht (#astera-app).
 */
const target = (control, label) => ({ control, label });

export const TARGETS = {
  // --- Kopfzeile, Reiter -----------------------------------------------------
  'aa-bridge-chip': target('aa-bridge-chip', 'Bridge-Anzeige (oben)'),
  'aa-menu': target('aa-menu', 'Menü ☰ (oben rechts)'),
  'aa-tab-lights': target('aa-tab-lights', 'Reiter Lights'),
  'aa-tab-targets': target('aa-tab-targets', 'Reiter Targets'),
  'aa-tab-programs': target('aa-tab-programs', 'Reiter Programs'),
  'aa-tab-editor': target('aa-tab-editor', 'Reiter Edit'),
  'aa-tab-brightness': target('aa-tab-brightness', 'Reiter Brightness'),

  // --- Menü, Bridges, Koppeln ----------------------------------------------
  'aa-menu-actions': target('aa-menu-actions', '„Actions for all lights“'),
  'aa-menu-bridges': target('aa-menu-bridges', '„My Bridges“'),
  'aa-bridge-add': target('aa-bridge-add', '„Add a Bluetooth Bridge“'),
  'aa-add-asterabox': target('aa-add-asterabox', 'AsteraBox'),
  'aa-pair': target('aa-pair', '„Pair with Lights“'),
  'aa-lights-list': target('aa-lights-list', 'Liste der Leuchten'),
  'aa-lights-pair': target('aa-lights-pair', 'Pair with Lights (Reiter Lights)'),
  'aa-wand': target('aa-wand', 'Zauberstab (Eingangsquelle)'),

  // --- DMX-Konfiguration -------------------------------------------------------
  'aa-action-dmx': target('aa-action-dmx', '„DMX Configuration“'),
  'aa-dmx-lamp': target('aa-dmx-lamp', 'Lamp type (Leuchtentyp)'),
  'aa-dmx-table': target('aa-dmx-table', 'DMX table (DMX-Modus)'),
  'aa-dmx-strobe': target('aa-dmx-strobe', 'Strobe-Einstellung'),
  'aa-dmx-input': target('aa-dmx-input', 'Input select'),
  'aa-dmx-address': target('aa-dmx-address', 'DMX address (Startadresse)'),
  'aa-dmx-channels': target('aa-dmx-channels', 'Channel assignment (Kanalbelegung)'),
  'aa-dmx-send': target('aa-dmx-send', 'Send'),
  'aa-dmx-lights': target('aa-dmx-lights', 'Blinkende Leuchten'),
  'aa-dmx-done': target('aa-dmx-done', 'Done'),

  // --- Targets (Gruppen) -----------------------------------------------------
  'aa-targets-list': target('aa-targets-list', 'Liste der Targets'),
  'aa-target-add': target('aa-target-add', '+ (neues Target)'),
  'aa-target-t1': target('aa-target-t1', 'Target „Tubes Bühne“'),
  'aa-target-t2': target('aa-target-t2', 'Target „Front“'),
  'aa-newtype-sync': target('aa-newtype-sync', 'Sync set'),
  'aa-pick-list': target('aa-pick-list', 'Leuchten-Auswahl'),
  'aa-pick-ok': target('aa-pick-ok', 'OK (Auswahl bestätigen)'),
  'aa-name-input': target('aa-name-input', 'Namensfeld'),
  'aa-name-ok': target('aa-name-ok', 'OK (Name bestätigen)'),
  'aa-preview': target('aa-preview', 'Vorschau der gewählten Targets'),

  // --- Programme und Editor ----------------------------------------------------
  'aa-program-rainbow': target('aa-program-rainbow', 'Programm „Rainbow“'),
  'aa-program-edit-rainbow': target('aa-program-edit-rainbow', 'Stift-Symbol bei „Rainbow“'),
  'aa-program-just-red': target('aa-program-just-red', 'Programm „Just Red“'),
  'aa-edit-kind': target('aa-edit-kind', 'Effektart (Static, Fade, Chase …)'),
  'aa-edit-colour-0': target('aa-edit-colour-0', 'Farbfeld C1'),
  'aa-edit-speed': target('aa-edit-speed', 'Schieber Speed'),
  'aa-edit-save': target('aa-edit-save', 'Save (Programm speichern)'),

  // --- Farbdialog ------------------------------------------------------------
  'aa-wheel': target('aa-wheel', 'Farbrad'),
  'aa-colour-quick': target('aa-colour-quick', 'Schnellwahl-Farben'),
  'aa-quick-blue': target('aa-quick-blue', 'Schnellwahl Blau'),
  'aa-colour-mode-hsi': target('aa-colour-mode-hsi', 'Reiter HSI (Farbdialog)'),
  'aa-hsi-hue': target('aa-hsi-hue', 'Schieber Hue (Farbton)'),
  'aa-hsi-int': target('aa-hsi-int', 'Schieber Dimming (Helligkeit der Farbe)'),
  'aa-colour-ok': target('aa-colour-ok', 'OK (Farbe übernehmen)'),

  // --- Helligkeit -------------------------------------------------------------
  'aa-master': target('aa-master', 'Master brightness'),
  'aa-brightness-t1': target('aa-brightness-t1', 'Helligkeit „Tubes Bühne“')
};
