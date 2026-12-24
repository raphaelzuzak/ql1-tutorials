/**
 * l-acoustics/la4x/targets.js – Highlight-Ziele (Schema: js/tutorials/targets.js).
 * Schlüssel = data-control-ID (Präfix "la4x-").
 */
const t = (control, label, highlight) => ({ control, label, ...(highlight ? { highlight } : {}) });

export const TARGETS = {
  'la4x-power': t('la4x-power', 'POWER-Taste'),
  'la4x-display': t('la4x-display', 'LCD-Display'),
  'la4x-encoder': t('la4x-encoder', 'Encoder (drücken/drehen)'),
  'la4x-enc-left': t('la4x-enc-left', 'Encoder nach links drehen'),
  'la4x-enc-right': t('la4x-enc-right', 'Encoder nach rechts drehen'),
  'la4x-esc': t('la4x-esc', 'ESC-Taste'),
  'la4x-ok': t('la4x-ok', 'OK-Taste'),
  'la4x-out-1': t('la4x-out-1', 'OUT1-Taste'),
  'la4x-out-2': t('la4x-out-2', 'OUT2-Taste'),
  'la4x-out-3': t('la4x-out-3', 'OUT3-Taste'),
  'la4x-out-4': t('la4x-out-4', 'OUT4-Taste'),
  'la4x-out-n': t('la4x-out-{out}', 'OUT{out}-Taste'),
  'la4x-status-led': t('la4x-status-led', 'STATUS-LED'),
  'la4x-lnet-led': t('la4x-lnet-led', 'L-NET-LED'),
  'la4x-meter-1': t('la4x-meter-1', 'LED-Meter OUT1'),
  'la4x-meter-2': t('la4x-meter-2', 'LED-Meter OUT2'),
  'la4x-meter-3': t('la4x-meter-3', 'LED-Meter OUT3'),
  'la4x-meter-4': t('la4x-meter-4', 'LED-Meter OUT4')
};
