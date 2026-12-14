/**
 * Geräteübergreifend: Program-Bild des ATEM Mini Pro auf den Beamer.
 * Beamer-Schritte aus dem Geräte-Tutorial eb-source (Quellen dort).
 */
import { accessoryStep, segment } from '../segments.js';
import ebSource from '../../../devices/epson/eb-projector/tutorials/source.js';

export default {
  id: 'atem-beamer-source',
  title: 'ATEM-Bild auf den Beamer',
  summary: 'HDMI OUT des ATEM an den Beamer, am Beamer HDMI wählen, am ATEM schneiden.',
  keywords: ['beamer', 'projektor', 'hdmi', 'bild', 'atem', 'ausgang'],
  params: { input: 2 },
  steps: [
    accessoryStep('hdmi-cable', 'Verbinde HDMI OUT des ATEM Mini Pro mit einem HDMI-Eingang des Beamers.'),
    { device: 'atem-mini-pro', text: 'VIDEO OUT bestimmt, was am HDMI-Ausgang anliegt. Für den Beamer soll das Program-Bild anliegen, nicht die Multiview (M/V). Dann „Weiter“.', target: 'atem-out-mv', advance: 'next', screen: null },
    ...segment('beamer', ebSource, { from: 1, to: 2, replace: { 1: { text: 'Beamer: Drücke HDMI auf der Fernbedienung.' } } }),
    { device: 'atem-mini-pro', text: 'ATEM: Wähle Eingang {input} …', target: 'atem-input', advance: 'click', screen: null },
    { device: 'atem-mini-pro', text: '… und drücke CUT. Das Program-Bild geht jetzt an den Beamer.', target: 'atem-cut', advance: 'click' },
    ...segment('beamer', ebSource, { from: 3, replace: { 3: { text: 'Am Beamer erscheint das Program-Bild des ATEM.' } } })
  ]
};
