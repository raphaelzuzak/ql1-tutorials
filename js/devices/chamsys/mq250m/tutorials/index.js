/**
 * mq250m/tutorials/index.js – Register der MQ250M-Tutorials
 * (Reihenfolge = Reihenfolge der Chips im Chat).
 */
import recordCue from './recordCue.js';
import goCue from './goCue.js';
import patch from './patch.js';

export const TUTORIALS = [recordCue, goCue, patch];
