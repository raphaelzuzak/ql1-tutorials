/**
 * astera/ax10/device.js – Gerätemodul Astera AX10 SpotMax (id: astera-ax10).
 * Stabil für Verbindungen: id 'astera-ax10', dmxModes (id, label, channels), data-control-Präfix "astera-ax10-".
 */
import { createFixtureDevice } from '../../fixtures/deviceKit.js';
import { asteraMenuModel } from '../fixture/config.js';
import { buildAsteraTutorials } from '../fixture/tutorials.js';
import { SPEC } from './config.js';

const MODEL = asteraMenuModel(SPEC);
export default createFixtureDevice(MODEL, buildAsteraTutorials(MODEL));
