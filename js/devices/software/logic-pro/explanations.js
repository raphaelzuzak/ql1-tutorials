/**
 * logic-pro/explanations.js – Erklärtexte (Format: js/explain/registry.js).
 * Präfixe der Strips: lp-cs = gewählte Spur (Inspector links), lp-aux = Aux
 * (Inspector rechts), lp-out = Stereo Out, lp-mx-<id> = Mixer.
 */
const strip = (who) => ({
  setting: { title: 'Setting', text: `Lädt oder speichert eine komplette Kanaleinstellung (${who}).` },
  eq: { title: 'EQ-Anzeige', text: 'Mini-Ansicht des Channel EQ. Ein Klick öffnet im Original den EQ.' },
  input: { title: 'Input', text: 'Eingang des Kanals: z. B. Input 1 des Audio-Interfaces. Beim Aux ist es der Bus, auf den die Sends gehen.' },
  fx: { title: 'Audio-FX-Slot {S}', text: 'Insert-Effekt im Channel Strip. Leerer Slot: antippen und ein Plugin wählen, z. B. Channel EQ oder Compressor. Belegter Slot: öffnet das Plugin-Fenster.', tip: 'Reihenfolge = Signalfluss: oben zuerst, z. B. Channel EQ vor Compressor. Tutorial: „Plugin einfügen“.' },
  send: { title: 'Send {S}', text: 'Schickt eine Kopie des Signals auf einen Bus, z. B. zum Hall-Aux. Antippen wählt den Bus; ein neuer Bus legt automatisch einen Aux-Kanal an.' },
  sendLevel: { title: 'Send-Pegel', text: 'Wie viel Signal auf den Bus geht (nach oben/unten ziehen). Bestimmt z. B. die Hallmenge.' },
  output: { title: 'Output', text: 'Wohin der Kanal geht, meist Stereo Out. Ein Send ist ein zusätzlicher Weg und ersetzt den Output nicht.' },
  pan: { title: 'Pan', text: 'Position im Stereobild (nach oben/unten ziehen): links −64 … rechts +63.' },
  fader: { title: 'Lautstärke-Fader', text: 'Pegel des Kanals (nach oben/unten ziehen). 0,0 dB = unverändert.' },
  mute: { title: 'Mute (M)', text: 'Schaltet den Kanal stumm.' },
  solo: { title: 'Solo (S)', text: 'Hört nur diesen Kanal (und andere Solo-Kanäle).' }
});
const table = (prefix, who) => {
  // Platzhalter des Slots: {1} bei einem *, {2} beim Mixer-Präfix mit eigenem *.
  const slot = prefix.includes('*') ? '{2}' : '{1}';
  const s = Object.fromEntries(Object.entries(strip(who)).map(([key, value]) => [key, { ...value, title: value.title.replace('{S}', slot) }]));
  return {
    [`${prefix}-setting`]: s.setting, [`${prefix}-eq`]: s.eq, [`${prefix}-input`]: s.input,
    [`${prefix}-fx-*`]: s.fx, [`${prefix}-send-*-level`]: s.sendLevel, [`${prefix}-send-*`]: s.send,
    [`${prefix}-output`]: s.output, [`${prefix}-pan`]: s.pan, [`${prefix}-fader`]: s.fader,
    [`${prefix}-mute`]: s.mute, [`${prefix}-solo`]: s.solo
  };
};

