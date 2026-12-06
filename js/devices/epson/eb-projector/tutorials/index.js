/**
 * eb-projector/tutorials/index.js – Register der Beamer-Tutorials
 * (Reihenfolge = Reihenfolge der Chips im Chat).
 */
import setup from './setup.js';
import source from './source.js';
import avMute from './avMute.js';
import aspect from './aspect.js';
import powerOff from './powerOff.js';

export const TUTORIALS = [setup, source, avMute, aspect, powerOff];
