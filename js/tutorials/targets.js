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
  'strip-cue': { control: 'strip-{channel}-cue', view: 'front', label: '[CUE] Kanal {channel}' },
  'strip-meter': { control: 'strip-{channel}-meter', view: 'front', label: 'Pegelanzeige Kanal {channel} (OVER-LED)' },
  'strip-section': { control: 'channel-strip-section', view: 'front', label: 'Channel Strips 1–16' },

  // --- Top Panel: weitere Sektionen ------------------------------------------
  'sof-key': { control: 'sends-on-fader-{mix}', view: 'front', label: 'SENDS ON FADER [{mix}] (MIX {mix})' },
  'usb-port': { control: 'usb', view: 'front', label: 'USB-Anschluss' },

  // --- Top Panel: Selected Channel section ----------------------------------
  'sc-gain': { control: 'selected-channel-gain', view: 'front', label: 'GAIN-Regler (Selected Channel)' },
  'sc-hpf': { control: 'selected-channel-hpf', view: 'front', label: 'HPF FREQUENCY-Regler' },
  'sc-eq-gain': { control: 'selected-channel-eq-gain', view: 'front', label: 'EQ GAIN-Regler' },
  'sc-eq-frequency': { control: 'selected-channel-eq-frequency', view: 'front', label: 'EQ FREQUENCY-Regler' },
  'sc-eq-q': { control: 'selected-channel-eq-q', view: 'front', label: 'EQ Q-Regler' },
  'sc-eq-low': { control: 'selected-channel-eq-low', view: 'front', label: 'EQ-Bandtaste [LOW]' },
  'sc-eq-high': { control: 'selected-channel-eq-high', view: 'front', label: 'EQ-Bandtaste [HIGH]' },
  'sc-eq-low-mid': { control: 'selected-channel-eq-low-mid', view: 'front', label: 'EQ-Bandtaste [LOW-MID]' },
  'sc-eq-high-mid': { control: 'selected-channel-eq-high-mid', view: 'front', label: 'EQ-Bandtaste [HIGH-MID]' },
  'sc-pan': { control: 'selected-channel-pan', view: 'front', label: 'PAN-Regler (Selected Channel)' },
  'touch-and-turn': { control: 'touch-and-turn', view: 'front', label: '[TOUCH AND TURN]-Regler' },

  // --- Touchscreen: SELECTED CHANNEL VIEW -----------------------------------
  'screen-eq': { control: 'screen-eq', view: 'front', label: 'EQ-Feld im Touchscreen' },
  'screen-hpf': { control: 'screen-hpf', view: 'front', label: 'HPF-Feld im Touchscreen' },
  'screen-insert': { control: 'screen-insert', view: 'front', label: 'INSERT-Feld im Touchscreen' },
  'screen-gain': { control: 'screen-gain', view: 'front', label: 'A.GAIN-Feld im Touchscreen' },
  'screen-hpf-on': { control: 'screen-hpf-on', view: 'front', label: 'HPF ON/OFF im Touchscreen' },
  'screen-dca-tab': { control: 'screen-dca-tab-dca', view: 'front', label: 'Reiter DCA im Touchscreen' },
  'screen-mute-tab': { control: 'screen-dca-tab-mute', view: 'front', label: 'Reiter MUTE im Touchscreen' },
  'screen-dca-button': { control: 'screen-dca-{dca}', view: 'front', label: 'DCA-/MUTE-Taste {dca} im Touchscreen' },
  'screen-dca-field': { control: 'screen-dca', view: 'front', label: 'DCA-Feld im Touchscreen' },
  'screen-meter': { control: 'screen-meter', view: 'front', label: 'METER-Feld (STEREO, MONO, CUE)' },
  'screen-scene': { control: 'screen-scene', view: 'front', label: 'SCENE-Feld im Touchscreen' },
  'screen-setup': { control: 'screen-fa-setup', view: 'front', label: 'SETUP-Taste im Touchscreen' },
  'screen-io-device': { control: 'screen-fa-io-device', view: 'front', label: 'I/O DEVICE-Taste im Touchscreen' },
  'screen-sends-on-fader': { control: 'screen-fa-sends-on-fader', view: 'front', label: 'SENDS ON FADER-Taste im Touchscreen' },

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
  'eq-window-low-gain': { control: 'screen-eqwin-low-gain', view: 'front', label: 'LOW GAIN (HPF/EQ-Fenster)' },
  'eq-window-lmid-gain': { control: 'screen-eqwin-lmid-gain', view: 'front', label: 'LOW-MID (HPF/EQ-Fenster)' },
  'eq-window-hmid-gain': { control: 'screen-eqwin-hmid-gain', view: 'front', label: 'HIGH-MID (HPF/EQ-Fenster)' },
  'eq-window-on': { control: 'screen-eqwin-on', view: 'front', label: 'EQ ON (HPF/EQ-Fenster)' },
  'eq-window-flat': { control: 'screen-eqwin-flat', view: 'front', label: 'FLAT (HPF/EQ-Fenster)' },
  'automixer-active': { control: 'screen-automixer-active', view: 'front', label: 'AUTOMIXER ON' },
  'automixer-mode-1': { control: 'screen-automixer-mode-1', view: 'front', label: 'Kanalmodus AUTO/MANUAL/MUTE (Kanal 1)' },
  'automixer-group-1': { control: 'screen-automixer-group-1', view: 'front', label: 'Gruppe a/b/c (Kanal 1)' },
  'automixer-override-1': { control: 'screen-automixer-override-1', view: 'front', label: 'OVERRIDE (Kanal 1)' },
  'automixer-gain-1': { control: 'screen-automixer-gain-1', view: 'front', label: 'Automix-Gain-Anzeige (Kanal 1)' },
  'gainpatch-gain': { control: 'screen-gainpatch-gain', view: 'front', label: 'A.GAIN (GAIN/PATCH)' },
  'gainpatch-48v': { control: 'screen-gainpatch-48v', view: 'front', label: '+48V (GAIN/PATCH)' },
  'gainpatch-meter': { control: 'screen-gainpatch-meter', view: 'front', label: 'Pegel/PEAK (GAIN/PATCH)' },
  'gainpatch-patch': { control: 'screen-gainpatch-patch', view: 'front', label: 'INPUT PATCH (GAIN/PATCH)' },
  'gainpatch-close': { control: 'screen-gainpatch-close', view: 'front', label: 'CLOSE (GAIN/PATCH)' },
  'patch-dante-port': { control: 'screen-patch-dante-{channel}', view: 'front', label: 'DANTE {channel} (PORT SELECT)' },
  'patch-close': { control: 'screen-patch-close', view: 'front', label: 'CLOSE (PORT SELECT)' },
  'io-tab-dante-patch': { control: 'screen-io-tab-dante-patch', view: 'front', label: 'Reiter DANTE PATCH (I/O DEVICE)' },
  'io-device-1': { control: 'screen-io-device-1', view: 'front', label: 'I/O-Gerät 1 (I/O DEVICE)' },
  'io-dante-input-patch': { control: 'screen-io-dante-input-patch', view: 'front', label: 'DANTE INPUT PATCH' },
  'io-auto-setup': { control: 'screen-io-auto-setup', view: 'front', label: 'AUTO SETUP (DANTE INPUT PATCH)' },
  'io-close': { control: 'screen-io-close', view: 'front', label: 'CLOSE (DANTE INPUT PATCH)' },
  'dialog-ok': { control: 'screen-dialog-ok', view: 'front', label: 'OK (Bestätigung)' },
  'scene-row': { control: 'screen-scene-row-{scene}', view: 'front', label: 'Szene {scene} in der SCENE LIST' },
  'scene-store': { control: 'screen-scene-store', view: 'front', label: 'STORE (SCENE LIST)' },
  'scene-recall': { control: 'screen-scene-recall', view: 'front', label: 'RECALL (SCENE LIST)' },
  'scene-title': { control: 'screen-scene-title', view: 'front', label: 'TITLE-Feld (SCENE STORE)' },
  'scene-store-confirm': { control: 'screen-scene-store-confirm', view: 'front', label: 'STORE (SCENE STORE)' },
  'setup-save-load': { control: 'screen-setup-save-load', view: 'front', label: 'SAVE/LOAD (SETUP)' },
  'saveload-save': { control: 'screen-saveload-save', view: 'front', label: 'SAVE (SAVE/LOAD)' },
  'saveload-load': { control: 'screen-saveload-load', view: 'front', label: 'LOAD (SAVE/LOAD)' },
  'savesel-name': { control: 'screen-savesel-name', view: 'front', label: 'Name (SAVE SELECT)' },
  'savesel-save': { control: 'screen-savesel-save', view: 'front', label: 'SAVE (SAVE SELECT)' },

  // --- Rückseite (#rear) ------------------------------------------------------
  'rear-dante-primary': { control: 'rear-dante-primary', view: 'rear', label: 'Dante PRIMARY (Rückseite)' },
  'rear-dante-secondary': { control: 'rear-dante-secondary', view: 'rear', label: 'Dante SECONDARY (Rückseite)' },
  'rear-input-channel': { control: 'rear-input-{channel}', view: 'rear', label: 'INPUT {channel} (Rückseite)' }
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
