/**
 * Geräteübergreifend: Pult-Umstieg MQ250M ↔ grandMA3 light – dieselbe Fixture patchen.
 * Die Pult-Schritte stammen aus den Geräte-Tutorials (Quellen dort).
 */
// UNSICHER: Modusname in der MA-Library kann vom MagicQ-Namen abweichen (gleiche Kanalzahl wählen).
import { accessoryStep, segment } from '../segments.js';
import mqPatch from '../../../devices/chamsys/mq250m/tutorials/patch.js';
import ma3Patch from '../../../devices/ma/grandma3light/tutorials/patch.js';

export default {
  id: 'chamsys-ma3-patch-compare',
  title: 'Patch-Vergleich MQ250M ↔ grandMA3 light',
  summary: 'Dieselbe Fixture am MQ250M (PATCH IT, Anzahl @ Universe - Adresse) und am grandMA3 light (Insert New Fixture) patchen.',
  keywords: ['patch', 'patchen', 'vergleich', 'unterschied', 'grandma', 'ma3', 'umstieg', 'wechsel'],
  params: { ...mqPatch.params, fid: 101 },
  steps: [
    accessoryStep('dmx-cable-5pin', 'Verkabelung wie immer: DMX OUT des Pults → DMX IN der ersten Fixture, Daisy Chain, Terminator. Am Gerät: Modus {mode} ({channels} Kanäle), Adresse {address}.'),
    ...segment('mq250m', mqPatch),
    ...segment('gma3light', ma3Patch, { replace: { 0: { text: 'Jetzt am grandMA3 light: Drücke Menu. Statt „Anzahl @ Universe - Adresse“ füllst du hier einen Wizard aus.' } } })
  ]
};
