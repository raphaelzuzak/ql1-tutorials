/**
 * Tutorial Dante Controller: Rote Abos (Fehler) beheben.
 * Quelle: Audinate „Dante Controller User Guide“ (Subscription Status,
 * Clock Status) und Audinate-Troubleshooting-FAQ (Sample Rate, Clock, Latenz,
 * Namen, Netzwerk). Demo-Ursache: Rio läuft mit 44,1 kHz statt 48 kHz.
 */
import { step, openDeviceViewFor } from './common.js';

const rio = { deviceView: 'rio' };

export default {
  id: 'dc-red',
  title: 'Rote Abos beheben',
  summary: 'Rotes ✕ im Raster: Ursache finden (hier Sample Rate) und beheben.',
  params: {},
  steps: [
    step('Rotes ✕ = Abo ist angelegt, aber es kommt kein Audio an. Hier betrifft es QL1 01–08 vom Rio.', 'dc-xp-red', null, { scenario: 'red' }, { advance: 'next' }),
    step('Auch die Statusleiste meldet Fehler: Event Log und Clock Status sind rot.', 'dc-status-events', null, { tab: 'routing' }, { advance: 'next' }),
    step('Häufige Ursachen: unterschiedliche Sample Rate, Gerät ohne Clock, Sender umbenannt oder offline, Latenz zu klein, Netzwerk überlastet. Prüfe zuerst den Clock Status.', 'dc-tab-clock', null, { tab: 'routing' }),
    step('Gefunden: Rio1608-D2 ist „Unlocked“ – er läuft mit 44,1 kHz, der Leader QL1 mit 48 kHz.', 'dc-clock-sync-rio', null, { tab: 'clock' }, { advance: 'next' }),
    ...openDeviceViewFor('rio', 'Rio1608-D2', { tab: 'clock' }),
    step('Reiter Device Config.', 'dc-dv-tab-config', null, { ...rio, dvTab: 'receive' }),
    step('Öffne Sample Rate.', 'dc-dv-samplerate', null, { ...rio, dvTab: 'config' }),
    step('Wähle 48 kHz wie beim Leader.', 'dc-dv-sr-48000', null, { ...rio, dvTab: 'config', dropdown: 'samplerate' }),
    step('Zurück im Raster: Die Abos sind wieder grün. Bleibt ein Abo rot, prüfe als Nächstes Kabel/Link, Namen und Latenz.', 'dc-xp-red', null, { deviceView: null, tab: 'routing', sampleRate: { rio: 48000 } }, { advance: 'next' })
  ]
};
