/**
 * stagemix/model.js – Datenmodell der StageMix-Ansicht.
 *
 * Kanäle, die es auf der Konsole gibt (CH1–CH16 auf den Fadern, ST und MONO
 * auf Master A/B), werden direkt aus dem gemeinsamen Zustand (js/state.js)
 * gelesen und geschrieben: Fader und ON sind damit zwischen Vorderseite und
 * StageMix gespiegelt. Alle übrigen Kanäle (CH17–32, ST IN, MIX, MATRIX,
 * Monitor) leben nur in diesem Modell.
 */
import { BANKS, CHANNELS_PER_BANK, MASTER_CHANNELS, DEMO } from './config.js';
import { STRIPS } from '../config.js';

/** StageMix-ID → ID im gemeinsamen Zustand. */
function sharedIdFor(id) {
  const match = /^CH(\d+)$/.exec(id);
  if (match && Number(match[1]) <= STRIPS.channelCount) return match[1];
  if (id === 'ST') return STRIPS.masterLabels[0];
  if (id === 'MONO') return STRIPS.masterLabels[1];
  return null;
}

/** Erzeugt die Kanal-IDs einer Bank. */
export function bankChannelIds(bank) {
  if (bank.master) return MASTER_CHANNELS.map((channel) => channel.id);
  return Array.from({ length: CHANNELS_PER_BANK }, (_, i) => `${bank.prefix}${bank.first + i}`);
}

/**
 * @param {ReturnType<import('../state.js').createState>} shared
 */
export function createStageMixModel(shared) {
  const local = new Map();
  const listeners = new Set();
  const notify = () => listeners.forEach((listener) => listener());

  BANKS.forEach((bank) => {
    bankChannelIds(bank).forEach((id, index) => {
      if (sharedIdFor(id)) return;
      const master = MASTER_CHANNELS.find((channel) => channel.id === id);
      local.set(id, {
        id,
        name: master?.name ?? DEMO.names[id] ?? id,
        color: DEMO.colors[index % DEMO.colors.length],
        on: true,
        cue: false,
        faderDb: DEMO.defaultDb
      });
    });
  });

  shared.subscribe(notify);

  return {
    /** Liefert eine Momentaufnahme des Kanals (gemeinsam oder lokal). */
    get(id) {
      const sharedId = sharedIdFor(id);
      if (sharedId) {
        const channel = shared.channel(sharedId);
        return { id, name: channel.name, color: channel.color, on: channel.on, cue: channel.cue, faderDb: channel.faderDb, mirrored: true };
      }
      return { ...local.get(id), mirrored: false };
    },
    update(id, patch) {
      const sharedId = sharedIdFor(id);
      if (sharedId) {
        shared.updateChannel(sharedId, patch); // löst notify über subscribe aus
        return;
      }
      Object.assign(local.get(id), patch);
      notify();
    },
    clearCues() {
      local.forEach((channel) => { channel.cue = false; });
      shared.get().channels.forEach((channel) => { if (channel.cue) shared.updateChannel(channel.id, { cue: false }); });
      notify();
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    }
  };
}
