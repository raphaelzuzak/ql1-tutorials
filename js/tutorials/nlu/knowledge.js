/**
 * nlu/knowledge.js – Wissen für Erklär- und Klangfragen im QL1-Chat.
 *
 * GLOSSARY       "Was macht der HPF?" → kurze Erklärung + Tutorial-Angebot
 * INSTRUMENTS    Anzeigename und Standardkanal je Instrument
 * TONE_ROUTES    Klangproblem → Tutorial + Antworttext (instrument-abhängig)
 * Texte dürfen {channel} und {instrument} enthalten.
 */

/** Konzept (nlu/lexicon.js) → Erklärung. `tutorial` wird als Knopf angeboten. */
export const GLOSSARY = {
  'topic:hpf': { title: 'HPF (Hochpassfilter)', text: 'Der HPF (Hochpass, "Low Cut") lässt nur Frequenzen über der eingestellten Grenze durch. Er entfernt Trittschall, Rumpeln, Poppgeräusche und unnötigen Bass – typisch 80–100 Hz bei Sprache/Gesang, tiefer bei Bass und Kick.', tutorial: 'gain-hpf' },
  'topic:gain': { title: 'Gain (Vorverstärkung)', text: 'Gain ist die Vorverstärkung des Eingangs. Richtig eingestellt ist das Signal kräftig, aber die OVER-/PEAK-Anzeige leuchtet nie. Erst Gain, dann Fader – der Fader ist nur für den Mix.', tutorial: 'gain-hpf' },
  'topic:phantom': { title: '+48V (Phantomspeisung)', text: '+48V versorgt Kondensatormikrofone und aktive DI-Boxen mit Strom über das Mikrofonkabel. Dynamische Mikrofone brauchen sie nicht. Auf der QL1 im GAIN/PATCH-Fenster pro Eingang schaltbar.', tutorial: 'gain-hpf' },
  'topic:eq': { title: 'EQ (4-Band-PEQ)', text: 'Der EQ verändert den Klang in vier Bändern (LOW, LOW-MID, HIGH-MID, HIGH). Pro Band: FREQUENCY (wo), Q (wie breit) und GAIN (wie viel). Lieber absenken als anheben.', tutorial: 'eq-basics' },
  'topic:automixer': { title: 'Automixer (Dugan)', text: 'Der Dugan-Automixer regelt mehrere Sprechermikrofone automatisch: Wer spricht, wird laut, die anderen werden gedämpft – die Gesamtverstärkung bleibt gleich. Ideal für Podien und Diskussionen.', tutorial: 'automixer' },
  'topic:weight': { title: 'WEIGHT (Automixer)', text: 'WEIGHT gleicht die Empfindlichkeit eines Automixer-Kanals an: höher für leise Sprecher, niedriger für Mikrofone in lauter Umgebung.', tutorial: 'automixer-params' },
  'topic:override': { title: 'OVERRIDE (Automixer)', text: 'OVERRIDE gibt einem Kanal sofort volle Verstärkung und dämpft alle anderen – z. B. für Moderation oder Durchsagen.', tutorial: 'automixer-params' },
  'topic:scene': { title: 'Szenen', text: 'Eine Szene speichert die Mischpult-Einstellungen (Fader, EQ, Dynamik, Routing …) unter einer Nummer. Mit RECALL holst du sie wieder. Szene 000 ist die schreibgeschützte Grundeinstellung.', tutorial: 'scene-store' },
  'topic:dante': { title: 'Dante', text: 'Dante überträgt viele Audiokanäle über ein Netzwerkkabel. Die QL1 hat Dante PRIMARY/SECONDARY auf der Rückseite; Stageboxen wie die Rio werden im I/O DEVICE-Fenster gepatcht.', tutorial: 'dante-patch' },
  'topic:sends': { title: 'Sends on Fader', text: 'Mit SENDS ON FADER regeln die Kanalfader statt des Saal-Mixes die Sends auf einen Bus (z. B. Monitor/In-Ear). So baust du Monitormixe schnell mit den Fadern.', tutorial: 'sends-on-fader' },
  'topic:dca': { title: 'DCA', text: 'Ein DCA-Fader steuert die Lautstärke mehrerer Kanäle gemeinsam, ohne das Signal zu summieren (z. B. alle Drums auf einem Fader).', tutorial: 'dca-mute' },
  'topic:mutegroup': { title: 'Mute-Gruppen', text: 'Eine Mute-Gruppe schaltet mehrere Kanäle mit einem Tastendruck stumm, z. B. alle Bühnenmikrofone in der Pause.', tutorial: 'dca-mute' },
  'topic:cue': { title: 'CUE', text: 'CUE legt einen Kanal auf Kopfhörer/Monitorausgang, ohne den Saal-Mix zu verändern – zum Vorhören und Einpegeln.', tutorial: 'cue-solo' },
  'topic:usb': { title: 'Show-Datei (USB)', text: 'Über SETUP → SAVE/LOAD sicherst du alle Einstellungen als Datei auf einem USB-Stick und lädst sie an einem anderen Pult wieder.', tutorial: 'usb-save' },
  'topic:octave': { title: 'HQ.PITCH', text: 'HQ.PITCH ist ein Pitch-Shifter im Effekt-Rack. Mit −12 Halbtönen klingt er ähnlich wie ein Octaver.', tutorial: 'guitar-pitch' },
  'topic:feedback': { title: 'Rückkopplung', text: 'Rückkopplung (Pfeifen) entsteht, wenn ein Mikrofon seinen eigenen Lautsprecher hört. Abhilfe: Mikrofon näher an die Quelle, Monitor leiser, die pfeifende Frequenz mit dem EQ schmal absenken.', tutorial: 'eq-basics' },
  'topic:insert': { title: 'Insert', text: 'Ein Insert schleift einen Effekt (z. B. Automixer, HQ.PITCH, GEQ) direkt in den Kanalweg ein.', tutorial: 'automixer-quick' }
};

