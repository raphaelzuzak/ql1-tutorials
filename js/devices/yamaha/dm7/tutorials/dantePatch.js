/**
 * DM7 Tutorial: Dante-Patch (Rio → DM7).
 * // ANNAHME: Vereinfachte Matrix für Rio3224-D2 auf DM7 Input CH 1–4. Im realen Einsatz muss die Rio zuvor im Dante-Netzwerk (Dante Controller oder DM7 Dante Setup) auf 96 kHz und gemountet sein.
 */
export default {
  id: 'dm7-dante-patch',
  title: 'Dante-Patch (Rio → DM7)',
  summary: 'Stagebox-Eingang über DANTE PATCH einem DM7-Eingangskanal zuweisen.',
  params: { channel: 1, danteCh: 2 },
  steps: [
    {
      text: 'Stelle sicher, dass DM7 und Stagebox (z. B. Rio3224-D2) im selben Dante-Netzwerk laufen und auf 96 kHz synchronisiert sind. Öffne dann DANTE PATCH.',
      target: 'dm7-tab-dante',
      screen: null
    },
    {
      text: 'In der Patch-Matrix stehen links die DM7-Eingangskanäle (Zeilen) und oben die Dante-Kanäle der Rio3224-D2 (Spalten). Tippe auf die Kreuzung für CH {channel} ← Rio {danteCh}.',
      target: 'dm7-patch-cell',
      screen: 'dante-patch'
    },
    {
      text: 'Der Patch ist aktiv (lila markiert). Schließe das Fenster oder wechsle zu CH VIEW, um das anliegende Signal am Kanal zu prüfen.',
      target: 'dm7-scr-close',
      screen: 'dante-patch'
    },
    {
      text: 'Fertig! Dante-Kanal {danteCh} der Stagebox liegt nun auf DM7-Kanal {channel}.',
      target: null,
      screen: null
    }
  ]
};
