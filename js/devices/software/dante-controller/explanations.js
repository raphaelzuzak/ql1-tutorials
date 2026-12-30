/**
 * dante-controller/explanations.js – Erklärtexte (Format: js/explain/registry.js).
 * Schlüssel = data-control-ID, `*` = beliebiger Teil ({1}, {2} … im Text).
 */
import { DEVICES } from './config.js';

/**
 * Kreuzungen: genaue Schlüssel je Gerätekombination, damit das Erklärfenster
 * Gerätenamen statt der internen IDs zeigt (das Register kennt nur Text-Vorlagen).
 */
function crosspointExplanations() {
  const table = {};
  DEVICES.forEach((rx) => DEVICES.forEach((tx) => {
    if (rx.id === tx.id) return;
    table[`dc-xp-${rx.id}-${tx.id}`] = { title: 'Zusammenfassung', text: `Empfänger ${rx.name} ist zugeklappt. Das Symbol fasst seine Abos von ${tx.name} zusammen. Antippen klappt auf.` };
    for (let r = 1; r <= rx.rx; r += 1) {
      table[`dc-xp-${rx.id}-${r}-${tx.id}`] = { title: 'Zusammenfassung', text: `Sender ${tx.name} ist zugeklappt. Das Symbol fasst alle Abos dieser Zeile zusammen. Antippen klappt den Sender auf.` };
      for (let t = 1; t <= tx.tx; t += 1) {
        table[`dc-xp-${rx.id}-${r}-${tx.id}-${t}`] = {
          title: `Kreuzung ${rx.name} ${r} ← ${tx.name} ${t}`,
          text: `Antippen: Empfangskanal ${r} von ${rx.name} abonniert Sendekanal ${t} von ${tx.name} (oder das Abo wird gelöscht).`,
          tip: 'Grün ✓ = verbunden, gelb … = wird verbunden, rot ✕ = Fehler.'
        };
      }
    }
  }));
  return table;
}


/** Kanal-Beschriftungen und Gerätezeilen: genaue Schlüssel mit Gerätenamen statt IDs. */
function labelExplanations() {
  const table = {};
  DEVICES.forEach((device) => {
    for (let ch = 1; ch <= device.rx; ch += 1) {
      table['dc-rx-' + device.id + '-' + ch] = { title: 'Empfangskanal ' + ch + ' (' + device.name + ')', text: 'Eine Zeile = ein Eingang des Geräts, der Audio aus dem Netz empfängt.' };
    }
    for (let ch = 1; ch <= device.tx; ch += 1) {
      table['dc-tx-' + device.id + '-' + ch] = { title: 'Sendekanal ' + ch + ' (' + device.name + ')', text: 'Eine Spalte = ein Signal, das dieses Gerät ins Netz schickt (z. B. ein Mikrofoneingang der Stagebox).' };
    }
    table['dc-xp-' + device.id + '-' + device.id] = { title: device.name + ' ← ' + device.name, text: 'Kreuzungen eines Geräts mit sich selbst sind ausgegraut und lassen sich hier nicht abonnieren.' };
    table['dc-info-row-' + device.id] = { title: 'Gerät ' + device.name, text: 'Zeile mit Modell, Sample Rate, Latenz, IP-Adresse und MAC-Adresse von ' + device.name + '.' };
    table['dc-clock-row-' + device.id] = { title: 'Clock von ' + device.name, text: 'Zeile von ' + device.name + ': Sync, Mute, Clock-Quelle, Primary Status und Preferred Leader.' };
    table['dc-network-row-' + device.id] = { title: 'Netzwerk ' + device.name, text: 'Verbindung, Bandbreite und Fehler von ' + device.name + '.' };
  });
  return table;
}

