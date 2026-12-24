/**
 * Tutorial DaVinci Resolve: Export auf der Deliver-Seite.
 * Quelle: DaVinci Resolve Reference Manual (Blackmagic Design) – Deliver-Seite,
 * Render Settings, Add to Render Queue, Render All.
 */
import { step } from '../../shared/components.js';

export default {
  id: 'dr-export',
  title: 'Export (Deliver)',
  summary: 'Preset wählen, Format und Codec prüfen, zur Render Queue hinzufügen und rendern.',
  params: {},
  steps: [
    step('Wechsle unten im Seitenumschalter auf Deliver.', 'dr-page-deliver', null, { scenario: 'default', page: 'edit' }),
    step('Wähle links in den Render Settings das Preset YouTube.', 'dr-preset-youtube', null, { page: 'deliver' }),
    step('Das Preset setzt Format MP4 und Codec H.264. Tippe auf Format, um die Auswahl zu sehen.', 'dr-format', null, { page: 'deliver', preset: 'youtube' }),
    step('Darunter steht der Codec. H.264 ist klein und gut für Web und YouTube.', 'dr-codec', null, { page: 'deliver', preset: 'youtube' }, { advance: 'next' }),
    step('Tippe auf „Add to Render Queue“. Der Job erscheint rechts in der Render Queue.', 'dr-add-to-queue', null, { page: 'deliver', preset: 'youtube' }),
    step('Tippe in der Render Queue auf „Render All“, um den Export zu starten.', 'dr-render-all', null, { page: 'deliver', queued: true }),
    step('Der Job wird gerendert und steht danach auf „Fertig“. Die Datei liegt im gewählten Speicherort.', 'dr-render-queue', null, { page: 'deliver', rendered: true }, { advance: 'next' })
  ]
};
