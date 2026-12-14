/**
 * Tutorial Dante Controller: Sendekanal umbenennen.
 * Quelle: Audinate „Dante Controller User Guide“, Device View › Transmit
 * (Channel Label per Doppelklick bearbeiten; hier: antippen).
 */
import { step, openDeviceViewFor } from './common.js';

const rio = { deviceView: 'rio' };

export default {
  id: 'dc-rename',
  title: 'Kanal umbenennen',
  summary: 'Channel Label eines Rio-Eingangs ändern (z. B. „Vocal 1“).',
  params: { device: 'rio', channel: 1, name: 'Vocal 1' },
  steps: [
    ...openDeviceViewFor('rio', 'Rio1608-D2', { scenario: 'default' }),
    step('Wechsle zum Reiter Transmit – hier stehen die Signale, die der Rio ins Netz schickt.', 'dc-dv-tab-transmit', null, { ...rio, dvTab: 'receive' }),
    step('Tippe auf den Namen von Kanal {channel} (im Original: Doppelklick).', 'dc-dv-tx-label', null, { ...rio, dvTab: 'transmit' }),
    step('Gib den neuen Namen ein (Vorschlag: „{name}“) und bestätige mit OK.', 'dc-rename-ok', 'rename-dialog', { ...rio, dvTab: 'transmit', suggestion: '{name}' }),
    step('Im Routing-Raster trägt die Spalte jetzt den neuen Namen. Bestehende Abos bleiben erhalten.', 'dc-tx-rename-col', null, { deviceView: null, tab: 'routing', txLabelDefault: ['{device}', '{channel}', '{name}'] }, { advance: 'next' })
  ]
};
