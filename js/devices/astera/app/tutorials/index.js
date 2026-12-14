/**
 * astera/app/tutorials/index.js – Register der Tutorials der Astera App
 * (Reihenfolge = Reihenfolge der Chips im Chat).
 */
import pair from './pair.js';
import dmx from './dmx.js';
import colour from './colour.js';
import group from './group.js';
import effect from './effect.js';
import brightness from './brightness.js';

export const TUTORIALS = [pair, dmx, colour, group, effect, brightness];