/** Instrument-Konzept → Anzeigename und Standardkanal. */
// ANNAHME: Standardkanäle sind eine übliche Belegung (Kick 1, Bass 3 …), im Chat änderbar.
export const INSTRUMENTS = {
  'inst:guitar': { label: 'Gitarre', channel: 2 },
  'inst:vocal': { label: 'Stimme', channel: 5 },
  'inst:kick': { label: 'Kick', channel: 1 },
  'inst:bass': { label: 'Bass', channel: 3 },
  'inst:snare': { label: 'Snare', channel: 4 },
  'inst:keys': { label: 'Keys', channel: 6 }
};

/**
 * Klangproblem → Tutorial. `text` (allgemein) bzw. `byInstrument` (spezieller
 * Text) als Antwort; `alternatives` = weitere Knöpfe.
 */
export const TONE_ROUTES = {
  'prob:bright': {
    tutorial: 'tone-warmer', label: 'EQ-Weg zeigen (empfohlen)',
    text: 'Vorschlag für {instrument} auf Kanal {channel}: Höhen um 5–8 kHz leicht absenken (ca. −4 dB) und die Bässe um 100–200 Hz etwas anheben (ca. +3 dB). Prüfe auch, dass der Hochpass (HPF) nicht zu hoch steht.',
    byInstrument: {
      'inst:guitar': { text: 'Vorschlag für Kanal {channel}: Höhen um 5–8 kHz leicht absenken (ca. −4 dB) und die Bässe um 100–200 Hz etwas anheben (ca. +3 dB). Prüfe auch, dass der Hochpass (HPF) nicht zu hoch steht. Alternativ kann ein Octaver-Effekt (HQ.PITCH) mehr Tiefe geben.', alternatives: [{ tutorial: 'guitar-pitch', label: 'Octaver-Effekt einfügen' }] },
      'inst:vocal': { text: 'Für eine scharfe Stimme auf Kanal {channel}: Zischlaute um 6–8 kHz etwas absenken (ca. −3 bis −4 dB), etwas Wärme um 150–200 Hz. Prüfe den HPF (ca. 80–100 Hz).' }
    }
  },
  'prob:thin': {
    tutorial: 'tone-warmer', label: 'Mehr Fundament (EQ)',
    text: '{instrument} auf Kanal {channel} klingt dünn: Bässe um 100–200 Hz anheben (ca. +3 dB), Höhen leicht zurücknehmen und prüfen, ob der HPF zu hoch steht.'
  },
  'prob:dull': {
    tutorial: 'tone-clarity', label: 'Klarer machen (EQ)',
    text: '{instrument} auf Kanal {channel} klingt dumpf: Tiefmitten um 300 Hz absenken (ca. −3 dB), Präsenz um 3–5 kHz anheben (ca. +3 dB), HPF auf ca. 80–100 Hz.',
    alternatives: [{ tutorial: 'gain-hpf', label: 'HPF einstellen' }]
  },
  'prob:punch': {
    tutorial: 'tone-punch', label: 'Mehr Druck (EQ)',
    text: 'Mehr Druck für {instrument} auf Kanal {channel}: Tiefbass um 60 Hz anheben (ca. +4 dB), Pappe um 400 Hz absenken (ca. −4 dB), Anschlag um 3–4 kHz betonen (ca. +3 dB).'
  },
  'prob:mud': {
    tutorial: 'tone-mud', label: 'Aufräumen (EQ)',
    text: '{instrument} auf Kanal {channel} matscht: Tiefmitten um 250 Hz absenken (ca. −4 dB) und den HPF knapp unter den tiefsten Ton setzen (Bass ca. 40 Hz, Gitarre ca. 80–100 Hz).',
    alternatives: [{ tutorial: 'gain-hpf', label: 'HPF einstellen' }]
  }
};
