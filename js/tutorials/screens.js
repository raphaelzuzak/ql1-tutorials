/**
 * tutorials/screens.js – Fenster, die im Hauptbereich des Touchscreens
 * erscheinen können (VIRTUAL RACK, RACK MOUNTER, CH SELECT, …).
 *
 * Ein Tutorial-Schritt nennt nur die Fenster-ID (step.screen); das Fenster
 * wird von screenWindows.js in die Fensterebene des Touchscreens gesetzt.
 * Jedes klickbare Feld hat eine data-control-ID, auf die targets.js verweist.
 *
 * Quelle der Abläufe: QL Owner's Manual, Quick Guide S. 37–40
 * ("Using GEQ", "Using Automixer", "Applying effects",
 * "Setting up INSERT or DIRECT OUT").
 */
// UNSICHER: Die Fenster sind schematisch. Echte Screenshots der QL-Fenster
// lagen nicht in ausreichender Auflösung vor; Anordnung, Beschriftung und
// Anzahl der Felder sind nur so weit nachgebildet, wie es das Handbuch belegt.

/** Gemeinsame Größen der Fensterinhalte. */
export const SCREEN_LAYOUT = {
  /** Anzahl GEQ-Racks im VIRTUAL RACK (Handbuch Blockschaltbild: GEQ RACK1–8). */
  geqRackCount: 8,
  /** Ein 8ch-Automixer belegt GEQ RACK 1–4 (Blockschaltbild: "Automixer 8ch RACK1-4"). */
  automixer8chRackSpan: 4,
  /** Anzahl Effekt-Racks (Handbuch: bis zu acht Effekte gleichzeitig). */
  effectRackCount: 8,
  /** Kanäle eines 8ch-Automixers. */
  automixerChannels: 8,
  /** Kanäle, die im CH-SELECT-Fenster gezeigt werden (QL1-Oberfläche). */
  chSelectChannels: 16,
  /** Spalten im CH-SELECT-Fenster. */
  chSelectColumns: 4,
  /** Zeilen der Szenenliste (inkl. 000). */
  sceneRows: 7,
  /** Spalten der Effekttypen-Liste. */
  effectTypeColumns: 3
};

/** Effekttypen-Auswahl (Auszug). HQ.PITCH ist im Handbuch genannt (Library-Hinweis: "HQ.Pitch" nur in Rack 1, 3, 5, 7). */
// UNSICHER: Nur ein Auszug der Effekttypen; Reihenfolge nicht wie am Gerät.
const EFFECT_TYPES = [
  { id: 'rev-hall', label: 'REV-X HALL' },
  { id: 'rev-plate', label: 'REV-X PLATE' },
  { id: 'mono-delay', label: 'MONO DELAY' },
  { id: 'chorus', label: 'CHORUS' },
  { id: 'flange', label: 'FLANGE' },
  { id: 'hq-pitch', label: 'HQ.PITCH' },
  { id: 'dual-pitch', label: 'DUAL PITCH' },
  { id: 'comp276', label: 'COMP276' },
  { id: 'freeze', label: 'FREEZE' }
];

/** Rack-Mounter-Auswahl im GEQ-Reiter (Handbuch S. 38, Schritt 4). */
// UNSICHER: 31BandGEQ/Flex15GEQ/8ch/16ch Automixer laut Blockschaltbild;
// Aussehen der Auswahltasten angenommen.
const GEQ_MOUNTER_TYPES = [
  { id: 'geq31', label: '31BandGEQ' },
  { id: 'flex15', label: 'Flex15GEQ' },
  { id: 'automixer-8ch', label: '8ch Automixer' },
  { id: 'automixer-16ch', label: '16ch Automixer' },
  { id: 'blank', label: 'BLANK' }
];

const button = (control, label, extra = '') => `<button type="button" class="tut-sw__btn ${extra}" data-control="${control}">${label}</button>`;
const tabs = (active) => `<div class="tut-sw__tabs">${[['geq', 'GEQ'], ['effect', 'EFFECT'], ['premium', 'PREMIUM']]
  .map(([id, label]) => button(`screen-rack-tab-${id}`, label, id === active ? 'is-active' : '')).join('')}</div>`;
const range = (count) => Array.from({ length: count }, (_, index) => index + 1);

