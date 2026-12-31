/**
 * logic-pro/targets.js – Highlight-Ziele (Schema: js/tutorials/targets.js).
 * Schlüssel mit Präfix "lp-"; {platzhalter} aus den Tutorial-Parametern
 * (plugin, category, track). Feinabstimmung über `highlight` hier zentral.
 */
const t = (control, label, highlight) => ({ control, label, ...(highlight ? { highlight } : {}) });

export const TARGETS = {
  'lp-track-new': t('lp-track-new', '„+“ Neue Spur'),
  'lp-newtrack-type-audio': t('lp-newtrack-type-audio', 'Spurtyp Audio'),
  'lp-newtrack-type-instrument': t('lp-newtrack-type-instrument', 'Spurtyp Software-Instrument'),
  'lp-track-new-audio': t('lp-track-5', 'Neue Audiospur „Audio 5“'),
  'lp-newtrack-input': t('lp-newtrack-input', 'Eingang der neuen Spur'),
  'lp-newtrack-create': t('lp-newtrack-create', 'Erstellen'),
  'lp-track-new-rec': t('lp-track-5-rec', 'R (Record Enable) der neuen Spur'),
  'lp-track-vocals': t('lp-track-{track}', 'Spur Vocals'),
  'lp-transport-record': t('lp-transport-record', 'Aufnahme (R)'),
  'lp-transport-stop': t('lp-transport-stop', 'Stopp (Leertaste)'),
  'lp-cs-fx-1': t('lp-cs-fx-1', 'Freier Audio-FX-Slot'),
  'lp-plugin-cat': t('lp-plugin-cat-{category}', 'Kategorie {categoryLabel}'),
  'lp-plugin-item': t('lp-plugin-{plugin}', '{pluginName}'),
  'lp-cs-fx-2': t('lp-cs-fx-2', 'Audio-FX-Slot 2'),
  'lp-plugin-cat-2': t('lp-plugin-cat-{category2}', 'Kategorie {categoryLabel2}'),
  'lp-plugin-item-2': t('lp-plugin-{plugin2}', '{pluginName2}'),
  'lp-plugin-close': t('lp-plugin-close', 'Plugin-Fenster schließen'),
  'lp-cs-send-1': t('lp-cs-send-1', 'Freier Send-Slot'),
  'lp-send-bus-1': t('lp-send-bus-1', 'Bus 1'),
  'lp-aux-strip': t('lp-aux-strip-zone', 'Aux 1 (automatisch angelegt)'), // Zoom-Anker oben im Aux-Kanalzug: der ganze Kanalzug ist bei 1920 px zu hoch für eine Zoom-Zone
  'lp-aux-fx-1': t('lp-aux-fx-1', 'Audio-FX-Slot des Aux'),
  'lp-plugin-cat-reverb': t('lp-plugin-cat-reverb', 'Kategorie Reverb'),
  'lp-plugin-chromaverb': t('lp-plugin-chromaverb', 'ChromaVerb'),
  'lp-cs-send-1-level': t('lp-cs-send-1-level', 'Send-Pegel Bus 1'),
  'lp-aux-output': t('lp-aux-output', 'Output des Aux 1'),
  'lp-cs-output': t('lp-cs-output', 'Output der Spur Vocals'),
  'lp-btn-mixer': t('lp-btn-mixer', 'Mixer (X)'),
  'lp-mixer-aux': t('lp-mixer-aux-zone', 'Aux 1 im Mixer'), // kleiner Zoom-Anker, damit ein Tipp in die Zone nicht auf dem Ziel landet
  'lp-track-rec': t('lp-track-{track}-rec', 'R (Record Enable) der Spur'),
  'lp-cs-input': t('lp-cs-input', 'Input-Slot der Spur'),
  'lp-input-2': t('lp-input-2', 'Input 2'),
  'lp-track-input': t('lp-track-{track}-input', 'I (Input Monitoring) der Spur'),
  'lp-btn-automation': t('lp-btn-automation', 'Automation (A)'),
  'lp-track-auto-param': t('lp-track-{track}-auto-param', 'Automationsparameter im Spurkopf'),
  'lp-auto-param-volume': t('lp-auto-param-volume', 'Volume'),
  'lp-auto-lane': t('lp-auto-lane-{track}', 'Automationsspur'),
  'lp-auto-spot-1': t('lp-auto-spot-{track}-1', 'Stelle für Punkt 1 (Takt 3)'),
  'lp-auto-spot-2': t('lp-auto-spot-{track}-2', 'Stelle für Punkt 2 (Takt 7)'),
  'lp-auto-spot-3': t('lp-auto-spot-{track}-3', 'Stelle für Punkt 3 (Takt 11)')
};
