/**
 * mq250m/targets.js – Highlight-Ziele des MagicQ MQ250M.
 * Schema wie js/tutorials/targets.js; Schlüssel mit Präfix "mq-".
 * Ein `view` fehlt absichtlich: Das Pult hat nur eine Ansicht (#mq250m).
 */
export const TARGETS = {
  // --- Programmer-Tasten -----------------------------------------------------
  'mq-key-patch': { control: 'mq-key-patch', label: 'PATCH-Taste' },
  'mq-key-record': { control: 'mq-key-record', label: 'RECORD-Taste' },
  'mq-key-clear': { control: 'mq-key-clear', label: 'CLEAR-Taste' },
  'mq-key-cue': { control: 'mq-key-cue', label: 'CUE-Taste' },
  'mq-key-cue-stack': { control: 'mq-key-cue-stack', label: 'CUE STACK-Taste' },
  'mq-key-thru': { control: 'mq-key-thru', label: 'THRU (Keypad)' },
  'mq-key-at': { control: 'mq-key-at', label: '@ (Keypad)' },
  'mq-key-minus': { control: 'mq-key-minus', label: '− (Keypad)' },
  'mq-key-full': { control: 'mq-key-full', label: 'FULL (Keypad)' },
  'mq-key-enter': { control: 'mq-key-enter', label: 'ENTER (Keypad)' },
  'mq-key-group': { control: 'mq-key-group', label: 'GROUP-Taste' },
  'mq-key-int': { control: 'mq-key-int', label: 'INT-Taste' },
  'mq-key-colour': { control: 'mq-key-colour', label: 'COLOUR-Taste' },
  'mq-key-set': { control: 'mq-key-set', label: 'SET-Taste' },
  'mq-key-setup': { control: 'mq-key-setup', label: 'SETUP-Taste' },
  'mq-key-shift': { control: 'mq-key-shift', label: 'SHIFT-Taste' },
  /** Zifferntaste; {digit} kommt aus dem Schritt (z. B. params.quantity). */
  'mq-key-first': { control: 'mq-key-num-{first}', label: 'Ziffer {first} (Keypad)' },
  'mq-key-last': { control: 'mq-key-num-{last}', label: 'Ziffer {last} (Keypad)' },
  'mq-key-quantity': { control: 'mq-key-num-{quantity}', label: 'Ziffer {quantity} (Keypad)' },
  'mq-key-universe': { control: 'mq-key-num-{universe}', label: 'Ziffer {universe} (Keypad)' },
  'mq-key-head': { control: 'mq-key-num-{head}', label: 'Ziffer {head} (Keypad)' },
  'mq-key-tens': { control: 'mq-key-num-{tens}', label: 'Ziffer {tens} (Keypad)' },
  'mq-key-ones': { control: 'mq-key-num-{ones}', label: 'Ziffer {ones} (Keypad)' },
  'mq-key-address': { control: 'mq-key-num-{address}', label: 'Ziffer {address} (Keypad)' },

  // --- Playbacks ---------------------------------------------------------------
  'mq-pb-s': { control: 'mq-pb-{playback}-s', label: 'S-Taste Playback {playback}' },
  'mq-pb-go': { control: 'mq-pb-{playback}-go', label: 'GO-Taste (▶) Playback {playback}' },
  'mq-pb-pause': { control: 'mq-pb-{playback}-pause', label: 'PAUSE-Taste (❚❚) Playback {playback}' },
  'mq-pb-fader': { control: 'mq-pb-{playback}-fader', label: 'Motorfader Playback {playback}' },
  'mq-pb-flash': { control: 'mq-pb-{playback}-flash', label: 'FLASH-Taste Playback {playback}' },
  'mq-main-go': { control: 'mq-main-go', label: 'Großes GO (Crossfade-Bereich)' },
  'mq-grand-master': { control: 'mq-grand-master', label: 'Grand Master' },

  // --- Touchscreen ------------------------------------------------------------
  'mq-screen-cmdline': { control: 'mq-screen-cmdline', label: 'Befehlszeile (Touchscreen)' },
  'mq-patch-choose-head': { control: 'mq-patch-choose-head', label: 'Soft-Button CHOOSE HEAD' },
  'mq-patch-patch-it': { control: 'mq-patch-patch-it', label: 'Soft-Button PATCH IT' },
  'mq-patch-test': { control: 'mq-patch-test', label: 'Soft-Button TEST MODE' },
  'mq-choose-manufacturer': { control: 'mq-choose-manufacturer', label: 'Hersteller {manufacturer}' },
  'mq-choose-fixture': { control: 'mq-choose-fixture', label: 'Gerät {fixture}' },
  'mq-choose-mode': { control: 'mq-choose-mode', label: 'Modus {mode}' },
  'mq-encoder-1': { control: 'mq-encoder-1', label: 'Attribut-Encoder 1 (Col Wheel 1)' },
  'mq-colour-palette': { control: 'mq-palette-entry-{palette}', label: 'Freier Paletteneintrag {palette} (Colour-Fenster)' },
  'mq-group-view-groups': { control: 'mq-group-view-groups', label: 'Soft-Button VIEW GROUPS' },
  'mq-group-cell': { control: 'mq-group-cell-{groupSlot}', label: 'Freier Gruppeneintrag {groupSlot} (Group-Fenster)' },
  'mq-int-fader': { control: 'mq-int-fader-{head}', label: 'Fader Kopf {head} (Intensity-Fenster)' },
  'mq-setup-save-show': { control: 'mq-setup-save-show', label: 'Soft-Button SAVE SHOW' },
  'mq-setup-load-show': { control: 'mq-setup-load-show', label: 'Soft-Button LOAD SHOW' },
  'mq-load-usb': { control: 'mq-load-usb', label: 'Soft-Button USB DRIVE (LOAD SHOW)' },
  'mq-load-file': { control: 'mq-load-file', label: 'Showdatei {fileName}.shw' },
  'mq-save-name': { control: 'mq-save-name', label: 'Dateiname (SAVE SHOW)' },
  'mq-cuestack-current': { control: 'mq-cuestack-current', label: 'Aktueller Cue (Cue-Stack-Fenster)' }
};
