/**
 * tutorials/targets.js – Zentrales Register aller Highlight-Ziele.
 *
 * Tutorials verweisen nur auf einen Schlüssel aus diesem Register, nie direkt
 * auf DOM-Selektoren oder Koordinaten. Ein Ziel beschreibt:
 *  - control: data-control-ID des Elements (Platzhalter {name} werden aus den
 *             Tutorial-Parametern ersetzt, z. B. {channel} → 2)
 *  - view:    Ansicht, in der das Element liegt (#front, #rear, #stagemix);
 *             das System wechselt bei Bedarf automatisch dorthin
 *  - label:   Anzeigename für Chat und Barrierefreiheit
 *  - highlight (optional): Feinabstimmung der Markierung, alles in DESIGN-Pixeln
 *             (Koordinaten der jeweiligen Ansicht, siehe js/config.js):
 *       offset:  { x, y }               Rahmen gegenüber dem Element verschieben
 *       padding: n                      Rahmen rundum um n vergrößern/verkleinern
 *                                       (Standard: HIGHLIGHT.paddingPx)
 *       size:    { width, height }      Rahmen auf diese Größe setzen (um die Mitte
 *                                       des Elements; fehlt ein Wert, bleibt er)
 *       rect:    { x, y, width, height } feste Fläche in Ansichtskoordinaten, das
 *                                       Element selbst wird dann nicht vermessen
 *                                       (für Ziele ohne eigenes Element)
 *     Reihenfolge: rect ODER (size → padding → offset).
 *     Beispiel:  'screen-rack': { …, highlight: { padding: 3, offset: { x: 0, y: -1 } } }
 *
 * Die Positionen selbst stehen dort, wo die Elemente gebaut werden
 * (js/config.js, js/rear/config.js, js/stagemix/config.js). Dadurch folgt die
 * Hervorhebung automatisch der skalierten Konsole.
 */

/**
 * @typedef {Object} HighlightTuning
 * @property {{x: number, y: number}} [offset]
 * @property {number} [padding]
 * @property {{width?: number, height?: number}} [size]
 * @property {{x: number, y: number, width: number, height: number}} [rect]
 *
 * @typedef {{ control: string, view: 'front'|'rear'|'stagemix', label: string, highlight?: HighlightTuning }} Target
 */

