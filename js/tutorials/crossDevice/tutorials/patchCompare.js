/**
 * Geräteübergreifend: dieselben Moving Heads am QuickQ 20 und am MQ250M patchen.
 * Die Pult-Schritte stammen aus den Geräte-Tutorials (Quellen dort).
 */
import { accessoryStep, segment } from '../segments.js';
import qq20Patch from '../../../devices/chamsys/quickq20/tutorials/patch.js';
import mqPatch from '../../../devices/chamsys/mq250m/tutorials/patch.js';

export default {
  id: 'chamsys-patch-compare',
  title: 'Patch-Vergleich QuickQ 20 ↔ MQ250M',
  summary: 'Dieselben 4 Moving Heads (DMX-Kabel, Universe 1, Adresse 1) erst am QuickQ, dann am MQ250M patchen.',
  keywords: ['patch', 'patchen', 'vergleich', 'unterschied', 'beide', 'moving head', 'adresse'],
  params: { ...qq20Patch.params },
  steps: [
    accessoryStep('dmx-cable-5pin', 'Verkabelung: DMX OUT des Pults → DMX IN des ersten Kopfes, weiter per Daisy Chain, am letzten Kopf ein Terminator. Am Kopf: Modus {mode}, Startadresse {address}.'),
    ...segment('quickq20', qq20Patch, { from: 1 }),
    ...segment('mq250m', mqPatch, { replace: { 0: { text: 'Jetzt am MQ250M: Drücke PATCH. Statt des Touch-Menüs gibt es hier eine eigene Taste.' } } })
  ]
};
