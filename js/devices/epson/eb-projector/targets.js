/**
 * eb-projector/targets.js – Highlight-Ziele des Beamers.
 * Schema wie js/tutorials/targets.js; alle Schlüssel beginnen mit "eb-".
 */
export const TARGETS = {
  // --- Gerät -------------------------------------------------------------------
  'eb-body-power': { control: 'eb-body-power', label: 'Power-Taste am Gerät' },
  'eb-body-source-search': { control: 'eb-body-source-search', label: 'Source Search am Gerät' },
  'eb-body-menu': { control: 'eb-body-menu', label: 'Menu am Gerät' },
  'eb-body-up': { control: 'eb-body-up', label: '▲ am Gerät (V-Keystone)' },
  'eb-body-down': { control: 'eb-body-down', label: '▼ am Gerät (V-Keystone)' },
  'eb-led-power': { control: 'eb-led-power', label: 'Anzeige POWER' },
  'eb-h-keystone': { control: 'eb-h-keystone', label: 'H-Keystone-Schieber' },
  'eb-focus-ring': { control: 'eb-focus-ring', label: 'Fokusring' },
  'eb-zoom-ring': { control: 'eb-zoom-ring', label: 'Zoomring' },
  'eb-hdmi-in': { control: 'eb-hdmi-in', label: 'Anschluss HDMI IN' },
  'eb-screen': { control: 'eb-screen', label: 'Leinwand' },

  // --- Fernbedienung -------------------------------------------------------------
  'eb-remote-power': { control: 'eb-remote-power', label: 'Power (Fernbedienung)' },
  'eb-remote-source-search': { control: 'eb-remote-source-search', label: 'Source Search (Fernbedienung)' },
  'eb-remote-hdmi': { control: 'eb-remote-hdmi', label: 'HDMI (Fernbedienung)' },
  'eb-remote-av-mute': { control: 'eb-remote-av-mute', label: 'A/V Mute (Fernbedienung)' },
  'eb-remote-freeze': { control: 'eb-remote-freeze', label: 'Freeze (Fernbedienung)' },
  'eb-remote-aspect': { control: 'eb-remote-aspect', label: 'Aspect (Fernbedienung)' }
};
