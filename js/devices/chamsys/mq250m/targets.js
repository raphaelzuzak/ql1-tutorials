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
  /** Zifferntaste; {digit} kommt aus dem Schritt (z. B. params.quantity). */
  'mq-key-first': { control: 'mq-key-num-{first}', label: 'Ziffer {first} (Keypad)' },
  'mq-key-last': { control: 'mq-key-num-{last}', label: 'Ziffer {last} (Keypad)' },
  'mq-key-quantity': { control: 'mq-key-num-{quantity}', label: 'Ziffer {quantity} (Keypad)' },
  'mq-key-universe': { control: 'mq-key-num-{universe}', label: 'Ziffer {universe} (Keypad)' },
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
  'mq-cuestack-current': { control: 'mq-cuestack-current', label: 'Aktueller Cue (Cue-Stack-Fenster)' }
};
