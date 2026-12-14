/**
 * Geräteübergreifend: Multiview des ATEM Mini Pro auf einem Monitor.
 * Schritte aus den Geräte-Tutorials atem-output (VIDEO OUT M/V) und mon-input
 * (Eingang wählen); Quellen dort.
 */
import { accessoryStep, segment } from '../segments.js';
import atemOutput from '../../../devices/blackmagic/atem-mini-pro/tutorials/output.js';
import monInput from '../../../devices/generic/osd-monitor/tutorials/input.js';

export default {
  id: 'xd-atem-monitor',
  title: 'ATEM-Multiview auf den Monitor',
  summary: 'HDMI OUT des ATEM an den Monitor, VIDEO OUT auf M/V, am Monitor den HDMI-Eingang wählen.',
  connection: 'atem-monitor',
  keywords: ['monitor', 'multiview', 'bildschirm', 'hdmi', 'atem', 'anschliessen', 'verbinden'],
  match: [
    { chats: ['atem-mini-pro', 'monitor'], groups: [['monitor', 'bildschirm', 'multiview'], ['verbind', 'anschl', 'kabel', 'hdmi']] }
  ],
  params: { source: 'HDMI 1' },
  steps: [
    accessoryStep('hdmi-cable', 'Du brauchst ein HDMI-Kabel (über ca. 10–15 m aktiv oder mit Extender).'),
    { device: 'atem-mini-pro', text: 'Steck das Kabel am ATEM in HDMI OUT …', target: 'atem-hdmi-out', advance: 'next', screen: null },
    { device: 'monitor', text: '… und am Monitor in {source}.', advance: 'next', screen: 'monitor', screenParams: { banner: 'Kein Signal – {source}' } },
    ...segment('atem-mini-pro', atemOutput, { from: 4, replace: { 4: { text: 'ATEM: Drücke VIDEO OUT „M/V“. Der HDMI-Ausgang zeigt die Multiview mit allen Eingängen, Preview und Program.' } } }),
    ...segment('monitor', monInput, { from: 0 }),
    { device: 'monitor', text: 'Die Multiview erscheint. Ist der Rand abgeschnitten, stelle die Skalierung des Monitors auf „1:1“ bzw. „Just Scan“.', target: 'mon-screen', advance: 'next', screen: 'monitor', screenParams: { input: '{source}' } }
  ]
};
