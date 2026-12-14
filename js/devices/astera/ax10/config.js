/**
 * astera/ax10/config.js – Astera AX10 SpotMax (id: astera-ax10).
 * Quelle: Astera Technical Reference Manual AX10 SpotMax (Control panel, Status screen, Main menu,
 * DMX Settings). UNSICHER: Gehäuse (Spot-Tubus) und Tasten nachgezeichnet; Profil-Liste = Namen der Astera App.
 */
export const SPEC = {
  id: 'astera-ax10',
  label: 'AX10',
  short: 'AX10',
  name: 'Astera AX10 SpotMax',
  unsureShort: 'Menü nach Handbuch, Gehäuse und Profil-Liste nachgezeichnet.',
  unsure: [
    'Gehäuse (Spot-Tubus) und Tasten sind schematisch nachgezeichnet.',
    'Profil-Liste = Profilnamen der Astera App; die echten Tabellen stehen auf astera-led.com.'
  ],
  overviewNote: 'Astera AX10 SpotMax: Akku-Spot mit Display und fünf Tasten. Rechts siehst du das Bedienfeld vergrößert.',
  parts: [
    { x: 14, y: 140, width: 26, height: 150, radius: 10, role: 'body' },
    { x: 232, y: 140, width: 26, height: 150, radius: 10, role: 'body' },
    { x: 56, y: 40, width: 160, height: 290, radius: 46, role: 'head', control: 'body' },
    { shape: 'ellipse', x: 66, y: 52, width: 140, height: 140, role: 'lens', control: 'lens' },
    { x: 36, y: 350, width: 200, height: 64, radius: 10, role: 'marker', text: 'Display + Tasten', fontSize: 13 }
  ],
  explain: { body: { title: 'Gehäuse', text: 'Der AX10 SpotMax ist ein Akku-Spot mit Zoom-Optik. Display und Tasten sitzen am Gehäuse.' } }
};