function geqRack({ automixer }) {
  const containers = [];
  if (automixer) {
    containers.push(`<div class="tut-sw__rack is-mounted" data-control="screen-rack-container-1" style="grid-column: span ${SCREEN_LAYOUT.automixer8chRackSpan}">
      <span class="tut-sw__rack-name">Automixer 8ch</span><span class="tut-sw__rack-sub">RACK 1–${SCREEN_LAYOUT.automixer8chRackSpan}</span>
      ${button('screen-rack-input-patch-1', 'INPUT PATCH')}</div>`);
  }
  const first = automixer ? SCREEN_LAYOUT.automixer8chRackSpan + 1 : 1;
  for (let rack = first; rack <= SCREEN_LAYOUT.geqRackCount; rack++) {
    containers.push(`<div class="tut-sw__rack" data-control="screen-rack-container-${rack}">
      <span class="tut-sw__rack-name">GEQ ${rack}</span><span class="tut-sw__rack-sub">EMPTY</span>
      ${button(`screen-rack-mount-${rack}`, 'MOUNT')}${button(`screen-rack-input-patch-${rack}`, 'INPUT PATCH')}</div>`);
  }
  return `${tabs('geq')}<div class="tut-sw__racks" style="grid-template-columns: repeat(${SCREEN_LAYOUT.geqRackCount}, 1fr)">${containers.join('')}</div>`;
}

function effectRack() {
  const containers = range(SCREEN_LAYOUT.effectRackCount).map((rack) => `<div class="tut-sw__rack ${rack === 1 ? 'is-mounted' : ''}" data-control="screen-fx-container-${rack}">
      <span class="tut-sw__rack-name">FX ${rack}</span><span class="tut-sw__rack-sub">${rack === 1 ? 'REV-X HALL' : '—'}</span></div>`);
  return `${tabs('effect')}<div class="tut-sw__racks" style="grid-template-columns: repeat(${SCREEN_LAYOUT.effectRackCount}, 1fr)">${containers.join('')}</div>`;
}

function effectEdit({ type = 'REV-X HALL', pitch = false } = {}) {
  const params = pitch
    ? `<div class="tut-sw__param" data-control="screen-fx-param-pitch"><span>PITCH</span><b>-12</b></div><div class="tut-sw__param"><span>FINE</span><b>0</b></div><div class="tut-sw__param"><span>DELAY</span><b>0.0 ms</b></div><div class="tut-sw__param"><span>MIX</span><b>100%</b></div>`
    : '<div class="tut-sw__param"><span>REV TIME</span><b>2.6 s</b></div><div class="tut-sw__param"><span>HPF</span><b>THRU</b></div><div class="tut-sw__param"><span>MIX</span><b>100%</b></div>';
  return `<div class="tut-sw__row">${button('screen-fx-type', `TYPE: ${type}`, 'is-wide')}<span class="tut-sw__hint">FX 1</span></div>
    <div class="tut-sw__params">${params}</div>`;
}

function effectTypes() {
  return `<div class="tut-sw__grid is-large" style="grid-template-columns: repeat(${SCREEN_LAYOUT.effectTypeColumns}, 1fr)">${EFFECT_TYPES
    .map((type) => button(`screen-fx-type-${type.id}`, type.label)).join('')}</div>`;
}

function rackMounter() {
  return `<div class="tut-sw__grid is-large" style="grid-template-columns: repeat(${GEQ_MOUNTER_TYPES.length}, 1fr)">${GEQ_MOUNTER_TYPES
    .map((type) => button(`screen-mounter-${type.id}`, type.label)).join('')}</div>
    <div class="tut-sw__footer">${button('screen-mounter-cancel', 'CANCEL')}${button('screen-mounter-ok', 'OK', 'is-primary')}</div>`;
}

function chSelect() {
  const sources = ['CH', 'ST IN', 'MIX', 'MATRIX', 'STEREO']
    .map((label) => button(`screen-chselect-source-${label.toLowerCase().replace(/\s+/g, '-')}`, label)).join('');
  const channels = range(SCREEN_LAYOUT.chSelectChannels).map((ch) => button(`screen-chselect-ch-${ch}`, `CH ${ch}`)).join('');
  return `<div class="tut-sw__split">
      <div class="tut-sw__column">${sources}</div>
      <div class="tut-sw__grid" style="grid-template-columns: repeat(${SCREEN_LAYOUT.chSelectColumns}, 1fr)">${channels}</div>
    </div>
    <div class="tut-sw__footer">${button('screen-chselect-close', 'CLOSE', 'is-primary')}</div>`;
}

