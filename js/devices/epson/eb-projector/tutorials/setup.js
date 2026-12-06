/**
 * Tutorial Beamer: einrichten (einschalten, Quelle, Trapezkorrektur, Zoom, Fokus).
 * Quellen: Epson-Bedienungsanleitungen der EB-Serie, „Projizieren von Bildern“
 * (Einschalten, Anzeige blinkt grün beim Aufwärmen, Source Search),
 * „Anpassen des Bildes“ (Korrektur der Bildform mit den Keystone-Tasten bzw.
 * dem H-Keystone-Regler, Größe mit dem Zoomring, Schärfe mit dem Fokusring).
 */
import { PICTURE } from '../screens.js';

export default {
  id: 'eb-setup',
  title: 'Beamer einrichten',
  summary: 'Einschalten, Quelle suchen, Trapez korrigieren, Bildgröße und Schärfe einstellen.',
  params: {},
  steps: [
    { text: 'Vorher: Beamer gerade vor die Leinwand stellen, HDMI-Kabel vom Laptop und Netzkabel anschließen, Objektivdeckel abnehmen. Dann „Weiter“.', advance: 'next', screen: 'projection', screenParams: PICTURE.off },
    { text: 'Drücke die Power-Taste am Gerät (oder ⏻ auf der Fernbedienung).', target: 'eb-body-power', advance: 'click' },
    { text: 'Die POWER-Anzeige blinkt grün: Der Beamer wärmt auf (beim echten Gerät etwa 30 Sekunden). Sie leuchtet dauerhaft, sobald er bereit ist.', target: 'eb-led-power', advance: 'next', screen: 'projection', screenParams: PICTURE.warmup },
    { text: 'Kommt kein Bild: Drücke Source Search. Der Beamer sucht den Eingang mit Signal (hier HDMI).', target: 'eb-remote-source-search', advance: 'click', screen: 'projection', screenParams: PICTURE.nosignal },
    { text: 'Das Bild ist da, aber trapezförmig, zu klein und unscharf. Wir korrigieren es Schritt für Schritt.', target: 'eb-screen', advance: 'next', screen: 'projection', screenParams: PICTURE.raw },
    { text: 'Oben breiter als unten? Drücke ▲ bzw. ▼ am Gerät (vertikale Trapezkorrektur), bis die Seitenkanten senkrecht stehen.', target: 'eb-body-down', advance: 'click' },
    { text: 'Links und rechts unterschiedlich hoch? Schiebe den H-Keystone-Regler, bis oben und unten waagerecht sind.', target: 'eb-h-keystone', advance: 'click', screen: 'projection', screenParams: PICTURE.vFixed },
    { text: 'Dreh am Zoomring, bis das Bild die Leinwand ausfüllt. Reicht der Zoom nicht, Beamer näher oder weiter weg stellen.', target: 'eb-zoom-ring', advance: 'click', screen: 'projection', screenParams: PICTURE.hFixed },
    { text: 'Dreh am Fokusring, bis Schrift und Linien scharf sind.', target: 'eb-focus-ring', advance: 'click', screen: 'projection', screenParams: PICTURE.zoomed },
    { text: 'Fertig: gerades, scharfes Bild in voller Größe. Tipp: Möglichst wenig Trapezkorrektur nutzen – Beamer lieber gerade ausrichten, das ergibt die beste Bildqualität.', target: 'eb-screen', advance: 'next', screen: 'projection', screenParams: PICTURE.sharp }
  ]
};
