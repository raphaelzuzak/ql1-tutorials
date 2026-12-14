/**
 * Geräteübergreifend: Clock-Master (Leader) im Dante-Netz prüfen.
 * Quellen: Audinate Dante Controller User Guide (Clock Status, Preferred Leader;
 * Schritte aus dc-clock); QL Owner's Manual (SETUP → WORD CLOCK/SLOT SETUP,
 * MASTER CLOCK SELECT).
 */
// ANNAHME: Das QL1 soll Leader sein (MASTER CLOCK SELECT = INT 48k). Soll die Rio führen, am QL1 stattdessen DANTE 48k wählen.
import { segment } from '../segments.js';
import '../ql1Setup.js';
import danteClock from '../../../devices/software/dante-controller/tutorials/clock.js';

export default {
  id: 'xd-clock-master',
  title: 'Clock-Master prüfen',
  summary: 'Im Dante Controller den Leader prüfen und am QL1 die Clock-Quelle einstellen.',
  connection: 'dante-ql1',
  keywords: ['clock', 'master', 'leader', 'wordclock', 'takt', 'sync', 'prüfen', 'pruefen', 'dante'],
  match: [
    { chats: ['ql1'], groups: [['clock', 'wordclock', 'takt'], ['master', 'leader', 'pruef', 'dante']] },
    { chats: ['dante-controller'], groups: [['clock', 'wordclock', 'takt'], ['ql1', 'yamaha', 'pult']] }
  ],
  params: { clockSource: 'int48', clockLabel: 'INT 48k' },
  steps: [
    ...segment('dante-controller', danteClock, { from: 0, to: 3 }),
    ...segment('dante-controller', danteClock, { from: 3, to: 4, replace: { 3: { text: 'Soll das QL1 den Takt vorgeben, setze „Preferred Leader“ beim QL1 (Kästchen antippen). Bei allen anderen Geräten bleibt es leer.' } } }),
    { device: 'ql1', text: 'QL1: Tippe im Touchscreen auf SETUP.', target: 'screen-setup', advance: 'click', screen: null, view: 'front' },
    { device: 'ql1', text: 'Tippe auf WORD CLOCK/SLOT SETUP.', target: 'xd-setup-word-clock', advance: 'click', screen: 'xd-setup' },
    { device: 'ql1', text: 'Wähle unter MASTER CLOCK SELECT {clockLabel}. Das QL1 nutzt dann seine interne Clock und gibt sie über Dante an die Rio weiter.', target: 'xd-wc-source', advance: 'click', screen: 'xd-word-clock' },
    { device: 'ql1', text: 'Status LOCKED: Das QL1 läuft synchron.', target: 'xd-wc-status', advance: 'next', screen: 'xd-word-clock', screenParams: { selected: 'int48' } },
    ...segment('dante-controller', danteClock, { from: 4, replace: { 4: { text: 'Zurück im Dante Controller: „Clock Status“ unten rechts bleibt grün, das QL1 steht als Leader. Fertig.' } } })
  ]
};
