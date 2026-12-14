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
  'qq20-mode-grp': { control: 'qq20-mode-grp', label: 'MODE-Taste GRP' },
  'qq20-mode-cue': { control: 'qq20-mode-cue', label: 'MODE-Taste CUE' },
  /** Zweite Fixture-Taste, z. B. für eine Gruppe aus zwei Fixtures. */
  'qq20-fixture-bump-b': { control: 'qq20-fixture-{fixtureB}-bump', label: 'Bump-Taste unter Fixture-Fader {fixtureB}' },
  /** Select-Taste eines Multifunktions-Faders im GRP-/CUE-Modus (gleiche Taste wie die Bump-Taste). */
  'qq20-slot-bump': { control: 'qq20-fixture-{slot}-bump', label: 'Select-Taste unter Multifunktions-Fader {slot}' },
  'qq20-col-hue': { control: 'qq20-col-hue', label: 'HUE-Encoder (COL MIX)' },
  'qq20-col-sat': { control: 'qq20-col-sat', label: 'SAT-Encoder (COL MIX)' },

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
  'qq20-screen-action': { control: 'qq20-screen-action', label: 'Action (Touchscreen)' },
  'qq20-screen-tab-colour': { control: 'qq20-screen-tab-colour', label: 'Reiter Colour (Touchscreen)' },
  'qq20-screen-groups': { control: 'qq20-screen-groups', label: 'Groups (Touchscreen, Ablage)' },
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
  'qq20-cuestack-goto': { control: 'qq20-cuestack-goto', label: '„Go To Cue“ (Cue-Liste)' },
  'qq20-palette-add': { control: 'qq20-palette-add', label: 'Grünes + (Colour-Fenster)' },
  'qq20-palette-saved': { control: 'qq20-palette-saved', label: 'Neue Palette (Colour-Fenster)' },
  'qq20-action-release-all': { control: 'qq20-action-release-all', label: '„Release All“ (Action-Menü)' },
  'qq20-menu-files': { control: 'qq20-menu-files', label: 'Files (Main Menu)' },
  'qq20-files-save': { control: 'qq20-files-save', label: '„Save Show“ (Files)' },
  'qq20-files-backup': { control: 'qq20-files-backup', label: '„Backup Show to USB“ (Files)' }
};
