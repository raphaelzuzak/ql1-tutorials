/**
 * atem-mini-pro/tutorials/index.js – Register der ATEM-Tutorials
 * (Reihenfolge = Reihenfolge der Chips im Chat).
 */
import previewCut from './previewCut.js';
import autoTransition from './autoTransition.js';
import record from './record.js';
import audio from './audio.js';

export const TUTORIALS = [previewCut, autoTransition, record, audio];
