/**
 * astera/ax9/config.js – Astera AX9 PowerPAR (id: astera-ax9).
 * Quelle: Astera AX9 Manual (Display, Bluetooth, Wireless DMX/CRMX). UNSICHER: Das Handbuch liegt nur
 * als mehrsprachiges Layout vor; Tasten und Menü sind hier wie beim AX5/AX10 (MENU, +, −, ENTER, POWER)
 * angenommen. Gehäuse nachgezeichnet.
 */
export const SPEC = {
  id: 'astera-ax9',
  label: 'AX9',
  short: 'AX9',
  name: 'Astera AX9 PowerPAR',
  unsureShort: 'Menü wie bei AX5/AX10 angenommen; Gehäuse nachgezeichnet.',
  unsure: [
    'Menü und Tastenbelegung vom AX5/AX10 übernommen (AX9-Handbuch nur als Mehrsprachen-Layout vorhanden).',
    'Gehäuse und Tasten sind schematisch nachgezeichnet.',
    'Profil-Liste = Profilnamen der Astera App.'
  ],
  overviewNote: 'Astera AX9 PowerPAR: Akku-PAR mit integriertem Display. Rechts siehst du das Bedienfeld vergrößert.',
  parts: [
    { x: 44, y: 40, width: 184, height: 28, radius: 8, role: 'body' },
    { x: 24, y: 66, width: 224, height: 260, radius: 40, role: 'head', control: 'body' },
    { shape: 'ellipse', x: 44, y: 88, width: 184, height: 184, role: 'lens', control: 'lens' },
    { x: 36, y: 350, width: 200, height: 64, radius: 10, role: 'marker', text: 'Display + Tasten', fontSize: 13 }
  ],
  explain: { body: { title: 'Gehäuse', text: 'Der AX9 PowerPAR ist ein kräftiger Akku-PAR. Das Display sitzt im Gehäuse, die Tasten daneben.' } }
};
