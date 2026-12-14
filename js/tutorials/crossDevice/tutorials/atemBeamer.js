/**
 * Geräteübergreifend: ATEM Mini Pro ↔ Beamer (Setup `atem-beamer`).
 *  1. atem-beamer-source   Beamer an ATEM anschliessen und Quelle wählen
 *  2. atem-beamer-program  Program-Bild auf den Beamer bringen
 * Schritte aus den Geräte-Tutorials eb-setup, eb-source und atem-output
 * (Quellen dort); Anschlussziele atem-hdmi-out / eb-hdmi-in.
 * intentWords: zusätzliche Chat-Schlüsselwörter (runner.js, Schema js/tutorials/intents.js).
 */
import { accessoryStep, segment } from '../segments.js';
import ebSetup from '../../../devices/epson/eb-projector/tutorials/setup.js';
import ebSource from '../../../devices/epson/eb-projector/tutorials/source.js';
import atemOutput from '../../../devices/blackmagic/atem-mini-pro/tutorials/output.js';

const connect = {
  id: 'atem-beamer-source',
  title: 'Beamer an ATEM anschliessen und Quelle wählen',
  summary: 'HDMI-Kabel vom HDMI OUT des ATEM in den HDMI IN des Beamers, Beamer einschalten und HDMI als Quelle wählen.',
  keywords: ['beamer', 'projektor', 'atem'],
  intentWords: [
    { words: ['anschliessen', 'anschluss', 'verbinden', 'verbindung', 'kabel', 'einstecken', 'stecken', 'hdmi out', 'hdmi in', 'quelle', 'eingang', 'source', 'kein signal', 'kein bild', 'einrichten'], weight: 2 }
  ],
  params: {},
  steps: [
    accessoryStep('hdmi-cable', 'Du brauchst ein HDMI-Kabel (über ca. 10–15 m aktiv oder mit Extender).'),
    { device: 'atem-mini-pro', text: 'Steck das Kabel am ATEM in HDMI OUT …', target: 'atem-hdmi-out', advance: 'next', screen: null },
    { device: 'beamer', text: '… und am Beamer in HDMI IN.', target: 'eb-hdmi-in', advance: 'next', screen: null },
    ...segment('beamer', ebSetup, { from: 1, to: 2, replace: { 1: { text: 'Beamer: Drücke die Power-Taste am Gerät (oder ⏻ auf der Fernbedienung).' } } }),
    ...segment('beamer', ebSource, { from: 1, to: 2, replace: { 1: { text: 'Beamer: Wähle die Quelle – drücke HDMI auf der Fernbedienung.' } } }),
    ...segment('beamer', ebSource, { from: 3, replace: { 3: { text: 'Das Bild des ATEM erscheint auf der Leinwand – ab Werk das Multiview (M/V) mit allen Eingängen. Wie nur das Program-Bild kommt: Tutorial „Program-Bild auf den Beamer bringen“.' } } })
  ]
};

const program = {
  id: 'atem-beamer-program',
  title: 'Program-Bild auf den Beamer bringen',
  summary: 'VIDEO OUT am ATEM auf PGM, Eingang wählen und schneiden – der Beamer zeigt nur das Sendebild.',
  keywords: ['beamer', 'projektor', 'atem'],
  intentWords: [
    { words: ['program', 'pgm', 'sendebild', 'video out', 'vollbild', 'nur das bild', 'multiview weg', 'ohne multiview', 'kacheln', 'schneiden', 'cut', 'kamera'], weight: 2 }
  ],
  params: { input: 2 },
  steps: [
    ...segment('atem-mini-pro', atemOutput, { from: 0, to: 2, replace: { 0: { text: 'ATEM: Der HDMI-Ausgang (und damit der Beamer) zeigt ab Werk das Multiview (M/V). Mit VIDEO OUT wählst du, was am Beamer ankommt.' } } }),
    { device: 'atem-mini-pro', text: 'ATEM: Wähle Eingang {input} …', target: 'atem-input', advance: 'click', screen: null },
    { device: 'atem-mini-pro', text: '… und drücke CUT. Das Program-Bild wechselt auf Eingang {input}.', target: 'atem-cut', advance: 'click' },
    ...segment('beamer', ebSource, { from: 3, replace: { 3: { text: 'Der Beamer zeigt jetzt nur das Program-Bild – genau das, was auf Sendung geht.' } } })
  ]
};

export const ATEM_BEAMER_TUTORIALS = [connect, program];
export default connect;
