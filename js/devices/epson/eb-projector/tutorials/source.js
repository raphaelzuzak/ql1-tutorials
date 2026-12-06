/**
 * Tutorial Beamer: Quelle wählen.
 * Quellen: Epson-Bedienungsanleitungen der EB-Serie, „Auswählen einer
 * Bildquelle“ (Source Search am Gerät/Fernbedienung oder direkte
 * Quellentasten wie Computer, HDMI, USB auf der Fernbedienung).
 */
import { PICTURE } from '../screens.js';

export default {
  id: 'eb-source',
  title: 'Quelle wählen (HDMI, Computer …)',
  summary: 'Eingang direkt per Fernbedienung oder mit Source Search wählen.',
  params: {},
  steps: [
    { text: '„Kein Signal“ heißt: Der Beamer schaut auf einen Eingang, an dem nichts anliegt. Prüfe zuerst, ob der Laptop eingeschaltet ist und das Bild ausgibt (z. B. Windows: Win + P, Mac: Bildschirm duplizieren).', target: 'eb-screen', advance: 'next', screen: 'projection', screenParams: PICTURE.nosignal },
    { text: 'Direkt wählen: Drücke HDMI auf der Fernbedienung.', target: 'eb-remote-hdmi', advance: 'click' },
    { text: 'Alternativ: Source Search am Gerät springt zum nächsten Eingang mit Signal.', target: 'eb-body-source-search', advance: 'click', screen: 'projection', screenParams: PICTURE.search },
    { text: 'Das Bild der gewählten Quelle erscheint. Der Name des Eingangs wird kurz eingeblendet.', target: 'eb-screen', advance: 'next', screen: 'projection', screenParams: { ...PICTURE.sharp, message: 'HDMI' } }
  ]
};
