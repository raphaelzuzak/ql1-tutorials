/**
 * grandma3light/targets.js – Highlight-Ziele des grandMA3 light.
 * Schema wie js/tutorials/targets.js; Schlüssel mit Präfix "ma3-".
 * Ein `view` fehlt absichtlich: Das Pult hat nur eine Ansicht (#gma3light).
 */
export const TARGETS = {
  // --- Command-Tasten und Zahlenfeld ------------------------------------------
  'ma3-key-menu': { control: 'ma3-key-menu', label: 'Menu-Taste' },
  'ma3-key-fixture': { control: 'ma3-key-fixture', label: 'Fixture-Taste' },
  'ma3-key-thru': { control: 'ma3-key-thru', label: 'Thru (Zahlenfeld)' },
  'ma3-key-at': { control: 'ma3-key-at', label: 'At (Zahlenfeld)' },
  'ma3-key-full': { control: 'ma3-key-full', label: 'Full-Taste' },
  'ma3-key-please': { control: 'ma3-key-please', label: 'Please (Zahlenfeld)' },
  'ma3-key-dot': { control: 'ma3-key-dot', label: 'Punkt (Zahlenfeld)' },
  'ma3-key-store': { control: 'ma3-key-store', label: 'Store-Taste' },
  'ma3-key-clear': { control: 'ma3-key-clear', label: 'Clear-Taste' },
  'ma3-key-select': { control: 'ma3-key-select', label: 'Select-Taste' },
  /** Zifferntasten; der Wert kommt aus den Tutorial-Parametern. */
  'ma3-key-first': { control: 'ma3-key-num-{first}', label: 'Ziffer {first}' },
  'ma3-key-last': { control: 'ma3-key-num-{last}', label: 'Ziffer {last}' },
  'ma3-key-quantity': { control: 'ma3-key-num-{quantity}', label: 'Ziffer {quantity}' },
  'ma3-key-universe': { control: 'ma3-key-num-{universe}', label: 'Ziffer {universe}' },
  'ma3-key-address': { control: 'ma3-key-num-{address}', label: 'Ziffer {address}' },

  // --- Executoren und Master-Bereich -------------------------------------------
  'ma3-exec-key': { control: 'ma3-exec-{executor}-key', label: 'Executor-Taste {executor}' },
  'ma3-exec-fader': { control: 'ma3-exec-{executor}-fader', label: 'Executor-Fader {executor}' },
  'ma3-letterbox-exec': { control: 'ma3-letterbox-exec', label: 'Letterbox-Screen 9 (Executor-Beschriftung)' },
  'ma3-master-fader-1': { control: 'ma3-master-fader-1', label: 'Master-Fader 1' },
  'ma3-master-go-plus': { control: 'ma3-master-go-plus', label: 'Go+ [large]' },
  'ma3-master-go-minus': { control: 'ma3-master-go-minus', label: 'Go− [large]' },
  'ma3-master-pause': { control: 'ma3-master-pause', label: 'Pause [large]' },
  'ma3-grand-master': { control: 'ma3-grand-master', label: 'Grand Master (Knob)' },

  // --- Bildschirme ---------------------------------------------------------------
  'ma3-cmdline': { control: 'ma3-cmdline', label: 'Befehlszeile (Screen 1)' },
  'ma3-seq-current': { control: 'ma3-seq-current', label: 'Aktiver Cue (Sequence Sheet, Command Screen 6)' },
  'ma3-menu-patch': { control: 'ma3-menu-patch', label: 'Patch (Menu-Pop-up)' },
  'ma3-patch-insert': { control: 'ma3-patch-insert', label: 'Insert New Fixture' },
  'ma3-patch-close': { control: 'ma3-patch-close', label: 'Patch schließen' },
  'ma3-lib-manufacturer': { control: 'ma3-lib-manufacturer', label: 'Hersteller {manufacturer}' },
  'ma3-lib-fixture': { control: 'ma3-lib-fixture', label: 'Fixture {fixture}' },
  'ma3-lib-mode': { control: 'ma3-lib-mode', label: 'Mode {mode}' },
  'ma3-lib-select': { control: 'ma3-lib-select', label: 'Select' },
  'ma3-wiz-quantity': { control: 'ma3-wiz-quantity', label: 'Feld Quantity' },
  'ma3-wiz-patch': { control: 'ma3-wiz-patch', label: 'Feld Patch' },
  'ma3-wiz-create': { control: 'ma3-wiz-create', label: 'Create !' },
  'ma3-save-exit': { control: 'ma3-save-exit', label: 'Save and Exit' }
};