function insert1ch({ channel }) {
  // UNSICHER: Handbuch S. 38 Schritt 10: "INSERT field farthest to the right
  // for the post fader" – hier als Feld "AUTOMIXER (POST FADER)" dargestellt.
  return `<div class="tut-sw__row"><span class="tut-sw__hint">CH ${channel}</span></div>
    <div class="tut-sw__inserts">
      <div class="tut-sw__insert"><span>INSERT 1</span>${button('screen-insert-ins1', 'OUT/IN: ---')}${button('screen-insert-ins1-on', 'ON')}</div>
      <div class="tut-sw__insert"><span>INSERT 2</span>${button('screen-insert-ins2', 'OUT/IN: ---')}</div>
      <div class="tut-sw__insert"><span>DIRECT OUT</span>${button('screen-insert-direct-out', 'PATCH: ---')}</div>
      <div class="tut-sw__insert"><span>AUTOMIXER</span>${button('screen-insert-automixer', 'POST FADER')}</div>
    </div>`;
}

function automixerEdit() {
  // UNSICHER: Bedienelemente des Dugan-Automixers nach allgemeiner Dugan-Logik
  // (Kanalmodus AUTO/MANUAL/MUTE, Gruppe a/b/c, WEIGHT, OVERRIDE, Anzeige
  // "Automix Gain"); Anordnung und Beschriftung am QL1 nicht belegt.
  const strips = range(SCREEN_LAYOUT.automixerChannels).map((ch) => `<div class="tut-sw__am-ch">
      <span>CH ${ch}</span>
      ${button(`screen-automixer-mode-${ch}`, 'AUTO', 'is-active')}
      <span class="tut-sw__am-level" data-control="screen-automixer-gain-${ch}"></span>
      <span class="tut-sw__knob" data-control="screen-automixer-weight-${ch}" aria-label="WEIGHT ${ch}"></span><span class="tut-sw__hint">WEIGHT</span>
      ${button(`screen-automixer-group-${ch}`, 'GRP a')}
      ${button(`screen-automixer-override-${ch}`, 'OVERRIDE')}</div>`).join('');
  return `<div class="tut-sw__row">${button('screen-automixer-active', 'AUTOMIXER ON', 'is-primary')}<span class="tut-sw__hint">Dugan 8ch · Pegelbalken = Automix Gain</span></div>
    <div class="tut-sw__am" data-control="screen-automixer-levels" style="grid-template-columns: repeat(${SCREEN_LAYOUT.automixerChannels}, 1fr)">${strips}</div>`;
}

/**
 * Grafik der EQ-Kurve im HPF/EQ-Fenster (eigenes 100x30-Raster, Mitte = 0 dB).
 * Schematisch: Shelf-Bänder für LOW/HIGH, Glocken für die Mitten.
 */
const EQ_CURVE = {
  width: 100, height: 30, centerY: 15, pxPerDb: 1.2, samples: 50,
  /** Mittelpunkt (x) und Breite der Bänder im Raster. */
  bands: { low: { x: 15, width: 8 }, lmid: { x: 38, width: 9 }, hmid: { x: 62, width: 9 }, high: { x: 85, width: 8 } }
};
const EQ_BANDS = [['high', 'HIGH'], ['hmid', 'HIGH-MID'], ['lmid', 'LOW-MID'], ['low', 'LOW']];
/** Startwerte (Frequenz) der Bänder für die Anzeige. */
const EQ_DEFAULT_FREQ = { low: '125 Hz', lmid: '1.0 kHz', hmid: '4.0 kHz', high: '10 kHz' };

function eqCurvePath(gains) {
  const { width, centerY, pxPerDb, samples, bands } = EQ_CURVE;
  const shelf = (x, band, rising) => 1 / (1 + Math.exp((rising ? band.x - x : x - band.x) / (band.width / 2)));
  const bell = (x, band) => Math.exp(-(((x - band.x) / band.width) ** 2));
  const points = [];
  for (let i = 0; i <= samples; i++) {
    const x = (i / samples) * width;
    const db = (gains.low ?? 0) * shelf(x, bands.low, false)
      + (gains.lmid ?? 0) * bell(x, bands.lmid)
      + (gains.hmid ?? 0) * bell(x, bands.hmid)
      + (gains.high ?? 0) * shelf(x, bands.high, true);
    points.push(`${x.toFixed(1)} ${(centerY - db * pxPerDb).toFixed(2)}`);
  }
  return `M${points.join(' L')}`;
}

