/**
 * astera/models.js – Gemeinsame Modellnamen der Astera-Geräte.
 *
 * Klein gehaltene, gemeinsame Konstanten für die Astera-App (js/devices/astera/app/)
 * und die Astera-Leuchten (Hardware-Module). Hier stehen nur Namen und
 * Kurzbezeichnungen, keine Maße. Neue Modelle werden nur hier ergänzt.
 *
 * Quellen (Modellnamen): Astera-Markenliste https://astera-led.com/intellectual-property/ ,
 * QLab-Lichtbibliothek https://qlab.app/docs/v5/lighting/light-library/ (FP1 Titan Tube).
 */
export const ASTERA_MANUFACTURER = 'Astera LED Technology';

/**
 * @type {Record<string, { id: string, short: string, name: string, family: 'ax'|'tube' }>}
 */
export const ASTERA_MODELS = {
  ax3: { id: 'ax3', short: 'AX3', name: 'AX3 LightDrop', family: 'ax' },
  ax5: { id: 'ax5', short: 'AX5', name: 'AX5 TriplePAR', family: 'ax' },
  ax9: { id: 'ax9', short: 'AX9', name: 'AX9 PowerPAR', family: 'ax' },
  ax10: { id: 'ax10', short: 'AX10', name: 'AX10 SpotMax', family: 'ax' },
  titan: { id: 'titan', short: 'Titan', name: 'FP1 Titan Tube', family: 'tube' }
};
