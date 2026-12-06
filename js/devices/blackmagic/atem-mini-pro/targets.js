/**
 * atem-mini-pro/targets.js – Highlight-Ziele der Videoregie.
 * Schema wie js/tutorials/targets.js ({ control, label }); alle Schlüssel
 * beginnen mit "atem-". Ein `view` fehlt absichtlich (nur eine Ansicht).
 */
export const TARGETS = {
  // --- Eingänge und Übergänge --------------------------------------------------
  'atem-input': { control: 'atem-input-{input}', label: 'Eingangstaste {input}' },
  'atem-cut': { control: 'atem-cut', label: 'CUT-Taste' },
  'atem-auto': { control: 'atem-auto', label: 'AUTO-Taste' },
  'atem-ftb': { control: 'atem-ftb', label: 'FTB-Taste (Fade to Black)' },
  'atem-effect': { control: 'atem-effect-{effect}', label: 'EFFECT-Taste {effectLabel}' },
  'atem-duration': { control: 'atem-duration-{durationId}', label: 'DURATION {duration} s' },

  // --- Aufnahme / Stream / Ausgang -----------------------------------------------
  'atem-disk': { control: 'atem-disk-1', label: 'DISK 1' },
  'atem-rec': { control: 'atem-record-rec', label: 'REC-Taste' },
  'atem-rec-stop': { control: 'atem-record-stop', label: 'STOP-Taste (RECORD)' },
  'atem-stream-onair': { control: 'atem-stream-onair', label: 'ON AIR-Taste (STREAM)' },
  'atem-out-mv': { control: 'atem-out-mv', label: 'VIDEO OUT M/V (Multiview)' },

  // --- Audio -------------------------------------------------------------------
  'atem-audio-mic-on': { control: 'atem-audio-{mic}-on', label: '{micLabel} ON' },
  'atem-audio-mic-up': { control: 'atem-audio-{mic}-up', label: '{micLabel} Pegel ▲' },
  'atem-audio-input-afv': { control: 'atem-audio-in{input}-afv', label: 'AFV von Eingang {input}' },

  // --- Multiview ---------------------------------------------------------------
  'atem-mv-preview': { control: 'atem-mv-preview', label: 'PREVIEW im Multiview' },
  'atem-mv-program': { control: 'atem-mv-program', label: 'PROGRAM im Multiview' },
  'atem-mv-disk': { control: 'atem-mv-disk', label: 'Disk-/Aufnahmeanzeige im Multiview' },
  'atem-mv-audio': { control: 'atem-mv-audio', label: 'Audio-Anzeige im Multiview' },

  // --- ATEM Software Control ---------------------------------------------------
  'atem-sw-program-preview': { control: 'atem-sw-program-preview', label: 'Program Preview (ATEM Software Control)' }
};
