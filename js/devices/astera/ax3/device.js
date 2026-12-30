/**
 * astera/ax3/device.js – Gerätemodul Astera AX3 LightDrop (id: astera-ax3).
 * Stabil für Verbindungen: id 'astera-ax3', dmxModes (id, label, channels), data-control-Präfix "astera-ax3-".
 */
import { applyZoomReserve } from '../zoomReserve.js';
import { createFixtureDevice } from '../../fixtures/deviceKit.js';
import { MODEL } from './config.js';
import { buildAx3Tutorials } from './tutorials.js';

const device = createFixtureDevice(MODEL, buildAx3Tutorials(MODEL));
const buildFixtureContent = device.build;
// Unten Platz für die Zoom-Leiste der App (siehe ../zoomReserve.js).
device.build = (content) => {
  const built = buildFixtureContent(content);
  applyZoomReserve(content);
  return built;
};
export default device;
