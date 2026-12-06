/**
 * Tutorial Beamer: Seitenverhältnis ändern.
 * Quelle: Epson-Bedienungsanleitungen der EB-Serie, „Seitenverhältnis des
 * Bildes“ (Taste Aspect auf der Fernbedienung schaltet die verfügbaren
 * Einstellungen durch; verfügbare Modi hängen vom Eingangssignal ab).
 */
// UNSICHER: Bezeichnungen der Modi (Auto, Normal, 16:9, Voll, Zoom) je Modell verschieden.
import { PICTURE } from '../screens.js';

export default {
  id: 'eb-aspect',
  title: 'Seitenverhältnis ändern',
  summary: 'Mit Aspect zwischen Auto, Normal (4:3), 16:9, Voll und Zoom wechseln.',
  params: {},
  steps: [
    { text: 'Das Bild ist seitlich gestaucht (4:3-Darstellung eines Breitbilds). Drücke Aspect auf der Fernbedienung.', target: 'eb-remote-aspect', advance: 'click', screen: 'projection', screenParams: { ...PICTURE.sharp, aspect: 'Normal', menu: 'aspect' } },
    { text: 'Jeder Druck auf Aspect wählt den nächsten Modus. Für Laptops und HD-Video passt meistens „Auto“ oder „16:9“.', target: 'eb-remote-aspect', advance: 'click', screen: 'projection', screenParams: { ...PICTURE.sharp, aspect: '16:9', menu: 'aspect' } },
    { text: 'Fertig: Das Bild füllt die Leinwand ohne Verzerrung.', target: 'eb-screen', advance: 'next', screen: 'projection', screenParams: { ...PICTURE.sharp, aspect: '16:9' } }
  ]
};
