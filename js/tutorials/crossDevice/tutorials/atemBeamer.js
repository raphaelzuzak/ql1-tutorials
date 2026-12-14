/**
 * Geräteübergreifend: Program-Bild des ATEM Mini Pro auf den Beamer.
 * Schritte aus den Geräte-Tutorials atem-output und eb-source (Quellen dort).
 */
import { accessoryStep, segment } from '../segments.js';
import ebSource from '../../../devices/epson/eb-projector/tutorials/source.js';
import atemOutput from '../../../devices/blackmagic/atem-mini-pro/tutorials/output.js';

export default {
  id: 'atem-beamer-source',
  title: 'ATEM-Bild auf den Beamer',
  summary: 'HDMI OUT des ATEM an den Beamer, VIDEO OUT auf PGM, am Beamer HDMI wählen, am ATEM schneiden.',
  keywords: ['beamer', 'projektor', 'hdmi', 'bild', 'atem', 'ausgang'],
  params: { input: 2 },
  steps: [
    accessoryStep('hdmi-cable', 'Verbinde HDMI OUT des ATEM Mini Pro mit einem HDMI-Eingang des Beamers.'),
    ...segment('atem-mini-pro', atemOutput, { from: 0, to: 2, replace: { 0: { text: 'ATEM: Der HDMI-Ausgang zeigt ab Werk das Multiview (M/V). Mit VIDEO OUT wählst du, was am Beamer ankommt.' } } }),
    ...segment('beamer', ebSource, { from: 1, to: 2, replace: { 1: { text: 'Beamer: Drücke HDMI auf der Fernbedienung.' } } }),
    { device: 'atem-mini-pro', text: 'ATEM: Wähle Eingang {input} …', target: 'atem-input', advance: 'click', screen: null },
    { device: 'atem-mini-pro', text: '… und drücke CUT. Das Program-Bild geht jetzt an den Beamer.', target: 'atem-cut', advance: 'click' },
    ...segment('beamer', ebSource, { from: 3, replace: { 3: { text: 'Am Beamer erscheint das Program-Bild des ATEM.' } } })
  ]
};
