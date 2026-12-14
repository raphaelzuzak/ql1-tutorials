/**
 * v-8hd/targets.js – Highlight-Ziele des V-8HD (Schema wie js/tutorials/targets.js).
 * Alle Schlüssel beginnen mit "v8hd-". Anschlussziele für geräteübergreifende
 * Tutorials (js/devices/connections.js / Setups):
 *   v8hd-hdmi-out      HDMI OUTPUT {output} (ab Werk 1 = PROGRAM, 2 = PREVIEW, 3 = MULTI-VIEW)
 *   v8hd-hdmi-out-pgm  OUTPUT 1 (Programm-Ausgang ab Werk)
 *   v8hd-hdmi-out-mv   OUTPUT 3 (Multiview-Ausgang ab Werk)
 *   v8hd-hdmi-in       HDMI INPUT {input}
 *   v8hd-multiview     eingebauter Monitor (Multiview)
 */
export const TARGETS = {
  'v8hd-a': { control: 'v8hd-a-{input}', label: 'A/PGM-Taste {input}' },
  'v8hd-b': { control: 'v8hd-b-{input}', label: 'B/PST-Taste {input}' },
  'v8hd-cut': { control: 'v8hd-cut', label: 'CUT-Taste' },
  'v8hd-auto': { control: 'v8hd-auto', label: 'AUTO-Taste' },
  'v8hd-fader': { control: 'v8hd-fader', label: 'Video-Fader' },
  'v8hd-transition': { control: 'v8hd-transition', label: 'TRANSITION-Taste (MIX/WIPE)' },
  'v8hd-output-fade': { control: 'v8hd-output-fade', label: 'OUTPUT-FADE-Regler' },
  'v8hd-mode': { control: 'v8hd-mode', label: 'MODE-Taste' },
  'v8hd-src': { control: 'v8hd-src-{input}', label: 'Taste {input} (AUX / PinP SOURCE / MEMORY)' },
  'v8hd-memory-key': { control: 'v8hd-src-{memory}', label: 'MEMORY-Taste {memory}' },
  'v8hd-pinp-h': { control: 'v8hd-pinp{pinp}-h', label: 'PinP {pinp} POSITION H' },
  'v8hd-pinp-v': { control: 'v8hd-pinp{pinp}-v', label: 'PinP {pinp} POSITION V' },
  'v8hd-pinp-pvw': { control: 'v8hd-pinp{pinp}-pvw', label: 'PinP {pinp} PVW' },
  'v8hd-pinp-on': { control: 'v8hd-pinp{pinp}-on', label: 'PinP {pinp} ON' },
  'v8hd-dsk-level': { control: 'v8hd-dsk-level', label: 'DSK LEVEL' },
  'v8hd-dsk-gain': { control: 'v8hd-dsk-gain', label: 'DSK GAIN' },
  'v8hd-dsk-pvw': { control: 'v8hd-dsk-pvw', label: 'DSK PVW' },
  'v8hd-dsk-on': { control: 'v8hd-dsk-on', label: 'DSK ON' },
  'v8hd-menu': { control: 'v8hd-menu', label: 'MENU-Taste' },
  'v8hd-exit': { control: 'v8hd-exit', label: 'EXIT-Taste' },
  'v8hd-value': { control: 'v8hd-value', label: 'VALUE-Regler' },
  'v8hd-menu-video-output': { control: 'v8hd-menu-video-output', label: 'VIDEO OUTPUT (Menü)' },
  'v8hd-menu-output': { control: 'v8hd-menu-output-{output}', label: 'OUTPUT {output} (Menü)' },
  'v8hd-menu-assign': { control: 'v8hd-menu-assign', label: 'OUTPUT ASSIGN (Menü)' },
  'v8hd-menu-bus': { control: 'v8hd-menu-bus-{busId}', label: '{bus} (Menü)' },
  'v8hd-multiview': { control: 'v8hd-multiview', label: 'Monitor (Multiview)' },
  'v8hd-mv-pvw': { control: 'v8hd-mv-pvw', label: 'PVW im Multiview' },
  'v8hd-mv-pgm': { control: 'v8hd-mv-pgm', label: 'PGM im Multiview' },
  'v8hd-hdmi-out': { control: 'v8hd-hdmi-out-{output}', label: 'HDMI OUTPUT {output}' },
  'v8hd-hdmi-out-pgm': { control: 'v8hd-hdmi-out-1', label: 'HDMI OUTPUT 1 (PROGRAM)' },
  'v8hd-hdmi-out-mv': { control: 'v8hd-hdmi-out-3', label: 'HDMI OUTPUT 3 (MULTI-VIEW)' },
  'v8hd-hdmi-in': { control: 'v8hd-hdmi-in-{input}', label: 'HDMI INPUT {input}' }
};

/** Anschluss-IDs (data-control) für Setups / Verbindungs-Tutorials. */
export const CONNECTORS = {
  hdmiIn: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `v8hd-hdmi-in-${n}`),
  hdmiOut: { 1: 'v8hd-hdmi-out-1', 2: 'v8hd-hdmi-out-2', 3: 'v8hd-hdmi-out-3' },
  programOut: 'v8hd-hdmi-out-1',
  previewOut: 'v8hd-hdmi-out-2',
  multiviewOut: 'v8hd-hdmi-out-3',
  multiview: 'v8hd-multiview'
};
