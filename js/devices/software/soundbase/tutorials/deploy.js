/**
 * Tutorial SoundBase (Coord): Frequenzen übertragen und überwachen.
 * Quelle: docs.soundbase.app (Desktop: Empfänger finden, Frequenzen übertragen,
 * Monitoring mit RF/Audio/Akku; Site Reports als Live-Link).
 * // ANNAHME: Ablauf und Bezeichnungen schematisch.
 */
import { step } from '../../shared/components.js';

export default {
  id: 'sb-deploy',
  title: 'Frequenzen übertragen & überwachen',
  summary: 'Mit SoundBase Desktop Empfänger finden, Frequenzen übertragen, live überwachen (schematisch).',
  params: {},
  steps: [
    step('Auf Geräte zugreifen kann nur SoundBase Desktop (im Browser fehlt der Hardware-Zugriff). Oben siehst du: Desktop verbunden.', 'sb-desktop', null, { scenario: 'coordinated', app: 'coord', view: 'inventory' }, { advance: 'next' }),
    step('Discover sucht die Empfänger im Netzwerk.', 'sb-discover', null, {}),
    step('Deploy überträgt die koordinierten Frequenzen auf die Empfänger.', 'sb-deploy', null, { discovered: true }),
    step('Status „Übertragen“. Öffne Monitoring.', 'sb-nav-monitoring', null, { deployed: true, view: 'inventory' }),
    step('Pro Kanal live: RF-Pegel, Audio und Akku (Demo-Werte).', 'sb-mon-1', null, { view: 'monitoring' }, { advance: 'next' }),
    step('Unter Reports teilst du einen Live-Link mit Crew oder Kunden – auch ohne Konto.', 'sb-nav-reports', null, { view: 'monitoring' }),
    step('Fertig.', 'sb-report-share', null, { view: 'reports' }, { advance: 'next' })
  ]
};
