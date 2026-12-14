/**
 * Tutorial Dante Controller: Rio-Eingang auf QL1-Kanal routen (Abo anlegen).
 * Quelle: Audinate „Dante Controller User Guide“, Abschnitt Routing
 * (Empfänger abonnieren Sender; Kreuzung anklicken; grünes Häkchen = verbunden).
 */
import { step } from './common.js';

const grid = { tab: 'routing', expandRx: { ql1: true } };

export default {
  id: 'dc-route',
  title: 'Rio-Eingang → QL1-Kanal routen',
  summary: 'Abo im Routing-Raster anlegen und im Device View prüfen.',
  params: { txch: 1, rxch: 1 },
  steps: [
    step('Dante arbeitet mit Abos: Der Empfänger (Zeile) abonniert einen Sender (Spalte). Öffne den Reiter Routing.', 'dc-tab-routing', null, { scenario: 'route', tab: 'info' }),
    step('Klappe den Empfänger QL1 auf – tippe auf „+ QL1“ links im Raster.', 'dc-rx-device-ql1', null, { tab: 'routing' }),
    step('Oben stehen die Sender. Unter Rio1608-D2 findest du Spalte {txch} = Mikrofoneingang {txch} der Stagebox.', 'dc-tx-rio-ch', null, grid, { advance: 'next' }),
    step('Tippe auf die Kreuzung von Zeile QL1 {rxch} und Spalte Rio {txch}.', 'dc-xp-route', null, grid),
    step('Kurz gelb (wird verbunden), dann grünes Häkchen: Das Abo steht. Zur Kontrolle öffnest du den Device View.', 'dc-tool-device-view', null, { ...grid, ensure: [['ql1', '{rxch}', 'rio', '{txch}']] }),
    step('Reiter Receive des QL1: Kanal {rxch} zeigt „Connected To“ mit dem Rio-Kanal und Status Verbunden.', 'dc-dv-rx', null, { ...grid, deviceView: 'ql1', dvTab: 'receive' }, { advance: 'next' }),
    step('Fertig im Dante-Netz. Am QL1 legst du den Dante-Eingang {rxch} noch im INPUT PATCH auf einen Kanal (siehe QL1-Tutorial „Dante Patch“).', null, null, { ...grid, deviceView: null })
  ]
};
