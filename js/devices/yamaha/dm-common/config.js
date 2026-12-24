/**
 * yamaha/dm-common/config.js – Gemeinsame Konstanten der Yamaha-DM-Serie (DM7 & DM3).
 * Alle Maße und Farben liegen zentral in den jeweiligen config.js-Dateien.
 */

export const DM_STYLESHEET = 'css/yamaha-dm.css';

export const DM_TIMING = {
  clickFlashMs: 180
};

export const DM_EQ_BANDS = [
  { id: 'low', label: 'LOW', defaultFreq: 100, minFreq: 20, maxFreq: 400, defaultGain: 0, defaultQ: 0.7 },
  { id: 'lomid', label: 'LO-MID', defaultFreq: 350, minFreq: 80, maxFreq: 2500, defaultGain: 0, defaultQ: 1.4 },
  { id: 'himid', label: 'HI-MID', defaultFreq: 2400, minFreq: 500, maxFreq: 10000, defaultGain: 0, defaultQ: 1.6 },
  { id: 'high', label: 'HIGH', defaultFreq: 8000, minFreq: 2000, maxFreq: 20000, defaultGain: 0, defaultQ: 0.7 }
];

export const DM_FADER_MARKS = ['+10', '+5', '0', '-5', '-10', '-20', '-40', '-∞'];

export const DM_CHANNEL_COLORS = {
  drums: '#f59e0b',
  bass: '#a855f7',
  guitar: '#ef4444',
  vocals: '#00b4ff',
  keys: '#22c55e',
  speech: '#38bdf8',
  fx: '#ec4899',
  master: '#e2e8f0'
};
