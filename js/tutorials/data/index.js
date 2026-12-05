/**
 * tutorials/data/index.js – Register aller Tutorials.
 * Neues Tutorial: Datei in diesem Ordner anlegen und hier eintragen.
 */
import automixer from './automixer.js';
import guitarEq from './guitarEq.js';
import guitarPitch from './guitarPitch.js';

export const TUTORIALS = [automixer, guitarEq, guitarPitch];

/** @param {string} id */
export const getTutorial = (id) => TUTORIALS.find((tutorial) => tutorial.id === id) ?? null;
