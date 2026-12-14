/**
 * v-1hd/targets.js – Highlight-Ziele des V-1HD (Schema wie js/tutorials/targets.js).
 * Anschlussziele für Setups: v1hd-hdmi-out (Programm), v1hd-preview-out
 * (Multiview), v1hd-hdmi-in ({input}).
 */
export const TARGETS = {
  'v1hd-a': { control: 'v1hd-a-{input}', label: 'A-{input}' },
  'v1hd-b': { control: 'v1hd-b-{input}', label: 'B-{input}' },
  'v1hd-fader': { control: 'v1hd-fader', label: 'A/B-Fader' },
  'v1hd-effect-type': { control: 'v1hd-{effectId}', label: '{effectLabel}-Taste' },
  'v1hd-trans-a': { control: 'v1hd-trans-a', label: 'TRANSFORMER ▲' },
  'v1hd-trans-b': { control: 'v1hd-trans-b', label: 'TRANSFORMER ▼' },
  'v1hd-output-fade': { control: 'v1hd-output-fade', label: 'OUTPUT-FADE-Regler' },
  'v1hd-effects-on': { control: 'v1hd-effects-{bus}-on', label: 'EFFECTS {busLabel} [ON]' },
  'v1hd-effects-knob': { control: 'v1hd-effects-{bus}', label: 'EFFECTS-{busLabel}-Regler' },
  'v1hd-memory': { control: 'v1hd-memory', label: 'MEMORY-Taste' },
  'v1hd-memory-key': { control: 'v1hd-{memoryRow}-{memoryKey}', label: 'Taste {memoryLabel} (Speicher {memory})' },
  'v1hd-audio': { control: 'v1hd-audio', label: 'AUDIO-Taste' },
  'v1hd-bpm': { control: 'v1hd-bpm', label: '(TAP) BPM-Taste' },
  'v1hd-menu-preview-out': { control: 'v1hd-menu-setup-preview-out', label: 'PREVIEW OUT (Menü)' },
  'v1hd-menu-pvwout': { control: 'v1hd-menu-pvwout-{viewId}', label: '{view} (Menü)' },
  'v1hd-multiview': { control: 'v1hd-multiview', label: 'PREVIEW-Monitor (Multiview)' },
  'v1hd-mv-in': { control: 'v1hd-mv-in-{input}', label: 'Eingang {input} im Multiview' },
  'v1hd-mv-pgm': { control: 'v1hd-mv-pgm', label: 'Programmbild (OUTPUT-Monitor)' },
  'v1hd-hdmi-out': { control: 'v1hd-hdmi-out', label: 'HDMI OUTPUT' },
  'v1hd-preview-out': { control: 'v1hd-preview-out', label: 'PREVIEW-Ausgang' },
  'v1hd-hdmi-in': { control: 'v1hd-hdmi-in-{input}', label: 'HDMI INPUT {input}' }
};

export const CONNECTORS = {
  hdmiIn: [1, 2, 3, 4].map((n) => `v1hd-hdmi-in-${n}`),
  programOut: 'v1hd-hdmi-out',
  multiviewOut: 'v1hd-preview-out',
  multiview: 'v1hd-multiview'
};
