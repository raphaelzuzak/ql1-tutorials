/**
 * astera/titan-tube/device.js – Gerätemodul Astera FP1 Titan Tube (id: astera-titan-tube).
 * Stabil für Verbindungen: id 'astera-titan-tube', dmxModes (id, label, channels), data-control-Präfix "astera-titan-tube-".
 */
import { applyZoomReserve } from '../zoomReserve.js';
import { createFixtureDevice } from '../../fixtures/deviceKit.js';
import { asteraMenuModel } from '../fixture/config.js';
import { buildAsteraTutorials } from '../fixture/tutorials.js';
import { SPEC } from './config.js';

const MODEL = asteraMenuModel(SPEC);
const device = createFixtureDevice(MODEL, buildAsteraTutorials(MODEL));
const buildFixtureContent = device.build;
// Unten Platz für die Zoom-Leiste der App (siehe ../zoomReserve.js).
device.build = (content) => {
  const built = buildFixtureContent(content);
  applyZoomReserve(content);
  return built;
};
export default device;
