/**
 * nlu/lexicon.js – Begriffe (Synonyme) → Konzepte für den QL1-Chat.
 *
 * Schreibweise: normalisiert (klein, ae/oe/ue/ss, keine Satzzeichen).
 * Mehrwortbegriffe ("zu hell") werden zuerst gesucht und "verbrauchen" ihre
 * Wörter. `prefix: true` = Begriff darf ein Wortanfang sein (für Adjektive mit
 * Endungen wie "hoehenlastiger"). Tippfehler und Wortendungen fängt
 * nlu/text.js ab (termMatch) – hier nur die Grundformen eintragen.
 *
 * Neues Synonym: einfach im passenden Konzept ergänzen.
 * Neues Konzept: hier anlegen und in nlu/intents.js oder nlu/knowledge.js verwenden.
 */

/** @type {Array<{ concept: string, terms: string[], prefix?: boolean }>} */
export const LEXICON = [
  // --- Fragetyp -----------------------------------------------------------
  { concept: 'ask:explain', terms: ['was macht', 'was machen', 'was ist', 'was sind', 'was bedeutet', 'was heisst', 'wofuer', 'wozu', 'bedeutet', 'erklaer', 'erklaerung', 'unterschied', 'what is', 'what does', 'sinn'], prefix: true },
  { concept: 'ask:howto', terms: ['wie', 'how', 'zeig', 'zeige', 'anleitung', 'tutorial', 'einstellen', 'aktivieren', 'aktiviere', 'einrichten', 'einschalten', 'benutzen', 'nutzen', 'bedienen', 'machen', 'mach', 'schritt', 'schritte'] },
  { concept: 'ask:list', terms: ['hilfe', 'help', 'was kannst du', 'welche tutorials', 'tutorials', 'liste', 'uebersicht', 'alle tutorials', 'menue'] },

  // --- Themen --------------------------------------------------------------
  { concept: 'topic:automixer', terms: ['automixer', 'automix', 'auto mixer', 'automischer', 'dugan', 'gain sharing'] },
  { concept: 'topic:weight', terms: ['weight', 'gewichtung', 'gewicht'] },
  { concept: 'topic:override', terms: ['override', 'vorrang'] },
  { concept: 'topic:gain', terms: ['gain', 'vorverstaerkung', 'vorverstaerker', 'preamp', 'headamp', 'eingangspegel', 'einpegeln', 'pegeln', 'aussteuern', 'trim', 'uebersteuert', 'clipping', 'clippt', 'peak', 'verzerrt', 'zu leise', 'zu laut', 'pegel'] },
  { concept: 'topic:phantom', terms: ['phantom', 'phantomspeisung', '48v', '48 v', '+48v', '+48 v', 'kondensatormikrofon'] },
  { concept: 'topic:hpf', terms: ['hpf', 'hochpass', 'high pass', 'highpass', 'hochpassfilter', 'low cut', 'lowcut', 'trittschall', 'rumpeln', 'rumpelt'] },
  { concept: 'topic:eq', terms: ['eq', 'equalizer', 'equaliser', 'entzerrer', 'peq', 'klangregelung', 'parametrisch', 'q faktor', 'guete', 'flat', 'eq band', 'baender'] },
  { concept: 'topic:scene', terms: ['szene', 'szenen', 'scene', 'scenes', 'snapshot', 'szenenspeicher'] },
  { concept: 'topic:dante', terms: ['dante', 'rio', 'stagebox', 'io device', 'i o device', 'patch', 'patchen', 'gepatcht', 'input patch', 'eingang zuweisen', 'eingaenge zuweisen', 'routing', 'netzwerk', 'tio'] },
  { concept: 'topic:sends', terms: ['sends on fader', 'send on fader', 'sof', 'monitormix', 'monitor mix', 'monitorweg', 'monitor', 'aux', 'auxweg', 'mix bus', 'mixbus', 'wedge', 'in ear', 'inear', 'iem', 'send', 'sends', 'monitoring'] },
  { concept: 'topic:dca', terms: ['dca', 'dcas', 'vca', 'gruppenfader', 'subgruppe', 'dca gruppe'] },
  { concept: 'topic:mutegroup', terms: ['mute gruppe', 'mutegruppe', 'mute group', 'mute groups', 'muten', 'mute', 'stummschalten', 'stumm'] },
  { concept: 'topic:cue', terms: ['cue', 'solo', 'pfl', 'afl', 'vorhoeren', 'abhoeren', 'kopfhoerer', 'reinhoeren'] },
  { concept: 'topic:usb', terms: ['usb', 'usb stick', 'stick', 'show datei', 'showdatei', 'show file', 'showfile', 'show', 'datei', 'backup', 'sicherung'] },
  { concept: 'topic:octave', terms: ['octaver', 'oktaver', 'oktave', 'octave', 'pitch', 'pitch shifter', 'tonhoehe', 'transponieren', 'tiefer stimmen', 'halbton', 'halbtoene'] },
  { concept: 'topic:feedback', terms: ['feedback', 'rueckkopplung', 'pfeift', 'pfeifen', 'koppelt'] },
  { concept: 'topic:insert', terms: ['insert', 'einschleifen'] },

  // --- Aktionen / Varianten -------------------------------------------------
  { concept: 'action:store', terms: ['speichern', 'speicher', 'abspeichern', 'sichern', 'store', 'save', 'ablegen', 'merken'] },
  { concept: 'action:recall', terms: ['abrufen', 'laden', 'recall', 'load', 'aufrufen', 'zurueckholen', 'wiederherstellen', 'oeffnen'] },
  { concept: 'action:quick', terms: ['kurz', 'schnell', 'kurzfassung', 'kurzversion', 'quick', 'einfach', 'grob'] },
  { concept: 'action:params', terms: ['parameter', 'einstellungen', 'optionen', 'bedeutung', 'gruppe', 'gruppen', 'modus'] },

  // --- Instrumente / Quellen --------------------------------------------------
  { concept: 'inst:guitar', terms: ['gitarre', 'guitar', 'git', 'e gitarre', 'egitarre', 'akustikgitarre', 'westerngitarre', 'akustik', 'klampfe'] },
  { concept: 'inst:vocal', terms: ['stimme', 'gesang', 'vocals', 'vocal', 'voc', 'saenger', 'saengerin', 'sprache', 'sprecher', 'sprecherin', 'moderator', 'moderation', 'rede'] },
  { concept: 'inst:kick', terms: ['kick', 'bassdrum', 'bass drum', 'kickdrum', 'fussmaschine'] },
  { concept: 'inst:bass', terms: ['bass', 'e bass', 'ebass', 'bassgitarre', 'kontrabass'] },
  { concept: 'inst:snare', terms: ['snare', 'snaredrum', 'kleine trommel'] },
  { concept: 'inst:keys', terms: ['keys', 'keyboard', 'piano', 'klavier', 'fluegel', 'orgel'] },

  // --- Klangprobleme (und Wünsche) ---------------------------------------------
  { concept: 'prob:bright', terms: ['hoehenlastig', 'zu hell', 'schrill', 'spitz', 'scharf', 'harsch', 'bissig', 'blechern', 'zischt', 'zischelt', 'zu viel hoehen', 'zu viele hoehen', 'grell', 'kreischt', 'schneidend', 'bassig', 'basslastig', 'mehr bass', 'mehr baesse', 'waermer', 'warm', 'weniger hoehen', 'voller', 'runder', 'weicher'], prefix: true },
  { concept: 'prob:thin', terms: ['duenn', 'schmal', 'kein fundament', 'mager', 'kraftlos'], prefix: true },
  { concept: 'prob:dull', terms: ['dumpf', 'muffig', 'verwaschen', 'undeutlich', 'unverstaendlich', 'nuschelt', 'zu dunkel', 'topfig', 'klarer', 'deutlicher', 'praesenter', 'praesenz', 'verstaendlicher', 'mehr hoehen', 'brillanz', 'heller', 'mehr klarheit', 'setzt sich nicht durch'], prefix: true },
  { concept: 'prob:punch', terms: ['druck', 'punch', 'mehr druck', 'wumms', 'bumms', 'knackig', 'attack', 'durchsetzung', 'kick fehlt', 'drueckt nicht'], prefix: true },
  { concept: 'prob:mud', terms: ['matscht', 'matschig', 'matsch', 'mulmig', 'mulm', 'schwammig', 'wummert', 'droehnt', 'brummt', 'undifferenziert', 'aufraeumen', 'muddy', 'boomy'], prefix: true }
];
