/**
 * Tutorial Beamer: Bild kurz ausblenden (A/V Mute) und einfrieren (Freeze).
 * Quellen: Epson-Bedienungsanleitungen der EB-Serie, „Vorübergehendes
 * Ausschalten von Bild und Ton (A/V Mute)“ und „Vorübergehendes Anhalten
 * der Videoaktion (Freeze)“.
 */
import { PICTURE } from '../screens.js';

export default {
  id: 'eb-av-mute',
  title: 'Bild ausblenden (A/V Mute) & einfrieren',
  summary: 'Bild und Ton kurz schwarz schalten oder das Bild anhalten, z. B. während einer Pause.',
  params: {},
  steps: [
    { text: 'Drücke A/V Mute auf der Fernbedienung: Bild und Ton werden ausgeblendet, der Beamer bleibt an.', target: 'eb-remote-av-mute', advance: 'click', screen: 'projection', screenParams: PICTURE.sharp },
    { text: 'Die Leinwand ist schwarz. Drücke A/V Mute noch einmal, um das Bild zurückzuholen.', target: 'eb-remote-av-mute', advance: 'click', screen: 'projection', screenParams: PICTURE.black },
    { text: 'Freeze hält das aktuelle Bild an – am Laptop kannst du dann unbemerkt etwas vorbereiten. Drücke Freeze.', target: 'eb-remote-freeze', advance: 'click', screen: 'projection', screenParams: PICTURE.sharp },
    { text: 'Das Bild steht. Drücke Freeze erneut, um wieder das Live-Bild zu zeigen.', target: 'eb-remote-freeze', advance: 'click', screen: 'projection', screenParams: { ...PICTURE.sharp, freeze: true } }
  ]
};
