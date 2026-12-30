/**
 * Tutorial Dante Controller: Gerät umbenennen.
 * Quelle: Audinate „Dante Controller User Guide“, Device View › Device Config
 * (Rename Device, Apply).
 * // ANNAHME: Gerätenamen ohne Leerzeichen; Umbenennen eines Geräts kann Abos
 * // von Empfängern betreffen, die den alten Namen gespeichert haben.
 */
import { step, openDeviceViewFor } from './common.js';

const rio = { deviceView: 'rio' };

export default {
  id: 'dc-device-rename',
  title: 'Gerät umbenennen',
  summary: 'Dem Rio1608-D2 in Device Config einen sprechenden Namen geben (z. B. „Buehne-Rio“).',
  params: { device: 'rio', name: 'Buehne-Rio' },
  steps: [
    ...openDeviceViewFor('rio', 'Rio1608-D2', { scenario: 'default' }),
    step('Wechsle zum Reiter Device Config.', 'dc-dv-tab-config', null, { ...rio, dvTab: 'receive' }),
    step('Unter „Rename Device“ steht der aktuelle Gerätename. Tippe ins Feld und gib den neuen Namen ein, z. B. „{name}“. Keine Leerzeichen, der Name muss im Netz eindeutig sein.', 'dc-dv-rename-input', null, { ...rio, dvTab: 'config' }, { advance: 'next' }),
    step('Tippe auf Apply, um den neuen Namen zu übernehmen.', 'dc-dv-rename-apply', null, { ...rio, dvTab: 'config' }),
    step('Schliesse den Device View. Im Routing-Raster trägt das Gerät jetzt den neuen Namen „{name}“.', 'dc-dv-close', null, { ...rio, dvTab: 'config', deviceNameIf: ['{device}', '{name}'] }),
    step('Fertig. Die Abos bleiben bestehen, weil Dante Controller sie beim Umbenennen über das Programm mitführt.', 'dc-tx-device-{device}', null, { deviceView: null, tab: 'routing', deviceNameIf: ['{device}', '{name}'] }, { advance: 'next' })
  ]
};
