/** Tutorial LA Network Manager: Geräte finden und online gehen. // UNSICHER: Bezeichnung „Go Online“ je nach Version. */
import { step } from '../../../software/shared/components.js';
export default {
  id: 'lnm-online', title: 'Geräte finden und online gehen', summary: 'Mit „Go Online“ die Geräte im L-NET-Netzwerk finden.', params: {},
  steps: [
    step('LA Network Manager startet offline. Die Geräte in der Liste sind „nicht verbunden“. Klicke auf „Go Online“.', 'lnm-go-online', null, { view: { mode: 'offline' } }),
    step('Die Software sucht die Geräte im Netzwerk. Warte, bis die Suche fertig ist.', 'lnm-mode', null, { view: { mode: 'scanning' } }, { advance: 'next' }),
    step('Online: Die gefundenen Geräte sind markiert und stehen auf „online“. Ab jetzt wirken Änderungen direkt auf die Geräte.', 'lnm-unit-list', null, { view: { mode: 'online' } }, { advance: 'next' }),
    step('Wähle ein Gerät, z. B. „LA4X L“, um rechts seine Details zu sehen.', 'lnm-unit-la4x-1', null, { view: { mode: 'online' } }),
    step('Rechts siehst du Preset, Mute der Ausgänge und Gain des gewählten Geräts.', 'lnm-inspector', null, { view: { mode: 'online', selected: 'la4x-1' } }, { advance: 'next' })
  ]
};
