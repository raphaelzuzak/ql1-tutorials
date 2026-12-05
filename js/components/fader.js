/**
 * fader.js – 100-mm-Fader: Schlitz, Skala (Striche + dB-Zahlen rechts) und
 * silberne Kappe mit Rillen und Mittellinie. Ziehbar mit Maus/Touch,
 * bedienbar mit Pfeiltasten.
 */
import { FADER, FADER_SCALE, STRIP_LAYOUT } from '../config.js';
import { el, svg, place, clamp, onDrag } from '../dom.js';

/** Schrittweite in dB für Pfeiltasten. */
const KEYBOARD_STEP_DB = 1;
/** Abstand der Rillen auf der Kappe relativ zur Kappenhöhe. */
const GROOVE_SPACING_RATIO = 0.09;
/** Nachkommastellen in der Anzeige. */
const DB_DECIMALS = 1;

const TRAVEL = STRIP_LAYOUT.faderTrackBottom - STRIP_LAYOUT.faderTrackTop;
const LAST_MARK = FADER_SCALE[FADER_SCALE.length - 1];
const LAST_FINITE_MARK = FADER_SCALE[FADER_SCALE.length - 2];

/**
 * Wandelt dB in eine Position entlang des Weges (0 = oben, 1 = unten).
 * Zwischen der letzten endlichen Marke und -∞ wird bis lowestFiniteDb
 * linear weitergeführt.
 */
export function dbToPosition(db) {
  if (db === -Infinity || db <= FADER.lowestFiniteDb) return LAST_MARK.position;
  if (db <= LAST_FINITE_MARK.db) {
    const t = (LAST_FINITE_MARK.db - db) / (LAST_FINITE_MARK.db - FADER.lowestFiniteDb);
    return LAST_FINITE_MARK.position + t * (LAST_MARK.position - LAST_FINITE_MARK.position);
  }
  for (let i = 0; i < FADER_SCALE.length - 1; i++) {
    const upper = FADER_SCALE[i];
    const lower = FADER_SCALE[i + 1];
    if (db <= upper.db && db >= lower.db) {
      const t = (upper.db - db) / (upper.db - lower.db);
      return upper.position + t * (lower.position - upper.position);
    }
  }
  return FADER_SCALE[0].position;
}

/** Umkehrung von dbToPosition. */
export function positionToDb(position) {
  const p = clamp(position, FADER_SCALE[0].position, LAST_MARK.position);
  if (p >= LAST_MARK.position) return -Infinity;
  if (p >= LAST_FINITE_MARK.position) {
    const t = (p - LAST_FINITE_MARK.position) / (LAST_MARK.position - LAST_FINITE_MARK.position);
    return LAST_FINITE_MARK.db + t * (FADER.lowestFiniteDb - LAST_FINITE_MARK.db);
  }
  for (let i = 0; i < FADER_SCALE.length - 1; i++) {
    const upper = FADER_SCALE[i];
    const lower = FADER_SCALE[i + 1];
    if (p >= upper.position && p <= lower.position) {
      const t = (p - upper.position) / (lower.position - upper.position);
      return upper.db + t * (lower.db - upper.db);
    }
  }
  return FADER_SCALE[0].db;
}

/** Formatiert einen dB-Wert wie auf dem Display (z. B. "+5.0", "-∞"). */
export function formatDb(db) {
  if (db === -Infinity) return '-∞';
  const sign = db > 0 ? '+' : '';
  return `${sign}${db.toFixed(DB_DECIMALS)}`;
}

/**
 * @param {Object} options
 * @param {number} options.centerX   Mitte des Schlitzes (relativ zum Strip)
 * @param {number} options.db
 * @param {string} options.control
 * @param {string} options.label
 * @param {boolean} [options.isMaster]
 * @param {(db: number) => void} [options.onChange]
 */
