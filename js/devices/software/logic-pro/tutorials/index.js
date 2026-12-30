/**
 * logic-pro/tutorials/index.js – Register der Tutorials (Reihenfolge = Chips im Chat).
 */
import createTrack from './createTrack.js';
import record from './record.js';
import insertPlugin from './insertPlugin.js';
import busRouting from './busRouting.js';
import automation from './automation.js';

export const TUTORIALS = [createTrack, record, insertPlugin, busRouting, automation];
