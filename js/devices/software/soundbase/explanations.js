/**
 * soundbase/explanations.js – Erklärtexte (Format: js/explain/registry.js).
 * // ANNAHME: Texte nach den Funktionsbeschreibungen auf docs.soundbase.app.
 */
export const EXPLANATIONS = {
  'sb-brand': { title: 'SoundBase', text: 'Online-Plattform für Audio-Teams: ein gemeinsames Projekt, Änderungen live bei allen.' },
  'sb-project': { title: 'Projekt und Site', text: 'Ein Projekt fasst eine Produktion zusammen; Sites/Zonen gliedern z. B. Hallen oder Bühnen.' },
  'sb-app-coord': { title: 'Coord', text: 'Frequenzkoordination, Spektrumanalyse, Steuerung und Überwachung der Funkempfänger.' },
  'sb-app-nexus': { title: 'Nexus', text: 'Intercom-Planung (z. B. RTS, Riedel, Clear-Com), Crew-Anfragen, Geräteausgabe, Labels.' },
  'sb-app-harmony': { title: 'Harmony', text: 'Stageplot, Input-Liste und Patch, RTA, Zuspieler und Show-Reports.' },
  'sb-app-dashboard': { title: 'Dashboard', text: 'Projektleitung: Crew, Transport, IP-Plan und Logistik (laut Doku in Entwicklung).' },
  'sb-sync': { title: 'Sync-Status', text: 'Änderungen werden automatisch gespeichert und mit allen synchronisiert – ohne Speichern-Taste.' },
  'sb-desktop': { title: 'SoundBase Desktop', text: 'Desktop-App für macOS/Windows. Nötig für Hardware: Empfänger finden, Frequenzen übertragen, Live-Telemetrie, Offline-Arbeit.' },
  'sb-collab': { title: 'Mitarbeitende', text: 'Wer gerade im Projekt ist. Rechte lassen sich pro Site vergeben.' },
  'sb-nav': { title: 'Bereiche von Coord', text: 'Inventory, Spectrum, Monitoring und Reports.' },
  'sb-nav-inventory': { title: 'Inventory', text: 'Alle Funkkanäle des Projekts mit Gerät, Band und Frequenz.' },
  'sb-nav-spectrum': { title: 'Spectrum', text: 'Frequenzbereich mit belegten Kanälen und den koordinierten Frequenzen.' },
  'sb-nav-monitoring': { title: 'Monitoring', text: 'Live-Werte der Empfänger: RF-Pegel, Audio, Akku (nur mit Desktop).' },
  'sb-nav-reports': { title: 'Reports', text: 'Teilbare Live-Links für Crew oder Kunden ohne Konto.' },
  'sb-add': { title: 'Add device', text: 'Fügt Funkstrecken zum Inventar hinzu (Modell und Band wählen).' },
  'sb-discover': { title: 'Discover', text: 'Sucht Empfänger im Netzwerk (u. a. Shure, Sennheiser, Wisycom, Lectrosonics). Nur mit Desktop.' },
  'sb-coordinate': { title: 'Coordinate', text: 'Berechnet Frequenzen, die sich nicht gegenseitig stören (Intermodulation) und belegte Bereiche meiden.' },
  'sb-deploy': { title: 'Deploy', text: 'Überträgt die koordinierten Frequenzen auf die gefundenen Empfänger. Nur mit Desktop.' },
  'sb-inventory': { title: 'Inventar', text: 'Liste aller Kanäle. Status: nicht koordiniert, koordiniert, übertragen.' },
  'sb-row-*': { title: 'Funkkanal {1}', text: 'Ein Sender/Empfänger-Paar mit seiner Frequenz.' },
  'sb-freq-cell-*': { title: 'Frequenz', text: 'Zugewiesene Frequenz in MHz (Demo-Werte).' },
  'sb-spectrum': { title: 'Spektrum', text: 'Grau = belegte TV-Kanäle (Demo), Linien = koordinierte Frequenzen.' },
  'sb-freq-*': { title: 'Frequenz-Marker', text: 'Position eines koordinierten Kanals im Spektrum.' },
  'sb-mon-*': { title: 'Telemetrie', text: 'RF-Pegel, Audiopegel und Akkustand des Kanals (Demo-Werte).' },
  'sb-report-share': { title: 'Report-Link', text: 'Statischer Link, der sich live aktualisiert; optional mit Passwort.' },
  'sb-info': { title: 'Was ist SoundBase?', text: 'Kurzinfo zur Plattform. Falls du ein anderes Produkt meinst, sag Bescheid.' },
  'sb-add-dialog': { title: 'Gerät hinzufügen', text: 'Modell wählen und hinzufügen.' },
  'sb-add-model-*': { title: 'Modell', text: 'Funkstrecke mit ihrem Frequenzband.' },
  'sb-add-confirm': { title: 'Hinzufügen', text: 'Legt die Kanäle im Inventar an.' },
  'sb-add-cancel': { title: 'Abbrechen', text: 'Schließt den Dialog.' },
  'sb-other-app': { title: 'Nicht nachgebaut', text: 'In dieser Demo ist nur die App Coord nachgebaut.' }
};