export const EXPLANATIONS = {
  'lp-menubar': { title: 'Menüleiste', text: 'Menüs von Logic Pro (File, Edit, Track, Mix …) – hier nur schematisch dargestellt.' },
  'lp-menu-*': { title: 'Menü', text: 'Menü von Logic Pro – in dieser Nachbildung ohne Untermenüs.' },
  'lp-menu-track': { title: 'Menü Track', text: 'Öffnet das Track-Menü: neue Spur über den Dialog „Neue Spur“ oder direkt eine neue Audio- bzw. Software-Instrument-Spur.' },
  'lp-menu-mix': { title: 'Menü Mix', text: 'Öffnet das Mix-Menü, z. B. um den Mixer ein- oder auszublenden (Taste X).' },
  'lp-menu-track-new': { title: 'Neue Spur …', text: 'Öffnet den Dialog „Neue Spur“: Spurtyp wählen, Eingang setzen, Erstellen.', tip: 'Tastenkürzel: Option-Cmd-N. Gleich wie „+“ über den Spurköpfen.' },
  'lp-menu-track-new-audio': { title: 'Neue Audiospur', text: 'Legt sofort eine neue Audiospur mit Input 1 an, ohne Dialog.', tip: 'Tastenkürzel: Option-Cmd-A.' },
  'lp-menu-track-new-instrument': { title: 'Neue Software-Instrument-Spur', text: 'Legt sofort eine neue Software-Instrument-Spur an, ohne Dialog.', tip: 'Tastenkürzel: Option-Cmd-S.' },
  'lp-menu-mix-mixer': { title: 'Mixer ein-/ausblenden', text: 'Zeigt oder versteckt den Mixer unter dem Spurbereich.', tip: 'Tastenkürzel: X.' },
  'lp-dropdown-*': { title: 'Menü', text: 'Aufgeklapptes Menü der Menüleiste (schematisch).' },
  'lp-library': { title: 'Library', text: 'Bibliothek mit Patches (Kanaleinstellungen und Sounds) für die gewählte Spur. Ein Patch antippen zeigt ihn am Spurkopf.' },
  'lp-library-group': { title: 'Library-Kategorie', text: 'Gruppe von Patches, z. B. Vocal oder Piano.' },
  'lp-library-patch': { title: 'Patch', text: 'Gespeicherte Kanaleinstellung mit Plugins und Sound. Antippen zeigt den Patch an der gewählten Spur (schematisch).' },
  'lp-browser': { title: 'Browser', text: 'Loops und Audiodateien des Projekts. Im Original zieht man sie von hier auf eine Spur.' },
  'lp-browser-tab': { title: 'Browser-Bereich', text: 'Umschalten zwischen Loops und Projekt-Audio (hier nur Beschriftung).' },
  'lp-browser-loop': { title: 'Loop', text: 'Vorgefertigter Loop, der im Original auf eine Spur gezogen wird.' },
  'lp-browser-file': { title: 'Projekt-Audio', text: 'Audiodatei, die im Projekt verwendet wird.' },
  'lp-track-*-input': { title: 'Input Monitoring (I)', text: 'Lässt das Eingangssignal von Spur {1} mithören, auch wenn nicht aufgenommen wird.' },
  'lp-titlebar': { title: 'Logic Pro', text: 'Digital Audio Workstation von Apple (nur macOS). Schematische Nachbildung mit Demo-Projekt.' },
  'lp-control-bar': { title: 'Control Bar', text: 'Transport, LCD und Schalter für Bereiche wie Inspector und Mixer.' },
  'lp-btn-library': { title: 'Library', text: 'Blendet links die Library mit Patches und Sounds für die gewählte Spur ein oder aus.' },
  'lp-btn-inspector': { title: 'Inspector (I)', text: 'Blendet links die Channel Strips der gewählten Spur ein oder aus.' },
  'lp-btn-mixer': { title: 'Mixer (X)', text: 'Öffnet unten den Mixer mit allen Kanälen, Aux-Kanälen und Stereo Out.' },
  'lp-btn-editors': { title: 'Editors (E)', text: 'Öffnet im Original den Editor der gewählten Region (Audio/Piano Roll).' },
  'lp-transport-rewind': { title: 'Zurückspulen', text: 'Springt einen Takt zurück.' },
  'lp-transport-forward': { title: 'Vorspulen', text: 'Springt einen Takt vor.' },
  'lp-transport-stop': { title: 'Stopp (Leertaste)', text: 'Hält die Wiedergabe an. Zweimal = zurück zum Anfang.' },
  'lp-transport-play': { title: 'Wiedergabe (Leertaste)', text: 'Startet oder stoppt die Wiedergabe ab der Abspielposition.' },
  'lp-transport-record': { title: 'Aufnahme (R)', text: 'Startet die Aufnahme auf allen Spuren mit aktivem R (Record Enable).' },
  'lp-cycle': { title: 'Cycle (C)', text: 'Wiederholt den gelben Bereich im Lineal in einer Schleife.' },
  'lp-lcd': { title: 'LCD', text: 'Zeigt Position (Takt, Schlag), Tempo, Taktart und Tonart.' },
  'lp-metronome': { title: 'Metronom (K)', text: 'Klick beim Aufnehmen und Abspielen ein-/ausschalten.' },
  'lp-countin': { title: 'Einzähler', text: 'Zählt vor der Aufnahme einen Takt ein.' },
  'lp-btn-browser': { title: 'Browser', text: 'Blendet rechts den Browser mit Loops und Projekt-Audio ein oder aus.' },
  'lp-inspector': { title: 'Inspector', text: 'Links die gewählte Spur, rechts ihr Ziel (Stereo Out oder der Aux ihrer ersten Send).' },
  'lp-inspector-region': { title: 'Region-Inspector', text: 'Einstellungen der gewählten Region (zugeklappt).' },
  'lp-cs-strip': { title: 'Channel Strip der Spur', text: 'Alle Einstellungen der gewählten Spur: Input, Plugins, Sends, Output, Pan, Lautstärke.' },
  'lp-aux-strip': { title: 'Aux-Kanal', text: 'Sammelt alles, was per Send auf seinen Bus geschickt wird – typisch für Hall oder Delay.' },
  'lp-out-strip': { title: 'Stereo Out', text: 'Summe aller Kanäle; geht an den Ausgang des Interfaces.' },
  'lp-track-new': { title: 'Neue Spur (+)', text: 'Öffnet den Dialog „Neue Spur“: Spurtyp wählen (z. B. Audio oder Software-Instrument), Eingang setzen, Erstellen.', tip: 'Tastenkürzel: Option-Cmd-N.' },
  'lp-tracks-area': { title: 'Spurbereich', text: 'Zeitachse mit den Regionen jeder Spur. Links die Spurköpfe.' },
  'lp-ruler': { title: 'Lineal', text: 'Takte des Projekts. Der gelbe Bereich ist der Cycle.' },
  'lp-playhead': { title: 'Abspielposition', text: 'Hier läuft gerade die Wiedergabe.' },
  'lp-track-*-mute': { title: 'Mute (M)', text: 'Schaltet Spur {1} stumm.' },
  'lp-track-*-solo': { title: 'Solo (S)', text: 'Hört nur Spur {1}.' },
  'lp-track-*-rec': { title: 'Record Enable (R)', text: 'Macht Spur {1} aufnahmebereit. Blinkt rot = nimmt bei Aufnahme auf.' },
  'lp-track-*': { title: 'Spurkopf {1}', text: 'Antippen wählt die Spur; der Inspector zeigt dann ihren Channel Strip.' },
  'lp-lane-*': { title: 'Spur {1}', text: 'Zeitachse der Spur mit ihren Regionen.' },
  'lp-region-*-*': { title: 'Region', text: 'Ein Stück Audio oder MIDI auf der Spur. Im Original verschiebbar, schneidbar, loopbar.' },
  'lp-mixer': { title: 'Mixer', text: 'Alle Kanäle nebeneinander: Spuren, Aux-Kanäle und Stereo Out.' },
  'lp-mixer-strip-*': { title: 'Mixer-Kanal', text: 'Channel Strip im Mixer – gleiche Bedienung wie im Inspector.' },
  ...table('lp-cs', 'gewählte Spur'),
  ...table('lp-aux', 'Aux'),
  ...table('lp-out', 'Stereo Out'),
  ...table('lp-mx-*', 'Mixer'),
  'lp-newtrack': { title: 'Neue Spur', text: 'Spurtyp wählen und Details einstellen.' },
  'lp-newtrack-type-*': { title: 'Spurtyp', text: 'Audio = Mikrofon/Line, Software-Instrument = MIDI mit virtuellem Instrument, Drummer = virtueller Schlagzeuger.' },
  'lp-newtrack-input': { title: 'Eingang', text: 'Eingang des Audio-Interfaces, an dem das Mikrofon oder Instrument steckt.' },
  'lp-newtrack-output': { title: 'Ausgang', text: 'Ziel der neuen Spur, normalerweise Stereo Out.' },
  'lp-newtrack-create': { title: 'Erstellen', text: 'Legt die Spur an und wählt sie aus.' },
  'lp-newtrack-cancel': { title: 'Abbrechen', text: 'Schließt den Dialog ohne neue Spur.' },
  'lp-plugin-menu': { title: 'Plugin-Menü', text: 'Kategorien der mitgelieferten Plugins. Eine Kategorie zeigt die Plugins daneben.' },
  'lp-plugin-cat-*': { title: 'Kategorie', text: 'Zeigt die Plugins dieser Kategorie.' },
  'lp-plugin-none': { title: 'Kein Plugin', text: 'Lässt den Slot leer bzw. entfernt das Plugin.' },
  'lp-plugin-window': { title: 'Plugin-Fenster', text: 'Bedienoberfläche des Plugins (hier schematisch).' },
  'lp-plugin-close': { title: 'Schließen', text: 'Schließt das Plugin-Fenster. Das Plugin bleibt aktiv.' },
  'lp-plugin-*': { title: 'Plugin', text: 'Fügt dieses Plugin in den gewählten Slot ein.' },
  'lp-send-menu': { title: 'Send-Menü', text: 'Wählt den Bus für diesen Send. Ein neuer Bus legt automatisch einen Aux an.' },
  'lp-send-bus-*': { title: 'Bus {1}', text: 'Send auf Bus {1}. Gibt es noch keinen Aux mit Input Bus {1}, legt Logic ihn an.' },
  'lp-send-none': { title: 'Kein Send', text: 'Schließt das Menü ohne Änderung.' }
};
