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
  const strips = range(SCREEN_LAYOUT.automixerChannels).map((ch) => `<div class="tut-sw__am-ch">
      <span>CH ${ch}</span><span class="tut-sw__am-level"></span>
      <span class="tut-sw__knob" data-control="screen-automixer-weight-${ch}" aria-label="WEIGHT ${ch}"></span><span class="tut-sw__hint">WEIGHT</span>
      ${button(`screen-automixer-mode-${ch}`, 'MANUAL')}</div>`).join('');
  return `<div class="tut-sw__am" data-control="screen-automixer-levels" style="grid-template-columns: repeat(${SCREEN_LAYOUT.automixerChannels}, 1fr)">${strips}</div>`;
}

/** Grafik der EQ-Kurve im HPF/EQ-Fenster (eigenes 100x30-Raster, Mitte = 0 dB). */
const EQ_CURVE = { width: 100, height: 30, centerY: 15, pxPerDb: 1.5, lowKneeX: 25, highKneeX: 70 };

function eqWindow({ low = 0, high = 0 } = {}) {
  // UNSICHER: Vereinfachtes HPF/EQ-1ch-Fenster (Handbuch S. 37/38: Feld im
  // SELECTED CHANNEL VIEW antippen öffnet das Fenster). Die Kurve ist eine
  // schematische Shelf-Darstellung, keine berechnete Filterkurve.
  const values = { high, hmid: 0, lmid: 0, low };
  const format = (db) => `${db > 0 ? '+' : ''}${db.toFixed(1)} dB`;
  const bands = [['high', 'HIGH'], ['hmid', 'HIGH-MID'], ['lmid', 'LOW-MID'], ['low', 'LOW']]
    .map(([id, label]) => `<div class="tut-sw__param" data-control="screen-eqwin-${id}-gain"><span>${label}</span><b>${format(values[id])}</b></div>`).join('');
  const { width, centerY, pxPerDb, lowKneeX, highKneeX } = EQ_CURVE;
  const lowY = centerY - low * pxPerDb;
  const highY = centerY - high * pxPerDb;
  const path = `M0 ${lowY} L ${lowKneeX} ${lowY} C ${lowKneeX + 10} ${lowY}, ${lowKneeX + 10} ${centerY}, ${lowKneeX + 20} ${centerY} L ${highKneeX - 10} ${centerY} C ${highKneeX} ${centerY}, ${highKneeX} ${highY}, ${highKneeX + 10} ${highY} L ${width} ${highY}`;
  return `<svg class="tut-sw__curve" viewBox="0 0 ${width} ${EQ_CURVE.height}" preserveAspectRatio="none"><path d="${path}"/></svg>
    <div class="tut-sw__params">${bands}</div>`;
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
  'eq-window': { title: 'HPF/EQ 1ch', render: eqWindow }
};
