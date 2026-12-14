/**
 * Tutorial SoundBase (Coord): Funkfrequenzen koordinieren.
 * Quelle: docs.soundbase.app (Coord: Frequenzkoordination, Spektrumanalyse).
 * // ANNAHME: Ablauf und Bezeichnungen der Schaltflächen schematisch, nicht
 * // mit der echten Oberfläche abgeglichen. Frequenzen = Demo-Werte.
 */
import { step } from '../../shared/components.js';

export default {
  id: 'sb-coordinate',
  title: 'Funkfrequenzen koordinieren',
  summary: 'Funkstrecke ins Inventar, Coordinate, Ergebnis im Spectrum prüfen (schematisch).',
  params: {},
  steps: [
    step('SoundBase besteht aus mehreren Apps. Für Funkfrequenzen öffnest du Coord.', 'sb-app-coord', null, { scenario: 'fresh', app: 'nexus' }),
    step('Im Inventory stehen alle Funkkanäle des Projekts – noch ohne Frequenz.', 'sb-nav-inventory', null, { app: 'coord', view: 'spectrum' }),
    step('Neue Funkstrecke dazu: tippe auf „+ Add device“.', 'sb-add', null, { view: 'inventory' }),
    step('Wähle Sennheiser EW-DX (Band Q1-9).', 'sb-add-model-ewdx', 'add-dialog', {}),
    step('Tippe auf Hinzufügen.', 'sb-add-confirm', 'add-dialog', { model: 'ewdx' }),
    step('Jetzt sind 6 Kanäle im Inventar. Coordinate berechnet Frequenzen, die sich nicht stören und belegte Bereiche meiden.', 'sb-coordinate', null, { ensureAdded: 'ewdx' }),
    step('Alle Kanäle haben eine Frequenz. Prüfe die Verteilung im Spectrum.', 'sb-nav-spectrum', null, { coordinated: true, view: 'inventory' }),
    step('Die Linien liegen außerhalb der grauen (belegten) Bereiche. Fertig – im nächsten Tutorial überträgst du sie auf die Empfänger.', 'sb-spectrum', null, { view: 'spectrum' }, { advance: 'next' })
  ]
};
