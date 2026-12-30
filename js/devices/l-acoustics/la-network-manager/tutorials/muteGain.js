/** Tutorial LA Network Manager: Mute und Gain aus der Software. */
import { step } from '../../../software/shared/components.js';
export default {
  id: 'lnm-mute-gain', title: 'Mute und Gain', summary: 'Ausgänge laut schalten, Gain setzen und Gruppen stummschalten.', params: {},
  steps: [
    step('Wähle das Gerät „LA4X SUB“.', 'lnm-card-la4x-3', null, { view: { mode: 'online', presets: { 'la4x-3': '033 SB18_60' } } }),
    step('Die Ausgänge sind stumm (rot). Klicke auf Ausgang 1, um ihn laut zu schalten.', 'lnm-mute-la4x-3-1', null, { view: { mode: 'online', selected: 'la4x-3', presets: { 'la4x-3': '033 SB18_60' } } }),
    step('Ausgang 1 ist laut. Erhöhe den Gain mit „+“.', 'lnm-gain-up', null, { view: { mode: 'online', selected: 'la4x-3', presets: { 'la4x-3': '033 SB18_60' }, unmuted: { 'la4x-3': [1] } } }),
    step('Der Gain steht jetzt auf +0,5 dB.', 'lnm-gain-value', null, { view: { mode: 'online', selected: 'la4x-3', presets: { 'la4x-3': '033 SB18_60' }, unmuted: { 'la4x-3': [1] }, gains: { 'la4x-3': 0.5 } } }, { advance: 'next' }),
    step('Ganze Gruppe stummschalten: Klicke bei der Gruppe SUBS auf MUTE.', 'lnm-group-subs-mute', null, { view: { mode: 'online', selected: 'la4x-3', presets: { 'la4x-3': '033 SB18_60' }, unmuted: { 'la4x-3': [1] }, gains: { 'la4x-3': 0.5 } } }),
    step('Die Gruppe SUBS ist stumm. Mit dem Gain der Gruppe MAIN L/R änderst du den Pegel beider Hauptlautsprecher gemeinsam: Klicke dort auf „+“.', 'lnm-group-main-gain-up', null, { view: { mode: 'online', presets: { 'la4x-3': '033 SB18_60' }, gains: { 'la4x-3': 0.5 }, groupMuted: ['subs'] } }),
    step('Fertig: Mute und Gain lassen sich pro Gerät oder pro Gruppe steuern.', 'lnm-groups', null, { view: { mode: 'online', presets: { 'la4x-3': '033 SB18_60' }, gains: { 'la4x-3': 0.5 }, groupMuted: ['subs'], groupGains: { main: 0.5 } } }, { advance: 'next' })
  ]
};
