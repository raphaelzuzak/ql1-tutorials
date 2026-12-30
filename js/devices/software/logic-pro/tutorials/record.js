/**
 * Tutorial Logic Pro: Aufnahme starten – Spur aufnahmebereit schalten (R),
 * Eingang prüfen/setzen, Aufnahme starten und stoppen.
 * Quelle: Apple „Logic Pro User Guide“ – Aufnehmen (Record Enable, Input,
 * Aufnahmetaste R, Stopp mit Leertaste).
 */
import { step } from '../../shared/components.js';

export default {
  id: 'lp-record',
  title: 'Aufnahme starten',
  summary: 'Spur mit R aufnahmebereit schalten, Eingang im Inspector setzen, Aufnahme starten und stoppen.',
  params: { track: 2 },
  steps: [
    step('Wähle die Spur Vocals, auf der du aufnehmen willst.', 'lp-track-vocals', null, { scenario: 'default', select: 1 }),
    step('Tippe im Spurkopf von Vocals auf R (Record Enable). R leuchtet rot: Die Spur ist aufnahmebereit.', 'lp-track-rec', null, { select: '{track}' }),
    step('Prüfe den Eingang: Tippe im Inspector auf den Input-Slot der Spur.', 'lp-cs-input', null, { arm: ['{track}', true] }),
    step('Wähle den Eingang, an dem dein Mikrofon am Audio-Interface steckt – hier Input 2.', 'lp-input-2', 'input-menu', { track: '{track}' }),
    step('Mit I (Input Monitoring) hörst du das Eingangssignal schon vor der Aufnahme. Hier nur ansehen.', 'lp-track-input', null, { input: ['{track}', 'Input 2'] }, { advance: 'next' }),
    step('Starte die Aufnahme mit dem roten Aufnahmeknopf in der Control Bar (Taste R).', 'lp-transport-record', null, {}),
    step('Logic nimmt auf, die Abspielposition läuft. Stoppe mit Stopp (Leertaste). Die neue Region erscheint auf der Spur.', 'lp-transport-stop', null, {}),
    step('Fertig: Auf Vocals liegt eine neue Aufnahme. R bleibt aktiv, bis du es wieder ausschaltest.', 'lp-track-vocals', null, { stop: true }, { advance: 'next' })
  ]
};