/** @type {Record<string, Target>} */
export const TARGETS = {
  // --- Top Panel: Channel Strips --------------------------------------------
  'strip-sel': { control: 'strip-{channel}-sel', view: 'front', label: '[SEL] Kanal {channel}' },
  'strip-on': { control: 'strip-{channel}-on', view: 'front', label: '[ON] Kanal {channel}' },
  'strip-fader': { control: 'strip-{channel}-fader', view: 'front', label: 'Fader Kanal {channel}' },

  // --- Top Panel: Selected Channel section ----------------------------------
  'sc-gain': { control: 'selected-channel-gain', view: 'front', label: 'GAIN-Regler (Selected Channel)' },
  'sc-hpf': { control: 'selected-channel-hpf', view: 'front', label: 'HPF FREQUENCY-Regler' },
  'sc-eq-gain': { control: 'selected-channel-eq-gain', view: 'front', label: 'EQ GAIN-Regler' },
  'sc-eq-frequency': { control: 'selected-channel-eq-frequency', view: 'front', label: 'EQ FREQUENCY-Regler' },
  'sc-eq-q': { control: 'selected-channel-eq-q', view: 'front', label: 'EQ Q-Regler' },
  'sc-eq-low': { control: 'selected-channel-eq-low', view: 'front', label: 'EQ-Bandtaste [LOW]' },
  'sc-eq-high': { control: 'selected-channel-eq-high', view: 'front', label: 'EQ-Bandtaste [HIGH]' },
  'touch-and-turn': { control: 'touch-and-turn', view: 'front', label: '[TOUCH AND TURN]-Regler' },

  // --- Touchscreen: SELECTED CHANNEL VIEW -----------------------------------
  'screen-eq': { control: 'screen-eq', view: 'front', label: 'EQ-Feld im Touchscreen' },
  'screen-hpf': { control: 'screen-hpf', view: 'front', label: 'HPF-Feld im Touchscreen' },
  'screen-insert': { control: 'screen-insert', view: 'front', label: 'INSERT-Feld im Touchscreen' },

  // --- Touchscreen: Function Access Area ------------------------------------
  'screen-rack': { control: 'screen-fa-rack', view: 'front', label: 'RACK-Taste im Touchscreen' },

  // --- Touchscreen: Fenster (siehe screens.js) ------------------------------
  'rack-tab-geq': { control: 'screen-rack-tab-geq', view: 'front', label: 'Reiter GEQ (VIRTUAL RACK)' },
  'rack-tab-effect': { control: 'screen-rack-tab-effect', view: 'front', label: 'Reiter EFFECT (VIRTUAL RACK)' },
  'rack-mount-1': { control: 'screen-rack-mount-1', view: 'front', label: 'Rack-Mount-Taste GEQ RACK 1' },
  'rack-input-patch-1': { control: 'screen-rack-input-patch-1', view: 'front', label: 'INPUT PATCH-Taste RACK 1' },
  'rack-container-1': { control: 'screen-rack-container-1', view: 'front', label: 'Rack-Container 1' },
  'fx-container-1': { control: 'screen-fx-container-1', view: 'front', label: 'Effekt-Rack-Container FX1' },
  'mounter-automixer-8ch': { control: 'screen-mounter-automixer-8ch', view: 'front', label: '8ch Automixer (RACK MOUNTER)' },
  'mounter-ok': { control: 'screen-mounter-ok', view: 'front', label: 'OK (RACK MOUNTER)' },
  'chselect-source-ch': { control: 'screen-chselect-source-ch', view: 'front', label: 'Quelle CH (CH SELECT)' },
  'chselect-channel': { control: 'screen-chselect-ch-{channel}', view: 'front', label: 'CH {channel} (CH SELECT)' },
  'chselect-close': { control: 'screen-chselect-close', view: 'front', label: 'CLOSE (CH SELECT)' },
  'insert-automixer': { control: 'screen-insert-automixer', view: 'front', label: 'Automixer-Feld (INSERT/DIRECT OUT)' },
  'insert-ins1': { control: 'screen-insert-ins1', view: 'front', label: 'INSERT 1 (INSERT/DIRECT OUT)' },
  'insert-ins1-on': { control: 'screen-insert-ins1-on', view: 'front', label: 'INSERT ON (INSERT/DIRECT OUT)' },
  'automixer-weight-1': { control: 'screen-automixer-weight-1', view: 'front', label: 'WEIGHT-Regler Automixer-Kanal 1' },
  'automixer-levels': { control: 'screen-automixer-levels', view: 'front', label: 'Pegelanzeigen (Automixer)' },
  'fx-type': { control: 'screen-fx-type', view: 'front', label: 'Effekttyp-Feld (EFFECT EDIT)' },
  'fx-type-pitch': { control: 'screen-fx-type-hq-pitch', view: 'front', label: 'HQ.PITCH (EFFECT TYPE)' },
  'fx-pitch-param': { control: 'screen-fx-param-pitch', view: 'front', label: 'PITCH-Parameter (EFFECT EDIT)' },
  'eq-window-high-gain': { control: 'screen-eqwin-high-gain', view: 'front', label: 'HIGH GAIN (HPF/EQ-Fenster)' },
  'eq-window-low-gain': { control: 'screen-eqwin-low-gain', view: 'front', label: 'LOW GAIN (HPF/EQ-Fenster)' }
};

/**
 * Ersetzt {name}-Platzhalter durch Parameterwerte.
 * @param {string} text
 * @param {Record<string, string|number>} params
 */
export function fillTemplate(text, params = {}) {
  return text.replace(/\{(\w+)\}/g, (match, key) => (key in params ? String(params[key]) : match));
}

/**
 * Löst einen Register-Schlüssel mit Parametern auf.
 * @param {string} key
 * @param {Record<string, string|number>} params
 * @returns {Target|null}
 */
export function resolveTarget(key, params) {
  const target = TARGETS[key];
  if (!target) return null;
  return { ...target, key, control: fillTemplate(target.control, params), label: fillTemplate(target.label, params) };
}
