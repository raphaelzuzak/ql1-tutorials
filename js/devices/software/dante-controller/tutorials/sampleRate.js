/**
 * Tutorial Dante Controller: Sample Rate und Device Latency einstellen.
 * Quelle: Audinate „Dante Controller User Guide“, Device View › Device Config
 * und › Latency.
 * // UNSICHER: Bei Yamaha-Geräten (QL, Rio) gibt oft das Pult die Sample Rate
 * // vor; ob sie im Dante Controller änderbar ist, hängt von Gerät/Firmware ab.
 */
import { step, openDeviceViewFor } from './common.js';

const rio = { deviceView: 'rio' };

export default {
  id: 'dc-samplerate',
  title: 'Sample Rate & Latenz einstellen',
  summary: 'Device Config: 48 kHz und 1 ms, dann das Latenz-Histogramm prüfen.',
  params: {},
  steps: [
    ...openDeviceViewFor('rio', 'Rio1608-D2', { scenario: 'default' }),
    step('Wechsle zum Reiter Device Config.', 'dc-dv-tab-config', null, { ...rio, dvTab: 'receive' }),
    step('Öffne die Auswahl Sample Rate.', 'dc-dv-samplerate', null, { ...rio, dvTab: 'config' }),
    step('Wähle 48 kHz – dieselbe Rate wie QL1 und alle anderen Geräte im Netz.', 'dc-dv-sr-48000', null, { ...rio, dvTab: 'config', dropdown: 'samplerate' }),
    step('Öffne jetzt die Auswahl Device Latency.', 'dc-dv-latency-select', null, { ...rio, dvTab: 'config', sampleRate: { rio: 48000 } }),
    step('1 ms ist Standard für kleine Netze. 0,25–0,5 ms nur bei Gigabit mit wenigen Switches, 2–5 ms bei großen Netzen.', 'dc-dv-lat-1', null, { ...rio, dvTab: 'config', dropdown: 'latency' }),
    step('Prüfe das Ergebnis im Reiter Latency.', 'dc-dv-tab-latency', null, { ...rio, dvTab: 'config', latency: { rio: 1 } }),
    step('Alle Balken links der roten Linie (eingestellte Latenz) = keine Aussetzer. Liegen Balken rechts davon, Latenz erhöhen.', 'dc-dv-latency-chart', null, { ...rio, dvTab: 'latency' }, { advance: 'next' })
  ]
};
