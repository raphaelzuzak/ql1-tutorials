/**
 * quickq20/tutorials/index.js – Register der QuickQ-20-Tutorials
 * (Reihenfolge = Reihenfolge der Chips im Chat).
 */
import recordCue from './recordCue.js';
import goCue from './goCue.js';
import patch from './patch.js';
import palette from './palette.js';
import playback from './playback.js';
import group from './group.js';
import intensity from './intensity.js';
import saveShow from './saveShow.js';

export const TUTORIALS = [recordCue, goCue, patch, palette, playback, group, intensity, saveShow];
