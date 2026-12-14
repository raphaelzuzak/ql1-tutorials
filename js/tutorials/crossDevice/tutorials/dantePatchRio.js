/**
 * Geräteübergreifend: Dante Patch zwischen QL1 und Rio einrichten.
 * Schritte: Rückseite des QL1 (js/tutorials/data/dantePatch.js), Routing im Dante
 * Controller (dc-route), Patch am QL1 (dantePatch.js), Pegelkontrolle.
 * Quellen: QL Owner's Manual S. 16–17 (Rückseite, Dante), S. 35 (INPUT PATCH);
 * Audinate Dante Controller User Guide (Routing).
 */
// ANNAHME: Rio1608-D2 Kanal {txch} wird auf QL1 Dante-Eingang {rxch} geroutet und dem Kanal {channel} zugewiesen (alle gleich nummeriert).
import { accessoryStep, segment } from '../segments.js';
import dantePatch from '../../data/dantePatch.js';
import danteRoute from '../../../devices/software/dante-controller/tutorials/route.js';

export default {
  id: 'xd-dante-patch-rio',
  title: 'Dante Patch zwischen QL1 und Rio einrichten',
  summary: 'QL1 und Rio ins selbe Netz, im Dante Controller Rio-Kanal auf QL1 routen, am QL1 patchen, Pegel prüfen.',
  connection: 'dante-ql1',
  keywords: ['dante', 'patch', 'rio', 'stagebox', 'routing', 'routen', 'ql1', 'verbinden', 'controller'],
  // Chat-Erkennung in den Chats einzelner Geräte (bridge.js): z. B. „Dante Patch QL1 Rio“.
  match: [
    { chats: ['ql1'], groups: [['dante'], ['ql1', 'rio', 'controller', 'yamaha']] },
    { chats: ['dante-controller'], groups: [['ql1', 'yamaha', 'pult', 'konsole'], ['patch', 'routen', 'route', 'verbind', 'rio']] }
  ],
  params: { channel: 1, rxch: 1, txch: 1 },
  steps: [
    accessoryStep('rio1608-d2', 'Du brauchst eine Stagebox (z. B. Rio1608-D2) im selben Dante-Netz wie das QL1.'),
    accessoryStep('dante-switch', 'Rio, QL1 (Dante PRIMARY) und der Computer mit Dante Controller hängen am selben Gigabit-Switch.'),
    ...segment('ql1', dantePatch, {
      from: 0, to: 2,
      replace: {
        0: { text: 'QL1 Rückseite: Verbinde Dante PRIMARY per Cat5e-Kabel mit dem Switch. Dann „Weiter“.', view: 'rear' },
        1: { text: 'SECONDARY ist nur für ein redundantes zweites Netz. Für ein einfaches Setup leer lassen. Dann „Weiter“.', view: 'rear' }
      }
    }),
    ...segment('dante-controller', danteRoute, { from: 0, to: 6 }),
    // Kanal im QL1: [SEL] → GAIN → INPUT PATCH → Dante-Port (ohne selectChannel: im Setup gibt es keinen QL1-Zustand im Runner).
    ...segment('ql1', dantePatch, { from: 9, to: 14, replace: { 9: { selectChannel: undefined, text: 'Zurück am QL1: Drücke [SEL] auf Kanal {channel}.' } } }),
    { device: 'ql1', text: 'Pegel prüfen: Sprich ins Mikrofon an Rio-Eingang {txch}. Im Fenster GAIN/PATCH schlägt der Pegel aus. Die Vorverstärkung (Gain) der Rio stellst du hier am QL1 ein.', target: 'gainpatch-meter', advance: 'next', screen: 'gain-patch', screenParams: { patched: true } },
    { device: 'ql1', text: 'Auch die Pegelanzeige von Kanal {channel} auf dem Pult bewegt sich. Bleibt sie still: Kreuzungspunkt im Dante Controller und Clock prüfen. Fertig!', target: 'strip-meter', advance: 'next', screen: null }
  ]
};
