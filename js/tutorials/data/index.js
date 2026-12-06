/**
 * tutorials/data/index.js – Register aller QL1-Tutorials.
 * Neues Tutorial: Datei in diesem Ordner anlegen und hier eintragen.
 * `featured: true` = erscheint in der Begrüßung als Chip (alle anderen über
 * "Welche Tutorials gibt es?" oder den Chat).
 */
import automixer from './automixer.js';
import automixerQuick from './automixerQuick.js';
import automixerParams from './automixerParams.js';
import gainHpf from './gainHpf.js';
import eqBasics from './eqBasics.js';
import sceneStore from './sceneStore.js';
import sceneRecall from './sceneRecall.js';
import dantePatch from './dantePatch.js';
import sendsOnFader from './sendsOnFader.js';
import dcaMute from './dcaMute.js';
import cueSolo from './cueSolo.js';
import usbSave from './usbSave.js';
import usbLoad from './usbLoad.js';
import toneWarmer from './toneWarmer.js';
import toneClarity from './toneClarity.js';
import tonePunch from './tonePunch.js';
import toneMud from './toneMud.js';
import guitarPitch from './guitarPitch.js';

export const TUTORIALS = [
  automixer, automixerQuick, automixerParams,
  gainHpf, eqBasics,
  sceneStore, sceneRecall,
  dantePatch,
  sendsOnFader, dcaMute, cueSolo,
  usbSave, usbLoad,
  toneWarmer, toneClarity, tonePunch, toneMud, guitarPitch
];

/** @param {string} id */
export const getTutorial = (id) => TUTORIALS.find((tutorial) => tutorial.id === id) ?? null;
