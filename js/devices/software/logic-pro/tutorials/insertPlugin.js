/**
 * Tutorial Logic Pro: Plugin in einen Audio-FX-Slot einfügen.
 * Quelle: Apple „Logic Pro User Guide“ – Plug-ins in Channel Strips hinzufügen
 * (Audio-FX-Slot, Plug-in-Menü nach Kategorien, Plug-in-Fenster).
 * Plugin per Parameter: Channel EQ (Standard) oder Compressor u. a.
 */
import { step } from '../../shared/components.js';
import { pluginParams } from '../intents.js';

export default {
  id: 'lp-insert-plugin',
  title: 'Plugin einfügen',
  summary: 'Channel EQ oder Compressor in einen Audio-FX-Slot einfügen.',
  params: { track: 2, ...pluginParams('channel-eq') },
  steps: [
    step('Wähle die Spur Vocals – Plugins kommen in den Channel Strip der gewählten Spur.', 'lp-track-vocals', null, { scenario: 'default' }),
    step('Im Inspector unter Audio FX: Tippe auf den freien Slot.', 'lp-cs-fx-1', null, { select: '{track}' }),
    step('Wähle die Kategorie {categoryLabel}.', 'lp-plugin-cat', 'plugin-menu', { strip: 'track', slot: 1 }),
    step('Wähle {pluginName}.', 'lp-plugin-item', 'plugin-menu', { strip: 'track', slot: 1, open: '{category}' }),
    step('Das Plugin-Fenster öffnet sich. Einstellen und dann schließen – das Plugin bleibt aktiv.', 'lp-plugin-close', 'plugin-window', { strip: 'track', ensureFx: ['track', 1, '{plugin}'] }),
    step('Im Slot steht jetzt {pluginName}. Antippen öffnet das Fenster wieder. Weitere Plugins kommen in die Slots darunter (Reihenfolge = Signalfluss).', 'lp-cs-fx-1', null, {}, { advance: 'next' })
  ]
};
