/**
 * astera/ax3/device.js – Gerätemodul Astera AX3 LightDrop (id: astera-ax3).
 * Stabil für Verbindungen: id 'astera-ax3', dmxModes (id, label, channels), data-control-Präfix "astera-ax3-".
 */
import { createFixtureDevice } from '../../fixtures/deviceKit.js';
import { MODEL } from './config.js';
import { buildAx3Tutorials } from './tutorials.js';

export default createFixtureDevice(MODEL, buildAx3Tutorials(MODEL));