function eqWindow({ low = 0, lmid = 0, hmid = 0, high = 0, band = '', on = true, freqs = {} } = {}) {
  // UNSICHER: Vereinfachtes HPF/EQ-1ch-Fenster (Handbuch S. 36/37: EQ-Feld im
  // SELECTED CHANNEL VIEW antippen öffnet das Fenster; "Edit the EQ type and
  // filter type in the HPF/EQ window"). Die FLAT-Taste (alle Gains auf 0 dB)
  // ist angenommen; die Kurve ist schematisch, keine berechnete Filterkurve.
  const gains = { low, lmid, hmid, high };
  const format = (db) => `${db > 0 ? '+' : ''}${db.toFixed(1)} dB`;
  const bands = EQ_BANDS.map(([id, label]) => `<div class="tut-sw__param ${band === id ? 'is-selected' : ''}" data-control="screen-eqwin-${id}-gain">
      <span>${label}</span><b>${format(gains[id])}</b><span class="tut-sw__hint">${freqs[id] ?? EQ_DEFAULT_FREQ[id]} · Q 0.70</span></div>`).join('');
  return `<div class="tut-sw__row">${button('screen-eqwin-on', on ? 'EQ ON' : 'EQ OFF', on ? 'is-active' : '')}
      ${button('screen-eqwin-type', 'TYPE: PRECISE')}${button('screen-eqwin-flat', 'FLAT')}<span class="tut-sw__hint">HPF: siehe HPF-Feld</span></div>
    <svg class="tut-sw__curve" viewBox="0 0 ${EQ_CURVE.width} ${EQ_CURVE.height}" preserveAspectRatio="none"><path d="${eqCurvePath(on ? gains : {})}"/></svg>
    <div class="tut-sw__params">${bands}</div>`;
}

/** GAIN/PATCH-Fenster (Handbuch S. 35: GAIN-Knopf im SELECTED CHANNEL VIEW → +48V). */
// UNSICHER: Inhalt des GAIN/PATCH-Fensters vereinfacht (A.GAIN, +48V, Ø, Pegel/PEAK, Eingangspatch).
function gainPatch({ channel, patch = '—', patched = false, gain = '+20 dB', phantom = false }) {
  if (patched) patch = `DANTE ${channel}`;
  return `<div class="tut-sw__row"><span class="tut-sw__hint">CH ${channel}</span></div>
    <div class="tut-sw__gp">
      <div class="tut-sw__param" data-control="screen-gainpatch-patch-field"><span>INPUT PATCH</span>${button('screen-gainpatch-patch', patch)}</div>
      <div class="tut-sw__param" data-control="screen-gainpatch-gain"><span>A.GAIN</span><span class="tut-sw__knob is-large"></span><b>${gain}</b></div>
      <div class="tut-sw__param"><span>PHANTOM</span>${button('screen-gainpatch-48v', '+48V', phantom ? 'is-warn' : '')}${button('screen-gainpatch-phase', 'Ø')}</div>
      <div class="tut-sw__param" data-control="screen-gainpatch-meter"><span>LEVEL</span><span class="tut-sw__meter"><i></i></span><span class="tut-sw__peak">PEAK</span></div>
    </div>
    <div class="tut-sw__footer">${button('screen-gainpatch-close', 'CLOSE', 'is-primary')}</div>`;
}

/** PORT SELECT für den Eingangspatch eines Kanals. */
// UNSICHER: Reiterbeschriftungen vereinfacht; QL1: DANTE 1–32, Slot, Rack.
function portSelect() {
  const ports = range(SCREEN_LAYOUT.chSelectChannels).map((n) => button(`screen-patch-dante-${n}`, `DANTE ${n}`)).join('');
  return `<div class="tut-sw__tabs">${button('screen-patch-tab-dante', 'DANTE', 'is-active')}${button('screen-patch-tab-slot', 'SLOT')}${button('screen-patch-tab-rack', 'RACK')}</div>
    <div class="tut-sw__grid" style="grid-template-columns: repeat(${SCREEN_LAYOUT.chSelectColumns}, 1fr)">${ports}</div>
    <div class="tut-sw__footer">${button('screen-patch-close', 'CLOSE', 'is-primary')}</div>`;
}

