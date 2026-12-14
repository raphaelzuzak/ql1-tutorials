/**
 * vr-120hd/targets.js – Highlight-Ziele des VR-120HD. Anschlussziele für Setups:
 * vr120-hdmi-out ({output}), vr120-hdmi-in ({input}), vr120-usb-stream, vr120-direct-stream.
 */
export const TARGETS = {
  'vr120-xpt': { control: 'vr120-xpt-{input}', label: 'VIDEO-SWITCHER-Taste {input}' },
  'vr120-scene-key': { control: 'vr120-xpt-{scene}', label: 'Taste {scene} (SCENE MEMORY)' },
  'vr120-cut': { control: 'vr120-cut', label: 'CUT-Taste' },
  'vr120-auto': { control: 'vr120-auto', label: 'AUTO-Taste' },
  'vr120-trans': { control: 'vr120-trans-{effectId}', label: 'TRANSITION {effectLabel}' },
  'vr120-rec': { control: 'vr120-rec', label: 'REC-Taste' },
  'vr120-output-fade': { control: 'vr120-output-fade', label: 'OUTPUT-FADE-Taste' },
  'vr120-gain': { control: 'vr120-gain-{channel}', label: 'GAIN Kanal {channel}' },
  'vr120-fader': { control: 'vr120-fader-{channel}', label: 'Fader Kanal {channel}' },
  'vr120-solo': { control: 'vr120-ch-{channel}-solo', label: 'SOLO Kanal {channel}' },
  'vr120-mute': { control: 'vr120-ch-{channel}-mute', label: 'MUTE Kanal {channel}' },
  'vr120-ch-setup': { control: 'vr120-ch-{channel}-setup', label: 'SETUP Kanal {channel}' },
  'vr120-main-fader': { control: 'vr120-main-fader', label: 'MAIN-Fader' },
  'vr120-pinp-setup': { control: 'vr120-pinp{pinp}-setup', label: 'PinP & KEY {pinp} SETUP' },
  'vr120-pinp-pvw': { control: 'vr120-pinp{pinp}-pvw', label: 'PinP & KEY {pinp} PVW' },
  'vr120-pinp-pgm': { control: 'vr120-pinp{pinp}-pgm', label: 'PinP & KEY {pinp} PGM' },
  'vr120-mode-scene': { control: 'vr120-mode-scene', label: 'MODE SCENE MEMORY' },
  'vr120-exit': { control: 'vr120-exit', label: 'EXIT-Taste' },
  'vr120-touch-streaming': { control: 'vr120-touch-streaming', label: 'STREAMING / RECORDING (Touchscreen)' },
  'vr120-touch-platform': { control: 'vr120-touch-platform-{platformId}', label: '{platform} (Touchscreen)' },
  'vr120-touch-onair': { control: 'vr120-touch-onair', label: '<ON AIR> (Touchscreen)' },
  'vr120-touch-pinp-source': { control: 'vr120-touch-pinp-source-{input}', label: 'Quelle {input} (Touchscreen)' },
  'vr120-touchscreen': { control: 'vr120-touchscreen', label: 'Touchscreen' },
  'vr120-mv-pvw': { control: 'vr120-mv-pvw', label: 'PVW im Touchscreen' },
  'vr120-mv-pgm': { control: 'vr120-mv-pgm', label: 'PGM im Touchscreen' },
  'vr120-hdmi-out': { control: 'vr120-hdmi-out-{output}', label: 'HDMI OUT {output}' },
  'vr120-hdmi-in': { control: 'vr120-hdmi-in-{input}', label: 'HDMI IN {input}' },
  'vr120-usb-stream': { control: 'vr120-usb-stream', label: 'USB STREAM' },
  'vr120-direct-stream': { control: 'vr120-direct-stream', label: 'DIRECT STREAM (LAN)' },
  'vr120-usb-host': { control: 'vr120-usb-host', label: 'USB-Anschluss (Speicher)' }
};

export const CONNECTORS = {
  hdmiIn: [1, 2, 3, 4, 5, 6].map((n) => `vr120-hdmi-in-${n}`),
  sdiIn: [1, 2, 3, 4, 5, 6].map((n) => `vr120-sdi-in-${n}`),
  hdmiOut: { 1: 'vr120-hdmi-out-1', 2: 'vr120-hdmi-out-2', 3: 'vr120-hdmi-out-3' },
  programOut: 'vr120-hdmi-out-1',
  usbStream: 'vr120-usb-stream',
  directStream: 'vr120-direct-stream',
  multiview: 'vr120-touchscreen'
};
