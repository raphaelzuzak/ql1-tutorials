/** vr-120hd/tutorials/index.js – Register der VR-120HD-Tutorials (Reihenfolge = Chips im Chat). */
import switchTutorial from './switch.js';
import stream from './stream.js';
import record from './record.js';
import audio from './audio.js';
import pinp from './pinp.js';
import scene from './scene.js';
import outputFade from './outputFade.js';

export const TUTORIALS = [switchTutorial, stream, record, audio, pinp, scene, outputFade];
