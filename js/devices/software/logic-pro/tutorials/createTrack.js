/**
 * Tutorial Logic Pro: Spur anlegen – Audiospur und Software-Instrument-Spur
 * über den Dialog „Neue Spur“, danach Audiospur aufnehmen.
 * Quelle: Apple „Logic Pro User Guide“ – Spuren hinzufügen (Dialog „Neue Spur“,
 * Option-Cmd-N), Record Enable, Aufnahme (R), Stopp (Leertaste).
 */
import { step } from '../../shared/components.js';

export default {
  id: 'lp-create-track',
  title: 'Neue Spur anlegen',
  summary: 'Audiospur mit Eingang und Software-Instrument-Spur über den Dialog „Neue Spur“ anlegen, Audiospur aufnehmen.',
  params: {},
  steps: [
    step('Tippe auf „+“ über den Spurköpfen (Tastenkürzel: Option-Cmd-N).', 'lp-track-new', null, { scenario: 'default' }),
    step('Wähle den Spurtyp Audio – für Mikrofon, Gitarre oder Line-Signale.', 'lp-newtrack-type-audio', 'new-track', { type: 'instrument', inputIndex: 0 }),
    step('Eingang = Buchse am Audio-Interface, an der das Mikro steckt (hier Input 1). Ausgang bleibt Stereo Out.', 'lp-newtrack-input', 'new-track', { type: 'audio', inputIndex: 0 }, { advance: 'next' }),
    step('Tippe auf Erstellen.', 'lp-newtrack-create', 'new-track', { type: 'audio', inputIndex: 0 }),
    step('Die neue Spur „Audio 5“ ist angelegt und ausgewählt. Jetzt eine Software-Instrument-Spur: tippe wieder auf „+“.', 'lp-track-new', null, { ensureTrack: 'audio', select: 5 }),
    step('Wähle „Software-Instrument“ – für virtuelle Instrumente, die per MIDI gespielt werden.', 'lp-newtrack-type-instrument', 'new-track', { type: 'audio', inputIndex: 0, ensureTrack: 'audio' }),
    step('Tippe auf Erstellen.', 'lp-newtrack-create', 'new-track', { type: 'instrument', inputIndex: 0, ensureTrack: 'audio' }),
    step('Die Spur „Inst 6“ ist angelegt. Software-Instrumente haben kein R, sondern werden über die Tastatur oder ein MIDI-Keyboard gespielt. Wähle wieder die Audiospur „Audio 5“.', 'lp-track-new-audio', null, { ensureTrack: ['audio', 'instrument'], select: 6 }),
    step('Tippe bei „Audio 5“ auf R, damit die Spur aufnahmebereit ist.', 'lp-track-new-rec', null, { select: 5 }),
    step('Starte die Aufnahme mit dem roten Knopf in der Control Bar (Taste R).', 'lp-transport-record', null, { arm: [5, true] }),
    step('Stoppe mit Stopp (Leertaste). Die neue Region erscheint auf der Spur.', 'lp-transport-stop', null, {})
  ]
};
