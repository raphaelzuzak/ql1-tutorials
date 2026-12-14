/**
 * Tutorial Dante Controller: Clock-Leader prüfen und Preferred Leader setzen.
 * Quelle: Audinate „Dante Controller User Guide“, Clock Status (Leader/Follower,
 * Sync, Mute, Preferred Leader).
 */
import { step } from './common.js';

export default {
  id: 'dc-clock',
  title: 'Clock-Leader prüfen',
  summary: 'Wer gibt den Takt vor? Leader, Locked und Preferred Leader.',
  params: {},
  steps: [
    step('Ohne gemeinsame Clock kein Audio. Öffne den Reiter Clock Status.', 'dc-tab-clock', null, { scenario: 'default', tab: 'routing', preferred: { ql1: false } }),
    step('Spalte Primary Status: Genau ein Gerät ist Leader (hier QL1), alle anderen sind Follower. Noch ist kein Preferred Leader gesetzt – das Netz hat automatisch gewählt.', 'dc-clock-status-ql1', null, { tab: 'clock' }, { advance: 'next' }),
    step('Spalte Sync: Alle Geräte müssen „Locked“ zeigen. „Unlocked“ heißt: Das Gerät folgt der Clock nicht und ist stumm.', 'dc-clock-sync-rio', null, { tab: 'clock' }, { advance: 'next' }),
    step('Setze Preferred Leader beim Gerät, das den Takt vorgeben soll – meist das Pult. Tippe auf das Kästchen beim QL1.', 'dc-clock-pref-ql1', null, { tab: 'clock' }),
    step('Unten rechts: „Clock Status“ bleibt grün, solange alle Geräte gelockt sind. Fertig.', 'dc-status-clock', null, { tab: 'clock', preferred: { ql1: true } }, { advance: 'next' })
  ]
};
