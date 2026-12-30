/**
 * cameo/auro-spot-300/device.js – Gerätemodul „Cameo 300“ (AURO SPOT 300, id: cameo-300).
 * Modellwahl von Raphael bestätigt; UNSICHER: Menüdetails, siehe config.js. Stabil für Verbindungen: id 'cameo-300',
 * dmxModes (id, label, channels) und data-control-IDs mit Präfix "cameo-300-".
 */
import { createFixtureDevice } from '../../fixtures/deviceKit.js';
import { buildCameoTutorials } from '../moving-head/tutorials.js';
import { MODEL } from './config.js';
import { applyCameoLayout } from '../moving-head/layout.js';

applyCameoLayout();

export default createFixtureDevice(MODEL, buildCameoTutorials(MODEL));
