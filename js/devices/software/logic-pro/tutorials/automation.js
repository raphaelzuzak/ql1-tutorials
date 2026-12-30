/**
 * Tutorial Logic Pro: Automation – Automation anzeigen (Taste A), Parameter
 * Volume wählen und Automationspunkte setzen.
 * Quelle: Apple „Logic Pro User Guide“ – Automation (Automation anzeigen,
 * Automationsparameter, Punkte mit dem Zeiger-Werkzeug setzen).
 * // ANNAHME: Punkte werden hier durch einfaches Antippen der Spur gesetzt.
 */
import { step } from '../../shared/components.js';
import { AUTOMATION } from '../config.js';

const [p1, p2, p3] = AUTOMATION.tutorialPoints;

export default {
  id: 'lp-automation',
  title: 'Automation',
  summary: 'Automation anzeigen, Volume wählen und Lautstärkeverlauf mit Automationspunkten zeichnen.',
  params: { track: 2 },
  steps: [
    step('Automation speichert Änderungen wie Lautstärke oder Pan über die Zeit. Wähle die Spur Vocals.', 'lp-track-vocals', null, { scenario: 'default' }),
    step('Blende die Automation ein: Tippe auf „Automation (A)“ über den Spurköpfen (Taste A).', 'lp-btn-automation', null, { select: '{track}' }),
    step('Im Spurkopf steht jetzt der Automationsparameter. Tippe darauf, um ihn zu wählen.', 'lp-track-auto-param', null, { automation: true }),
    step('Wähle Volume – die Lautstärke der Spur.', 'lp-auto-param-volume', 'auto-menu', { track: '{track}' }),
    step('Auf der Spur liegt eine gelbe Linie. Tippe bei Takt 3 auf die Spur, um einen ersten Punkt zu setzen.', 'lp-auto-spot-1', null, { autoParam: ['{track}', 'volume'] }),
    step('Setze bei Takt 7 einen zweiten Punkt weiter unten – die Lautstärke sinkt dazwischen.', 'lp-auto-spot-2', null, { autoPoint: ['{track}', p1[0], p1[1]] }),
    step('Setze bei Takt 11 einen dritten Punkt weiter oben – die Lautstärke steigt wieder.', 'lp-auto-spot-3', null, { autoPoint: ['{track}', p2[0], p2[1]] }),
    step('Fertig: Die gelbe Linie ist der Lautstärkeverlauf. Beim Abspielen folgt der Fader diesen Punkten.', 'lp-auto-spot-3', null, { autoPoint: ['{track}', p3[0], p3[1]] }, { advance: 'next' })
  ]
};
