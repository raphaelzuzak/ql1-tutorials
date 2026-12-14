/**
 * Geräteübergreifend: Leuchten (Astera über die Astera App, Cameo Moving Heads)
 * an Chamsys QuickQ 20 / MQ250M bzw. grandMA3 light.
 *
 * Ein Baukasten erzeugt pro Pult ein Tutorial: Zubehör-Hinweis (Sender bzw.
 * DMX-Kabel) → Einstellungen an der Leuchte/App → Patch am Pult (Schritte aus
 * dem Geräte-Tutorial) → optional Farbe/Intensität vom Pult.
 *
 * Astera: Schritte aus den Tutorials der Astera App (astera-pair, astera-dmx).
 * Cameo: vorerst Textschritte ohne Ziel (deviceNote), bis das Gerätemodul Cameo
 * Moving Head live ist; dann hier dessen Ziele (target/screen) eintragen. Die
 * Setups in js/devices/connections.js schalten automatisch auf „live“.
 */
// UNSICHER: Cameo-Displaymenüs sinngemäß, bis das Gerätemodul mit Handbuch-Quellen vorliegt.
// UNSICHER: Modusname „Dim RGB“ in den Pult-Bibliotheken (gleiche Kanalzahl wählen).
import { accessoryStep, deviceNote, segment } from '../segments.js';
import qq20Patch from '../../../devices/chamsys/quickq20/tutorials/patch.js';
import qq20Intensity from '../../../devices/chamsys/quickq20/tutorials/intensity.js';
import mqPatch from '../../../devices/chamsys/mq250m/tutorials/patch.js';
import ma3Patch from '../../../devices/ma/grandma3light/tutorials/patch.js';
import asteraPair from '../../../devices/astera/app/tutorials/pair.js';
import asteraDmx from '../../../devices/astera/app/tutorials/dmx.js';

const CONSOLES = {
  quickq20: { label: 'QuickQ 20', patch: qq20Patch, control: qq20Intensity },
  mq250m: { label: 'MQ250M', patch: mqPatch },
  gma3light: { label: 'grandMA3 light', patch: ma3Patch }
};

const ASTERA = {
  device: 'astera-app',
  accessory: 'asterabox-art7',
  params: { search: 'Astera Titan', manufacturer: 'Astera', fixture: 'Titan Tube', mode: 'Dim RGB', channels: 4, universe: 1, address: 1, quantity: 4, fid: 101 },
  hint: 'Sender nötig: Ohne AsteraBox (oder anderen CRMX-Sender) am DMX-Ausgang kommt vom Pult nichts bei den Leuchten an. DMX OUT des Pults → DMX IN der AsteraBox.',
  steps: [
    ...segment('astera-app', asteraPair, { to: 5 }),
    ...segment('astera-app', asteraPair, { from: 6 }),
    ...segment('astera-app', asteraDmx)
  ]
};

const CAMEO = {
  device: 'cameo-moving-head',
  accessory: 'dmx-cable-5pin',
  params: { search: 'Cameo Auro', manufacturer: 'Cameo', fixture: 'Auro Spot 300', mode: 'Standard', channels: 16, universe: 1, address: 1, quantity: 2, fid: 101 },
  hint: 'DMX-Kabel: Pult DMX OUT → DMX IN des ersten Kopfes, DMX OUT → zweiter Kopf, am letzten Kopf ein Terminator.',
  steps: [
    deviceNote('cameo-moving-head', 'Cameo Moving Head: Öffne am Display das Menü und stelle den DMX-Modus {mode} ein.'),
    deviceNote('cameo-moving-head', 'Stelle die DMX-Startadresse {address} ein. Der zweite Kopf beginnt nach den Kanälen des ersten (hier {address} + {channels}).')
  ]
};

function build({ id, title, fixture, consoleId, keywords }) {
  const desk = CONSOLES[consoleId];
  const steps = [
    accessoryStep(fixture.accessory, fixture.hint),
    ...fixture.steps,
    ...segment(consoleId, desk.patch),
    // Steuer-Tutorial nutzt {fixture} als Fader-Nummer (Patch: {fixture} = Gerätename).
    ...(desk.control ? segment(consoleId, desk.control, { params: desk.control.params }) : [])
  ];
  return { id, title, summary: 'Zubehör, Einstellungen an der Leuchte und Patch am ' + desk.label + '.', keywords, params: { ...desk.patch.params, ...fixture.params }, steps };
}

export const FIXTURE_LINK_TUTORIALS = [
  build({ id: 'astera-via-chamsys', title: 'Astera-Leuchten am QuickQ 20', fixture: ASTERA, consoleId: 'quickq20', keywords: ['astera', 'titan', 'tube', 'crmx', 'sender', 'asterabox'] }),
  build({ id: 'astera-via-mq250m', title: 'Astera-Leuchten am MQ250M', fixture: ASTERA, consoleId: 'mq250m', keywords: ['astera', 'titan', 'tube', 'crmx', 'sender', 'asterabox'] }),
  build({ id: 'cameo-via-chamsys', title: 'Cameo Moving Heads am QuickQ 20', fixture: CAMEO, consoleId: 'quickq20', keywords: ['cameo', 'moving head', 'dmx', 'kabel', 'adresse'] }),
  build({ id: 'cameo-via-mq250m', title: 'Cameo Moving Heads am MQ250M', fixture: CAMEO, consoleId: 'mq250m', keywords: ['cameo', 'moving head', 'dmx', 'kabel', 'adresse'] }),
  build({ id: 'cameo-via-gma3', title: 'Cameo Moving Heads am grandMA3 light', fixture: CAMEO, consoleId: 'gma3light', keywords: ['cameo', 'moving head', 'dmx', 'kabel', 'adresse'] })
];
