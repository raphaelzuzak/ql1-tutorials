/**
 * dante-controller/state.js – Demo-Zustand des Dante-Netzes (Simulation) und
 * der Oberfläche (Reiter, auf-/zugeklappte Geräte, Device View).
 *
 * Abos werden über Geräte-IDs gespeichert; Umbenennen ändert nur die Anzeige.
 * // UNSICHER: Dante Controller zieht Abos beim Umbenennen über das Programm
 * // automatisch nach; bei Geräten, die gerade offline sind, nicht immer.
 * Status eines Abos: unterschiedliche Abtastraten → Fehler (rotes ✕), kurz nach
 * dem Anlegen → „wird verbunden“ (gelb), sonst verbunden (grün ✓).
 */
import {
  DEVICES, DEVICE_DEFAULTS, DEFAULT_SUBSCRIPTIONS, CLOCK, CROSSPOINT, EVENT_LOG, CHANNEL_DIGITS, TABS, ROUTING, DEVICE_VIEW
} from './config.js';

export const pad = (number) => String(number).padStart(CHANNEL_DIGITS, '0');
const rxKey = (device, channel) => `${device}:${channel}`;

function defaultDevices() {
  return Object.fromEntries(DEVICES.map((device) => [device.id, {
    ...device,
    ...DEVICE_DEFAULTS,
    preferredLeader: device.id === CLOCK.defaultPreferred,
    txLabels: Array.from({ length: device.tx }, (_, index) => pad(index + 1)),
    rxLabels: Array.from({ length: device.rx }, (_, index) => pad(index + 1))
  }]));
}

function defaultSubscriptions() {
  return Object.fromEntries(DEFAULT_SUBSCRIPTIONS.map(([rxDevice, rxChannel, txDevice, txChannel]) => [
    rxKey(rxDevice, rxChannel), { txDevice, txChannel }
  ]));
}

function defaultUi() {
  return {
    tab: TABS.defaultKey,
    expandedRx: { ...ROUTING.expandedRx },
    expandedTx: { ...ROUTING.expandedTx },
    filterVisible: true,
    filterText: '',
    deviceView: { open: false, device: DEVICES[0].id, tab: DEVICE_VIEW.defaultTab },
    /** Offene Auswahlliste im Device View: 'device' | 'samplerate' | 'latency' | null */
    dropdown: null
  };
}

