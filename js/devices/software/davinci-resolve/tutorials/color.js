/**
 * Tutorial DaVinci Resolve: Grundkorrektur auf der Color-Seite.
 * Quelle: DaVinci Resolve Reference Manual (Blackmagic Design) – Color-Seite,
 * Primaries Wheels (Lift, Gamma, Gain, Offset), Node Editor, Scopes.
 */
import { step } from '../../shared/components.js';

export default {
  id: 'dr-color',
  title: 'Color: Grundkorrektur',
  summary: 'Clip wählen, Node wählen, Lift, Gamma und Gain einstellen, Scopes lesen.',
  params: {},
  steps: [
    step('Wechsle unten im Seitenumschalter auf Color.', 'dr-page-color', null, { scenario: 'default', page: 'edit' }),
    step('Wähle in der Clip-Leiste unter dem Viewer den Clip „Interview_A.mov“.', 'dr-color-clip-interview', null, { page: 'color' }),
    step('Oben rechts ist der Node Graph. Jede Korrektur liegt in einem Node – Node 01 ist gewählt.', 'dr-node-1', null, { page: 'color', select: 'interview' }, { advance: 'next' }),
    step('Lift steuert die Schatten. Tippe auf + unter Lift oder zieh das Rad nach oben, um die Schatten leicht anzuheben.', 'dr-wheel-lift', null, { page: 'color' }),
    step('Gamma steuert die Mitteltöne. Stell Gamma mit + oder − ein.', 'dr-wheel-gamma', null, { page: 'color' }),
    step('Gain steuert die Lichter. Erhöhe Gain etwas mit +.', 'dr-wheel-gain', null, { page: 'color' }),
    step('Rechts unten zeigen die Scopes die Helligkeit objektiv. Die Parade zeigt Rot, Grün und Blau getrennt: unten schwarz, oben weiß.', 'dr-scopes', null, { page: 'color' }, { advance: 'next' })
  ]
};
