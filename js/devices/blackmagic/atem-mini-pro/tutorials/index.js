/**
 * atem-mini-pro/tutorials/index.js – Register der ATEM-Tutorials
 * (Reihenfolge = Reihenfolge der Chips im Chat).
 */
import previewCut from './previewCut.js';
import autoTransition from './autoTransition.js';
import record from './record.js';
import audio from './audio.js';
import pip from './pip.js';
import ftb from './ftb.js';
import key from './key.js';
import output from './output.js';
import micLevel from './micLevel.js';
import stream from './stream.js';

export const TUTORIALS = [previewCut, autoTransition, pip, key, ftb, record, stream, output, audio, micLevel];