export function createDanteState() {
  const listeners = new Set();
  const state = {
    devices: defaultDevices(),
    subscriptions: defaultSubscriptions(),
    pending: new Set(),
    ui: defaultUi(),
    events: [],
    savedPreset: null
  };
  const timers = new Map();
  const emit = () => listeners.forEach((listener) => listener(state));

  function log(text, level = 'info') {
    state.events.unshift({ text, level, time: new Date().toLocaleTimeString('de-CH') });
    state.events.length = Math.min(state.events.length, EVENT_LOG.maxEntries);
  }

  /** Clock-Leader: Gerät mit „Preferred Leader“, sonst das erste Gerät. */
  function leader() {
    const list = Object.values(state.devices);
    return (list.find((device) => device.preferredLeader) ?? list[0]).id;
  }

  /** Gelockt, wenn die Abtastrate der des Leaders entspricht. */
  const isLocked = (id) => state.devices[id].sampleRate === state.devices[leader()].sampleRate;

  function status(rxDevice, rxChannel) {
    const sub = state.subscriptions[rxKey(rxDevice, rxChannel)];
    if (!sub) return 'none';
    if (state.pending.has(rxKey(rxDevice, rxChannel))) return 'pending';
    const rx = state.devices[rxDevice];
    const tx = state.devices[sub.txDevice];
    if (!rx || !tx || rx.sampleRate !== tx.sampleRate) return 'error';
    return 'ok';
  }

  /** Status einer Kreuzung (nur wenn genau dieser Sender abonniert ist). */
  function crosspoint(rxDevice, rxChannel, txDevice, txChannel) {
    const sub = state.subscriptions[rxKey(rxDevice, rxChannel)];
    if (!sub || sub.txDevice !== txDevice || sub.txChannel !== txChannel) return 'none';
    return status(rxDevice, rxChannel);
  }

  /** Zusammenfassung mehrerer Kreuzungen (zugeklappte Geräte): Fehler > wird verbunden > ok > keine. */
  function summary(list) {
    const order = ['error', 'pending', 'warn', 'ok'];
    return order.find((value) => list.includes(value)) ?? 'none';
  }

  function subscriptionOf(rxDevice, rxChannel) {
    return state.subscriptions[rxKey(rxDevice, rxChannel)] ?? null;
  }

  function subscribe(rxDevice, rxChannel, txDevice, txChannel, { animate = true } = {}) {
    const key = rxKey(rxDevice, rxChannel);
    state.subscriptions[key] = { txDevice, txChannel };
    const tx = state.devices[txDevice];
    log(`Abo angelegt: ${state.devices[rxDevice].name} ${pad(rxChannel)} ← ${tx.txLabels[txChannel - 1]}@${tx.name}`);
    clearTimeout(timers.get(key));
    if (animate) {
      state.pending.add(key);
      timers.set(key, setTimeout(() => { state.pending.delete(key); emit(); }, CROSSPOINT.pendingMs));
    } else {
      state.pending.delete(key);
    }
  }

  function unsubscribe(rxDevice, rxChannel) {
    const key = rxKey(rxDevice, rxChannel);
    if (!state.subscriptions[key]) return;
    delete state.subscriptions[key];
    state.pending.delete(key);
    log(`Abo entfernt: ${state.devices[rxDevice].name} ${pad(rxChannel)}`);
  }

  const actions = {
    /** Klick auf eine Kreuzung: Abo an/aus (wie im Routing-Raster). */
    toggle(rxDevice, rxChannel, txDevice, txChannel) {
      if (crosspoint(rxDevice, rxChannel, txDevice, txChannel) !== 'none') unsubscribe(rxDevice, rxChannel);
      else subscribe(rxDevice, rxChannel, txDevice, txChannel);
      emit();
    },
    /** Idempotent (Tutorial-Schritte). */
    ensureSubscription(rxDevice, rxChannel, txDevice, txChannel, on = true) {
      const active = crosspoint(rxDevice, rxChannel, txDevice, txChannel) !== 'none';
      if (on && !active) subscribe(rxDevice, rxChannel, txDevice, txChannel, { animate: false });
      if (!on && subscriptionOf(rxDevice, rxChannel)) unsubscribe(rxDevice, rxChannel);
      emit();
    },
    setTab(key) { if (state.ui.tab !== key) { state.ui.tab = key; emit(); } },
    setExpanded(side, device, open) {
      const map = side === 'rx' ? state.ui.expandedRx : state.ui.expandedTx;
      if (map[device] === open) return;
      map[device] = open;
      emit();
    },
    toggleExpanded(side, device) {
      const map = side === 'rx' ? state.ui.expandedRx : state.ui.expandedTx;
      actions.setExpanded(side, device, !map[device]);
    },
    toggleFilter() { state.ui.filterVisible = !state.ui.filterVisible; emit(); },
    setFilterText(text) { state.ui.filterText = text; emit(); },
    openDeviceView(device = state.ui.deviceView.device, tab = state.ui.deviceView.tab) {
      state.ui.deviceView = { open: true, device, tab };
      emit();
    },
    closeDeviceView() { state.ui.deviceView.open = false; state.ui.dropdown = null; emit(); },
    setDeviceViewTab(tab) { state.ui.deviceView.tab = tab; state.ui.dropdown = null; emit(); },
    setDeviceViewDevice(device) { state.ui.deviceView.device = device; state.ui.dropdown = null; emit(); },
    setDropdown(name) { if (state.ui.dropdown !== name) { state.ui.dropdown = name; emit(); } },
    setSampleRate(id, rate) {
      if (state.devices[id].sampleRate === rate) return;
      state.devices[id].sampleRate = rate;
      log(`${state.devices[id].name}: Sample Rate ${rate} Hz`, isLocked(id) ? 'info' : 'error');
      emit();
    },
    setLatency(id, ms) {
      if (state.devices[id].latencyMs === ms) return;
      state.devices[id].latencyMs = ms;
      log(`${state.devices[id].name}: Latency ${ms} ms`);
      emit();
    },
    renameDevice(id, name) {
      const clean = String(name).trim();
      if (!clean || clean === state.devices[id].name) return;
      log(`Gerät umbenannt: ${state.devices[id].name} → ${clean}`);
      state.devices[id].name = clean;
      emit();
    },
    renameTxChannel(id, channel, label) {
      const clean = String(label).trim();
      if (!clean || state.devices[id].txLabels[channel - 1] === clean) return;
      state.devices[id].txLabels[channel - 1] = clean;
      log(`${state.devices[id].name}: Sendekanal ${pad(channel)} heißt jetzt „${clean}“`);
      emit();
    },
    setPreferredLeader(id, on) {
      if (state.devices[id].preferredLeader === on) return;
      state.devices[id].preferredLeader = on;
      log(`${state.devices[id].name}: Preferred Leader ${on ? 'an' : 'aus'}`);
      emit();
    },
    savePreset(file) {
      state.savedPreset = { file, subscriptions: structuredClone(state.subscriptions), devices: structuredClone(state.devices) };
      log(`Preset gespeichert: ${file}`);
      emit();
    },
    loadPreset() {
      if (!state.savedPreset) return false;
      state.subscriptions = structuredClone(state.savedPreset.subscriptions);
      state.devices = structuredClone(state.savedPreset.devices);
      state.pending.clear();
      log(`Preset angewendet: ${state.savedPreset.file}`);
      emit();
      return true;
    },
    /** Demo-Zustand ab Werk (Namen, Abos, Einstellungen, Oberfläche). */
    reset() {
      timers.forEach((timer) => clearTimeout(timer));
      state.devices = defaultDevices();
      state.subscriptions = defaultSubscriptions();
      state.pending.clear();
      state.ui = defaultUi();
      emit();
    },
    refresh() { log('Netzwerk aktualisiert'); emit(); }
  };

  return {
    get: () => state,
    actions,
    status,
    crosspoint,
    summary,
    subscriptionOf,
    leader,
    isLocked,
    errorCount: () => Object.keys(state.subscriptions).filter((key) => {
      const [device, channel] = key.split(':');
      return status(device, Number(channel)) === 'error';
    }).length,
    onChange(listener) { listeners.add(listener); return () => listeners.delete(listener); }
  };
}
