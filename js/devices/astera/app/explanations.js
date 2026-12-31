/**
 * astera/app/explanations.js – Erklärtexte (Antippen) der Astera App.
 * Schlüssel = data-control-ID (Präfix "aa-"); Muster mit * siehe README „Erklärfenster“.
 * Nur Text, höchstens EXPLAIN.maxTextLength Zeichen.
 */
export default {
  // Kopfzeile und Reiter
  'aa-bridge-chip': { title: 'Bridge', text: 'Zeigt die Bluetooth-Bridge (z. B. AsteraBox), über die die App die Leuchten steuert. Antippen öffnet die Bridge-Liste.' },
  'aa-menu': { title: 'Menü', text: 'Öffnet My Bridges, Actions for all lights (u. a. DMX Configuration), Minimum Runtime und die Handbücher.' },
  'aa-tabbar': 'Die fünf Bereiche der App: Lights, Targets, Programs, Edit und Brightness.',
  'aa-tab-lights': { title: 'Lights', text: 'Alle gekoppelten Leuchten mit Modell, Signal und Akku. Hier koppelst du neue Leuchten.' },
  'aa-tab-targets': { title: 'Targets', text: 'Gruppen von Leuchten (Sync set, Flow set oder einzeln). Programme und Farben gehen an die gewählten Targets.' },
  'aa-tab-programs': { title: 'Programs', text: 'Die Effekte und Farbstimmungen. Antippen startet das Programm auf den gewählten Targets.' },
  'aa-tab-editor': { title: 'Edit', text: 'Bearbeitet ein Programm: Effektart, Farben, Speed, Crossfade, Stroboskop und Helligkeit.' },
  'aa-tab-brightness': { title: 'Brightness', text: 'Master-Helligkeit für alles und ein Schieber für jedes Target.' },

  // Lights
  'aa-lights-list': 'Die gekoppelten Leuchten. Antippen wählt sie aus, dann steht der Zauberstab zur Verfügung.',
  'aa-light-*': { title: 'Leuchte', text: 'Antippen wählt die Leuchte aus. Rechts: Steuerquelle, Funksignal und Akkustand.' },
  'aa-lights-all': { title: 'Select all', text: 'Wählt alle Leuchten aus oder hebt die Auswahl wieder auf.' },
  'aa-lights-pair': { title: 'Pair with Lights', text: 'Sucht Leuchten in Reichweite der Bridge. Die Leuchten müssen im Koppelmodus (blaues Blinken) sein.', tip: 'Power-Taste der Leuchte gedrückt halten.' },
  'aa-wand': { title: 'Zauberstab', text: 'Bearbeitet die gewählten Leuchten, z. B. die Steuerquelle (AUTO, APP, CRMX, WIRED DMX).' },

  // Bridges und Menü
  'aa-menu-bridges': { title: 'My Bridges', text: 'Die Bluetooth-Bridges mit Radio-PIN; hier fügst du eine hinzu oder koppelst Leuchten.' },
  'aa-menu-actions': { title: 'Actions for all lights', text: 'Aktionen für alle Leuchten: DMX Configuration, Reset lights und Standby.' },
  'aa-menu-runtime': { title: 'Minimum Runtime', text: 'Legt eine Mindestlaufzeit fest; die Leuchten dimmen so, dass der Akku reicht.' },
  'aa-menu-manuals': { title: 'Manuals', text: 'Die Handbücher aller Leuchten, auch offline.' },
  'aa-bridge-add': { title: 'Add a Bluetooth Bridge', text: 'Fügt eine AsteraBox oder eine Leuchte mit eingebauter Bridge hinzu.' },
  'aa-add-asterabox': { title: 'AsteraBox', text: 'Die externe Bridge. Einschalten, die blaue APP-Anzeige blinkt, dann wählen.' },
  'aa-add-light': { title: 'Leuchte mit Bridge', text: 'Eine Leuchte mit eingebauter Bluetooth-Bridge, z. B. die Titan Tube.' },
  'aa-pair': { title: 'Pair with Lights', text: 'Sucht Leuchten im Koppelmodus und nimmt sie in die Liste auf.' },
  'aa-pairing': 'Die App sucht nach Leuchten. Halte bei jeder Leuchte die Power-Taste gedrückt, bis sie blau blinkt.',
  'aa-bridge-*': { title: 'Bridge', text: 'Eine Bridge mit Name, Typ, Radio-PIN und Verbindungsstatus.' },
  'aa-input-*': { title: 'Steuerquelle', text: 'Legt fest, woher die gewählten Leuchten ihre Steuerdaten bekommen: Auto, App, CRMX oder kabelgebundenes DMX.' },

  // DMX
  'aa-action-dmx': { title: 'DMX Configuration', text: 'Stellt DMX-Modus (Tabelle), Startadresse, Strobe und Eingang der Leuchten ein.' },
  'aa-action-reset': { title: 'Reset lights', text: 'Setzt die Leuchten zurück; sie leuchten danach wieder rot.' },
  'aa-action-standby': { title: 'Standby', text: 'Schaltet die Leuchten in Standby und spart Akku zwischen Aufbau und Einsatz.' },
  'aa-dmx-lamp': { title: 'Lamp type', text: 'Der Leuchtentyp, dessen DMX-Einstellungen du änderst.' },
  'aa-dmx-lamp-*': { title: 'Lamp type', text: 'Wählt den Leuchtentyp {1}.' },
  'aa-dmx-table': { title: 'DMX table', text: 'Der DMX-Modus: welche Kanäle die Leuchte belegt (z. B. Dimmer, R, G, B). Muss zum Fixture-Modus im Lichtpult passen.' },
  'aa-dmx-table-*': { title: 'DMX table', text: 'Wählt die Kanalbelegung {1}.' },
  'aa-dmx-strobe': { title: 'Strobe', text: 'Legt fest, ob ein zusätzlicher Strobe-Kanal belegt wird und wie er wirkt.' },
  'aa-dmx-strobe-*': { title: 'Strobe', text: 'Strobe-Einstellung {1}: Off belegt keinen Kanal, sonst kommt ein Strobe-Kanal dazu.' },
  'aa-dmx-input': { title: 'Input select', text: 'Wählt, ob die Leuchte DMX per Funk (CRMX), Kabel oder von der App annimmt.' },
  'aa-dmx-input-*': { title: 'Input select', text: 'Steuerquelle {1} für die Leuchten dieser Konfiguration.' },
  'aa-dmx-address': { title: 'DMX address', text: 'Die Startadresse (1–512). Die Leuchte belegt von dort so viele Kanäle, wie die Tabelle braucht.' },
  'aa-dmx-address-*': { title: 'DMX address', text: 'Ändert die Startadresse. Sie muss zum Patch im Lichtpult passen.' },
  'aa-dmx-channels': { title: 'Channel assignment', text: 'Zeigt, welcher DMX-Kanal welche Funktion hat, ab der gewählten Startadresse.' },
  'aa-dmx-send': { title: 'Send', text: 'Sendet die Einstellungen an die Leuchten. Danach blinken sie und du tippst die Leuchten an, die sie übernehmen sollen.' },
  'aa-dmx-lights': 'Die blinkenden Leuchten. Antippen übernimmt die Einstellung für diese Leuchte.',
  'aa-dmx-light-*': { title: 'Leuchte übernehmen', text: 'Diese Leuchte bekommt die eingestellte Startadresse. Die nächste Leuchte bekommt die folgende freie Adresse.' },
  'aa-dmx-done': { title: 'Done', text: 'Schließt die DMX-Konfiguration ab.' },

  // Targets
  'aa-targets-list': 'Deine Targets. Antippen wählt sie aus; Programme und Farben gehen an alle gewählten.',
  'aa-targets-view': 'Schaltet zwischen Kachel- und Listenansicht der Targets um.',
  'aa-targets-view-*': { title: 'Ansicht', text: 'Schaltet zwischen Kachel- und Listenansicht der Targets um.' },
  'aa-target-add': { title: 'Neues Target', text: 'Legt eine neue Gruppe an: Sync set, Flow set oder einzelne Leuchten.' },
  'aa-target-*': { title: 'Target', text: 'Eine Gruppe von Leuchten. Antippen wählt sie aus; Name, Art, Programm und Helligkeit stehen auf der Kachel.' },
  'aa-preview': { title: 'Vorschau', text: 'Zeigt, wie die gewählten Targets mit ihrem Programm leuchten.' },
  'aa-newtype-sync': { title: 'Sync set', text: 'Alle Leuchten der Gruppe machen genau dasselbe.' },
  'aa-newtype-flow': { title: 'Flow set', text: 'Ein Effekt läuft über die Leuchten der Gruppe hinweg.' },
  'aa-newtype-single': { title: 'Individual lights', text: 'Jede Leuchte wird einzeln als eigenes Target angelegt.' },
  'aa-pick-list': 'Tippe die Leuchten an, die zur Gruppe gehören.',
  'aa-pick-ok': { title: 'OK', text: 'Übernimmt die gewählten Leuchten in die neue Gruppe.' },
  'aa-pick-*': { title: 'Leuchte wählen', text: 'Nimmt die Leuchte in die Gruppe auf oder wieder heraus.' },
  'aa-name-input': { title: 'Name', text: 'Der Name des Targets, so wie er in der Liste steht.' },
  'aa-name-ok': { title: 'OK', text: 'Speichert den Namen.' },

  // Programme und Editor
  'aa-programs-list': 'Die Programme. Antippen startet sie auf den gewählten Targets, der Stift öffnet den Editor.',
  'aa-program-add': { title: 'Neues Programm', text: 'Legt ein neues Programm aus einer Vorlage an (Static, Colour fade, Running light, Rainbow).' },
  'aa-program-edit-*': { title: 'Bearbeiten', text: 'Öffnet das Programm im Editor.' },
  'aa-program-*': { title: 'Programm', text: 'Startet das Programm auf den gewählten Targets. Vorher im Reiter Targets eines wählen.' },
  'aa-newprog-*': { title: 'Vorlage', text: 'Startet den Editor mit dieser Effektart als Vorlage.' },
  'aa-edit-name': { title: 'Name', text: 'Der Name des Programms.' },
  'aa-edit-kind': { title: 'Effektart', text: 'Static (eine Farbe), Colour fade, Running light, Rainbow, Fire, Police car oder Paparazzi.' },
  'aa-edit-kind-*': { title: 'Effektart', text: 'Wechselt die Effektart des Programms.' },
  'aa-edit-colours': 'Die Farben C1, C2 … des Effekts. Antippen öffnet den Farbdialog.',
  'aa-edit-colour-*': { title: 'Farbfeld', text: 'Öffnet den Farbdialog für diese Farbe des Effekts.' },
  'aa-edit-speed': { title: 'Speed', text: 'Dauer eines Durchlaufs in Sekunden: kleiner ist schneller. Doppelt tippen für die genaue Eingabe.' },
  'aa-edit-crossfade': { title: 'Crossfade', text: 'Wie weich der Effekt zwischen den Farben überblendet (0 % hart, 100 % weich).' },
  'aa-edit-strobe': { title: 'Stroboscope', text: 'Schaltet ein Blitzen dazu: aus, an oder zufällig langsam, mittel oder schnell.' },
  'aa-edit-strobe-*': { title: 'Stroboscope', text: 'Wählt die Strobe-Einstellung des Programms.' },
  'aa-edit-brightness': { title: 'Brightness', text: 'Helligkeit dieses Programms in Prozent.' },
  'aa-edit-preview': 'Vorschau des Effekts mit den eingestellten Farben und der Geschwindigkeit.',
  'aa-edit-save': { title: 'Save', text: 'Speichert das Programm und springt zur Liste der Programme.' },

  // Farbdialog
  'aa-colour-preview': 'So sieht die gewählte Farbe aus.',
  'aa-colour-quick': 'Häufige Farben zum Schnellwählen: Rot bis Magenta sowie warm- und kaltweiß.',
  'aa-quick-*': { title: 'Schnellwahl', text: 'Setzt die Farbe sofort.' },
  'aa-colour-mode': 'Wechselt die Art der Farbwahl: Farbrad, Gels, HSI oder sRGB/xy.',
  'aa-colour-mode-*': { title: 'Farbwahl', text: 'Schaltet auf diese Art der Farbwahl um.' },
  'aa-wheel': { title: 'Farbrad', text: 'Der Winkel ist der Farbton, der Abstand zur Mitte die Sättigung. Antippen oder ziehen.' },
  'aa-gel-source': 'Die Filterfolien-Familie: Lee oder Rosco, jeweils Tageslicht oder Kunstlicht.',
  'aa-gel-list': 'Filterfolien (Gels). Antippen übernimmt die Folienfarbe.',
  'aa-gel-*': { title: 'Gel', text: 'Setzt die Farbe der Filterfolie.' },
  'aa-hsi-hue': { title: 'Hue', text: 'Der Farbton in Grad (0–360).' },
  'aa-hsi-sat': { title: 'Saturation', text: 'Wie kräftig die Farbe ist; 0 % ist Weiß.' },
  'aa-hsi-cct': { title: 'CCT', text: 'Die Farbtemperatur des Weißanteils in Kelvin: niedrig warm, hoch kalt.' },
  'aa-hsi-green': { title: 'Green / Magenta', text: 'Verschiebt das Weiß Richtung Grün oder Magenta, z. B. gegen Leuchtstoff-Stich.' },
  'aa-hsi-int': { title: 'Dimming', text: 'Helligkeit der Farbe in Prozent.' },
  'aa-custom-hex': { title: 'sRGB', text: 'Farbe als Hex-Wert, z. B. #FF8800. Darunter stehen die CIE-1931-Koordinaten.' },
  'aa-favorites': 'Gespeicherte Lieblingsfarben.',
  'aa-fav-*': { title: 'Favorit', text: 'Setzt die gespeicherte Farbe.' },
  'aa-colour-fav': { title: 'Favorit speichern', text: 'Legt die aktuelle Farbe bei den Favoriten ab.' },
  'aa-colour-ok': { title: 'OK', text: 'Übernimmt die Farbe ins Programm. Danach noch „Save“ im Editor.' },

  // Helligkeit
  'aa-master': { title: 'Master brightness', text: 'Regelt die Helligkeit aller Leuchten gemeinsam. Doppelt tippen für eine genaue Zahl.' },
  'aa-brightness-*': { title: 'Helligkeit', text: 'Helligkeit nur dieses Targets in Prozent.' },

  // Dialoge allgemein
  // Die Dialogfenster selbst (Tippen auf freie Fläche im Dialog): eigene Texte, damit kein Fenster ohne Erklärung bleibt.
  'aa-sheet-menu': { title: 'Menü', text: 'Das Hauptmenü der App: My Bridges, Actions for all lights, Minimum Runtime und Manuals.' },
  'aa-sheet-bridges': { title: 'My Bridges', text: 'Dialog mit den Bluetooth-Bridges. Hier fügst du eine Bridge hinzu oder koppelst Leuchten.' },
  'aa-sheet-add-bridge': { title: 'Add a Bluetooth Bridge', text: 'Dialog zum Hinzufügen einer Bridge: AsteraBox oder eine Leuchte mit eingebauter Bridge.' },
  'aa-sheet-runtime': { title: 'Minimum Runtime', text: 'Dialog für die Mindestlaufzeit der Leuchten.' },
  'aa-sheet-actions': { title: 'Actions for all lights', text: 'Dialog mit Aktionen für alle Leuchten: DMX Configuration, Reset lights und Standby.' },
  'aa-sheet-dmx': { title: 'DMX Configuration', text: 'Dialog für DMX-Modus, Startadresse, Strobe und Eingang. Mit Send an die Leuchten übertragen.' },
  'aa-sheet-input': { title: 'Input Select', text: 'Dialog für die Steuerquelle der gewählten Leuchten: Auto, App, CRMX oder kabelgebundenes DMX.' },
  'aa-sheet-new-target': { title: 'Neues Target', text: 'Dialog zum Anlegen einer Gruppe: Sync set, Flow set oder einzelne Leuchten.' },
  'aa-sheet-pick-lights': { title: 'Leuchten wählen', text: 'Dialog, in dem du die Leuchten für die neue Gruppe antippst.' },
  'aa-sheet-name': { title: 'Name', text: 'Dialog, in dem du der neuen Gruppe einen Namen gibst.' },
  'aa-sheet-new-program': { title: 'Neues Programm', text: 'Dialog mit Vorlagen für ein neues Programm.' },
  'aa-sheet-colour': { title: 'Farbdialog', text: 'Dialog zum Wählen einer Farbe: Farbrad, Schnellwahl, Gels, HSI oder sRGB.' },

  'aa-sheet-close': { title: 'Schließen', text: 'Schließt den Dialog ohne Änderung.' },
  'aa-sheet-cancel': { title: 'Cancel', text: 'Bricht ab und schließt den Dialog.' }
};
