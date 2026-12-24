/**
 * Tutorial LA4X: Einschalten und Preset laden.
 * Quelle: LA4X owner's manual (EN) v16.1, S. 29 (Powering on), S. 36 (Main menu),
 * S. 37–38 (LOAD PRESET).
 *
 * Schritt-Parameter `view` (siehe state.js applyView):
 *   power 'off'|'boot'|'on', screen, menu, listPreset, pending, preset
 */
import { step } from '../../../software/shared/components.js';

const TARGET_PRESET = 33; // 033:SB18_60 (Handbuch S. 38)

export default {
  id: 'la4x-power-preset',
  title: 'Einschalten und Preset laden',
  summary: 'LA4X einschalten und ein Werks-Preset (z. B. 033:SB18_60) über das Hauptmenü laden.',
  params: {},
  steps: [
    step('Der LA4X ist aus, die POWER-LED leuchtet rot, solange Netzspannung anliegt. Drücke die POWER-Taste etwa 1 Sekunde.', 'la4x-power', null, { view: { power: 'off' } }),
    step('Die Startsequenz läuft ca. 6 Sekunden, das Display zeigt „Initializing Controller“, die POWER-LED ist orange. Warte, bis der Hauptbildschirm erscheint.', 'la4x-display', null, { view: { power: 'boot' } }, { advance: 'next' }),
    step('Der Hauptbildschirm zeigt Speicherplatz und Name des geladenen Presets, unten pro Ausgang Typ und Eingang (z. B. LF_A). Um ein anderes Preset zu laden, drücke den Encoder (MENU).', 'la4x-encoder', null, { view: { power: 'on' } }),
    step('Im Hauptmenü steht oben LOAD PRESET USER (Speicher 1–10). Drehe den Encoder einen Schritt nach rechts auf LOAD PRESET FACTORY.', 'la4x-enc-right', null, { view: { power: 'on', screen: 'menu', menu: 'load-user' } }),
    step('LOAD PRESET FACTORY steht jetzt oben. Öffne es mit OK (oder durch Drücken des Encoders).', 'la4x-ok', null, { view: { power: 'on', screen: 'menu', menu: 'load-factory' } }),
    step('Oben steht die Preset-Familie, unten das Preset. Drehe den Encoder, bis unten das gewünschte Preset steht, hier 033:SB18_60.', 'la4x-enc-right', null, { view: { power: 'on', screen: 'load-factory', listPreset: 11 } }),
    step('Drücke OK, um 033:SB18_60 zu laden.', 'la4x-ok', null, { view: { power: 'on', screen: 'load-factory', listPreset: TARGET_PRESET } }),
    step('Das Display fragt „LOAD PRESET – ARE YOU SURE?“. Bestätige mit OK (ESC bricht ab).', 'la4x-ok', null, { view: { power: 'on', screen: 'confirm', pending: TARGET_PRESET } }),
    step('Das Preset ist geladen. Nach dem Laden eines Werks-Presets sind alle Ausgänge stumm: die OUT-LEDs leuchten weiß. Laut schalten im Tutorial „Pegel und Mute“.', 'la4x-display', null, { view: { power: 'on', preset: TARGET_PRESET } }, { advance: 'next' })
  ]
};
