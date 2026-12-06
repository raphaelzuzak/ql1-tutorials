/**
 * Tutorial Monitor: Screen kalibrieren (Eingang, Bildmodus, Helligkeit,
 * Kontrast, Farbtemperatur, Gamma) nach Augenmaß mit Testbild.
 * Grundlage: übliche Vorgehensweise in Monitor-Handbüchern und Normen
 * (Aufwärmzeit, Bildmodus „Benutzer“/sRGB/Rec.709, Weißpunkt D65 = 6500 K,
 * Gamma 2.2 für Büro/Web, 2.4 bzw. BT.1886 für Video im dunklen Raum;
 * Helligkeit über Schwarzfelder, Kontrast über Weißfelder einstellen).
 */
// UNSICHER: Generisches OSD – Menünamen und Reihenfolge sind repräsentativ.
const BASE = { pattern: 'calib' };

export default {
  id: 'mon-calibrate',
  title: 'Screen kalibrieren',
  summary: 'Eingang, Bildmodus, Helligkeit, Kontrast, Farbtemperatur und Gamma mit Testbild einstellen.',
  params: { source: 'HDMI 1' },
  steps: [
    { text: 'Vorher: Monitor ca. 30 Minuten warmlaufen lassen, Raumlicht so einstellen wie im Betrieb und ein Testbild mit Grau- und Farbfeldern anzeigen. Dann „Weiter“.', target: 'mon-screen', advance: 'next', screen: 'monitor', screenParams: { ...BASE } },
    { text: 'Prüfe zuerst den Eingang: Drücke INPUT.', target: 'mon-btn-input', advance: 'click' },
    { text: 'Wähle mit ▲/▼ den Eingang deiner Quelle (hier {source}) und drücke OK.', target: 'mon-btn-ok', advance: 'click', screen: 'monitor', screenParams: { ...BASE, osd: 'input', inputCursor: '{source}' } },
    { text: 'Öffne das Menü mit MENU.', target: 'mon-btn-menu', advance: 'click', screen: 'monitor', screenParams: { ...BASE, banner: '{source}' } },
    { text: 'Unter „Bild“ ist der Bildmodus markiert. Drücke OK, um ihn zu ändern.', target: 'mon-btn-ok', advance: 'click', screen: 'monitor', screenParams: { ...BASE, osd: 'menu', cat: 'picture', item: 'mode' } },
    { text: 'Wähle mit ▼ „Benutzer“ (alle Werte frei einstellbar; sRGB bzw. Rec.709 sind gute Startpunkte) und bestätige mit OK.', target: 'mon-btn-ok', advance: 'click', screen: 'monitor', screenParams: { ...BASE, osd: 'menu', cat: 'picture', item: 'mode', editing: true, mode: 'Benutzer' } },
    { text: 'Gehe mit ▼ zu „Helligkeit“ und drücke OK.', target: 'mon-btn-down', advance: 'click', screen: 'monitor', screenParams: { ...BASE, osd: 'menu', cat: 'picture', item: 'mode', mode: 'Benutzer' } },
    { text: 'Helligkeit zu hoch: Die Schwarzfelder 1–5 % sind grau statt dunkel. Stelle mit ▲/▼ so ein, dass das 1-%-Feld gerade verschwindet und 2–5 % noch zu unterscheiden sind. Dann OK.', target: 'mon-btn-down', advance: 'click', screen: 'monitor', screenParams: { ...BASE, osd: 'menu', cat: 'picture', item: 'brightness', editing: true, mode: 'Benutzer' } },
    { text: 'Gehe mit ▼ zu „Kontrast“, OK, und stelle ihn mit ▲/▼ so ein, dass die Weißfelder 95–99 % noch unterscheidbar sind (nicht alles reinweiß). Dann OK.', target: 'mon-btn-up', advance: 'click', screen: 'monitor', screenParams: { ...BASE, osd: 'menu', cat: 'picture', item: 'contrast', editing: true, mode: 'Benutzer', brightness: 50, contrast: 85 } },
    { text: 'Wechsle zur Kategorie „Farbe“: mit ▼ weiter nach unten, bis „Farbtemperatur“ markiert ist, dann OK.', target: 'mon-btn-down', advance: 'click', screen: 'monitor', screenParams: { ...BASE, osd: 'menu', cat: 'color', item: 'colorTemp', mode: 'Benutzer', brightness: 50, contrast: 50 } },
    { text: 'Das Bild ist bläulich (9300 K). Wähle 6500 K (Weißpunkt D65, Standard für Foto, Web und Video) und bestätige mit OK.', target: 'mon-btn-ok', advance: 'click', screen: 'monitor', screenParams: { ...BASE, osd: 'menu', cat: 'color', item: 'colorTemp', editing: true, mode: 'Benutzer', brightness: 50, contrast: 50, colorTemp: '6500 K' } },
    { text: 'Gehe mit ▼ zu „Gamma“, OK, und wähle 2.2 (Büro, Web). Für Video im dunklen Raum: 2.4 bzw. BT.1886. Dann OK.', target: 'mon-btn-down', advance: 'click', screen: 'monitor', screenParams: { ...BASE, osd: 'menu', cat: 'color', item: 'gamma', editing: true, mode: 'Benutzer', brightness: 50, contrast: 50, colorTemp: '6500 K', gamma: '2.2' } },
    { text: 'Schließe das Menü mit MENU. Die Werte werden gespeichert.', target: 'mon-btn-menu', advance: 'click', screen: 'monitor', screenParams: { ...BASE, osd: 'menu', cat: 'color', item: 'gamma', mode: 'Benutzer', brightness: 50, contrast: 50, colorTemp: '6500 K' } },
    { text: 'Fertig: Graustufen sauber getrennt, neutrales Weiß. Für exakte Farben (z. B. Farbkorrektur) mit einem Messgerät (Kolorimeter) und Kalibriersoftware nachmessen.', target: 'mon-screen', advance: 'next', screen: 'monitor', screenParams: { ...BASE, mode: 'Benutzer', brightness: 50, contrast: 50, colorTemp: '6500 K' } }
  ]
};