/** I/O DEVICE, Reiter DANTE PATCH (Handbuch S. 35 "Patching the input port"). */
function ioDevice({ tab = 'device' }) {
  // UNSICHER: Geräteliste/Reiter schematisch; Beispielgerät Rio3224-D.
  const tabs = [['device', 'I/O DEVICE'], ['dante-patch', 'DANTE PATCH'], ['dante-setup', 'DANTE SETUP']]
    .map(([id, label]) => button(`screen-io-tab-${id}`, label, id === tab ? 'is-active' : '')).join('');
  const body = tab === 'dante-patch'
    ? `<div class="tut-sw__grid is-large" style="grid-template-columns: repeat(2, 1fr)">${button('screen-io-dante-input-patch', 'DANTE INPUT PATCH')}${button('screen-io-dante-output-patch', 'DANTE OUTPUT PATCH')}</div>`
    : `<div class="tut-sw__racks" style="grid-template-columns: repeat(4, 1fr)">
        <div class="tut-sw__rack is-mounted" data-control="screen-io-device-1"><span class="tut-sw__rack-name">Rio3224-D</span><span class="tut-sw__rack-sub">#1 · PRIMARY OK</span></div>
        <div class="tut-sw__rack"><span class="tut-sw__rack-name">—</span></div><div class="tut-sw__rack"><span class="tut-sw__rack-name">—</span></div><div class="tut-sw__rack"><span class="tut-sw__rack-name">—</span></div></div>`;
  return `<div class="tut-sw__tabs">${tabs}</div>${body}`;
}

function danteInputPatch() {
  const rows = range(SCREEN_LAYOUT.chSelectChannels).map((n) => `<span class="tut-sw__cell" data-control="screen-dante-in-${n}">DANTE ${n} ← Rio ${n}</span>`).join('');
  return `<div class="tut-sw__grid" style="grid-template-columns: repeat(${SCREEN_LAYOUT.chSelectColumns}, 1fr)">${rows}</div>
    <div class="tut-sw__footer">${button('screen-io-auto-setup', 'AUTO SETUP')}${button('screen-io-close', 'CLOSE', 'is-primary')}</div>`;
}

/** Bestätigungsdialog (Handbuch: "When a confirmation dialog appears, press the OK button."). */
function confirmDialog({ dialogText = 'Ausführen?' }) {
  return `<div class="tut-sw__dialog"><p>${dialogText}</p>
    <div class="tut-sw__footer">${button('screen-dialog-cancel', 'CANCEL')}${button('screen-dialog-ok', 'OK', 'is-primary')}</div></div>`;
}

/** SCENE LIST (Handbuch S. 42 "Using scene memories"). */
function sceneList({ scene = 1, stored }) {
  const lastStored = stored ?? scene - 1;
  // UNSICHER: Spalten der Szenenliste vereinfacht (Nummer, Titel, Kommentar).
  const rows = range(SCREEN_LAYOUT.sceneRows).map((index) => {
    const number = index - 1;
    const title = number === 0 ? 'Initial Data (R)' : number <= lastStored ? `Szene ${number}` : 'No Data';
    return `<div class="tut-sw__list-row ${number === scene ? 'is-selected' : ''}" data-control="screen-scene-row-${number}"><b>${String(number).padStart(3, '0')}</b><span>${title}</span></div>`;
  }).join('');
  return `<div class="tut-sw__list">${rows}</div>
    <div class="tut-sw__footer"><span class="tut-sw__hint">Auswahl: [TOUCH AND TURN]</span>${button('screen-scene-recall', 'RECALL')}${button('screen-scene-store', 'STORE', 'is-primary')}</div>`;
}

/** SCENE STORE (Titel/Kommentar, Tastaturfenster; Handbuch S. 22 "Assigning a name"). */
function sceneStore({ scene = 1, sceneTitle = '' }) {
  const keys = 'QWERTZUIOPASDFGHJKLYXCVBNM'.split('').map((key) => `<span class="tut-sw__key">${key}</span>`).join('');
  return `<div class="tut-sw__row"><span class="tut-sw__hint">SCENE ${String(scene).padStart(3, '0')}</span></div>
    <div class="tut-sw__param tut-sw__field" data-control="screen-scene-title"><span>TITLE</span><b>${sceneTitle || '▌'}</b></div>
    <div class="tut-sw__keyboard" data-control="screen-keyboard">${keys}</div>
    <div class="tut-sw__footer">${button('screen-scene-store-cancel', 'CANCEL')}${button('screen-scene-store-confirm', 'STORE', 'is-primary')}</div>`;
}

