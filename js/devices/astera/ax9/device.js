/**
 * astera/ax9/device.js – Gerätemodul Astera AX9 PowerPAR (id: astera-ax9).
 * Stabil für Verbindungen: id 'astera-ax9', dmxModes (id, label, channels), data-control-Präfix "astera-ax9-".
 */
import { createFixtureDevice } from '../../fixtures/deviceKit.js';
import { asteraMenuModel } from '../fixture/config.js';
import { buildAsteraTutorials } from '../fixture/tutorials.js';
import { SPEC } from './config.js';

const MODEL = asteraMenuModel(SPEC);
export default createFixtureDevice(MODEL, buildAsteraTutorials(MODEL));
