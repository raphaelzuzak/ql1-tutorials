/**
 * Tutorial Monitor: Auflösung und Skalierung.
 * Grundlage: übliche Bedienung (Signalinformation im Menü, Skalierung
 * Vollbild/Seitenverhältnis/1:1 Pixel, Overscan aus für Computer-Signale;
 * native Auflösung wird am Zuspieler eingestellt).
 */
export default {
  id: 'mon-scaling',
  title: 'Auflösung & Skalierung einstellen',
  summary: 'Native Auflösung prüfen, Skalierung wählen und Overscan ausschalten.',
  params: {},
  steps: [
    { text: 'Die Auflösung stellst du am Zuspieler ein (Laptop: Anzeigeeinstellungen) – am besten die native Auflösung des Monitors. Öffne jetzt MENU, um das Signal zu prüfen.', target: 'mon-btn-menu', advance: 'click', screen: 'monitor', screenParams: {} },
    { text: 'Gehe mit ▼ zur Kategorie „Anzeige“. Oben steht das aktuelle Signal (z. B. 1920 × 1080 @ 60 Hz). Markiere „Skalierung“ und drücke OK.', target: 'mon-btn-ok', advance: 'click', screen: 'monitor', screenParams: { osd: 'menu', cat: 'display', item: 'scaling' } },
    { text: 'Wähle: „Vollbild“ füllt den Schirm, „Seitenverhältnis“ verzerrt nicht (ggf. schwarze Ränder), „1:1 Pixel“ zeigt jedes Pixel unskaliert. Für Präsentationen meist „Seitenverhältnis“. Bestätige mit OK.', target: 'mon-btn-ok', advance: 'click', screen: 'monitor', screenParams: { osd: 'menu', cat: 'display', item: 'scaling', editing: true, scaling: 'Seitenverhältnis' } },
    { text: 'Gehe mit ▼ zu „Overscan“: Steht er auf „Ein“, wird der Bildrand abgeschnitten. Drücke OK, wähle „Aus“ und bestätige mit OK.', target: 'mon-btn-down', advance: 'click', screen: 'monitor', screenParams: { osd: 'menu', cat: 'display', item: 'overscan', editing: true, scaling: 'Seitenverhältnis', overscan: 'Aus' } },
    { text: 'Schließe das Menü mit MENU.', target: 'mon-btn-menu', advance: 'click', screen: 'monitor', screenParams: { osd: 'menu', cat: 'display', item: 'overscan', scaling: 'Seitenverhältnis', overscan: 'Aus' } },
    { text: 'Fertig: Das ganze Bild ist sichtbar und unverzerrt.', target: 'mon-screen', advance: 'next', screen: 'monitor', screenParams: { scaling: 'Seitenverhältnis', overscan: 'Aus' } }
  ]
};
