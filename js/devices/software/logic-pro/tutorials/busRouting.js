/**
 * Tutorial Logic Pro: Hall über Bus und Aux (Send-Effekt).
 * Quelle: Apple „Logic Pro User Guide“ – Sends und Aux-Channel-Strips (Send auf
 * Bus erzeugt einen Aux mit diesem Bus als Input), Mixer (X).
 * // UNSICHER: Startpegel neuer Sends (hier 0 dB) nicht mit Logic abgeglichen.
 */
import { step } from '../../shared/components.js';
import { LEVELS } from '../config.js';

export default {
  id: 'lp-bus',
  title: 'Bus-Routing mit Hall (Aux)',
  summary: 'Send auf Bus 1, Aux wird angelegt, ChromaVerb auf den Aux, Send-Pegel und Output-Routing prüfen.',
  params: { track: 2 },
  steps: [
    step('Hall kommt meist auf einen eigenen Aux-Kanal, den mehrere Spuren per Send nutzen. Wähle die Spur Vocals.', 'lp-track-vocals', null, { scenario: 'default' }),
    step('Im Inspector unter Sends: Tippe auf den freien Send-Slot.', 'lp-cs-send-1', null, { select: '{track}' }),
    step('Wähle Bus › Bus 1.', 'lp-send-bus-1', 'send-menu', { strip: 'track', slot: 1 }),
    step('Logic legt automatisch „Aux 1“ an (Input: Bus 1). Er erscheint rechts im Inspector.', 'lp-aux-strip', null, { ensureSend: ['{track}', 1, 1] }, { advance: 'next' }),
    step('Tippe beim Aux auf den ersten Audio-FX-Slot.', 'lp-aux-fx-1', null, {}),
    step('Wähle die Kategorie Reverb.', 'lp-plugin-cat-reverb', 'plugin-menu', { strip: 'aux', slot: 1 }),
    step('Wähle ChromaVerb.', 'lp-plugin-chromaverb', 'plugin-menu', { strip: 'aux', slot: 1, open: 'reverb' }),
    step('Im Hall auf dem Aux stellst du Dry auf 0 und Wet auf 100 % – die Mischung machst du über den Send. Schließe das Fenster.', 'lp-plugin-close', 'plugin-window', { strip: 'aux', plugin: 'chromaverb', ensureFx: ['aux', 1, 'chromaverb'] }),
    step(`Der Regler neben „Bus 1“ ist der Send-Pegel = Hallmenge. Ziehe ihn nach unten, z. B. auf ${LEVELS.tutorialSendDb} dB (oder tippe ihn an, dann setze ich den Wert).`, 'lp-cs-send-1-level', null, {}),
    step('Output-Routing: Der Output des Aux 1 steht auf Stereo Out – so kommt der Hall in die Summe. (Hier nur ansehen.)', 'lp-aux-output', null, { sendLevel: ['{track}', 1, LEVELS.tutorialSendDb] }, { advance: 'next' }),
    step('Der Output der Spur Vocals bleibt ebenfalls Stereo Out. Der Send ist ein zusätzlicher Weg zum Hall, er ersetzt den Output nicht.', 'lp-cs-output', null, {}, { advance: 'next' }),
    step('Öffne den Mixer (Taste X), um alles im Überblick zu sehen.', 'lp-btn-mixer', null, {}),
    step('Im Mixer: Vocals mit Send auf Bus 1, Aux 1 mit ChromaVerb, beide gehen auf Stereo Out. Fertig.', 'lp-mixer-aux', null, { mixer: true }, { advance: 'next' })
  ]
};
