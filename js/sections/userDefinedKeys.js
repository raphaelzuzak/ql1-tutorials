/** userDefinedKeys.js – USER DEFINED KEYS [1]–[12] (Handbuch S. 14). */
import { USER_DEFINED_KEYS } from '../config.js';
import { createKeyGrid } from './keyGrid.js';

export function createUserDefinedKeys() {
  return createKeyGrid(USER_DEFINED_KEYS, { controlPrefix: 'user-defined-key', variant: 'user' });
}