/** SETUP (Handbuch S. 44 "Saving the unit settings"). */
function setupScreen() {
  // UNSICHER: Auswahl der Tasten im SETUP-Bildschirm vereinfacht.
  const items = [['user-setup', 'USER SETUP'], ['save-load', 'SAVE/LOAD'], ['date-time', 'DATE/TIME'], ['network', 'NETWORK'], ['output-port', 'OUTPUT PORT'], ['bus-setup', 'BUS SETUP']];
  return `<div class="tut-sw__grid is-large" style="grid-template-columns: repeat(3, 1fr)">${items.map(([id, label]) => button(`screen-setup-${id}`, label)).join('')}</div>`;
}

function saveLoad() {
  const files = ['SHOW_2026.CLF', 'PROBE.CLF', 'BACKUP.CLF'].map((name, index) => `<div class="tut-sw__list-row" data-control="screen-saveload-file-${index + 1}"><b>${name}</b><span>USB</span></div>`).join('');
  return `<div class="tut-sw__row"><span class="tut-sw__hint">PATH: USB:/</span></div><div class="tut-sw__list">${files}</div>
    <div class="tut-sw__footer">${button('screen-saveload-format', 'FORMAT')}${button('screen-saveload-load', 'LOAD')}${button('screen-saveload-save', 'SAVE', 'is-primary')}</div>`;
}

function saveSelect() {
  // UNSICHER: SAVE SELECT vereinfacht (Datenauswahl "ALL").
  return `<div class="tut-sw__row">${button('screen-savesel-all', 'ALL', 'is-active')}${button('screen-savesel-scene', 'SCENE')}${button('screen-savesel-setup', 'SETUP')}</div>
    <div class="tut-sw__param tut-sw__field" data-control="screen-savesel-name"><span>NAME</span><b>SHOW_2026</b></div>
    <div class="tut-sw__footer">${button('screen-savesel-cancel', 'CANCEL')}${button('screen-savesel-save', 'SAVE', 'is-primary')}</div>`;
}

/**
 * Fensterregister: ID → { title, render(params) }.
 * @type {Record<string, { title: string, render: (params: Record<string, any>) => string }>}
 */
export const SCREENS = {
  'virtual-rack-geq': { title: 'VIRTUAL RACK', render: () => geqRack({ automixer: false }) },
  'virtual-rack-geq-automixer': { title: 'VIRTUAL RACK', render: () => geqRack({ automixer: true }) },
  'rack-mounter': { title: 'RACK MOUNTER', render: rackMounter },
  'ch-select': { title: 'CH SELECT', render: chSelect },
  'insert-1ch': { title: 'INSERT/DIRECT OUT 1ch', render: insert1ch },
  'automixer-edit': { title: 'AUTOMIXER', render: automixerEdit },
  'virtual-rack-effect': { title: 'VIRTUAL RACK', render: effectRack },
  'effect-edit': { title: 'EFFECT EDIT', render: () => effectEdit() },
  'effect-type': { title: 'EFFECT TYPE', render: effectTypes },
  'effect-edit-pitch': { title: 'EFFECT EDIT', render: () => effectEdit({ type: 'HQ.PITCH', pitch: true }) },
  'eq-window': { title: 'HPF/EQ 1ch', render: eqWindow },
  'gain-patch': { title: 'GAIN/PATCH 1ch', render: gainPatch },
  'port-select': { title: 'PORT SELECT', render: portSelect },
  'io-device': { title: 'I/O DEVICE', render: (params) => ioDevice({ tab: 'device', ...params }) },
  'io-device-dante-patch': { title: 'I/O DEVICE', render: () => ioDevice({ tab: 'dante-patch' }) },
  'dante-input-patch': { title: 'DANTE INPUT PATCH', render: danteInputPatch },
  'confirm': { title: 'CONFIRMATION', render: confirmDialog },
  'scene-list': { title: 'SCENE LIST', render: sceneList },
  'scene-store': { title: 'SCENE STORE', render: sceneStore },
  'setup': { title: 'SETUP', render: setupScreen },
  'save-load': { title: 'SAVE/LOAD', render: saveLoad },
  'save-select': { title: 'SAVE SELECT', render: saveSelect }
};
