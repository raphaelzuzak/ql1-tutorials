/**
 * logic-pro/tutorials/index.js – Register der Tutorials (Reihenfolge = Chips im Chat).
 */
import createTrack from './createTrack.js';
import insertPlugin from './insertPlugin.js';
import busRouting from './busRouting.js';

export const TUTORIALS = [createTrack, insertPlugin, busRouting];
