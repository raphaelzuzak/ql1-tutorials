/** Tutorial LA Network Manager: Preset laden und Gruppen ansehen. */
import { step } from '../../../software/shared/components.js';
export default {
  id: 'lnm-preset', title: 'Preset laden und Gruppen', summary: 'Einem Gerät ein Preset zuweisen und die Gruppen ansehen.', params: {},
  steps: [
    step('Wähle im Workspace das Gerät „LA4X SUB“.', 'lnm-card-la4x-3', null, { view: { mode: 'online' } }),
    step('Rechts steht das aktuelle Preset. Öffne die Preset-Auswahl.', 'lnm-preset-select', null, { view: { mode: 'online', selected: 'la4x-3' } }),
    step('Wähle „033 SB18_60“.', 'lnm-preset-033', null, { view: { mode: 'online', selected: 'la4x-3', presetMenu: true } }),
    step('Das Preset ist geladen und wird auch auf der Gerätekarte angezeigt. Nach dem Laden sind die Ausgänge stumm.', 'lnm-card-la4x-3', null, { view: { mode: 'online', selected: 'la4x-3', presets: { 'la4x-3': '033 SB18_60' } } }, { advance: 'next' }),
    step('Unten im Workspace stehen die Gruppen, z. B. MAIN L/R und SUBS. Über Gruppen steuerst du Mute und Gain mehrerer Geräte gemeinsam.', 'lnm-groups', null, { view: { mode: 'online', selected: 'la4x-3', presets: { 'la4x-3': '033 SB18_60' } } }, { advance: 'next' })
  ]
};
