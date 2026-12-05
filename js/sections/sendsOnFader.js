/** sendsOnFader.js – SENDS ON FADER section: MIX/MATRIX [1]–[16] (Handbuch S. 12). */
import { SENDS_ON_FADER } from '../config.js';
import { createKeyGrid } from './keyGrid.js';

export function createSendsOnFader() {
  return createKeyGrid(SENDS_ON_FADER, { controlPrefix: 'sends-on-fader', variant: 'sel' });
}
