/**
 * Tutorial Beamer: ausschalten.
 * Quelle: Epson-Bedienungsanleitungen der EB-Serie, „Ausschalten des
 * Projektors“ (Power drücken, Bestätigungsmeldung, Power erneut drücken;
 * Abkühlphase, Anzeige blinkt orange; danach Netzkabel abziehen).
 */
import { PICTURE } from '../screens.js';

export default {
  id: 'eb-power-off',
  title: 'Beamer ausschalten',
  summary: 'Zweimal Power drücken, Abkühlen abwarten, dann erst Strom trennen.',
  params: {},
  steps: [
    { text: 'Drücke Power am Gerät oder auf der Fernbedienung.', target: 'eb-body-power', advance: 'click', screen: 'projection', screenParams: PICTURE.sharp },
    { text: 'Eine Bestätigung erscheint. Drücke Power noch einmal.', target: 'eb-body-power', advance: 'click', screen: 'projection', screenParams: { ...PICTURE.sharp, message: 'Ausschalten? Power-Taste erneut drücken.' } },
    { text: 'Die POWER-Anzeige blinkt orange: Der Beamer kühlt ab. Netzkabel erst ziehen, wenn sie dauerhaft orange leuchtet (Standby).', target: 'eb-led-power', advance: 'next', screen: 'projection', screenParams: PICTURE.off }
  ]
};
