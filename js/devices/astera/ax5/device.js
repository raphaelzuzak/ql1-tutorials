/**
 * astera/ax5/device.js – Gerätemodul Astera AX5 TriplePAR (id: astera-ax5).
 * Stabil für Verbindungen: id 'astera-ax5', dmxModes (id, label, channels), data-control-Präfix "astera-ax5-".
 */
import { createFixtureDevice } from '../../fixtures/deviceKit.js';
import { asteraMenuModel } from '../fixture/config.js';
import { buildAsteraTutorials } from '../fixture/tutorials.js';
import { SPEC } from './config.js';

const MODEL = asteraMenuModel(SPEC);
export default createFixtureDevice(MODEL, buildAsteraTutorials(MODEL));
