/**
 * dante-controller/tutorials/index.js – Register der Tutorials
 * (Reihenfolge = Reihenfolge der Chips im Chat).
 */
import route from './route.js';
import clock from './clock.js';
import sampleRate from './sampleRate.js';
import rename from './rename.js';
import preset from './preset.js';
import redSubscription from './redSubscription.js';
import deviceRename from './deviceRename.js';

export const TUTORIALS = [route, clock, sampleRate, rename, preset, redSubscription, deviceRename];