export function createFader({ centerX, db, control, label, isMaster = false, onChange }) {
  const halfCap = FADER.capHeight / 2;
  // Das Element selbst ist nur so breit wie die Kappe (Trefferfläche), damit
  // benachbarte Fader sich nicht gegenseitig verdecken. Die Skala ragt als
  // nicht klickbares SVG seitlich darüber hinaus.
  const width = FADER.capWidth;
  const root = el('div', `ql1-fader${isMaster ? ' ql1-fader--master' : ''}`);
  root.dataset.control = control;
  root.tabIndex = 0;
  root.setAttribute('role', 'slider');
  root.setAttribute('aria-label', label);
  place(root, centerX - width / 2, STRIP_LAYOUT.faderTrackTop - halfCap, width, TRAVEL + FADER.capHeight);

  const scaleOverhang = FADER.scaleLabelOffsetX + FADER.scaleLabelRoom;
  const scaleWidth = width + scaleOverhang * 2;
  const mid = scaleWidth / 2;
  // Skala als SVG (y = 0 entspricht Weg-Position 0).
  const scale = svg('svg', {
    class: 'ql1-fader__scale',
    width: scaleWidth,
    height: TRAVEL + FADER.capHeight,
    viewBox: `0 ${-halfCap} ${scaleWidth} ${TRAVEL + FADER.capHeight}`
  });
  scale.style.left = `${-scaleOverhang}px`;
  FADER_SCALE.forEach((mark) => {
    const y = mark.position * TRAVEL;
    const major = mark.db % 10 === 0 || mark.db === -Infinity;
    const length = major ? FADER.tickLength : FADER.tickMinorLength;
    scale.append(svg('line', { x1: mid - FADER.slotWidth - length, x2: mid - FADER.slotWidth, y1: y, y2: y, class: 'ql1-fader__tick' }));
    scale.append(svg('line', { x1: mid + FADER.slotWidth, x2: mid + FADER.slotWidth + length, y1: y, y2: y, class: 'ql1-fader__tick' }));
    const text = svg('text', {
      x: mid + FADER.scaleLabelOffsetX,
      y,
      class: 'ql1-fader__scale-label',
      'font-size': FADER.scaleFontSize,
      'dominant-baseline': 'middle'
    });
    text.textContent = mark.label;
    scale.append(text);
  });
  scale.append(svg('rect', {
    x: mid - FADER.slotWidth / 2, y: 0, width: FADER.slotWidth, height: TRAVEL,
    rx: FADER.slotWidth / 2, class: 'ql1-fader__slot'
  }));
  root.append(scale);

  // Kappe: Rillen oben/unten, Mittellinie.
  const cap = el('div', 'ql1-fader__cap');
  cap.style.width = `${FADER.capWidth}px`;
  cap.style.height = `${FADER.capHeight}px`;
  cap.style.left = '0px';
  cap.style.borderRadius = `${FADER.capCornerRadius}px`;
  for (let i = 1; i <= FADER.capGrooves; i++) {
    for (const direction of [-1, 1]) {
      const groove = el('span', 'ql1-fader__groove');
      groove.style.top = `${halfCap + direction * i * GROOVE_SPACING_RATIO * FADER.capHeight}px`;
      cap.append(groove);
    }
  }
  const centerLine = el('span', 'ql1-fader__center-line');
  centerLine.style.top = `${halfCap}px`;
  cap.append(centerLine);
  root.append(cap);

  let currentDb = db;
  const render = () => {
    cap.style.top = `${dbToPosition(currentDb) * TRAVEL}px`;
    root.setAttribute('aria-valuetext', `${formatDb(currentDb)} dB`);
  };
  const setDb = (next, emit = true) => {
    currentDb = next;
    render();
    if (emit) onChange?.(currentDb);
  };

  // Ziehen: Position aus dem Bildschirm-Rechteck des Weges berechnen, damit
  // die CSS-Skalierung der Konsole automatisch berücksichtigt wird.
  const pointerToDb = (event) => {
    const rect = root.getBoundingClientRect();
    const scaleFactor = rect.height / (TRAVEL + FADER.capHeight);
    const y = (event.clientY - rect.top) / scaleFactor - halfCap;
    return positionToDb(y / TRAVEL);
  };
  onDrag(root, {
    onStart: (event) => setDb(pointerToDb(event)),
    onMove: (event) => setDb(pointerToDb(event))
  });
  root.addEventListener('keydown', (event) => {
    const base = currentDb === -Infinity ? FADER.lowestFiniteDb : currentDb;
    if (event.key === 'ArrowUp') setDb(Math.min(FADER_SCALE[0].db, base + KEYBOARD_STEP_DB));
    else if (event.key === 'ArrowDown') setDb(base - KEYBOARD_STEP_DB <= FADER.lowestFiniteDb ? -Infinity : base - KEYBOARD_STEP_DB);
    else return;
    event.preventDefault();
  });

  render();
  return { element: root, setDb: (v) => setDb(v, false) };
}
