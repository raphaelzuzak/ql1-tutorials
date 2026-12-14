/**
 * astera/ax5/config.js – Astera AX5 TriplePAR (id: astera-ax5).
 * Quelle: Astera Technical Reference Manual AX5 TriplePAR (Control panel, Status screen,
 * Main menu options, DMX Settings, Static color). UNSICHER: Gehäuseform und Tastenform nachgezeichnet;
 * Profil-Auswahl entspricht den Namen der Astera App.
 */
export const SPEC = {
  id: 'astera-ax5',
  label: 'AX5',
  short: 'AX5',
  name: 'Astera AX5 TriplePAR',
  unsureShort: 'Menü nach Handbuch, Gehäuse und Profil-Liste nachgezeichnet.',
  unsure: [
    'Gehäuse und Tasten sind schematisch nachgezeichnet (nicht maßstäblich).',
    'Profil-Liste = Profilnamen der Astera App; die echten Tabellen stehen auf astera-led.com.',
    'Die Helligkeit lässt sich am Gerät nur indirekt über RUNTIME begrenzen; Dimmer kommt über DMX/App.'
  ],
  overviewNote: 'Astera AX5 TriplePAR: Akku-PAR mit Display und fünf Tasten (POWER, MENU, +, −, ENTER) an der Rückseite. Rechts siehst du das Bedienfeld vergrößert.',
  parts: [
    { x: 56, y: 40, width: 160, height: 28, radius: 8, role: 'body' },
    { x: 36, y: 66, width: 200, height: 250, radius: 36, role: 'head', control: 'body' },
    { shape: 'ellipse', x: 56, y: 90, width: 160, height: 160, role: 'lens', control: 'lens' },
    { x: 36, y: 350, width: 200, height: 64, radius: 10, role: 'marker', text: 'Display + Tasten (Rückseite)', fontSize: 13 }
  ],
  explain: { body: { title: 'Gehäuse', text: 'Der AX5 TriplePAR ist ein Akku-Scheinwerfer. Display und Tasten sitzen an der Rückseite.' } }
};
