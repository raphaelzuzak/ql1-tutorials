/**
 * tutorials/crossDevice/index.js – Register der geräteübergreifenden Tutorials.
 *
 * Ein Tutorial pro Datei in ./tutorials/ (Baukasten: ./segments.js). Welches
 * Tutorial zu welchem Setup gehört, steht in js/devices/connections.js
 * (tutorials: [...]). Ablauf in der Setup-Ansicht: ./runner.js.
 */
import showTransfer from './tutorials/showTransfer.js';
import patchCompare from './tutorials/patchCompare.js';
import maPatchCompare from './tutorials/maPatchCompare.js';
import { ATEM_BEAMER_TUTORIALS } from './tutorials/atemBeamer.js';
import { V8HD_MONITOR_TUTORIALS } from './tutorials/v8hdMonitor.js';
import dantePatchRio from './tutorials/dantePatchRio.js';
import clockMaster from './tutorials/clockMaster.js';
import atemMonitor from './tutorials/atemMonitor.js';
import { FIXTURE_LINK_TUTORIALS } from './tutorials/fixtureLinks.js';

export const CROSS_DEVICE_TUTORIALS = [
  showTransfer,
  patchCompare,
  maPatchCompare,
  ...ATEM_BEAMER_TUTORIALS,
  ...V8HD_MONITOR_TUTORIALS,
  dantePatchRio,
  clockMaster,
  atemMonitor,
  ...FIXTURE_LINK_TUTORIALS
];

export const getCrossTutorial = (id) => CROSS_DEVICE_TUTORIALS.find((tutorial) => tutorial.id === id) ?? null;

/** Geräte, auf denen ein Tutorial spielt (aus den Schritten). */
export const tutorialDevices = (tutorial) => [...new Set(tutorial.steps.map((step) => step.device).filter(Boolean))];

/** Tutorials eines Setups: eingetragene plus alle, deren Geräte vollständig in der Ansicht liegen. */
export function tutorialsForSetup(connection, devices) {
  const listed = connection?.tutorials ?? [];
  return CROSS_DEVICE_TUTORIALS.filter((tutorial) => listed.includes(tutorial.id)
    || (tutorialDevices(tutorial).length > 0 && tutorialDevices(tutorial).every((id) => devices.includes(id))));
}

/** Konsistenzprüfung: Schritte mit Ziel brauchen ein Gerät. */
export function validateCrossTutorials() {
  const problems = [];
  CROSS_DEVICE_TUTORIALS.forEach((tutorial) => {
    tutorial.steps.forEach((step, index) => {
      if (step.target && !step.device) problems.push('Tutorial ' + tutorial.id + ', Schritt ' + (index + 1) + ': Ziel ohne device');
      if (!step.device && !step.accessory) problems.push('Tutorial ' + tutorial.id + ', Schritt ' + (index + 1) + ': weder device noch accessory');
    });
  });
  return problems;
}