export const EXPLANATIONS = {
  ...labelExplanations(),
  ...crosspointExplanations(),
  'dc-titlebar': { title: 'Dante Controller', text: 'Software von Audinate zum Verwalten eines Dante-Netzes: Wer empfängt welches Signal, Clock, Sample Rate, Latenz, Namen.', tip: 'Kostenlos für Mac und Windows. Der Rechner muss im selben Netz wie die Dante-Geräte sein.' },
  'dc-menu-file': { title: 'Menü File', text: 'Presets speichern und laden: Ein Preset sichert das komplette Routing mit allen Namen und Einstellungen.' },
  'dc-menu-device': { title: 'Menü Device', text: 'Befehle für das ausgewählte Gerät, z. B. Device View öffnen oder Gerät identifizieren.' },
  'dc-menu-view': { title: 'Menü View', text: 'Ansichten ein- und ausblenden, z. B. Filterbereich oder Statusleiste.' },
  'dc-menu-help': { title: 'Menü Help', text: 'Hilfe und Versionsinfo von Dante Controller.' },
  'dc-file-menu': { title: 'Menü File', text: 'Save Preset sichert, Load Preset spielt eine gesicherte Konfiguration zurück.' },
  'dc-file-save-preset': { title: 'Save Preset …', text: 'Speichert Routing, Kanal-/Gerätenamen und Geräteeinstellungen als Datei (XML).' },
  'dc-file-load-preset': { title: 'Load Preset …', text: 'Lädt ein Preset. Im Original wählst du, welche Teile angewendet werden sollen.' },
  'dc-file-exit': { title: 'Exit', text: 'Beendet Dante Controller. Das Routing bleibt in den Geräten gespeichert und läuft weiter.' },
  'dc-tool-device-view': { title: 'Device View', text: 'Öffnet das Detailfenster eines Geräts: Empfangs-/Sendekanäle, Status, Latenz und Device Config.', tip: 'Im Original auch per Doppelklick auf einen Gerätenamen.' },
  'dc-tool-refresh': { title: 'Refresh', text: 'Liest das Netzwerk neu ein, z. B. wenn ein Gerät gerade eingesteckt wurde.' },
  'dc-tool-filter': { title: 'Filter', text: 'Blendet den Filterbereich ein oder aus. Damit zeigst du nur bestimmte Geräte im Raster.' },
  'dc-tool-clock-monitor': { title: 'Clock Status Monitor', text: 'Zeigt, wie stabil die Geräte der Clock folgen. Hier springt die Taste zum Reiter Clock Status.' },
  'dc-tool-events': { title: 'Event Log', text: 'Protokoll aller Ereignisse: neue Abos, Fehler, Clock-Wechsel.' },
  'dc-interface': { title: 'Netzwerkschnittstelle', text: 'Über diese Netzwerkkarte spricht Dante Controller mit den Geräten. Falsche Karte = keine Geräte sichtbar.' },
  'dc-tab-routing': { title: 'Reiter Routing', text: 'Die Kreuzungsmatrix: Zeilen sind Empfänger (Receivers), Spalten sind Sender (Transmitters).' },
  'dc-tab-info': { title: 'Reiter Device Info', text: 'Übersicht aller Geräte mit Modell, Sample Rate, Latenz und IP-Adresse.' },
  'dc-tab-clock': { title: 'Reiter Clock Status', text: 'Zeigt, welches Gerät Clock-Leader ist und ob alle anderen synchron (Locked) folgen.' },
  'dc-tab-network': { title: 'Reiter Network Status', text: 'Netzwerkverbindung, Bandbreite und Fehler pro Gerät.' },
  'dc-tab-events': { title: 'Reiter Events', text: 'Ereignisprotokoll mit Uhrzeit. Fehler sind rot markiert.' },
  'dc-filter': { title: 'Filterbereich', text: 'Listet alle Empfänger und Sender. Mit dem Suchfeld blendest du Geräte im Raster aus.' },
  'dc-filter-input': { title: 'Gerätefilter', text: 'Tippe einen Teil des Gerätenamens, um nur passende Geräte im Raster zu sehen.' },
  'dc-routing-grid': { title: 'Routing-Raster', text: 'Jede Kreuzung verbindet einen Empfangskanal (Zeile) mit einem Sendekanal (Spalte). Antippen legt ein Abo an oder löscht es.', tip: 'Ein Empfangskanal kann nur eine Quelle haben, ein Sendekanal darf an viele gehen.' },
  'dc-rx-device-*': { title: 'Empfänger {1}', text: 'Antippen klappt die Empfangskanäle dieses Geräts auf oder zu.' },
  'dc-tx-device-*': { title: 'Sender {1}', text: 'Antippen klappt die Sendekanäle dieses Geräts auf oder zu.' },


  'dc-legend': { title: 'Legende', text: 'Bedeutung der Symbole im Routing-Raster: grün verbunden, gelb wird verbunden, orange Warnung, rot Fehler.' },
  'dc-legend-ok': { title: 'Verbunden', text: 'Grünes Häkchen: Das Abo steht und Audio kommt an.' },
  'dc-legend-pending': { title: 'Wird verbunden', text: 'Gelb: Das Abo wird gerade aufgebaut, kurz nach dem Antippen.' },
  'dc-legend-warn': { title: 'Warnung', text: 'Orange: verbunden, aber mit Warnung, z. B. ungewöhnliche Latenz.' },
  'dc-legend-error': { title: 'Fehler', text: 'Rotes ✕: Abo angelegt, aber kein Audio. Häufigste Ursache: unterschiedliche Sample Rate.' },
  'dc-legend-none': { title: 'Nicht abonniert', text: 'Leere Kreuzung: kein Abo. Antippen legt eines an.' },
  'dc-subs': { title: 'Aktive Abos', text: 'Liste aller Abos als Empfänger ← Sender. Das Symbol zeigt den Status wie im Raster.' },
  'dc-subs-*-*': { title: 'Abo', text: 'Ein aktives Abo: Der Empfangskanal links empfängt den Sendekanal rechts.' },
  'dc-info-table': { title: 'Device Info', text: 'Alle Geräte auf einen Blick. Sample Rate und Latenz müssen zwischen Sender und Empfänger passen.' },
  'dc-info-sr-*': { title: 'Sample Rate', text: 'Abtastrate des Geräts. Alle Geräte, die Audio austauschen, brauchen dieselbe Rate (meist 48 kHz).' },
  'dc-clock-table': { title: 'Clock Status', text: 'Ein Gerät ist Leader und gibt den Takt vor; alle anderen sind Follower und müssen Locked anzeigen.' },
  'dc-clock-status-*': { title: 'Primary Status', text: 'Leader = gibt die Clock vor. Follower = folgt dem Leader.' },
  'dc-clock-sync-*': { title: 'Sync', text: 'Locked = folgt der Clock sauber. Unlocked = keine Synchronisation, das Gerät ist stumm.' },
  'dc-clock-pref-*': { title: 'Preferred Leader', text: 'Bevorzugt dieses Gerät bei der Wahl des Clock-Leaders. Setze es beim Pult oder einer externen Wordclock-Quelle.' },
  'dc-network-table': { title: 'Network Status', text: 'Verbindungsgeschwindigkeit und Auslastung je Gerät. Dante braucht mindestens 100 Mbit, ideal Gigabit.' },
  'dc-events-list': { title: 'Events', text: 'Protokoll der letzten Änderungen und Fehler mit Uhrzeit.' },
  'dc-statusbar': { title: 'Statusleiste', text: 'Multicast-Bandbreite und Sammelanzeigen für Clock und Fehler.' },
  'dc-status-clock': { title: 'Clock Status', text: 'Grün = alle Geräte gelockt. Rot = mindestens ein Gerät ohne Clock-Synchronisation. Antippen öffnet den Reiter.' },
  'dc-status-events': { title: 'Event Log', text: 'Rot mit Zahl = es gibt fehlerhafte Abos. Antippen öffnet das Ereignisprotokoll.' },
  'dc-device-view': { title: 'Device View', text: 'Detailfenster eines Geräts mit den Reitern Receive, Transmit, Status, Latency und Device Config.' },
  'dc-dv-close': { title: 'Schließen', text: 'Schließt den Device View.' },
  'dc-dv-device': { title: 'Geräteauswahl', text: 'Wählt, welches Gerät der Device View zeigt.' },
  'dc-dv-device-opt-*': { title: 'Gerät wählen', text: 'Zeigt dieses Gerät im Device View.' },
  'dc-dv-tab-receive': { title: 'Receive', text: 'Empfangskanäle des Geräts und woher sie ihr Signal bekommen.' },
  'dc-dv-tab-transmit': { title: 'Transmit', text: 'Sendekanäle des Geräts. Hier vergibst du Kanalnamen (Channel Labels).' },
  'dc-dv-tab-status': { title: 'Status', text: 'Gerätedaten: Modell, Adresse, Clock-Zustand.' },
  'dc-dv-tab-latency': { title: 'Latency', text: 'Histogramm der gemessenen Paketlaufzeiten im Vergleich zur eingestellten Latenz.' },
  'dc-dv-tab-config': { title: 'Device Config', text: 'Gerätename, Sample Rate und Device Latency einstellen.' },
  'dc-dv-receive': { title: 'Empfangskanäle', text: 'Jede Zeile zeigt, mit welchem Sender ein Eingang verbunden ist und ob das Abo funktioniert.' },
  'dc-dv-rx-*': { title: 'Empfangskanal {1}', text: 'Connected To zeigt die Quelle als Kanal@Gerät.' },
  'dc-dv-transmit': { title: 'Sendekanäle', text: 'Liste der Sendekanäle. Antippen eines Namens öffnet das Umbenennen.' },
  'dc-dv-tx-label-*': { title: 'Channel Label {1}', text: 'Name des Sendekanals {1}. Antippen zum Umbenennen (im Original: Doppelklick).', tip: 'Klare Namen wie „Vocal 1“ machen das Routing viel übersichtlicher.' },
  'dc-dv-status': { title: 'Status', text: 'Wichtigste Gerätedaten auf einen Blick.' },
  'dc-dv-status-clock': { title: 'Clock', text: 'Leader/Follower und ob das Gerät gelockt ist.' },
  'dc-dv-latency': { title: 'Latency', text: 'Zeigt, wie lange Pakete im Netz unterwegs sind.' },
  'dc-dv-latency-chart': { title: 'Latenz-Histogramm', text: 'Alle Balken müssen links der roten Linie (eingestellte Latenz) liegen, sonst gibt es Aussetzer.', tip: 'Demo-Werte, keine Messung.' },
  'dc-dv-config': { title: 'Device Config', text: 'Grundeinstellungen des Geräts.' },
  'dc-dv-rename-input': { title: 'Gerätename', text: 'Neuer Name des Geräts im Dante-Netz. Keine Leerzeichen, eindeutig im Netz.' },
  'dc-dv-rename-apply': { title: 'Apply', text: 'Übernimmt den neuen Gerätenamen.' },
  'dc-dv-samplerate': { title: 'Sample Rate', text: 'Abtastrate des Geräts. Muss bei allen Geräten gleich sein, die Audio austauschen.', tip: 'Bei Yamaha-Geräten gibt oft das Pult die Rate vor.' },
  'dc-dv-sr-*': { title: '{1} Hz', text: 'Setzt die Sample Rate auf {1} Hz.' },
  'dc-dv-latency-select': { title: 'Device Latency', text: 'Puffer des Empfängers. Kleiner = weniger Verzögerung, aber anfälliger in großen Netzen.' },
  'dc-dv-lat-*': { title: 'Latenz', text: 'Setzt die Device Latency. 1 ms ist für kleine bis mittlere Netze üblich.' },
  'dc-preset-dialog': { title: 'Save Preset', text: 'Dateiname wählen und speichern.' },
  'dc-preset-name': { title: 'Dateiname', text: 'Name der Preset-Datei, z. B. nach Show und Datum.' },
  'dc-preset-save': { title: 'Save', text: 'Speichert das Preset.' },
  'dc-preset-cancel': { title: 'Cancel', text: 'Bricht ab, ohne zu speichern.' },
  'dc-rename-dialog': { title: 'Kanal umbenennen', text: 'Neuen Namen für den Sendekanal eingeben.' },
  'dc-rename-input': { title: 'Neuer Name', text: 'Bis zu 31 Zeichen, eindeutig auf dem Gerät.' },
  'dc-rename-ok': { title: 'OK', text: 'Übernimmt den Namen. Bestehende Abos werden mitgeführt.' },
  'dc-rename-cancel': { title: 'Cancel', text: 'Bricht ab, der Name bleibt.' }
};
