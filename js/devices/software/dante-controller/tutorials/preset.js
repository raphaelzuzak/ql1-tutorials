/**
 * Tutorial Dante Controller: Preset speichern.
 * Quelle: Audinate „Dante Controller User Guide“, Presets (File › Save Preset /
 * Load Preset). // ANNAHME: Dialog vereinfacht (nur Dateiname).
 */
import { step } from './common.js';

export default {
  id: 'dc-preset',
  title: 'Preset speichern',
  summary: 'Komplettes Routing als Datei sichern (File › Save Preset).',
  params: { file: 'QL1-Show.xml' },
  steps: [
    step('Vor der Show sicherst du das Routing als Preset. Öffne das Menü File.', 'dc-menu-file', null, { scenario: 'default' }),
    step('Wähle Save Preset …', 'dc-file-save-preset', 'file-menu', {}),
    step('Dateiname prüfen (z. B. Show und Datum) und Save tippen.', 'dc-preset-save', 'preset-dialog', { file: '{file}' }),
    step('Gespeichert. Den Eintrag siehst du im Reiter Events.', 'dc-tab-events', null, { savePresetIf: '{file}' }),
    step('Zurückspielen: File › Load Preset … – im Original wählst du dort, welche Teile (Routing, Namen, Einstellungen) angewendet werden.', 'dc-events-list', null, { tab: 'events' }, { advance: 'next' })
  ]
};
