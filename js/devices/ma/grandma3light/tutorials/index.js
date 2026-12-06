/**
 * grandma3light/tutorials/index.js – Register der grandMA3-light-Tutorials
 * (Reihenfolge = Reihenfolge der Chips im Chat).
 */
import patch from './patch.js';
import storeCue from './storeCue.js';
import goCue from './goCue.js';

export const TUTORIALS = [patch, storeCue, goCue];
