/**
 * midas/m32/explanations.js – Deutsche Erklärtexte für das Midas M32.
 * Wird automatisch ins zentrale Erklär-Register (js/explain/registry.js) geladen.
 */
export const EXPLANATIONS = {
  // Kanalzüge (Muster mit *)
  'm32-ch-*-sel': {
    title: 'SELECT · Kanal {1}',
    text: 'Wählt Kanal {1} für den Selected-Channel-Bereich oben links und das 7"-Display aus.',
    tip: 'Immer zuerst SELECT drücken, bevor du Gain, Low Cut, Gate, Kompressor oder EQ änderst.'
  },
  'm32-ch-*-solo': {
    title: 'SOLO · Kanal {1}',
    text: 'Schaltet Kanal {1} auf den Kopfhörer- und Monitor-Ausgang (PFL/AFL), ohne den PA-Mix zu beeinflussen.',
    tip: 'Nach dem Einpegeln wieder ausschalten, damit im Kopfhörer wieder die Summe anliegt.'
  },
  'm32-ch-*-mute': {
    title: 'MUTE · Kanal {1}',
    text: 'Schaltet Kanal {1} stumm (Taste leuchtet rot).',
    tip: 'Ideal für unbenutzte Mikrofone oder Pausen, ohne die Fader-Position zu verlieren.'
  },
  'm32-ch-*-meter': {
    title: 'Pegelanzeige · Kanal {1}',
    text: 'Zeigt den Eingangspegel von Kanal {1} von grün über gelb bis zur roten CLIP-LED.',
    tip: 'Sauber einpegeln bedeutet kräftiges Grün/Gelb – die rote CLIP-LED darf nie aufleuchten.'
  },
  'm32-ch-*-scribble': {
    title: 'Scribble Strip · Kanal {1}',
    text: 'Farbiges LCD-Feld mit Kanalnummer und Beschriftung für schnellen Überblick auf dunklen Bühnen.'
  },
  'm32-ch-*-fader': {
    title: 'Motorfader · Kanal {1}',
    text: '100-mm-Motorfader für den Mischpegel von Kanal {1}. Zum Ändern nach oben oder unten ziehen.',
    tip: 'Die 0-dB-Markierung ist der optimale Arbeitsbereich für feine Lautstärkekorrekturen.'
  },

  // Bus/DCA & Main LR
  'm32-bus-*-sel': { title: 'SELECT · Gruppe/Bus {1}', text: 'Wählt Bus/DCA {1} zur Bearbeitung im Display und Channel Strip aus.' },
  'm32-bus-*-solo': { title: 'SOLO · Gruppe/Bus {1}', text: 'Hört Bus oder DCA {1} über Kopfhörer vor.' },
  'm32-bus-*-mute': { title: 'MUTE · Gruppe/Bus {1}', text: 'Schaltet Gruppe/Bus {1} stumm.' },
  'm32-bus-*-meter': { title: 'Pegelanzeige · Gruppe/Bus {1}', text: 'Zeigt den Summenpegel von Gruppe/Bus {1} an.' },
  'm32-bus-*-fader': { title: 'Fader · Gruppe/Bus {1}', text: 'Regelt den Summenpegel von DCA/Bus {1} (nach oben/unten ziehen).' },
  'm32-main-sel': { title: 'SELECT · MAIN LR', text: 'Wählt den Stereo-Masterbus (Main LR) für EQ, Kompressor und Routing aus.' },
  'm32-main-solo': { title: 'SOLO · MAIN LR', text: 'Schaltet die Stereo-Summe auf den Kopfhörer.' },
  'm32-main-mute': { title: 'MUTE · MAIN LR', text: 'Schaltet die gesamte PA-Summe stumm – mit Bedacht verwenden.' },
  'm32-main-meter': { title: 'Pegelanzeige · MAIN LR', text: 'Zeigt den Summenpegel der Stereo-PA (Main L/R) an.' },
  'm32-main-fader': { title: 'MAIN LR Masterfader', text: 'Hauptlautstärke der Stereo-Summe (Main Left/Right) zur PA. Nach oben/unten ziehen.' },

  // Layer-Tasten
  'm32-layer-*': { title: 'Input-Layer', text: 'Wechselt die 16 linken Fader zwischen CH 1–16, CH 17–32, Aux/USB und Bus-Mastern.' },
  'm32-buslayer-*': { title: 'Gruppen-/Bus-Layer', text: 'Wechselt die 8 rechten Fader zwischen DCA 1–8, Bus 1–8, Bus 9–16 und Matrix / M/C.' },

  // Selected Channel – Preamp
  'm32-sc-preamp-view': { title: 'VIEW · CONFIG / PREAMP', text: 'Öffnet die Preamp- und Konfigurationsansicht des gewählten Kanals im 7"-Display.' },
  'm32-sc-gain': {
    title: 'GAIN (Midas Pro Preamp)',
    text: 'Stellt die analoge Vorverstärkung des gewählten Kanals ein (zum Ändern nach oben/unten ziehen).',
    tip: 'Bei maximaler Quellenlautstärke so einstellen, dass der Pegel um -18 dBFS liegt und CLIP aus bleibt.'
  },
  'm32-sc-48v': {
    title: '+48V Phantomspeisung',
    text: 'Versorgt Kondensatormikrofone und aktive DI-Boxen über das XLR-Kabel mit 48 Volt.',
    tip: 'Vor dem Einschalten Kanal muten, um Schaltknackser auf der PA zu vermeiden.'
  },
  'm32-sc-phase': { title: 'Ø Polarität (Phase)', text: 'Dreht die Polarität des Kanals um 180° – hilfreich bei Auslöschungen (z. B. Snare oben/unten).' },
  'm32-sc-lowcut': {
    title: 'LOW CUT (Hochpassfilter)',
    text: 'Schaltet das Trittschall- und Bassfilter ein, um tiefe Störgeräusche sauber abzuschneiden.',
    tip: 'Für Sprache und Gesang fast immer aktivieren (ca. 80–100 Hz).'
  },
  'm32-sc-lowcut-freq': { title: 'LOW CUT FREQ', text: 'Bestimmt die Grenzfrequenz des Hochpassfilters (20–400 Hz, nach oben/unten ziehen).' },

  // Gate & Dynamics
  'm32-sc-gate-on': { title: 'GATE Ein/Aus', text: 'Schließt den Kanal unterhalb des Schwellwerts – blendet Übersprechen in Spielpausen aus.' },
  'm32-sc-gate-thresh': { title: 'GATE THRESHOLD', text: 'Legt fest, ab welchem Pegel das Noise Gate öffnet (nach oben/unten ziehen).' },
  'm32-sc-gate-view': { title: 'VIEW · GATE', text: 'Zeigt alle Gate-Parameter (Range, Attack, Hold, Release) im Display.' },
  'm32-sc-comp-on': { title: 'COMP Ein/Aus', text: 'Aktiviert den Kompressor für gleichmäßigere Dynamik (z. B. bei Gesang oder Bass).' },
  'm32-sc-comp-thresh': { title: 'COMP THRESHOLD', text: 'Pegelschwelle, ab der der Kompressor laute Spitzen herunterregelt (nach oben/unten ziehen).' },
  'm32-sc-comp-view': { title: 'VIEW · DYNAMICS', text: 'Öffnet Kompressor-Kennlinie, Ratio, Attack, Release und Make-up-Gain im Display.' },

  // Equalizer
  'm32-sc-eq-view': { title: 'VIEW · EQUALIZER', text: 'Zeigt die 4-Band-EQ-Kurve des gewählten Kanals groß im 7"-Display.' },
  'm32-sc-eq-on': { title: 'EQ Ein/Aus', text: 'Aktiviert oder umgeht (Bypass) den 4-Band-Equalizer für direkten Klangvergleich.' },
  'm32-sc-eq-mode': { title: 'EQ MODE', text: 'Wählt die Filterform des aktiven Bands (PEQ Glocke, Low/High Shelf, Low/High Cut).' },
  'm32-sc-eq-low': { title: 'EQ-Band LOW', text: 'Wählt das Bass-Band zur Bearbeitung.' },
  'm32-sc-eq-lomid': { title: 'EQ-Band LO MID', text: 'Wählt die tiefen Mitten (typisch 200–500 Hz zum Entmulmen).' },
  'm32-sc-eq-himid': { title: 'EQ-Band HI MID', text: 'Wählt die oberen Mitten (typisch 2–5 kHz für Präsenz und Sprachverständlichkeit).' },
  'm32-sc-eq-high': { title: 'EQ-Band HIGH', text: 'Wählt das Höhen-Band (Glanz und Luftigkeit).' },
  'm32-sc-eq-gain': { title: 'EQ GAIN', text: 'Hebt das gewählte Frequenzband an oder senkt es ab (±15 dB, nach oben/unten ziehen).' },
  'm32-sc-eq-freq': { title: 'EQ FREQ', text: 'Verschiebt die Zielfrequenz des aktiven EQ-Bands (20 Hz–20 kHz, nach oben/unten ziehen).' },
  'm32-sc-eq-q': { title: 'EQ Q (Bandbreite)', text: 'Steuert, wie schmal oder breit das Filter greift – hoher Q-Wert = sehr schmal.' },
  'm32-screen-eq-curve': { title: '4-Band-EQ-Kurve', text: 'Zeigt die aktuelle Filterkurve des gewählten Kanals inkl. Low Cut live im 7"-Display.' },

  // Bus Sends & Main
  'm32-sc-sends-view': { title: 'VIEW · BUS SENDS', text: 'Öffnet alle 16 Bus-Sends des gewählten Kanals im Display.' },
  'm32-sc-bus-*': {
    title: 'BUS {1} Send-Regler',
    text: 'Regelt, wie viel Signal des gewählten Kanals auf MixBus {1} (z. B. Bühnenmonitor oder Hall) geschickt wird.',
    tip: 'Nach oben/unten ziehen oder SENDS ON FADER drücken, um direkt mit den Fadern zu mischen.'
  },
  'm32-btn-sof': {
    title: 'SENDS ON FADER',
    text: 'Legt die Monitor- oder Effekt-Sends direkt auf die Motorfader – super schnell für Monitormixe.',
    tip: 'Danach wieder deaktivieren, damit die Fader wieder den normalen PA-Mix steuern!'
  },
  'm32-sc-main-lr': { title: 'MAIN LR Zuweisung', text: 'Routet den gewählten Kanal auf die Stereo-Summe (Main Left/Right).' },

  // Display & Navigation
  'm32-btn-home': { title: 'HOME', text: 'Zeigt die Kanalübersicht (Preamp, Gate, Comp, EQ, Sends) im 7"-Display.' },
  'm32-btn-meters': { title: 'METERS', text: 'Öffnet die große Pegelübersicht aller Eingänge, Busse und Ausgänge.' },
  'm32-btn-routing': {
    title: 'ROUTING',
    text: 'Verwaltet Input-Blöcke (Local / AES50 Stagebox), Out 1–16 und AES50-Ausgänge.',
    tip: 'Hier wird festgelegt, ob die Kanäle von den Pult-Buchsen oder von einer DL32/S16-Stagebox kommen.'
  },
  'm32-btn-setup': { title: 'SETUP', text: 'Systemeinstellungen wie 48-kHz-Clock, Netzwerk, Display-Helligkeit und Backup.' },
  'm32-btn-library': { title: 'LIBRARY', text: 'Channel-, Effekt- und Routing-Presets speichern und laden.' },
  'm32-btn-effects': { title: 'EFFECTS', text: 'Öffnet das interne 8-Slot-Effektrack (Hall, Delay, Chorus, GEQ).' },
  'm32-btn-muteg': { title: 'MUTE GRP', text: 'Konfiguriert die Zuweisung der 6 Mute-Gruppen.' },
  'm32-btn-utility': { title: 'UTILITY', text: 'Kontextmenü für Kopieren/Einfügen von Kanälen, EQ-Presets oder Szenen.' },
  'm32-screen-enc-*': { title: 'Display-Encoder {1}', text: 'Dreh-Drück-Regler direkt unter dem 7"-Display für den jeweils darüber angezeigten Parameter.' },

  // Scenes, Monitor, Mute Groups
  'm32-scenes-view': { title: 'VIEW · SCENES', text: 'Öffnet die Szenenverwaltung zum Speichern, Laden und Schützen (Safes) kompletter Pulteinstellungen.' },
  'm32-scenes-prev': { title: 'SCENE PREV', text: 'Wählt die vorherige Szene in der Liste vor (noch nicht aktiv bis GO).' },
  'm32-scenes-next': { title: 'SCENE NEXT', text: 'Wählt die nächste Szene in der Liste vor.' },
  'm32-scenes-go': { title: 'SCENE GO', text: 'Ruft die vorgewählte Szene sofort ab – Motorfader und Parameter springen auf die gespeicherten Werte.' },
  'm32-scenes-undo': { title: 'SCENE UNDO', text: 'Macht den letzten Szenenabruf rückgängig.' },
  'm32-mon-phones': { title: 'PHONES Pegel', text: 'Lautstärkeregler für die Kopfhörerbuchsen des Pults (nach oben/unten ziehen).' },
  'm32-mon-level': { title: 'MONITOR Pegel', text: 'Lautstärke der Control-Room-/Nahfeld-Monitore (nach oben/unten ziehen).' },
  'm32-talk-a': { title: 'TALK A', text: 'Aktiviert das Talkback-Mikrofon (z. B. auf die Bühnenmonitore).' },
  'm32-muteg-*': { title: 'Mute-Gruppe {1}', text: 'Schaltet alle der Mute-Gruppe {1} zugewiesenen Kanäle gleichzeitig stumm (z. B. alle Gesangsmikros in der Pause).' }
};
