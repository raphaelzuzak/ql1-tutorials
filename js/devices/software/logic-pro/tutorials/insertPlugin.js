/**
 * Tutorial Logic Pro: Plugins in Audio-FX-Slots einfügen – Channel EQ (bzw. das
 * in der Frage genannte Plugin) in Slot 1, danach ein zweites Plugin in Slot 2.
 * Quelle: Apple „Logic Pro User Guide“ – Plug-ins in Channel Strips hinzufügen
 * (Audio-FX-Slot, Plug-in-Menü nach Kategorien, Plug-in-Fenster).
 * Plugin per Parameter: Channel EQ (Standard) oder Compressor u. a.;
 * plugin2 = Compressor nach Channel EQ, sonst Channel EQ.
 */
import { step } from '../../shared/components.js';
import { pluginParams } from '../intents.js';

const eq = pluginParams('channel-eq');
const comp = pluginParams('compressor');

export default {
  id: 'lp-insert-plugin',
  title: 'Plugin einfügen',
  summary: 'Channel EQ und Compressor in die Audio-FX-Slots der Spur einfügen.',
  params: { track: 2, ...eq, plugin2: comp.plugin, category2: comp.category, categoryLabel2: comp.categoryLabel, pluginName2: comp.pluginName },
  steps: [
    step('Wähle die Spur Vocals – Plugins kommen in den Channel Strip der gewählten Spur.', 'lp-track-vocals', null, { scenario: 'default' }),
    step('Im Inspector unter Audio FX: Tippe auf den freien Slot.', 'lp-cs-fx-1', null, { select: '{track}' }),
    step('Wähle die Kategorie {categoryLabel}.', 'lp-plugin-cat', 'plugin-menu', { strip: 'track', slot: 1 }),
    step('Wähle {pluginName}.', 'lp-plugin-item', 'plugin-menu', { strip: 'track', slot: 1, open: '{category}' }),
    step('Das Plugin-Fenster öffnet sich. Einstellen und dann schließen – das Plugin bleibt aktiv.', 'lp-plugin-close', 'plugin-window', { strip: 'track', ensureFx: ['track', 1, '{plugin}'] }),
    step('Im Slot 1 steht jetzt {pluginName}. Ein zweites Plugin kommt in den freien Slot darunter: tippe auf Slot 2.', 'lp-cs-fx-2', null, {}),
    step('Wähle die Kategorie {categoryLabel2}.', 'lp-plugin-cat-2', 'plugin-menu', { strip: 'track', slot: 2 }),
    step('Wähle {pluginName2}.', 'lp-plugin-item-2', 'plugin-menu', { strip: 'track', slot: 2, open: '{category2}' }),
    step('Auch dieses Plugin-Fenster wieder schließen.', 'lp-plugin-close', 'plugin-window', { strip: 'track', ensureFx: ['track', 2, '{plugin2}'] }),
    step('Beide Plugins sind eingefügt. Reihenfolge = Signalfluss: das Signal läuft von oben nach unten, hier also erst durch {pluginName}, dann durch {pluginName2}. Slot antippen öffnet das Fenster wieder.', 'lp-cs-fx-2', null, {}, { advance: 'next' })
  ]
};
