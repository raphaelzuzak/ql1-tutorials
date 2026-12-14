/** v-1hd/tutorials/index.js – Register der V-1HD-Tutorials (Reihenfolge = Chips im Chat). */
import abFader from './abFader.js';
import transformer from './transformer.js';
import effects from './effects.js';
import audio from './audio.js';
import memory from './memory.js';
import outputFade from './outputFade.js';
import previewOut from './previewOut.js';

export const TUTORIALS = [abFader, transformer, effects, audio, memory, outputFade, previewOut];
