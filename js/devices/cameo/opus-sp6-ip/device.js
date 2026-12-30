/**
 * cameo/opus-sp6-ip/device.js – Gerätemodul „Cameo 600“ (OPUS SP6 IP, id: cameo-600).
 * Modellwahl von Raphael bestätigt; UNSICHER: Menü, siehe config.js. Stabil für Verbindungen: id 'cameo-600',
 * dmxModes (id, label, channels) und data-control-IDs mit Präfix "cameo-600-".
 */
import { createFixtureDevice } from '../../fixtures/deviceKit.js';
import { buildCameoTutorials } from '../moving-head/tutorials.js';
import { MODEL } from './config.js';
import { applyCameoLayout, applyPortraitLayout } from '../moving-head/layout.js';
import { PORTRAIT } from '../moving-head/config.js';

applyCameoLayout();

const device = createFixtureDevice(MODEL, buildCameoTutorials(MODEL));

/** Optionale Hochformat-Fläche (siehe PORTRAIT in moving-head/config.js). */
device.portrait = { design: PORTRAIT.design, apply: applyPortraitLayout };

export default device;
