/**
 * quickq20/targets.js – Highlight-Ziele des QuickQ 20.
 *
 * Gleiches Schema wie js/tutorials/targets.js ({ control, label }); die
 * Einträge werden beim Start ins zentrale Register übernommen. Alle Schlüssel
 * beginnen mit "qq20-", damit sie nie mit QL1-Zielen kollidieren. Ein `view`
 * fehlt absichtlich: Das Pult hat nur eine Ansicht (#quickq20).
 */
export const TARGETS = {
  // --- Fixtures / Modus ------------------------------------------------------
  'qq20-section-fixtures': { control: 'qq20-section-fixtures', label: 'Bereich FIXTURES' },
  'qq20-fixture-fader': { control: 'qq20-fixture-{fixture}-fader', label: 'Fixture-Fader {fixture}' },
  'qq20-fixture-bump': { control: 'qq20-fixture-{fixture}-bump', label: 'Bump-Taste unter Fixture-Fader {fixture}' },
  'qq20-mode-fix': { control: 'qq20-mode-fix', label: 'MODE-Taste FIX' },
  'qq20-mode-cue': { control: 'qq20-mode-cue', label: 'MODE-Taste CUE' },
  'qq20-col-hue': { control: 'qq20-col-hue', label: 'HUE-Encoder (COL MIX)' },

  // --- Playback / Master -----------------------------------------------------
  'qq20-playback-fader': { control: 'qq20-playback-{playback}-fader', label: 'Playback-Fader {playback}' },
  'qq20-playback-bump': { control: 'qq20-playback-{playback}-bump', label: 'Bump-Taste Playback {playback}' },
  'qq20-grand-master': { control: 'qq20-grand-master', label: 'Grand Master' },
  'qq20-go': { control: 'qq20-go', label: 'GO-Taste (▶, MASTER)' },
  'qq20-pause': { control: 'qq20-pause', label: 'Pause-Taste (❚❚, MASTER)' },

  // --- Touchscreen: Grundansicht --------------------------------------------
  'qq20-screen-menu': { control: 'qq20-screen-menu', label: 'Main-Menu-Symbol (Touchscreen)' },
  'qq20-screen-record': { control: 'qq20-screen-record', label: 'Record (Touchscreen)' },
  'qq20-screen-clear': { control: 'qq20-screen-clear', label: 'Clear (Touchscreen)' },
  'qq20-screen-preview': { control: 'qq20-screen-preview-{playback}', label: 'Playback-Vorschau {playback} (Touchscreen)' },

  // --- Touchscreen: Fenster (screens.js) ------------------------------------
  'qq20-menu-patch': { control: 'qq20-menu-patch', label: 'Patch (Main Menu)' },
  'qq20-patch-add': { control: 'qq20-patch-add', label: '+ (Patch-Fenster)' },
  'qq20-patch-search': { control: 'qq20-patch-search', label: 'Suchfeld „Find Fixtures“' },
  'qq20-patch-manufacturer': { control: 'qq20-patch-manufacturer', label: 'Hersteller {manufacturer}' },
  'qq20-patch-fixture': { control: 'qq20-patch-fixture', label: 'Fixture {fixture}' },
  'qq20-patch-mode': { control: 'qq20-patch-mode', label: 'Modus {mode}' },
  'qq20-patch-universe': { control: 'qq20-patch-universe', label: 'Feld Universe' },
  'qq20-patch-address': { control: 'qq20-patch-address', label: 'Feld Start Address' },
  'qq20-patch-quantity': { control: 'qq20-patch-quantity', label: 'Feld Anzahl' },
  'qq20-patch-confirm': { control: 'qq20-patch-confirm', label: 'Patch-Taste (unten rechts)' },
  'qq20-cuestack-change': { control: 'qq20-cuestack-change', label: '„Change to Cue Stack“' },
  'qq20-cuestack-running': { control: 'qq20-cuestack-running', label: 'Laufender Cue (Cue-Liste)' },
  'qq20-cuestack-goto': { control: 'qq20-cuestack-goto', label: '„Go To Cue“ (Cue-Liste)' }
};
