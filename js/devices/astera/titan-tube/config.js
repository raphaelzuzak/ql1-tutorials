/**
 * astera/titan-tube/config.js – Astera FP1 Titan Tube (id: astera-titan-tube).
 * Quelle: Astera Technical Reference Manual FP1 Titan Tube (Control panel mit Tasten Color Palette und
 * Brightness, Kap. 7.13 Static Color, 7.14 DMX Settings mit PIXELS/DMX PROFILE, 7.23 Color Palette HSI,
 * 7.24 Brightness). UNSICHER: Tastenform (Keyfoil) nachgezeichnet; Profil-Liste = Namen der Astera App;
 * Kanalzahl = Profilkanäle × Pixel (+ Strobe).
 */
export const SPEC = {
  id: 'astera-titan-tube',
  titan: true,
  label: 'Titan Tube',
  short: 'Titan Tube',
  name: 'Astera FP1 Titan Tube',
  unsureShort: 'Menü/Palette nach Handbuch, Tastenfolie nachgezeichnet.',
  unsure: [
    'Tastenfolie (POWER, MENU, +, −, ENTER, PALETTE, BRIGHTNESS) ist schematisch nachgezeichnet.',
    'Profil-Liste = Profilnamen der Astera App; Kanalzahl = Profilkanäle × Pixel (1/4/8/16).',
    'Die Seite „Color Gel“ der Palette-Taste ist nicht abgebildet.'
  ],
  overviewNote: 'Astera FP1 Titan Tube: Leuchtstab mit 16 Pixeln, Display und Keyfoil am Ende. Rechts siehst du das Bedienfeld vergrößert.',
  defaults: { pixels: '16' },
  parts: [
    { x: 96, y: 14, width: 80, height: 410, radius: 40, role: 'body', control: 'body' },
    { x: 106, y: 24, width: 60, height: 390, radius: 30, role: 'lens', control: 'lens' },
    { x: 36, y: 436, width: 200, height: 52, radius: 10, role: 'marker', text: 'Display + Tasten (Ende)', fontSize: 13 }
  ],
  explain: { body: { title: 'Titan Tube', text: 'Leuchtstab mit 16 einzeln steuerbaren Pixeln. Über die PowerBox läuft Strom und DMX; Display und Tasten sitzen am Ende.' } }
};
