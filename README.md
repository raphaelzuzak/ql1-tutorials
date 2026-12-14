# QL1 Tutorials

Interaktive Web-App für Yamaha-QL1-Tutorials. Die Oberfläche bildet das echte QL1 möglichst originalgetreu nach und führt Schritt für Schritt durch Tutorials. Die App läuft im Browser auf allen Geräten (iPhone, iPad, Android, Mac, Windows), ist modular aufgebaut und vermeidet Magic Numbers zugunsten benannter Konstanten.

## Aktueller Stand

- Ladeanzeige mit Fortschritt in Prozent
- **Drei umschaltbare Ansichten** (Segment-Schalter im Header, Adresse mit `#front`, `#rear`, `#stagemix`):
  - **Vorderseite**: QL1-Draufsicht nach Foto und Handbuch: SENDS ON FADER, Touchscreen (schematische SELECTED CHANNEL VIEW), Selected Channel (GAIN, PAN, DYNAMICS 1/2, HPF, EQ, TOUCH AND TURN), USER DEFINED KEYS 1–12, FADER BANK, 16 Channel Strips + Master A/B
  - **Rückseite**: QL1-Rear-Panel (nicht QL5) mit LAMP, 8× OMNI OUT, 16× INPUT, MIDI IN/OUT, WORD CLOCK IN/OUT, GPI, DIGITAL OUT (AES/EBU), Erdungsschraube, Lüfter, Netzschalter, AC IN, SLOT 1–2, Dante PRIMARY/SECONDARY mit LINK/ACT- und 1G-LEDs, NETWORK. Antippen oder Überfahren zeigt Name und Kurzfunktion.
  - **StageMix**: Mixer-Fenster der QL-StageMix-App auf einem iPad: Meter Bridge mit Bankwahl, Navigationsspalte, 8 Kanalzüge mit EQ-Vorschau, CUE, ON, Fader (zeigt beim Ziehen den dB-Wert), Meter, Kanalname und -farbe. CH 1–16 und die Master-Kanäle ST/MONO sind mit der Vorderseite gekoppelt.
- Bedienbar mit Maus, Touch und Tastatur
- **Tutorial-System mit Chat und visueller Führung** (rechts angedockt, auf dem Telefon unten und einklappbar): Fragen wie „Wie aktiviere ich den Automixer?“ oder „Gitarre auf Kanal 2 ist zu höhenlastig, mach sie bassiger“ starten eine Schritt-für-Schritt-Anleitung. Das jeweilige Bedienelement pulsiert rot. Gezoomt wird nicht mehr automatisch: Der Bereich, der sich vergrößern lässt, blinkt rot gestrichelt („Antippen zum Vergrößern“), erst ein Tippen hinein zoomt; „⤢ Gesamtansicht“ zoomt zurück, jeder neue Schritt beginnt in der Gesamtansicht. Auf Touchgeräten zoomt man zusätzlich mit zwei Fingern (Pinch). „Weiter“ oder ein Tippen auf das markierte Element führt zum nächsten Schritt, und Touchscreen-Fenster (VIRTUAL RACK, RACK MOUNTER, CH SELECT …) gehen dabei auf. Antworten sind vorerst vordefiniert; eine echte KI lässt sich später anbinden.
  - 18 Tutorials (Liste unter [Tutorial-Liste](#tutorial-liste)): Automixer (ausführlich, Kurzfassung, Parameter), Gain & HPF, EQ-Grundlagen, Szene speichern/abrufen, Dante-Patch (Rio → QL1), Sends on Fader, DCA & Mute-Gruppen, CUE, Show auf USB speichern/laden, Klang-Tutorials (Gitarre wärmer, Stimme klarer, Kick mit Druck, Bass ohne Matsch), Octaver
  - Der Chat versteht Umlaute, Tippfehler, Synonyme und Wortformen, erkennt Kanal, Szene, Mix und DCA, erklärt Begriffe („Was macht der HPF?“), fragt bei Mehrdeutigkeit mit Knöpfen nach und schlägt bei Klangproblemen („Stimme zu dumpf“, „Kick mehr Druck“, „Bass matscht“) das passende Tutorial für Instrument und Kanal vor
- **Weitere Geräte: Chamsys QuickQ 20, MagicQ MQ250M und MA Lighting grandMA3 light** (Geräteauswahl im Header mit Suche und Kategorien Audio/Licht/Video, Adresse `#quickq20`, `#mq250m` bzw. `#gma3light`; ohne Hash oder mit den QL1-Hashes `#front`, `#rear`, `#stagemix` bleibt das QL1 aktiv): eigene Pult-Oberfläche, eigener Chat und eigene Tutorials, siehe [Weitere Geräte](#weitere-geräte-chamsys-quickq-20-magicq-mq250m-und-grandma3-light) und [Geräteauswahl](#geräteauswahl-suche-und-kategorien)
- **Setups (mehrere Geräte gemeinsam)**: z. B. `#setup=quickq20-mq250m` – Geräte nebeneinander, Verbindungsleiste mit Zubehör (Sender, Kabel), geräteübergreifende Tutorials, siehe [Setups](#setups-mehrere-geräte-gemeinsam-verknüpfungen)
- **Licht-App: Astera App** (Adresse `#astera-app`): eigene Tablet-Oberfläche mit Lights, Targets, Programs, Edit, Brightness, Farbdialog und DMX-Konfiguration, 6 Tutorials, Erklärfenster, siehe [Astera App](#astera-app-licht--software)
- **Leuchten: Cameo 300/600 (Moving Heads) und Astera AX3, AX5, AX9, AX10, Titan Tube** (Adressen `#cameo-300`, `#cameo-600`, `#astera-ax3` … `#astera-titan-tube`): je Display-/Formular-Oberfläche, 3 Tutorials (Adresse, DMX-Modus, Farbe/Intensität), Erklärfenster; Cameo-Setups mit Chamsys/grandMA3 live, siehe [Leuchten](#leuchten-cameo-moving-heads-und-astera-ax--titan-tube-licht--lampen-moving-heads)
- **Video: Videoregie ATEM Mini Pro, Beamer (Epson EB-Serie) und Monitor mit OSD** (Adresse `#atem-mini-pro`, `#beamer`, `#monitor`): gleiches Tutorial-System (Chat, Schritte, rote Markierung, Zoom-Zone, Pinch, „⤢ Gesamtansicht“), siehe [Video-Geräte](#video-geräte-atem-mini-pro-beamer-monitor)

## Architektur

### Ordner und Module

```
index.html                 Grundgerüst, Ladeanzeige, Platz für die Geräteauswahl, Ansichts-Schalter, drei Ansichts-Container
css/app.css                Seitenlayout (wide/stacked), Header, Ansichts-Schalter, Zoom-Leiste, Ladeanzeige
css/ql1.css                Optik der Konsole (Vorderseite)
css/rear.css               Optik der Rückseite, Hervorhebung, Info-Label
css/stagemix.css           Optik von Tablet und StageMix
css/tutorial.css           Highlight, Touchscreen-Fenster, Chat-Panel mit Schrittkarte
js/app.js                  Einstieg: lädt Module, baut alle Ansichten, startet den Router
js/config.js               Maße und Konstanten der Vorderseite, Ladefortschritt
js/state.js                Gemeinsamer Zustand (Kanäle 1–16, A, B: ON/CUE/Fader/Regler, Auswahl)
js/dom.js                  DOM-/SVG-Helfer (el, svg, place, onDrag …)
js/scaling.js              Gemeinsamer Skalierer aller Ansichten (Anpassung × Zoom, Seitenverhältnis bleibt)
js/zoom.js                 Gemeinsamer Zoom-Zustand (1 = Gesamtansicht)
js/layout.js               Breakpoints → body[data-layout]/[data-height], Zoom-Leiste, Knopf „Gesamtansicht“, Zoom-Führung bei Tutorial-Schritten
js/zoomZone.js             Rot blinkende Zoom-Zone um das Tutorial-Ziel (Overlay in Design-Pixeln)
js/pinchZoom.js            Zwei-Finger-Zoom und Verschieben auf der Pult-Fläche (Touch), Strg/⌘ + Mausrad (Desktop)
js/zoomAnimation.js        Mathematik der Zoom-Fahrt (Fixpunkt-Weg, Easing, Zeitsteuerung per requestAnimationFrame)
js/zoomCamera.js           Kamera: jede Zoom-Bewegung (Zonen-Zoom, Gesamtansicht, +/−, Pinch, Strg+Rad) ist EINE Transform; Layout nur am Anfang/Ende
js/overviewButton.js       Knopf „Gesamtansicht“ mit ausweichender Platzierung
js/views.js                Ansichts-Router (Hash, Schalter, Skalierung beim Einblenden)
js/console.js              Vorderseite: Aufbau und Skalierung
js/components/             Bausteine der Vorderseite (button, knob, fader, meter, channelStrip …)
js/sections/               Bereiche der Vorderseite (sendsOnFader, selectedChannel, faderBank …)
js/rear/config.js          Rückseite: alle Positionen, Größen, Kurztexte (kommentiert)
js/rear/connectors.js      SVG-Zeichnungen der Steckverbinder (XLR, DIN, BNC, D-sub, RJ-45, etherCON …)
js/rear/rearPanel.js       Baut die Rückseite, Interaktion (Hover/Tap/Tastatur, Info-Label)
js/stagemix/config.js      StageMix: Bildschirm, Tablet-Rahmen, Meter Bridge, Bänke, Navigation, Kanalzüge
js/stagemix/model.js       StageMix-Kanalmodell, Kopplung an js/state.js
js/stagemix/stageMix.js    Baut das Mixer-Fenster, Bankwahl, Fader, CUE/ON
js/tutorials/index.js      Verdrahtung: Chat → answerProvider → Engine → Highlight/Fenster
js/tutorials/config.js     Konstanten: Highlight-Farbe/Puls, Ablauf-Verzögerungen, Chat, Intent-Schwelle
js/tutorials/targets.js    Register aller Highlight-Ziele (Schlüssel → data-control, Ansicht, Label)
js/tutorials/screens.js    Touchscreen-Fenster (VIRTUAL RACK, RACK MOUNTER, CH SELECT, INSERT …)
js/tutorials/screenWindows.js  Zeigt ein Fenster in der Fensterebene des Touchscreens
js/tutorials/highlighter.js    Zeichnet/entfernt den Overlay-Rahmen am Ziel (offset/padding/size/rect aus targets.js)
js/tutorials/tutorialEngine.js Schrittablauf (Ansicht wechseln, Fenster, Highlight, Weiter/Zurück)
js/tutorials/chatPanel.js  Chat-UI: Verlauf, Vorschläge, Eingabe, Schrittkarte, Einklappen
js/tutorials/answerProvider.js Schnittstelle zur "KI": lokaler Provider + Vorlage für Remote-KI
js/tutorials/intents.js    Schema der einfachen Schlüsselwort-Intents (Geräte in js/devices/), CHANNEL_PATTERN
js/tutorials/intentMatcher.js  Einfacher Matcher für diese Intents (Geräte)
js/tutorials/nlu/          QL1-Chat: Spracherkennung (siehe „Chat-Erkennung“)
  text.js                  Normalisieren, Tokens, Wortstamm, Tippfehler-Abstand, termMatch
  lexicon.js               Synonyme → Konzepte (Fragetyp, Thema, Aktion, Instrument, Klangproblem)
  entities.js              Kanal, Szene, Mix, DCA, Hz, dB aus der Frage
  matcher.js               analyze(): Konzepte + Entitäten; rankIntents(): Sicherheit 0…1
  intents.js               Themen-Intents: Konzepte → Tutorial, Antworttext
  knowledge.js             Glossar (Erklärfragen), Instrumente mit Standardkanal, Klang-Routen
  ql1Answer.js             Entscheidung: Hilfe → Klangproblem → Erklärung → Intent → Fallback
js/tutorials/toneTutorial.js   Baukasten für Klang-Tutorials (EQ-Bänder + optional HPF)
js/tutorials/data/         Ein Tutorial pro Datei + Register (index.js)
tests/matcher.test.mjs     Tabellentest des Chats (node tests/matcher.test.mjs, ohne Abhängigkeiten)
```

Kein Build-Schritt: reine ES-Module, läuft direkt auf GitHub Pages.

### Koordinaten und Skalierung

Jede Ansicht wird in einem festen Koordinatensystem gezeichnet: Vorderseite (siehe `js/config.js`), Rückseite 1200 × 720 (`REAR` in `js/rear/config.js`), StageMix 1024 × 768 plus Tablet-Rahmen (`SCREEN`/`DEVICE` in `js/stagemix/config.js`). Alle Positionen und Größen stehen kommentiert in der jeweiligen `config.js`; im Zeichencode gibt es keine unbenannten Maße. Eine CSS-Transformation skaliert das Ganze auf den verfügbaren Platz. `js/scaling.js` rechnet nur, wenn der Container sichtbar ist und eine Größe hat. Sonst würde eine versteckte Ansicht auf die Größe 0 skaliert.

### Layout, Skalierung und Zoom

Alle Zahlen stehen in `LAYOUT` (`js/config.js`):

| Konstante | Bedeutung |
|---|---|
| `breakpoints.stackedMaxWidthPx` | bis zu dieser Breite liegt der Chat **unten** (`body[data-layout="stacked"]`), darüber **rechts** (`wide`) |
| `breakpoints.shortMaxHeightPx` | bis zu dieser Höhe kompakter Kopf und schmaleres Panel (`body[data-height="short"]`, Handy quer) |
| `chat.widthPx`, `widthShortPx`, `collapsedWidthPx` | Chatbreite rechts, auf niedrigen Bildschirmen, eingeklappt |
| `chat.stackedMaxHeightFraction` | maximale Höhe des Chats unten (Anteil der Fensterhöhe) |
| `scale.fitMax`, `scale.totalMax`, `scale.min` | Obergrenze der Anpassung, Obergrenze Anpassung × Zoom, Untergrenze |
| `zoom.min/max/step` | Zoombereich (1 = Gesamtansicht) und Faktor pro Druck auf +/− |
| `zoom.targetMinPx.{stacked,wide}` | so groß (Bildschirmpixel) soll ein Tutorial-Ziel mindestens sein |
| `zoom.targetMaxViewportFraction` | …aber höchstens dieser Anteil der kleineren Bereichskante |

`js/layout.js` wertet die Breakpoints per `matchMedia` aus und setzt sie als Attribute am `<body>`. Das CSS fragt nur diese Attribute ab, deshalb gibt es keine zweite Zahl im Stylesheet.

- **Anpassung:** Jede Ansicht wird proportional (nie verzerrt) so groß gemacht, wie der Bereich links vom Chat erlaubt (`#stage`), höchstens `scale.fitMax`. Die Vorderseite nutzt dabei etwa 90 % der Fensterhöhe. Ein `ResizeObserver` skaliert bei jeder Größenänderung neu (Fenster drehen, Chat ein-/ausklappen).
- **Zoom:** `+`/`−`/`⤢` (Gesamtansicht) in der Zoom-Leiste unten rechts. Gezoomt scrollt bzw. wischt der Bereich. Der Faktor wirkt auf alle Ansichten, ein Wechsel der Ansicht setzt ihn zurück.
- **Pinch-Zoom:** Auf Touchgeräten zoomt man auf der Pult-Fläche mit zwei Fingern; der Punkt zwischen den Fingern bleibt dabei stehen, Bewegen beider Finger verschiebt. Ein Finger bleibt beim Browser (Tippen auf Bedienelemente, Wischen/Scrollen). Die Pult-Fläche hat `touch-action: pan-x pan-y`, damit nicht die ganze Seite vergrößert wird; der Chat ist nicht betroffen. Am Desktop zoomt **Strg/⌘ + Mausrad** (und Trackpad-Pinch, das der Browser als `wheel` mit `ctrlKey` meldet) um den Mauszeiger (`pinch.wheel`, `pinch.wheelSensitivity`); ohne Strg/⌘ scrollt das Rad wie gewohnt.
- **Knopf „⤢ Gesamtansicht“** oben in der Ansicht, sichtbar sobald gezoomt ist (zusätzlich zu `⤢` in der Zoom-Leiste).

### Zoom-Führung bei Tutorial-Schritten (`ZOOM_GUIDE`)

Gilt für alle Geräte (QL1 Vorderseite/Rückseite/StageMix, Chamsys, weitere Pulte), weil alle Tutorial-Engines (`js/tutorials/tutorialEngine.js`) bei **jedem** Schritt `zoom.focus(node | null)` aus `js/layout.js` aufrufen. Ein neues Gerät bekommt das Verhalten automatisch, sobald es die gemeinsame Engine nutzt und `zoom` durchreicht (`js/devices/deviceTutorials.js`).

1. **Kein Auto-Zoom:** Jeder Schritt (Start, Weiter, Zurück, Klick auf das Ziel) setzt zuerst auf die Gesamtansicht zurück (`resetToOverviewOnStep`).
2. **Zoom-Zone:** Danach umrandet `js/zoomZone.js` den Bereich, der beim Hineinzoomen sichtbar würde, rot gestrichelt und blinkend mit leichter Füllung und dem Hinweis „🔍 Antippen zum Vergrößern“. Der pulsierende Rahmen um das Bedienelement bleibt zusätzlich. Die Zone liegt wie das Highlight im Bezugsrahmen `[data-tut-root]` (Design-Pixel) und folgt Skalierung und Scrollen.
3. **Tippen in die Zone zoomt** auf den Zoomwert der bisherigen Zielgrößen-Logik (`zoom.targetMinPx`, höchstens `targetMaxViewportFraction`), mindestens `zone.minZoomFactor` (relativ zur Gesamtansicht), und scrollt die Zone in die Mitte. Das passiert als **weiche Fahrt** (`zone.zoomAnimationMs`, `zone.zoomEasing`; `js/zoomAnimation.js`), die vom **aktuellen** Zoom und Scroll des Users startet: Hat er schon gepincht, `+` gedrückt oder verschoben, beginnt die Animation exakt dort, nicht in der Gesamtansicht. Das Layout wird einmal auf den Endzustand gesetzt; die Fahrt selbst ist nur eine `transform` (translate + scale, `js/zoomCamera.js`, Werte in `ZOOM_GUIDE.motion`) auf der Hülle der Ansicht: kein Layout pro Frame, Bruchteil-Pixel, Zoom und Verschiebung laufen auf einem gemeinsamen Weg (Fixpunkt), also ohne Ruckeln und ohne Richtungswechsel. „Gesamtansicht“ und `+`/`−` fahren ebenso weich. Pinch und Strg+Rad bewegen live nur die Transform (der Punkt unter Fingern/Cursor bleibt exakt dort) und gleichen beim Loslassen weich in die erreichbare Lage aus (`motion.settleMs`). Der Zonen-Tipp wird über Pointer-Ereignisse mit den Rohkoordinaten erkannt (`zone.tapSlopPx`, `zone.clickSwallowMs`), weil Touch-Browser das folgende `click` auf ein nahes kleines Bedienelement umlenken können; Wischen und ein zweiter Finger (Pinch) zählen nicht als Tipp. Eigene Eingabe (Finger, Rad, Maus) bricht die Fahrt ab; bei `prefers-reduced-motion` springt sie sofort (auch der Ausgleich nach Pinch/Strg+Rad). Die Zone bleibt auch **teilweise gezoomt** antippbar, solange der Zoom unter dem Zoomwert der Zone liegt (`zone.restZoomTolerance`); darüber ruht sie. Andere Bedienelemente in der Zone werden dabei nicht ausgelöst; das markierte Ziel selbst bleibt direkt bedienbar (`zone.targetTapPassesThrough`). Gezoomt ruht die Zone (unsichtbar).
4. **Pinch** siehe oben (`pinch`).
5. **Zurück zur Gesamtansicht** mit dem Knopf „⤢ Gesamtansicht“ (oder `⤢`/`−`/Pinch). In der Gesamtansicht ist die Zone wieder aktiv. Der Knopf verdeckt das Ziel nicht (`js/overviewButton.js`): Er sitzt standardmäßig unten rechts im sichtbaren Bereich (über der Zoom-Leiste) und wählt, sobald das markierte Ziel (plus `targetClearancePx`) oder die Zoom-Leiste ihn überlappen würde, die nächste freie Position aus `overviewButton.positions`. Passt keine, wird er kompakt (`⤢`), zuletzt gewinnt die Position mit der geringsten Überdeckung. Die Position wird bei Zoom, Scrollen und Größenänderung neu berechnet.
6. Beim nächsten Schritt wieder ab 1.; am Ende oder beim Abbruch verschwindet die Zone.

| Schlüssel (`ZOOM_GUIDE` in `js/config.js`) | Bedeutung |
|---|---|
| `autoZoomOnStep` | `false` = Zone; `true` = altes Verhalten (sofort auf das Ziel zoomen) |
| `showAutoToggle` | Schalter „Auto“ in der Zoom-Leiste anzeigen |
| `resetToOverviewOnStep` | jeder Schritt beginnt in der Gesamtansicht |
| `zone.enabled`, `zone.minZoomFactor`, `zone.minUsefulZoomFactor` | Zone an/aus, Mindestfaktor beim Tippen, keine Zone unter diesem erreichbaren Faktor |
| `zone.zoomAnimationMs`, `zone.zoomEasing` | Dauer (ms, 0 = sofort) und Easing-Kurve der Zoom-Fahrt (`linear`, `easeInOutQuad`, `easeInOutCubic`, `easeOutCubic`) |
| `zone.restZoomTolerance` | Zone ruht ab Zielzoom minus diesem Wert |
| `zone.targetTapPassesThrough` | Tippen direkt auf das Ziel bedient es (kein Zoom) |
| `zone.color`, `outlineWidthScreenPx`, `radiusScreenPx`, `blinkMs`, `blinkMinOpacity`, `fillOpacity`, `label`, `labelFontScreenPx` | Aussehen und Blinken (Bildschirm-Pixel, via `--ui-scale` umgerechnet) |
| `overviewButton.enabled`, `label`, `compactLabel` | Knopf „Gesamtansicht“ (Voll- und Kurzform) |
| `overviewButton.positions`, `marginPx`, `targetClearancePx`, `zoomBarGapPx` | Reihenfolge der Positionen (`bottom-right`, `bottom-left`, `top-right`, `top-left`, `top-center`, `bottom-center`), Randabstand, Freiraum um das Ziel und um die Zoom-Leiste |
| `pinch.enabled`, `pinch.minZoom`, `pinch.maxZoom`, `pinch.minFingerDistancePx` | Zwei-Finger-Zoom |
| `pinch.wheel`, `pinch.wheelSensitivity` | Strg/⌘ + Mausrad am Desktop (an/aus, Zoom pro Pixel Rad) |
- **Chat:** rechts oder unten, jeweils einklappbar. Rechts eingeklappt bleibt nur ein schmaler Knopf; er klappt beim Start eines Tutorials von selbst auf. Unten (Handy hochkant) startet er eingeklappt als Titelleiste und klappt per Tippen auf die Leiste auf.

### Ansichtswechsel

`js/views.js` verwaltet die Ansichten als Liste `{ id, container, scale }`. Beim Wechsel blendet der Router den Container ein und die anderen aus. Er markiert den Schalter (`aria-pressed`), setzt `body[data-view]` und ruft danach `scale()` der neuen Ansicht auf. Die Schalter setzen `location.hash`. Damit funktionieren direkte Links (`…/#rear`) sowie Zurück und Vor im Browser. Ohne Hash wird die Vorderseite gezeigt.

### Gemeinsamer Zustand

`js/state.js` ist die einzige Quelle für Kanalzustände. StageMix bildet seine Kanäle in `js/stagemix/model.js` darauf ab: CH 1–16 → `'1'`–`'16'`, ST → `'A'`, MONO → `'B'`. Alle anderen StageMix-Kanäle (CH 17–32, ST-Eingänge, Mix, Matrix, Monitor) sind lokale Demo-Kanäle, weil das QL1-Pult in der App nur 16 + 2 Fader darstellt.

### `data-control`-Namen

Alle Bedienelemente tragen ein `data-control`-Attribut, über das Tutorials sie hervorheben können:

| Ansicht | Schema | Beispiele |
|---|---|---|
| Schalter | `view-<id>` | `view-front`, `view-rear`, `view-stagemix` |
| Vorderseite | `strip-<n>-<element>`, `selected-channel-<element>` … | `strip-3-sel`, `selected-channel-hpf`, `touch-and-turn` |
| Rückseite | `rear-<anschluss>[-<nr>]` | `rear-input-1` … `rear-input-16`, `rear-omni-out-1` … `-8`, `rear-lamp`, `rear-midi-in`, `rear-midi-out`, `rear-word-clock-in`, `rear-word-clock-out`, `rear-gpi`, `rear-digital-out`, `rear-ground`, `rear-exhaust`, `rear-power`, `rear-ac-in`, `rear-slot-1`, `rear-slot-2`, `rear-dante-primary`, `rear-dante-secondary`, `rear-dante-primary-link`, `rear-dante-primary-1g`, `rear-dante-secondary-link`, `rear-dante-secondary-1g`, `rear-network` |
| StageMix | `stagemix-<kanal>[-cue\|-on\|-fader]`, `stagemix-bank-<bank>`, `stagemix-<taste>` | `stagemix-ch1-fader`, `stagemix-st-on`, `stagemix-bank-ch17-24`, `stagemix-setup`, `stagemix-sends-on-faders`, `stagemix-meter-bridge` |

Die Kanalzüge in StageMix sind feste Plätze. Ihr `data-control` folgt dem Kanal, der gerade in der gewählten Bank liegt.

Neu für das Tutorial-System (Vorderseite, Touchscreen):

| Bereich | Schema | Beispiele |
|---|---|---|
| Touchscreen-Felder | `screen-<feld>` | `screen-gain`, `screen-hpf`, `screen-eq`, `screen-eq-graph`, `screen-insert`, `screen-fader`, `screen-dca` |
| Function Access Area | `screen-fa-<taste>` | `screen-fa-rack`, `screen-fa-ch-job`, `screen-fa-io-device`, `screen-fa-monitor`, `screen-fa-sends-on-fader` |
| Touchscreen-Fenster | `screen-<fenster>-<element>` | `screen-rack-tab-geq`, `screen-rack-mount-1`, `screen-mounter-automixer-8ch`, `screen-chselect-ch-3`, `screen-insert-automixer`, `screen-fx-type-hq-pitch` |

### Neue Ansicht hinzufügen

1. Ordner `js/<ansicht>/` mit `config.js` (alle Maße kommentiert) und einem Modul, das `create<Ansicht>View(container, state)` exportiert und `{ scale }` zurückgibt. Für die Skalierung `createScaler` aus `js/scaling.js` verwenden.
2. In `index.html` einen Container `<div id="<ansicht>-container" class="view-container" hidden>` und einen Schalter `<button data-view="<ansicht>" data-control="view-<ansicht>">` ergänzen. Optional `css/<ansicht>.css` einbinden.
3. In `js/app.js` das Modul importieren, die Ansicht bauen und in die Liste von `initViews` eintragen. Optional einen Fortschrittsschritt in `APP.progress` (`js/config.js`).

## Tutorial-System

### Ablauf

```
Eingabe im Chat ──► answerProvider.answer(frage, kontext)
                       │  { text, tutorial?, suggestions? }
                       ▼
                 chatPanel zeigt die Antwort (+ Vorschlags-Chips)
                       │  tutorial / Klick auf Chip
                       ▼
                 tutorialEngine.start(id, params)
                   pro Schritt: 1. Ansicht wechseln (#rear → #front), falls das Ziel woanders liegt
                                2. Touchscreen-Fenster zeigen (screens.js)
                                3. Ziel markieren (highlighter.js, Overlay-Rahmen), Gesamtansicht + Zoom-Zone (layout.js)
                   weiter: "Weiter" oder Klick auf das markierte Element (advance: 'click')
```

**Highlights:** Der Rahmen ist ein `<div class="tut-overlay">` im skalierten Bezugsrahmen der Ansicht (`[data-tut-root]`, z. B. `.ql1-console`). `highlighter.js` misst das Zielelement (`data-control`), rechnet es in Design-Pixel um und setzt das Overlay dorthin. Es liegt also im selben Koordinatensystem wie die Konsole und ist unabhängig von Skalierung, Zoom und Scrollen. Rahmenbreite und Glühen sind in **Bildschirmpixeln** angegeben (`HIGHLIGHT` in `js/tutorials/config.js`) und werden über `--ui-scale` umgerechnet, damit der Rahmen bei jeder Zoomstufe gleich dick und gut sichtbar bleibt.

**Position eines Highlights anpassen (zentral):** Alle Ziele stehen in `js/tutorials/targets.js`. Ein Eintrag kann ein optionales Feld `highlight` mit Design-Pixeln der jeweiligen Ansicht haben (Maße in `js/config.js`, `js/rear/config.js`, `js/stagemix/config.js`):

```js
'screen-rack': {
  control: 'screen-fa-rack', view: 'front', label: 'RACK-Taste im Touchscreen',
  highlight: {
    offset: { x: 0, y: -1 },                    // Rahmen verschieben
    padding: 3,                                 // rundum größer (negativ = kleiner); Standard HIGHLIGHT.paddingPx
    size: { width: 40, height: 20 },            // Rahmengröße setzen (um die Mitte des Elements)
    // rect: { x: 600, y: 140, width: 40, height: 20 }   // oder feste Fläche in Ansichtskoordinaten
  }
}
```

Ablauf: `rect` hat Vorrang (das Element wird dann nicht vermessen); sonst `size`, danach `padding`, danach `offset`. Ohne `highlight` gilt das gemessene Element plus `HIGHLIGHT.paddingPx`. Ändert sich die Lage eines Elements (neue Fotos), passt man die Position meist in der `config.js` der Ansicht an. Das Highlight folgt dann automatisch. `highlight` ist für Feinkorrekturen oder Ziele ohne eigenes Element gedacht.

**Ziele zentral:** Tutorials kennen keine Selektoren oder Koordinaten, sondern nur Schlüssel aus `js/tutorials/targets.js`. Ein Eintrag sieht so aus: `'strip-sel': { control: 'strip-{channel}-sel', view: 'front', label: '[SEL] Kanal {channel}' }`. Platzhalter wie `{channel}` füllt das System mit den Parametern des Tutorials, die aus der Frage kommen („Kanal 2“) oder als Standardwert hinterlegt sind.

**Touchscreen-Fenster:** `js/components/touchscreen.js` legt über dem Hauptbereich eine leere Fensterebene an (`.ql1-screen__window-layer`, ausgeblendet). Die Function Access Area rechts bleibt frei, damit RACK & Co. erreichbar bleiben. Ein Schritt nennt ein Fenster mit `screen: '<id>'` und öffnet es beim Betreten. `screen: null` schließt alle Fenster (SELECTED CHANNEL VIEW). Fehlt die Angabe, bleibt das Fenster des vorigen Schritts offen, und das funktioniert auch beim „Zurück“-Springen.

### Tutorial-Liste

Reihenfolge wie in `js/tutorials/data/index.js`. ★ = `featured: true` (erscheint in der Begrüßung als Knopf; alle zeigt „Welche Tutorials gibt es?“).

| ID | Titel / Inhalt | Schritte | Beispielfragen |
| --- | --- | --- | --- |
| `automixer` ★ | Automixer ausführlich (Handbuch S. 38): Rack/GEQ-Tab, Rack Mounter (Automixer 8ch), Input Patch per CH SELECT, Insert am Kanal, Automixer-Fenster mit Pegeln und WEIGHT | 18 | „Wie aktiviere ich den Automixer?“, „Dugan auf dem Podium“ |
| `automixer-quick` | Automixer Kurzfassung (Rack einbinden, Insert) | 8 | „Automixer kurz und schnell“ |
| `automixer-params` | Automixer-Fenster: Aktiv, Modus, WEIGHT, Gruppe, OVERRIDE, Gain | 8 | „Was bedeuten die Automixer Parameter?“ |
| `gain-hpf` | GAIN/PATCH-Fenster, +48V, Pegel per CUE und Meter, HPF | 10 | „Mikro auf Kanal 4 einpegeln“, „Low Cut bei CH3“, „+48V einschalten“ |
| `eq-basics` ★ | 4-Band-EQ: EQ-Fenster, An/Aus, Band, FREQUENCY, Q, GAIN, Touch and Turn, Flat | 10 | „Wie benutze ich den EQ?“, „EQ flat machen“ |
| `scene-store` ★ | Szene speichern mit Titel | 7 | „Szene 12 speichern“ |
| `scene-recall` | Szene abrufen | 5 | „Szene 3 abrufen“ |
| `dante-patch` ★ | Rückseite (Dante Primary/Secondary) → I/O DEVICE → Dante-Input-Patch → GAIN/PATCH | 15 | „Wie patche ich die Rio auf Kanal 5?“, „Stagebox einrichten“ |
| `sends-on-fader` | Monitormix per Sends on Fader | 5 | „Sends on Fader auf Mix 3“, „In-Ear Mix einstellen“ |
| `dca-mute` | Kanal einer DCA und Mute-Gruppe zuweisen | 6 | „Kanal 6 auf DCA 2 legen“ |
| `cue-solo` | Vorhören per CUE | 4 | „Kanal 2 vorhören“ |
| `usb-save` | Show auf USB speichern | 7 | „Show auf USB speichern“, „Backup auf Stick sichern“ |
| `usb-load` | Show vom USB-Stick laden | 5 | „Showfile vom USB-Stick laden“ |
| `tone-warmer` ★ | Gitarre wärmer (Höhen runter, Tiefmitten rauf) | 10 | „Gitarre auf Kanal 2 ist zu höhenlastig, mach sie bassiger“ |
| `tone-clarity` | Stimme klarer (Matsch raus, Präsenz rauf, HPF) | 10 | „Stimme zu dumpf“, „Vocals auf Kanal 3 klingen dumpf“ |
| `tone-punch` | Kick mit mehr Druck | 12 | „Kick mehr Druck“, „Bassdrum braucht mehr Punch“ |
| `tone-mud` | Bass ohne Matsch | 7 | „Bass matscht“, „Kanal 8 dröhnt“ |
| `guitar-pitch` | Octaver (HQ.PITCH −12 als Insert) | 11 | „Gitarre auf Kanal 2 eine Oktave tiefer“ |

Die Klang-Tutorials entstehen mit `createToneTutorial()` aus `js/tutorials/toneTutorial.js`: Man gibt nur Bänder (`low`, `lmid`, `hmid`, `high`) mit Frequenz, Gain und Begründung an, die Schritte (SEL, EQ-Fenster, Band, Frequenz, Gain, optional HPF, Vergleich EQ An/Aus) erzeugt der Baukasten. Die EQ-Werte sind übliche Startwerte (`ANNAHME`), keine Herstellerangabe.

### Neues Tutorial hinzufügen

1. Eine Datei `js/tutorials/data/<name>.js` anlegen:
   ```js
   export default {
     id: 'gain-hpf',
     title: 'Gain & HPF einstellen',
     summary: 'Kurzbeschreibung für Chips und KI-Kontext',
     params: { channel: 1 },                    // Standardwerte für Platzhalter
     steps: [
       { text: 'Drücke [SEL] auf Kanal {channel}.', target: 'strip-sel', advance: 'click', screen: null, selectChannel: true },
       { text: 'Drehe GAIN, bis …, dann "Weiter".', target: 'sc-gain', advance: 'next' }
     ]
   };
   ```
   Tutorial-Felder: `id`, `title`, `summary`, `params`, optional `featured: true` (Knopf in der Begrüßung).
   Schrittfelder: `text`, `target` (Schlüssel aus `targets.js`, optional), `advance` (`'click'` = Klick aufs Ziel oder Weiter; `'next'` = nur Weiter, z. B. bei Reglern), `screen` und `screenParams` (Fenster aus `screens.js`), `selectChannel` (selektiert Kanal `{channel}` beim Abschließen, auch über „Weiter“).
2. Das Tutorial in `js/tutorials/data/index.js` eintragen.
3. Fehlende Ziele in `targets.js` ergänzen. Fehlt einem Element noch die `data-control`-ID, diese beim Bau des Elements setzen. Neue Touchscreen-Fenster gehören in `SCREENS` (`screens.js`).
4. Damit der Chat es findet: einen Eintrag in `js/tutorials/nlu/intents.js` (siehe unten), bei Begriffen zusätzlich `GLOSSARY` in `nlu/knowledge.js`.
5. Prüfen: `node tests/matcher.test.mjs` (Beispielfragen ergänzen) und den Ablauf in `verify-tutorial.js` (Liste `allFlows`) eintragen.

### Chat-Erkennung (`js/tutorials/nlu/`)

Der lokale QL1-Chat arbeitet in drei Stufen:

1. **Normalisieren** (`text.js`): Kleinschreibung, ä→ae, ö→oe, ü→ue, ß→ss, Akzente weg, Satzzeichen weg (`+` bleibt für „+48V“). Danach Tokens.
2. **Konzepte finden** (`matcher.js` + `lexicon.js`): Jedes Wort wird mit den Synonymen im Lexikon verglichen: genau (1,0), gleicher Wortstamm („speichere“ = „speichern“), Wortanfang („bassiger“ → „bassig“), Wortzusammensetzung („Gitarrenkanal“) und Tippfehler (Damerau-Levenshtein: 1 Fehler ab 6 Buchstaben, 2 ab 10; Stärke `NLU.fuzzyStrength` = 0,8). Zahlen und Wörter aus `NLU.noFuzzyTokens` (z. B. „danke“, sonst Dante) werden nie unscharf verglichen. Mehrwortbegriffe („sends on fader“, „low cut“) haben Vorrang.
   Konzepte: Fragetyp (`ask:explain` „Was macht …“, `ask:howto`, `ask:list`), Thema (`topic:automixer`, `topic:hpf`, `topic:scene` …), Aktion (`action:store`, `action:recall`, `action:quick`, `action:params`), Instrument (`inst:guitar`, `inst:vocal`, `inst:kick`, `inst:bass` …), Klangproblem (`prob:bright`, `prob:thin`, `prob:dull`, `prob:punch`, `prob:mud`).
   **Entitäten** (`entities.js`): Kanal („Kanal 2“, „CH2“, „Kanal zwei“, „Eingang 3“), Szene, Mix/Aux, DCA, Hz/kHz, dB. Kanäle außerhalb 1–16 werden genannt und durch den Standardkanal ersetzt.
3. **Entscheiden** (`ql1Answer.js`), in dieser Reihenfolge:
   - Hilfe/Liste („Hilfe“, „Welche Tutorials gibt es?“) → alle Tutorials als Knöpfe.
   - Klangproblem → `TONE_ROUTES` in `knowledge.js`: Problem + Instrument → Tutorial mit Text für das Instrument; Kanal aus der Frage, sonst Standardkanal des Instruments (`INSTRUMENTS`, `ANNAHME`: Kick 1, Gitarre 2, Bass 3, Snare 4, Stimme 5, Keys 6). Mehrere Probleme → Nachfrage mit Knöpfen.
   - Erklärfrage („Was macht der HPF?“) → Text aus `GLOSSARY` + Knopf „Zeig es mir“.
   - Themen-Intents (`nlu/intents.js`): Sicherheit = erreichte / mögliche Punkte. Ab `INTENT.minConfidence` (0,6) startet das Tutorial. Liegt ein zweiter Kandidat innerhalb `INTENT.ambiguityMargin` (0,15) und trifft etwas, das der erste nicht trifft → Nachfrage mit Knöpfen („Gain und EQ einstellen“). Ab `INTENT.suggestConfidence` (0,35) → Vorschlag.
   - Fallback: Teil-Treffer als Vorschläge, sonst die ★-Tutorials und „Alle Tutorials“.

Jede Antwort enthält zusätzlich `kind` (`start`, `tone`, `explain`, `disambiguate`, `suggest`, `help`, `fallback`), `confidence`, `entities` und `concepts` (für Tests und eine spätere KI). Alle Schwellen stehen in `NLU` und `INTENT` in `js/tutorials/config.js`.

**Neuen Intent hinzufügen** (`js/tutorials/nlu/intents.js`):

```js
{
  id: 'gain-hpf',
  tutorial: 'gain-hpf',
  // requires: [['topic:gain', 'topic:hpf']],                 // optional: aus jeder Gruppe ein Konzept
  signals: { 'topic:gain': 3, 'topic:hpf': 3, 'topic:phantom': 2 },
  full: 3,                                                     // Punkte für Sicherheit 1,0
  reply: 'So stellst du Gain und HPF auf Kanal {channel} ein …'
}
```

Fehlen Synonyme, kommen sie ins Lexikon (`nlu/lexicon.js`, Begriffe in normalisierter Form). Neue Fragen als Zeile in `tests/matcher.test.mjs` ergänzen und `node tests/matcher.test.mjs` laufen lassen.

**Geräte** (`js/devices/`) nutzen weiter die einfachen Schlüsselwort-Intents (Schema in `js/tutorials/intents.js`, Matcher `intentMatcher.js`): `createLocalAnswerProvider({ getTutorial, intents, fallback, useChannel })`. Ohne `intents` gilt der QL1-Chat oben.

### Echte KI anbinden

Alle Antworten laufen über eine Schnittstelle (`js/tutorials/answerProvider.js`):

```
provider.answer(question, context) → Promise<{ text, tutorial?: { id, params }, suggestions?: [{ label, tutorial, params }] }>
context = { view, selectedChannel, tutorials: [{ id, title, summary, params }] }
```

1. Ein kleines Backend bauen (z. B. Cloudflare Worker, Vercel Function), das `{ question, context }` entgegennimmt und ein LLM aufruft. Das Modell bekommt die Tutorial-Liste aus `context` mit und antwortet im obigen JSON-Format. Ein freies `text` ist erlaubt, aber `tutorial.id` muss eine bekannte ID sein.
2. In `js/tutorials/index.js` den Provider tauschen:
   ```js
   import { createLocalAnswerProvider, createRemoteAnswerProvider } from './answerProvider.js';
   const answerProvider = createRemoteAnswerProvider({ endpoint: 'https://…/ask', fallback: createLocalAnswerProvider({ getTutorial }) });
   ```
   (oder `initTutorials({ …, answerProvider })` in `js/app.js` übergeben).
3. API-Schlüssel gehören **nie** in den Browser-Code, sondern nur ins Backend. Ist das Backend nicht erreichbar, antwortet der lokale Provider.

Später kann die KI auch eigene Schrittfolgen liefern. Solange sie nur Ziel-Schlüssel aus `targets.js` verwendet, funktionieren die Highlights ohne Änderung.

### Prüfen

- **Chat-Test:** `node tests/matcher.test.mjs` (Node ≥ 18, ohne Abhängigkeiten) prüft 70 Beispielfragen in einer Tabelle (erwartete Art, Tutorial, Kanal/Szene/Mix/DCA, Vorschläge). Exit-Code ≠ 0 bei Fehlern.
- **Highlight-Override-Test:** `/workspace/ql1-tools/verify-override.js` setzt im Browser zur Laufzeit `TARGETS[key].highlight` (ohne Override, `padding` + `offset`, `rect`) für den ersten Schritt von `eq-basics`, startet das Tutorial und vergleicht den Rahmen `.tut-overlay` mit `computeBox()`. Der Override wird danach wieder entfernt; in `targets.js` bleibt nichts zurück. So lassen sich auch die Foto-Korrekturen vorab im Browser ausprobieren (Konsole: `(await import('/js/tutorials/targets.js')).TARGETS['strip-sel'].highlight = { offset: { x: 2, y: -1 } }`, dann Schritt neu öffnen).
- **Abläufe:** `/workspace/ql1-tools/verify-tutorial.js [base] [outDir] [viewports|all] [tutorial-ids|all]` (Puppeteer, Headless Chrome) spielt alle 18 Tutorials über den Chat (direkter Start oder Vorschlags-Knopf `data-tutorial`) in sieben Fenstergrößen (390×844, 844×390, 768×1024, 1024×768, 1280×800, 1440×900, 1920×1080) durch. `verify-views.js` prüft in denselben Größen alle Ansichten und gibt Skalierung sowie Anteil an der Fensterhöhe aus. Das Skript klickt jeweils das markierte Element bzw. „Weiter“ und prüft, dass das Ziel sichtbar, anklickbar ist, genau ein Overlay existiert, die Zoom-Leiste am Ende wieder auf 100 % steht und keine Konsolenfehler auftreten.
- **Zoom:** `/workspace/zoom-tools/verify-zoom.js` prüft die Zoom-Führung für alle Geräte (1280×800 und 390×844): kein Auto-Zoom, Zone sichtbar, Tipp in die Zone zoomt ohne Schrittwechsel, „Gesamtansicht“ setzt zurück, Weiter/Zurück beginnen in der Gesamtansicht, Pinch per Touch-Events hinein/heraus, die Zoom-Fahrt startet am aktuellen Blickpunkt (150 % + Verschiebung, Zwischenbilder werden abgetastet) und dauert `zoomAnimationMs`, der Knopf „Gesamtansicht“ überlappt in 1280×800, 1024×768 und 390×844 weder Ziel noch Zoom-Leiste (auch wenn das Ziel in seine Ecke geschoben wird), Tipp auf das Ziel schaltet weiter, nach Beenden keine Zone.

### Unsicherheiten

Geschätzte Werte sind im Code mit `// UNSICHER:` markiert, bewusste Entscheidungen ohne Beleg mit `// ANNAHME:`. Beispiele:

- Markenembleme und Logos (Yamaha, Dante) werden nicht nachgebildet, sondern nur als Schriftzug oder neutraler Platzhalter angedeutet.
- Der Sicherheitshinweis der Rückseite ist nur als Linien angedeutet. Die Dante-LEDs leuchten statisch als Demo-Zustand.
- Layout: Bei Zoom scrollt die Info-Karte der Rückseite mit dem Inhalt mit. Die Zoom-Führung (Zone statt Auto-Zoom, Mindestfaktor 2×) ist über `ZOOM_GUIDE` einstellbar. Auf sehr schmalen Bildschirmen kann der Hinweis „Antippen zum Vergrößern“ breiter als die Zone sein. Die Zone ist nur per Zeiger/Touch bedienbar; per Tastatur zoomt man mit `+`/`−`. Die Hervorhebungs-Positionen und das endgültige Aussehen werden mit präzisen Fotos nachjustiert.
- Tutorial-System: Die Touchscreen-Fenster (VIRTUAL RACK, RACK MOUNTER, CH SELECT, INSERT/DIRECT OUT, AUTOMIXER, EFFECT EDIT, HPF/EQ) sind schematisch und folgen dem Quick Guide des Handbuchs (S. 37–40), nicht Bildschirmfotos. Die Function-Access-Tasten sind beschriftet statt mit Symbolen dargestellt. Der OK-Schritt im RACK MOUNTER und CLOSE im CH SELECT sind angenommen. Die Feldbezeichnung „AUTOMIXER (POST FADER)“ ist eine Interpretation von „INSERT field farthest to the right“. Einen Effekttyp „Octaver“ gibt es nicht, deshalb wird HQ.PITCH −12 verwendet. Die EQ-Werte der Klang-Tutorials sind übliche Startwerte, keine Herstellerangabe. Neue Fenster (GAIN/PATCH, PORT SELECT, I/O DEVICE/Dante Input Patch, SCENE LIST/STORE, SETUP, SAVE/LOAD) sind schematisch nach dem Handbuch-Ablauf, Feldlagen und Beschriftungen müssen mit Fotos geprüft werden. Der Dante-Patch geht von einer Rio mit Dante Device Lock aus; Dante Controller wird nicht simuliert. Die Standardkanäle der Instrumente (Kick 1, Gitarre 2, Bass 3, Snare 4, Stimme 5, Keys 6) sind Annahmen.
- StageMix: Der Tablet-Rahmen ist generisch. Ohne die Layer-Tasten (CH 1-32/33-64, beim QL1 nicht nötig) sind die Bank-Blöcke gleichmäßig verteilt. Die unteren Navigationstasten sind leicht zusammengerückt. Es gilt dieselbe Faderkennlinie wie an der Konsole, und die Meterpegel sind reine Demo-Werte.

## Weitere Geräte: Chamsys QuickQ 20, MagicQ MQ250M und grandMA3 light

Die beiden Chamsys-Lichtpulte und das MA Lighting grandMA3 light sind als eigene Module ergänzt. Der QL1-Code bleibt unverändert. Ein Geräte-Router blendet je nach Hash entweder das QL1 oder eines dieser Pulte ein.

### Ordner

```
css/devices.css                 Geräteauswahl (Suche/Kategorien), Sichtbarkeit je Gerät, Optik der Pulte (cs-*/cq-*/mq-*/ma3-*)
js/devices/
  config.js                     Geräteliste (ID, Hashes, Titel, Modulpfad), Standardgerät, DEVICE_VIEW (Skalierung + Desktop-Layout)
  categories.js                 Taxonomie der Bereiche (Audio/Licht/Video und Unterkategorien) + Maße der Auswahl (PICKER)
  categoryMap.js                Zuordnung Geräte-ID → Kategorie, Hersteller, Suchbegriffe (unabhängig von config.js)
  catalog.js                    Kategorie auflösen, umlautfeste Suche, Gruppierung
  picker.js                     Geräteauswahl im Header (Suchfeld, Bereichs-Tabs, Geräteliste)
  index.js                      Geräte-Router: Auswahl im Header, Container/Panels, Hash-Routing,
                                views-Fassade (rescale/scaleInfo/activeContainer) für Zoom & Zoom-Führung
  deviceTutorials.js            Tutorial-System pro Gerät (nutzt chatPanel, answerProvider,
                                tutorialEngine, highlighter aus js/tutorials/)
  chamsys/
    config.js                   gemeinsame Verhaltenswerte (Fader, Encoder, Tasten-Blinkzeit)
    components.js               Bausteine: Taste, LED, Fader (Ziehen/Tastatur), Encoder, Rahmen, Label
    screenWindows.js            Touchscreen-Fenster (öffnen/schließen) für Tutorials
    quickq20/ | mq250m/         je Pult:
      config.js                 ALLE Positionen und Maße (Designkoordinaten) + Texte
      console.js                baut das Pult aus config.js
      screen.js                 Touchscreen (QuickQ-Oberfläche bzw. MagicQ-Oberfläche + Kommandozeile)
      screens.js                Tutorial-Fenster (Patch, Cue-Stack, Colour/Group/Intensity, Files/Setup …)
      targets.js                Highlight-Ziele (Präfix qq20- bzw. mq-)
      intents.js                Chat-Fragen → Tutorial, Fallback-Text, Beispielfragen
      tutorials/                ein Tutorial pro Datei + index.js
      device.js                 Gerätemodul (default export): design, build, targets, tutorials, intents …
  ma/
    config.js                   MA-Konstanten (Befehlszeile: Prompt, Ausführungsmarke, Verlaufslänge)
    grandma3light/              gleicher Aufbau wie ein Chamsys-Pult (config, console, screen, screens,
                                targets, intents, tutorials/, device); nutzt die herstellerneutralen
                                Bausteine aus chamsys/components.js und chamsys/screenWindows.js
```

### Ablauf

1. `js/app.js` baut wie bisher das QL1 auf. Danach erzeugt es mit `createDeviceRouter({ ql1: views })` den Router. Zoom-Leiste und Zoom-Führung (`initZoom`) bekommen `devices.views`, damit sie immer auf das aktive Gerät wirken.
2. `devices.mount({ zoom })` lädt die Gerätemodule dynamisch und hängt pro Gerät einen Container (Klasse `view-container`, ohne `data-view-id`) in `#stage` und ein Chat-Panel neben das QL1-Panel. Chat und Tutorials eines Geräts werden erst beim ersten Einblenden aufgebaut.
3. `devices.show()` wertet den Hash aus. Es setzt `body[data-device]`, den Titel im Header und das aktive Gerät in der Auswahl, beendet ein laufendes Tutorial des vorherigen Pults und blendet die Container um. Das aktive Chat-Panel trägt die ID `#tutorial-panel` (die anderen sind versteckt und ohne ID), so übernimmt es Layout und Optik des QL1-Panels.
4. Ziele werden zur Laufzeit ins zentrale Register `js/tutorials/targets.js` eingetragen. Vorhandene Schlüssel werden nicht überschrieben.

Geänderte gemeinsame Dateien (minimal):
- `js/app.js`: Router einhängen (4 Stellen).
- `js/tutorials/answerProvider.js`: optionale Parameter `intents`, `fallback` und `useChannel`. Ohne `intents` antwortet der QL1-Chat (`nlu/`).

`index.html` enthält den Platzhalter `#device-picker-host` für die Geräteauswahl. `css/devices.css` wird von `js/devices/index.js` geladen.

### Neues Gerät hinzufügen

1. Ordner `js/devices/<hersteller>/<gerät>/` nach dem Muster von `quickq20/` anlegen. Positionen gehören nur in `config.js`.
2. In `js/devices/config.js` einen Eintrag mit `id`, `label`, `hashes`, `linkHash`, `title`, `subtitle` und `module` ergänzen. Ein Gerät, das noch nicht wählbar sein soll, trägt `status: 'soon'` (ohne Routing-Felder) und erscheint in der Liste grau mit „bald verfügbar“. Freischalten: `status` weglassen oder `'live'` setzen und die Routing-Felder sowie `module` ergänzen.
3. Gerät einordnen: im Geräte-Eintrag in `js/devices/config.js` die Felder `category` (`'audio'`, `'licht'` oder `'video'`) und `subcategory` setzen, z. B. `category: 'video', subcategory: 'regien'`. Gültige IDs (alle klein): Audio `consoles`, `amps`, `stageboxen`, `software`; Licht `consoles`, `lampen`, `moving-heads`, `software`; Video `regien`, `beamer`, `screens` (Definition in `categories.js`). Optional `manufacturer`, `keywords`, `aliases` für die Suche und `placements` für weitere Einordnungen (z. B. `{ category: 'audio', subcategory: 'software', note: 'StageMix', linkHash: 'stagemix' }`). Fehlen die Felder, greift `js/devices/categoryMap.js` (Zuordnung per Geräte-ID, darf schon vor dem Geräte-Eintrag stehen). Ein Gerät ohne gültige Einordnung erscheint unter „Weitere Geräte“ und verschwindet nie.
4. Ziele mit eindeutigem Präfix benennen, Tutorials nach dem Schema in `js/tutorials/data/` anlegen.

### Geräteauswahl (Suche und Kategorien)

Die Auswahl im Header ersetzt die frühere Knopfleiste. Ein kompakter Knopf („Gerät: QL1“) öffnet ein Panel mit Suchfeld, Bereichs-Tabs (Alle / Audio / Licht / Video) und – sobald ein Bereich gewählt ist – einer Leiste mit seinen Unterbereichen (Chips mit Zähler, z. B. Consoles 3, Lampen 0). Die Liste darunter ist nach Unterkategorien gruppiert. Eine Auswahl setzt denselben Hash wie bisher (`linkHash`, z. B. `#front`, `#quickq20`, `#mq250m`, `#gma3light`). Die bestehenden QL1-Hashes bleiben unverändert.

Oberkategorien und Unterkategorien stehen nur in `js/devices/categories.js`:

| Bereich | Unterkategorien |
|---|---|
| Audio | Consoles, Amps, Stageboxen, Software |
| Licht | Consoles, Lampen, Moving Heads, Software |
| Video | Regien, Beamer, Screens |

Leere Unterkategorien zeigen den Hinweis „noch keine Geräte“. Mit `PICKER.hideEmptySubcategories` in `categories.js` lassen sie sich ausblenden. Eine neue Unterkategorie wird nur in dieser Datei ergänzt. Ein Wechsel des Bereichs setzt den Unterbereich auf „Alle“ zurück; Suche, Bereich und Unterbereich wirken gemeinsam (UND).

Die Suche ist unabhängig von Groß/Kleinschreibung und Umlauten, tokenbasiert (Wörter einzeln, Leerzeichen egal: „quick q 20“, „mq 250“, „grand ma 3“) und ab vier Buchstaben tolerant gegenüber einem Tippfehler („chamsis“ findet Chamsys). Sie prüft Bezeichnung, Titel, Untertitel, Hersteller, Kategorie und hinterlegte Suchbegriffe/Aliase. Weitere Beispiele: „ql“, „yamaha“, „ma3“, „stagemix“, „licht“, „bühne“ / „buehne“. Im Suchfeld öffnet Enter den besten Treffer. Die Wertung steht in `SEARCH` in `catalog.js`. Beim Start prüft `validateCatalog()` den Katalog (doppelte IDs oder Hashes, unbekannte Bereiche, fehlende Felder) und schreibt Warnungen in die Konsole.

Wer das bereits geöffnete Gerät erneut wählt, bleibt in seiner Ansicht (das QL1 springt nicht von der Rückseite auf die Vorderseite). Eine Einordnung mit eigenem `linkHash` (StageMix) setzt dagegen gezielt diesen Hash.

Aktuelle Einsortierung (Felder in `config.js`, Hersteller/Suchbegriffe und zusätzliche Einordnungen in `categoryMap.js`): Yamaha QL1 → Audio / Consoles, zusätzlich Audio / Software als „StageMix“ (öffnet `#stagemix`); Chamsys QuickQ 20, MagicQ MQ250M und MA Lighting grandMA3 light (`gma3light`) → Licht / Consoles; Blackmagic ATEM Mini Pro → Video / Regien; Epson-Beamer → Video / Beamer; generischer OSD-Monitor → Video / Screens. Die ID `grandma3` ist in der Map ebenfalls als Licht / Consoles vorausgetragen, falls ein Gerät später unter diesem Namen landet.

### Tutorials

| Gerät | ID | Titel | Handbuch |
|---|---|---|---|
| QuickQ 20 | `qq20-record-cue` | Cue aufnehmen & starten | QuickQ-Handbuch v13: „Recording a Cue on a Playback“, „Control Fixtures with Recorded Cues“, „Activating/Releasing Cues“ |
| QuickQ 20 | `qq20-go-cue` | Cue-Stack mit GO abfahren | QuickQ-Handbuch v13, recordingcues.html: „Changing a Chase to a Cue Stack“, „Playing Back a Cue Stack“, „Go to a Cue“, „Theatre Mode“ |
| QuickQ 20 | `qq20-patch` | Fixture patchen | QuickQ-Handbuch v13, newshows.html: „Patching Step by Step“ (Main Menu → Patch → + → Find → Hersteller/Fixture/Modus → Universe/Startadresse/Anzahl) |
| QuickQ 20 | `qq20-palette` | Farb-Palette erstellen | QuickQ-Handbuch v13, recordingcues.html: „Recording a Palette“ / „Recording a New Palette“ (Fixture wählen, Farbe ändern, Colour-Fenster, Record, grünes +), „Editing a Palette“ |
| QuickQ 20 | `qq20-playback` | Playback starten | QuickQ-Handbuch v13, recorded-cues.html: „Control Fixtures with Recorded Cues“ (Fader, Flash-/Bump-Taste), „Activating Cues and Releasing Cues“ (Fader unten, Action → Release All) |
| QuickQ 20 | `qq20-group` | Gruppe erstellen | QuickQ-Handbuch v13, recordingcues.html: „Recording a Group“ (Fixtures wählen, GRP, Record, Select-Taste unter einem Fader) |
| QuickQ 20 | `qq20-intensity` | Fixtures auswählen & Intensität setzen | QuickQ-Handbuch v13, controllingfixtures.html: „Quick Steps: Live“, „Control Fixtures Live“, „Clear Fixtures“ |
| QuickQ 20 | `qq20-save-show` | Show speichern | QuickQ-Handbuch v13, filemanagement.html: „Saving Your Show“ (Main Menu → Files → Save Show / Save Show As / Backup Show to USB) |
| MQ250M | `mq-record-cue` | Cue aufnehmen & starten | MagicQ-Handbuch 1.9.9.x, Quick Start: `1 THRU 4 @ FULL ENTER`, RECORD + S, CLEAR |
| MQ250M | `mq-go-cue` | Cue-Stack mit GO abfahren | MagicQ-Handbuch 1.9.9.x, Playback: GO/PAUSE je Playback und große GO/PAUSE für das aktuelle Playback |
| MQ250M | `mq-patch` | Fixture patchen | MagicQ-Handbuch 1.9.9.x, Quick Start / Patching: PATCH → CHOOSE HEAD → Modus → PATCH IT → „Anzahl @ Universe - Adresse“ ENTER |
| MQ250M | `mq-palette` | Farb-Palette erstellen | MagicQ-Handbuch 1.9.9.x, Quick Start „Selecting Heads“ / „Modifying Attributes“ / „Recording a Palette“ und palletes.html „Recording Palettes“ (COLOUR-Fenster, RECORD, Paletteneintrag antippen, SET zum Benennen) |
| MQ250M | `mq-playback` | Playback starten | MagicQ-Handbuch 1.9.9.x, playback.html: „Activating and Releasing Playbacks“ (Fader über null, FLASH, GO), „Fader Control“, SHIFT + RELEASE |
| MQ250M | `mq-group` | Gruppe erstellen | MagicQ-Handbuch 1.9.9.x, Quick Start: „Selecting heads from the Group/Heads Window“, „Recording a Group“ (VIEW GROUPS, RECORD, Gruppe antippen), „Naming a Group“, „Recalling a Group“ |
| MQ250M | `mq-intensity` | Kopf wählen & Intensität setzen | MagicQ-Handbuch 1.9.9.x, Quick Start „Setting Levels for Dimmers“: `1 @ 50 ENTER`, Intensity-Fenster (INT), CLEAR |
| MQ250M | `mq-save-show` | Show speichern | MagicQ-Handbuch 1.9.9.x, Quick Start „Saving the Show“ und system_management.html „Saving Shows“: SETUP → SAVE SHOW, Dateiname, .shw |
| grandMA3 light | `ma3-patch` | Fixture patchen | grandMA3 User Manual 2.5, „Patch and Fixture Setup » Add Fixtures to the Show“: Menu → Patch → Insert New Fixture → Library (Hersteller/Fixture/Mode) → Select → Quantity/Patch → Create ! → Save and Exit |
| grandMA3 light | `ma3-store-cue` | Cue speichern und abspielen | Quick Start „Store Cues and Use Executors“, „Cues and Sequences » Store Cues“, Keys „Clear“: Fixture 1 Thru 4 At Full Please → Store + Executor 202 → Clear Clear → Fader + Go+ |
| grandMA3 light | `ma3-go-cue` | Sequenz mit Go+ abfahren | „Store Cues and Use Executors“ (Master-Bereich steuert die gewählte Sequenz), Control Elements „Master Area“, Keys „Go+ [large]“, „Pause [large]“ |

Die genauen Abschnitte stehen jeweils im Kopf der Tutorial-Datei.

### Desktop-Layout der Chamsys-Pulte

Die Pulte sind breit (QuickQ 1400 × 800, MQ250M 1400 × 920) und sollen auf Desktop-Monitoren möglichst den ganzen Platz neben dem Chat füllen. Alle Werte stehen in `DEVICE_VIEW` (`js/devices/config.js`); `js/devices/index.js` setzt sie als CSS-Variablen, `css/devices.css` wendet sie nur an, wenn ein Chamsys-Pult aktiv ist und der Chat rechts liegt (`body[data-device]:not([data-device="ql1"])[data-layout="wide"]`). QL1 (`LAYOUT` in `js/config.js`) und die gestapelte mobile Ansicht bleiben unverändert.

| Konstante | Bedeutung | Wert |
|---|---|---|
| `DEVICE_VIEW.maxScale` | Obergrenze der Anpassung an den Platz (1 = Designgröße); vorher 1,4 | 2 |
| `DEVICE_VIEW.chat.widthVw` / `minPx` / `maxPx` | Chatbreite rechts als Anteil der Fensterbreite, mit Grenzen (QL1: fest 340 px) | 22 vw, 280–340 px |
| `DEVICE_VIEW.viewPaddingPx` | Innenabstand um das Pult (QL1: 16 px) | 8 |
| `DEVICE_VIEW.headerPaddingYPx` | Vertikaler Innenabstand der Kopfzeile (QL1: 12 px) | 6 |

Gemessen im Browser (Pult-Größe in px, davor → danach):

| Fenster | QuickQ 20 | MQ250M |
|---|---|---|
| 1280 × 800 | 908 × 519 → 982 × 561 | 908 × 597 → 982 × 645 |
| 1440 × 900 | 1068 × 610 → 1107 × 633 | 1068 × 702 → 1107 × 727 |
| 1920 × 1080 | 1548 × 885 → 1564 × 894 | 1481 × 973 → 1523 × 1001 |

Das Pult ist durch seine Breite begrenzt (Seitenverhältnis 1,75 bzw. 1,52 gegenüber dem Darstellungsbereich); die freie Höhe bleibt bei 1280 × 800 deshalb teilweise leer. Die Touchscreen-Schrift ist auf kleinen Fenstern klein. Beim Tutorial markiert die Zoom-Zone das Ziel; ein Tipp auf die Zone vergrößert (siehe `ZOOM_GUIDE` in `js/config.js`).

### Prüfen

Das Puppeteer-Skript `verify-chamsys.js` (liegt außerhalb des Repos) prüft bei 1280×800, 1024×768 und 390×844 die QL1-Ansichten, alle drei Pulte mit den im Skript gelisteten Tutorials, die Chat-Erkennung und den Gerätewechsel. Sie meldet auch Konsolenfehler.

### Unsicherheiten (mit `UNSICHER` im Code markiert)

- Alle Positionen sind aus den Produktfotos (perspektivisch) geschätzt und werden später mit Fotos justiert. Sie liegen zentral in `quickq20/config.js` bzw. `mq250m/config.js`.
- Die Touchscreens und Tutorial-Fenster sind schematisch nach Handbuchtext, keine Bildschirmkopien. Reihenfolge und Beschriftung der Soft-Buttons sind teilweise angenommen.
- QuickQ 20: Die Taste ❚❚ im MASTER-Bereich wird als Pause/Stop gedeutet.
- MQ250M: Die Belegung der Programmer-Tasten folgt dem Produktfoto. Einzelne kleine Beschriftungen sind auf dem Foto nicht lesbar und angenommen. Die Motorfader-Farben sind Demo-Werte.
- Auf dem Telefon sind die Bedienelemente klein. Die Zoom-Zone (Antippen) oder Pinch vergrößert das jeweilige Ziel.
- Logos werden nur als Schriftzug angedeutet.
- grandMA3 light: Positionen aus der Draufsicht-Zeichnung des Handbuchs (Device Overview » grandMA3 light) abgemessen, nicht vermaßt. Screen 1/2 sind größer gezeichnet als in der perspektivischen Draufsicht. Zwei Tasten mit MA-Logo-Symbol sind als „U1“ (untere Reihe) und „MA“ (Zahlenfeld) gedeutet. Bildschirminhalte, Menü-Pop-up, Patch-Fenster, das Abschluss-Pop-up („Save and Exit“) und die Belegung der Command Screens 6/7 sind schematisch bzw. angenommen. Beispielgerät/Modus im Patch-Tutorial und die Demo-Sequenz mit vier Cues sind frei gewählt.

## Video-Geräte: ATEM Mini Pro, Beamer, Monitor

Drei Video-Geräte als eigene Module nach dem Muster „Neues Gerät hinzufügen“. QL1 und Chamsys bleiben unverändert. Gemeinsame AV-Bausteine liegen in `js/devices/av/`, die Optik in `css/av-devices.css` (wird wie `css/devices.css` zur Laufzeit geladen).

| Gerät | Adresse | Vorbild | Tutorials |
|---|---|---|---|
| Videoregie | `#atem-mini-pro` (auch `#atem`, `#videoregie`) | Blackmagic Design ATEM Mini Pro + Multiview-Monitor am HDMI-Ausgang | `atem-preview-cut` Kamera auf Program schalten (Preview + CUT), `atem-auto` Übergang wählen & AUTO (inkl. FTB), `atem-record` Aufnahme auf USB-Disk, `atem-audio` Mikrofon & Ton (ON, Pegel, AFV), `atem-pip` Bild-in-Bild mit Position (neue Tasten ◤ ◥ ◣ ◢), `atem-key` Upstream Key, `atem-ftb` Fade to Black, `atem-stream` Streaming (ON AIR), `atem-output` Ausgang & Multiview (VIDEO OUT), `atem-mic-level` Mikrofon-Pegel |
| Beamer | `#beamer` (auch `#epson-eb`, `#projektor`) | typischer Epson-Projektor der EB-Serie mit Leinwand und Fernbedienung | `eb-setup` Beamer einrichten (Einschalten, Source Search, V-/H-Keystone, Zoom, Fokus), `eb-source` Quelle wählen, `eb-av-mute` A/V Mute & Freeze, `eb-aspect` Seitenverhältnis, `eb-power-off` Ausschalten |
| Screen | `#monitor` (auch `#screen`) | **Monitor mit OSD (generisch)** – kein bestimmtes Modell | `mon-calibrate` Screen kalibrieren (Eingang, Bildmodus, Helligkeit/Kontrast mit Testbild, Farbtemperatur 6500 K, Gamma), `mon-input` Eingang wählen, `mon-scaling` Auflösung & Skalierung (Overscan) |

Chat-Beispiele: „Wie lege ich Kamera 2 auf Program?“ (startet `atem-preview-cut` mit Eingang 2), „Das Bild ist schief – was tun?“, „Wie kalibriere ich den Screen?“.

### Ordner

```
css/av-devices.css              Optik der Video-Geräte (av-*, atem-*, eb-*, mon-*)
js/devices/av/
  config.js                     gemeinsames Bedienverhalten (Tastenblinken, Drehring, Schieber), Stylesheet-Pfad
  components.js                 Bausteine: Taste, LED, Fläche, Beschriftung, Drehring, Schieber; lädt das CSS
  screenWindows.js              Tutorial-Fenster = Bildinhalt in festem Zustand (show/hide wie bei Chamsys)
js/devices/blackmagic/atem-mini-pro/
  config.js                     ALLE Positionen/Maße/Texte (Gehäuse, Tasten, Multiview, Legende)
  state.js                      Program/Preview-Logik: Eingang → Preview, CUT, AUTO mit Dauer, FTB, REC, Stream, Audio
  console.js / multiview.js     Aufbau Gehäuse bzw. Monitor (Multiview, PGM, Eingänge)
  screens.js, targets.js (atem-), intents.js (+ extractParams), tutorials/, device.js
js/devices/epson/eb-projector/
  config.js                     Leinwand, Projektor (Objektiv, Ringe, H-Keystone, Bedienfeld, LEDs), Fernbedienung, Simulation
  projection.js                 Bild auf der Leinwand (Trapez, Unschärfe, Zoom, Meldungen, Menü) – Live und Tutorial
  projector.js                  Aufbau + Simulation (Aufwärmen, Ausschalten mit Bestätigung, Keystone, Fokus, Zoom …)
  screens.js (PICTURE-Zustände), targets.js (eb-), intents.js, tutorials/, device.js
js/devices/generic/osd-monitor/
  config.js                     Gehäuse, Tasten, OSD-Maße, Menübaum (MENU), Startwerte, Bilddarstellung
  osd.js                        Testbild (Desktop/Kalibrierbild) + OSD-Menü/Eingangsliste – Live und Tutorial
  monitor.js                    Aufbau + OSD-Bedienung (INPUT, MENU, ▲/▼, OK, ↩, ⏻)
  screens.js, targets.js (mon-), intents.js, tutorials/, device.js
```

Die Geräte sind in `js/devices/config.js` eingetragen, mit `category: 'video'` und `subcategory` (`regien`, `beamer`, `screens`) für die Geräteauswahl nach Kategorien. Design-Größen: ATEM 1320 × 860, Beamer 1320 × 940, Monitor 1320 × 800; das Desktop-Layout kommt aus `DEVICE_VIEW` wie bei den Chamsys-Pulten.

Bedienung außerhalb der Tutorials: Die Geräte reagieren (ATEM schaltet Preview/Program mit Tally-Farben und Multiview, Beamer lässt sich einschalten, Keystone/Fokus/Zoom verändern das Bild, Monitor-OSD ist mit den Tasten navigierbar). In einem Tutorial zeigt jeder Schritt das passende Bild als festen Zustand (`screen`/`screenParams`); Textwerte darin dürfen `{platzhalter}` enthalten.

Geänderte gemeinsame Dateien (minimal, abwärtskompatibel):
- `js/tutorials/answerProvider.js`: optionaler Parameter `extractParams(question)` – liest gerätespezifische Werte aus der Frage (z. B. „Kamera 2“ → `{ input: 2 }`). Ohne Angabe unverändert.
- `js/devices/deviceTutorials.js`: reicht `device.extractParams` an den Provider weiter.
- `js/devices/config.js`: drei Geräteeinträge.

### Prüfen

Puppeteer-Skript `verify-video.js` (außerhalb des Repos, `/workspace/video-tools/`) bei 1920×1080, 1280×800, 1024×768 und 390×844: alle Geräte der Geräteliste laden ohne Konsolenfehler, alle 12 Video-Tutorials laufen per Klick auf das markierte Ziel durch, jeder Schritt beginnt in der Gesamtansicht, Zoom-Zone → Tipp zoomt → „⤢ Gesamtansicht“, Pinch auf Touch, Chat-Erkennung inkl. Eingangsnummer.

### Unsicherheiten (mit `UNSICHER` im Code markiert)

- ATEM Mini Pro: eigene, vereinfachte Draufsicht; Anordnung nach Handbuch-Abbildungen, nicht maßstabsgetreu. Werte der DURATION-Tasten (0.5/1.0/1.5/2.0 s) und die Pegeltasten ▲/▼ sind angenommen, RESET fehlt. Der Dialog „ATEM Software Control“ (Cut Bus / Program Preview) ist schematisch.
- Beamer: kein bestimmtes EB-Modell; Tastenanordnung, Menübeschriftungen und Aspect-Modi unterscheiden sich je Modell. Aufwärm-/Abkühlzeit in der Simulation verkürzt.
- Monitor: generisches Modell, Menübaum und Tasten repräsentativ. Die Kalibrierung ist eine Einstellung nach Augenmaß; für exakte Werte braucht es ein Messgerät.
- Logos werden nicht reproduziert, Herstellernamen nur als Text.

### Anschlüsse für Verbindungs-Tutorials (ATEM ↔ Beamer)

Für geräteübergreifende Tutorials (`js/devices/connections.js`, `js/devices/setupPanel.js`) gibt es zwei klar benannte Anschluss-Ziele. Beide sind sichtbare Buchsen mit Beschriftung (`createPort` in `js/devices/av/components.js`), haben ein Erklärfenster und sind in `targets.js` des Geräts eingetragen:

| Gerät | Ziel-Schlüssel (Tutorial `target:`) | `data-control` | Bedeutung |
|---|---|---|---|
| ATEM Mini Pro (Geräte-ID `atem-mini-pro`) | `atem-hdmi-out` | `atem-hdmi-out` | Anschluss HDMI OUT (zum Beamer/Monitor) |
| Epson EB Beamer (Geräte-ID in `DEVICES`: `beamer`) | `eb-hdmi-in` | `eb-hdmi-in` | Anschluss HDMI IN (vom ATEM/Laptop) |

Dazu passende Bedienelemente: `atem-out-pgm` (VIDEO OUT PGM = Programmbild auf den Ausgang), `atem-out-mv` (Multiview), `eb-remote-hdmi` / `eb-remote-source-search` (Quelle am Beamer). **Hinweis:** `connections.js` führt den Beamer bisher als `eb-projector`; die registrierte Geräte-ID ist `beamer`.

## Astera App (Licht / Software)

Eigene Oberfläche der **Astera App** (Steuerung von Astera-Leuchten wie Titan Tube und AX3/AX5/AX9/AX10 per Bluetooth-Bridge, auch DMX-Konfiguration) auf einem generischen Tablet (quer). Gerät `astera-app`, Adresse `#astera-app` (auch `#astera`), Einordnung Licht / Software. Gerätemodul nach dem Muster „neues Gerät“ (default export mit `design`, `build`, `targets`, `tutorials`, `intents`, `explanations`); QL1 und alle anderen Geräte bleiben unverändert.

```
css/astera-app.css                 Optik (dunkle App, Akzent Orange/Pink); Maße nur als --aa-* aus METRICS
js/devices/astera/models.js        Modellnamen (AX3, AX5, AX9, AX10, Titan Tube), gemeinsam mit den Leuchten-Modulen
js/devices/astera/app/
  config.js                        ALLE Maße (METRICS), Verhalten (BEHAVIOR), Reiter, Beispieldaten (Leuchten, Targets, Programme, Farben, Gels, DMX-Tabellen), Texte (TEXT)
  state.js                         Zustand und Aktionen (Bridge, Koppeln, Targets, Programme, Farbdialog, DMX)
  color.js / icons.js              Farbrechnung (HSI, CCT, sRGB, xy) und Symbole
  components.js                    Knopf, Chips, Schieber (Ziehen, Pfeiltasten, Doppeltipp = Zahleneingabe), Leuchtpunkte (Effekt-Vorschau)
  views.js                         Seiten: Lights, Targets, Programs, Edit, Brightness
  sheets.js                        Dialoge: Menü, Bridges, Koppeln, Targets anlegen, Farbdialog, DMX-Konfiguration
  build.js                         Tablet, Layout, Neuzeichnen nur der geänderten Bereiche
  scenes.js                        Szenen für Tutorial-Schritte (`screen: '<szene>'`)
  targets.js / intents.js / explanations.js / tutorials/ / device.js
```

**Oberfläche:** Reiterleiste links (Lights, Targets, Programs, Edit, Brightness; links, damit die Zoom-Leiste unten rechts nichts verdeckt), Kopfzeile mit Bridge-Anzeige und Menü. *Lights*: gekoppelte Leuchten mit Modell, Signal, Akku und Steuerquelle, Auswahl, „Pair with Lights“, Zauberstab (Input select). *Targets*: Gruppen als Sync set, Flow set oder einzelne Leuchten (Kachel-/Listenansicht, Vorschau, anlegen mit Leuchtenauswahl und Namen). *Programs*: Effekte (Static, Colour fade, Running light, Rainbow, Fire, Police car, Paparazzi) mit animierter Vorschau, Antippen startet auf den gewählten Targets. *Edit*: Effektart, Farbfelder C1…, Speed, Crossfade, Stroboscope, Helligkeit, Save. *Brightness*: Master und je Target. *Farbdialog*: Farbrad, Schnellwahl, Gels (Lee/Rosco), HSI-Schieber (CCT, Green/Magenta, Hue, Saturation, Dimming), sRGB-Hex/xy, Favoriten. *Menü*: My Bridges (Bridge hinzufügen, Radio-PIN), Actions for all lights (**DMX Configuration**: Leuchtentyp, DMX-Tabelle/Modus, Strobe, Input select, Startadresse, Kanalbelegung, Send, Leuchten antippen, Done; die Adresse zählt pro Leuchte weiter), Minimum Runtime, Manuals.

**Tutorials** (Szenen versetzen die App bei jedem Schritt in den nötigen Zustand, auch wenn man „Weiter“ statt der Bedienung nutzt):

| ID | Titel | Inhalt |
|---|---|---|
| `astera-pair` | Bridge verbinden & Leuchten koppeln | Bridge hinzufügen (AsteraBox), „Pair with Lights“, Leuchten erscheinen |
| `astera-dmx` | DMX-Adresse & DMX-Modus setzen | Menü → Actions → DMX Configuration → Typ, Tabelle, Adresse, Send, Leuchten antippen, Done |
| `astera-colour` | Farbe einstellen | Target wählen, Edit, Farbfeld, Farbrad/Schnellwahl/HSI, OK, Save, Programm starten |
| `astera-group` | Gruppe (Target) anlegen | + → Sync set → Leuchten wählen → Name |
| `astera-effect` | Effekt starten & anpassen | Target, Programs, starten, Editor, Effektart, Speed |
| `astera-brightness` | Helligkeit einstellen | Master und Helligkeit je Target |

**Stabile Schlüssel für Verbindungen** (Verknüpfung Astera App ↔ Chamsys in `js/devices/connections.js`): Geräte-ID `astera-app`; alle `data-control`-IDs tragen das Präfix `aa-` (Liste in `js/devices/astera/app/targets.js`, z. B. `aa-action-dmx`, `aa-dmx-table`, `aa-dmx-address`, `aa-dmx-send`, `aa-tab-targets`, `aa-edit-colour-0`). Neue Szenen/Tutorials für Verbindungen: Szene in `scenes.js` ergänzen und im Schritt als `screen` eintragen.

**Erklärfenster:** Texte zu allen Elementen in `js/devices/astera/app/explanations.js` (Muster wie `aa-program-*`). **Responsive:** wie alle Geräte über den gemeinsamen Skalierer (Design 1072 × 816, Zoom-Zone, Pinch); Tutorials, Zoom und Chat sind bei 1920 × 1080, 1280 × 800, 1024 × 768 und 390 × 844 geprüft.

**Unsicherheiten (`UNSICHER` im Code):** Eigene, nachempfundene Oberfläche nach Handbuchtext und Beschreibungen (Getting started with the AsteraApp, Handbuch-Kapitel „Changing the effect“ und „DMX Settings“, Markey's/Big-Tick-Anleitungen), kein Abbild der echten App; Farben, Symbole, Anordnung, Menüpunkte, Effektnamen, Gel-Auswahl, DMX-Tabellennamen und Leuchtenliste sind angenähert. Die Reiterleiste links ist eine Entscheidung für die Bedienbarkeit (Zoom-Leiste), die echte App hat sie vermutlich unten. Keine Herstellerlogos.

## Leuchten: Cameo Moving Heads und Astera AX / Titan Tube (Licht / Lampen, Moving Heads)

Sieben eigene Gerätemodule mit Menü-Display bzw. Formular, je drei einfachen Tutorials (**DMX-Adresse einstellen**, **DMX-Modus/Profil wählen**, **Farbe & Intensität**), Chat-Intents, Highlight-Zielen und Erklärfenstern (`js/explain/`). Die Astera **App** ist ein eigenes Gerät (`astera-app`) und wird hier nicht doppelt gebaut.

| Gerät | id / Hash | Modell (Annahme) | DMX-Modi (`dmxModes`) |
|---|---|---|---|
| Cameo 300 | `cameo-300` (`#auro-spot-300`) | **UNSICHER:** AURO SPOT 300 | 5CH, 15CH, 24CH |
| Cameo 600 | `cameo-600` (`#opus-sp6-ip`) | **UNSICHER:** OPUS SP6 IP (Alternativen: OPUS H6 IP, OPUS SP5 FC, OPUS S5, AURO BEAM 300) | 34CH, 39CH, 56CH |
| Astera AX3 / AX5 / AX9 / AX10 | `astera-ax3` … `astera-ax10` | LightDrop, TriplePAR, PowerPAR, SpotMax | Profile RGB, Dim RGB, Dim CCT GM, RGBW, Dim RGBW (3–5 Kanäle) |
| Astera Titan Tube | `astera-titan-tube` (`#titan`) | FP1 Titan Tube | wie AX, Kanäle × Pixel (+ Strobe) |

```
css/fixtures.css                       Optik (Maße nur als --fx-* aus config)
js/devices/fixtures/                   gemeinsame Bausteine: config.js (Design, Maße, DMX-Tabelle), menu.js (Menü-Maschine),
                                       display.js, body.js, info.js, menuPanel.js, formPanel.js, glow.js,
                                       buildFixture.js, tutorialKit.js (Adresse/Modus), deviceKit.js (Ziele, Erklärtexte, Intents)
js/devices/cameo/moving-head/          tutorials.js (Farbe im Static-Modus) für beide Cameo-Modelle
js/devices/cameo/auro-spot-300/        config.js (Menübaum, Tasten, Texte, dmxModes), wheel.js, device.js  → id cameo-300
js/devices/cameo/opus-sp6-ip/          config.js, device.js                                              → id cameo-600
js/devices/astera/fixture/             config.js (Profile, Tasten, Menü), tutorials.js (Farbe über Display-Menü)
js/devices/astera/{ax3,ax5,ax9,ax10,titan-tube}/   config.js + device.js je Modell
```

Alle Positionen, Größen, Menüpunkte, DMX-Modi (Kanalzahlen), Texte und Tutorial-Ziele stehen in den `config.js`-Dateien. Jedes Modul exportiert `id`, `design`, `build`, `targets`, `tutorials`, `intents`, `fallback`, `examples`, `explanations` sowie `dmxModes`, `dmx`, `manufacturer`, `modelName`, `unsure` für Verknüpfungen. Skalierung wie bei allen Geräten über `createScaler` (Desktop 1280×800 und Telefon 390×844 geprüft).

**Stabile IDs für Setups:** `data-control` = `<id>-key-<taste>`, `<id>-display`, `<id>-lens`, `<id>-overview`, `<id>-panel`, `<id>-info`, `<id>-info-current`, `<id>-info-mode-<modus>`. Tutorial-IDs: `<id>-address`, `<id>-mode`, `<id>-colour`. Die Setups `#setup=cameo-chamsys`, `cameo-mq250m`, `cameo-gma3` (Cameo 300 ↔ QuickQ 20 / MQ250M / grandMA3 light) nutzen Modus- und Adress-Schritte direkt aus `cameo-300` (`js/tutorials/crossDevice/tutorials/fixtureLinks.js`). Cameo 600 lässt sich frei kombinieren (`#setup=quickq20+cameo-600`).

### Unsicherheiten (mit `UNSICHER` im Code und im Gerät markiert)

- Modellzuordnung „Cameo 300“ = AURO SPOT 300 und „Cameo 600“ = OPUS SP6 IP.
- SP6 IP: Menü und Tasten vom OPUS SP5 FC übernommen (kein SP6-Handbuch gefunden, echtes Gerät hat Touch-Display); Modi aus GDTF. AURO-Kanaltabelle (15/24 CH) aus der Open Fixture Library; Settings-Untermenü vereinfacht.
- Astera: Profilliste = Namen aus der Astera App; Titan-Tube-Kanäle = Profilkanäle × Pixel (+ Strobe); AX9-Menü/Tasten wie AX5/AX10 angenommen; AX3 wird über ein nachgezeichnetes App-Formular eingestellt (nicht die echte App); Titan-Tasten-Folie und Gel-Seite vereinfacht; Helligkeit an den AX nur indirekt (RUNTIME/DMX/App).
- Chamsys-Modusname „DMX 15CH“ in den Setup-Tutorials sinngemäß.

### Prüfen

Headless (Puppeteer) bei 1280×800 und 390×844: alle sieben Geräte rendern, Tutorials laufen vollständig durch (per Klick auf das Ziel und per „Weiter“), Erklärfenster öffnen sich, jedes `data-control` hat einen Erklärtext, keine Konsolenfehler; Gerätesuche findet alle Modelle; `node tests/matcher.test.mjs` und `node tests/zoomCamera.test.mjs` laufen.

## Software: Dante Controller, Logic Pro, SoundBase (Audio › Software)

Drei schematische Programmoberflächen im gleichen Gerätesystem (Modulformat, Tutorials, Highlights, Erklärfenster, Zoom wie bei den anderen Geräten). Designfläche jeweils 1440 × 900, skaliert auf jede Bildschirmgröße.

### Ordner

```
js/devices/software/
  shared/            config.js (Stylesheet, Klick-Aufleuchten), components.js (applyCssVars, swButton,
                     createTutorialScreens, escapeHtml, step)
  dante-controller/  config.js · state.js · app.js · screens.js · scenarios.js · targets.js · intents.js
                     explanations.js · tutorials/ · device.js
  logic-pro/         config.js · state.js · app.js · screens.js · targets.js · intents.js · explanations.js
                     tutorials/ · device.js
  soundbase/         config.js · state.js · app.js · screens.js · targets.js · intents.js · explanations.js
                     tutorials/ · device.js
css/software-devices.css   Farben/Rahmen; alle Maße kommen als CSS-Variablen aus der jeweiligen config.js
```

- **Maße:** nur in `config.js` (`CSS_VARS`), `applyCssVars` setzt sie als CSS-Variablen. Keine Maße im Zeichencode.
- **Zustand:** `state.js` hält das Demo-Netz/-Projekt; `app.js` zeichnet und aktualisiert nur, was sich ändert (Highlights bleiben am Element).
- **Fenster-Ebene:** Menüs und Dialoge sind „Bildschirmfenster“ (`screens.js`). `createTutorialScreens` gibt der Tutorial-Engine `show(id, params)`/`hide()` und wertet vorher die Schritt-Parameter aus (`scenario` = Demo-Zustand, nur bei Wechsel; danach Reiter, offene Fenster usw.). So existiert das Ziel jedes Schritts auch nach „Weiter“ statt Klick.
- **Klicks:** über `data-action` an einer Stelle (`device.js`, `createActionHandler`).
- **Highlight-Ziele:** `targets.js` (Schlüssel = data-control, Platzhalter aus Tutorial-Parametern, Feinabstimmung mit `highlight`).

### Dante Controller (`#dante-controller`, `#dante`)

Hauptfenster mit Menü (File › Save/Load Preset), Werkzeugleiste, Reitern Routing / Device Info / Clock Status / Network Status / Events und Statusleiste; Routing-Raster mit Empfängern als Zeilen und Sendern als Spalten, je Gerät auf-/zuklappbar; Kreuzungen schalten Abos (gelb → grün, rot bei falscher Sample Rate). Device View mit Geräteauswahl und den Reitern Receive, Transmit (Kanal umbenennen), Status, Latency (Histogramm), Device Config (Name, Sample Rate, Latenz). Demo-Netz: QL1 (16 von 64 Kanälen gezeigt), Rio1608-D2, Laptop mit Dante Virtual Soundcard.

Tutorials (Beispielfrage): Rio → QL1 routen („Rio Eingang 3 auf Kanal 5 routen“, Parameter `txch`/`rxch`), Clock-Leader prüfen („Wer ist der Clock Master?“), Sample Rate & Latenz („Sample Rate auf 48 kHz stellen“), Kanal umbenennen („Kanal 3 umbenennen“, Name in Anführungszeichen möglich), Preset speichern, Rote Abos beheben („Mein Abo ist rot – was tun?“).

Schritt-Felder (`screenParams`) und Szenarien: `dante-controller/scenarios.js`.

#### Stabile data-control-IDs (für geräteübergreifende Tutorials)

Geräte-IDs: `ql1`, `rio`, `dvs`. Kanäle ohne führende Null.

| ID | Element |
| --- | --- |
| `dc-titlebar`, `dc-interface`, `dc-statusbar` | Titel, Netzwerkschnittstelle, Statusleiste |
| `dc-menu-file`, `dc-menu-device`, `dc-menu-view`, `dc-menu-help` | Menüleiste |
| `dc-file-menu`, `dc-file-save-preset`, `dc-file-load-preset`, `dc-file-exit` | Menü File (Fenster-Ebene) |
| `dc-tool-device-view`, `dc-tool-refresh`, `dc-tool-filter`, `dc-tool-clock-monitor`, `dc-tool-events` | Werkzeugleiste |
| `dc-tab-routing`, `dc-tab-info`, `dc-tab-clock`, `dc-tab-network`, `dc-tab-events` | Reiter |
| `dc-routing-grid` | Routing-Raster (ganzer Bereich) |
| `dc-filter`, `dc-filter-input` | Filterbereich, Suchfeld |
| `dc-rx-device-<gerät>`, `dc-tx-device-<gerät>` | Gerätekopf Empfänger/Sender (auf-/zuklappen) |
| `dc-rx-<gerät>-<kanal>`, `dc-tx-<gerät>-<kanal>` | Kanalbeschriftung Empfänger/Sender |
| `dc-xp-<rxGerät>-<rxKanal>-<txGerät>-<txKanal>` | Kreuzung (z. B. `dc-xp-ql1-1-rio-1`) |
| `dc-xp-<rxGerät>-<rxKanal>-<txGerät>` | Sammelzelle (Sender zugeklappt) |
| `dc-xp-<rxGerät>-<txGerät>` | Sammelzelle (Empfänger zugeklappt) |
| `dc-info-table`, `dc-info-row-<gerät>`, `dc-info-sr-<gerät>` | Device Info |
| `dc-clock-table`, `dc-clock-row-<gerät>`, `dc-clock-sync-<gerät>`, `dc-clock-status-<gerät>`, `dc-clock-pref-<gerät>` | Clock Status (Sync, Leader/Follower, Preferred Leader) |
| `dc-network-table`, `dc-network-row-<gerät>`, `dc-events-list` | Network Status, Events |
| `dc-status-clock`, `dc-status-events` | Sammelanzeigen in der Statusleiste |
| `dc-device-view`, `dc-dv-close`, `dc-dv-device`, `dc-dv-device-opt-<gerät>` | Device View, Schließen, Geräteauswahl |
| `dc-dv-tab-receive`, `dc-dv-tab-transmit`, `dc-dv-tab-status`, `dc-dv-tab-latency`, `dc-dv-tab-config` | Reiter im Device View |
| `dc-dv-receive`, `dc-dv-rx-<kanal>` | Empfangskanäle des gewählten Geräts |
| `dc-dv-transmit`, `dc-dv-tx-label-<kanal>` | Sendekanäle, Kanalname (antippen = umbenennen) |
| `dc-dv-status`, `dc-dv-status-clock`, `dc-dv-latency`, `dc-dv-latency-chart` | Status, Latenz-Histogramm |
| `dc-dv-config`, `dc-dv-rename-input`, `dc-dv-rename-apply` | Device Config, Gerätename |
| `dc-dv-samplerate`, `dc-dv-sr-<Hz>` | Sample-Rate-Auswahl (`dc-dv-sr-48000`) |
| `dc-dv-latency-select`, `dc-dv-lat-<ms>` | Latenz-Auswahl (Punkt als `_`: `dc-dv-lat-0_25`, `dc-dv-lat-1`) |
| `dc-preset-dialog`, `dc-preset-name`, `dc-preset-save`, `dc-preset-cancel` | Dialog Save Preset |
| `dc-rename-dialog`, `dc-rename-input`, `dc-rename-ok`, `dc-rename-cancel` | Dialog Kanal umbenennen |

Highlight-Schlüssel (`targets.js`) heißen meist wie die ID; mit Platzhaltern: `dc-xp-route` (`dc-xp-ql1-{rxch}-rio-{txch}`), `dc-tx-rio-ch`, `dc-dv-rx`, `dc-dv-tx-label`.

### Logic Pro (`#logic-pro`, `#logic`)

Control Bar (Library, Inspector, Mixer, Transport, Record, Cycle, LCD, Metronom), Inspector mit zwei Channel Strips (gewählte Spur und Ziel: Stereo Out oder Aux der ersten Send) mit Input, Audio-FX-Slots, Sends mit Pegelregler, Output, Pan, Fader, M/S; Spurköpfe (M/S/R) und Spurbereich mit Regionen und Abspielposition; Mixer unten; Dialog „Neue Spur“; Plugin-Menü und -Fenster; Send-Menü (Bus legt automatisch einen Aux an). Fader, Pan und Send-Pegel lassen sich ziehen.

Tutorials: Neue Spur anlegen („Wie lege ich eine neue Spur an?“), Plugin einfügen („Channel EQ auf die Vocals“, „Kompressor einfügen“ – Parameter `plugin`), Bus-Routing mit Hall („Hall über einen Bus“). IDs mit Präfix `lp-`; Strips: `lp-cs-*` (gewählte Spur), `lp-aux-*`, `lp-out-*`, `lp-mx-<id>-*` (Mixer).

### SoundBase (`#soundbase`)

Recherche: „Soundbase“ ist mehrdeutig; eindeutigster Treffer im Audiobereich ist **SoundBase** (soundbase.app), eine Plattform für Audio-Teams mit den Apps Coord (Frequenzkoordination), Nexus (Intercom), Harmony (Doku/Patch) und Dashboard. Nachgebaut ist Coord schematisch nach der öffentlichen Doku (keine Screenshots): App-Umschalter, Inventory, Spectrum, Monitoring, Reports, Add device / Discover / Coordinate / Deploy, Info-Karte „Was ist SoundBase?“ mit der Bitte um Rückmeldung, falls etwas anderes gemeint ist. Tutorials (schematisch): Funkfrequenzen koordinieren, Frequenzen übertragen & überwachen. IDs mit Präfix `sb-`.

### Prüfen

`node /workspace/sw-devices-v2-tools/verify-software.js http://127.0.0.1:<port>/ <screenshot-ordner> [viewports|all] [geräte|all]` – lädt die drei Geräte in 1920×1080, 1280×800, 1024×768 und 390×844, spielt jedes Tutorial durch, prüft Chat, Erklärfenster, Picker und Konsolenfehler.

### Unsicherheiten (mit `ANNAHME`/`UNSICHER` im Code markiert)

- Alle drei Oberflächen sind eigene, vereinfachte Nachzeichnungen ohne Original-Grafiken, Icons oder Logos; Markennamen nur als Text.
- Dante Controller: Device View wird über die Werkzeugleiste geöffnet (Original auch per Doppelklick), Kanalnamen per Antippen statt Doppelklick, Auswahllisten als eigene Dropdowns. Kreuzungen eines Geräts mit sich selbst sind ausgegraut. Ob bei Yamaha-Geräten die Sample Rate im Dante Controller änderbar ist, hängt von Gerät/Firmware ab. Latenz-Histogramm und Bandbreiten sind Demo-Werte.
- Logic Pro: lineare dB-Skala der Fader, Startpegel neuer Sends (0 dB) nicht geprüft, Plugin-Fenster nur schematisch, gekürzte Plugin-Liste.
- SoundBase: Bezeichnungen der Schaltflächen, Ablauf und Frequenzen sind angenommen; keine echte Intermodulationsberechnung.

## Roland-Videoregien (V-8HD, V-1HD, VR-120HD)

Adresse `#v-8hd` (bzw. `#v-1hd`, `#vr-120hd`), Geräteauswahl **Video → Regien**. Gleiches Tutorial-System wie die übrigen Geräte (Chat, Schritte, rote Markierung, Zoom-Zone, Pinch, Erklärfenster).

```
css/roland-devices.css                 Optik aller Roland-Mischer (Präfix rl-)
js/devices/roland/common/config.js     Bedienverhalten Drehregler/Fader, Stylesheet
js/devices/roland/common/components.js Drehregler (Poti/Endlos) und Fader
js/devices/roland/common/builder.js    baut eine Oberfläche aus einer Elementliste (ITEMS in config.js)
js/devices/roland/common/switcher.js   gemeinsamer Zustand: Busse A/B, PGM/PST, CUT/AUTO/Fader, Fade, PinP, DSK …
js/devices/roland/common/multiview.js  Multiview-Monitor (PVW, PGM, Eingänge) + Fensterebene für Menüs
js/devices/roland/common/menu.js       HTML-Bausteine der Bildschirmmenüs
js/devices/roland/<gerät>/             config, console, screens, targets, intents, explanations, tutorials/, device
```

**V-8HD** (`js/devices/roland/v-8hd/`, ID `roland-v8hd`): Draufsicht nach Reference Manual („Panel Descriptions“), eingebauter Monitor mit Multiview und Menü, Rückseiten-Streifen mit HDMI IN 1–8 / OUTPUT 1–3. Tutorials: Quelle live schalten (PST + CUT), Übergang & AUTO, Bild-im-Bild (PinP), Titel (DSK), Ausgang zuweisen (OUTPUT ASSIGN), Preset-Memory, OUTPUT FADE.

**V-1HD** (`js/devices/roland/v-1hd/`, ID `roland-v1hd`, `#v-1hd`): Draufsicht nach Owner's Manual, zwei Monitore (OUTPUT = Programmbild, PREVIEW = 4-fach-Multiview mit SETUP/MEMORY/AUDIO-Menü), Anschlüsse HDMI IN 1–4, OUTPUT, PREVIEW, Audio. A/B-Betrieb (Reihe A = Bus A, Reihe B = Bus B, A/B-Fader oben = Bus A). Tutorials: Mit dem A/B-Fader umschalten, Übergang & TRANSFORMER, EFFECTS A/B, Audio-Pegel (AUDIO-Menü), MEMORY, OUTPUT FADE, Regiemonitor (PREVIEW OUT). Anschlussziele: `v1hd-hdmi-out` (Programm), `v1hd-preview-out` (Multiview), `v1hd-hdmi-in` (`{input}`).

Anschlussziele für Setups / geräteübergreifende Tutorials (data-control bzw. Schlüssel in `targets.js`; auch als `connectors` im Gerätemodul exportiert):

| Ziel (targets.js) | data-control | Bedeutung |
|---|---|---|
| `v8hd-hdmi-out` | `v8hd-hdmi-out-{output}` | HDMI OUTPUT 1–3 (ab Werk 1 = PROGRAM, 2 = PREVIEW, 3 = MULTI-VIEW) |
| `v8hd-hdmi-out-pgm` | `v8hd-hdmi-out-1` | Programm-Ausgang (Beamer, Stream, Recorder) |
| `v8hd-hdmi-out-mv` | `v8hd-hdmi-out-3` | Multiview-Ausgang (Regiemonitor) |
| `v8hd-hdmi-in` | `v8hd-hdmi-in-{input}` | HDMI INPUT 1–8 |
| `v8hd-multiview` | `v8hd-multiview` | eingebauter Monitor |

Grenzen: eigene, vereinfachte Nachzeichnung (nicht maßstabsgetreu); Menüs schematisch; lange Tastendrücke (Speichern) werden durch Antippen ersetzt.

**VR-120HD** (`roland-vr120hd`, `#vr-120hd`): Streaming-AV-Mixer mit 8 Kanälen (VIDEO SWITCHER), Audio-Mixer (GAIN/SOLO/MUTE/Fader, MAIN), PinP & KEY 1–4, DSK 1–2, MODE (SCENE MEMORY …) und Touchscreen (Multiview + Bildschirme `home`, `stream`, `stream-live`, `pinp-setup`, `audio-setup`, `scene`). Tutorials: `vr120-switch`, `vr120-stream`, `vr120-record`, `vr120-audio`, `vr120-pinp`, `vr120-scene`, `vr120-output-fade`.

| Ziel-ID (targets) | data-control | Bedeutung |
|---|---|---|
| `vr120-hdmi-out` | `vr120-hdmi-out-{output}` | HDMI OUT 1–3 |
| `vr120-hdmi-in` | `vr120-hdmi-in-{input}` | HDMI IN 1–6 |
| `vr120-direct-stream` | `vr120-direct-stream` | LAN für Direct Streaming |
| `vr120-usb-stream` | `vr120-usb-stream` | USB-C zum Computer (Webcam/Mikro) |
| `vr120-touchscreen` | `vr120-touchscreen` | Touchscreen/Multiview |

## Erklärfenster beim Antippen (`js/explain/`)

Tippt man auf ein Bedienelement (Taste, Fader, Regler, Anschluss …), erscheint ein kleines Fenster mit 1–2 Sätzen, was es macht. Gilt für alle Geräte und Ansichten. Elemente ohne Text zeigen nichts. Ein Schalter „ⓘ Erklärungen“ im Header schaltet das Fenster aus/ein (Standard: an, wird im Browser gemerkt).

```
css/explain.css                 Optik von Fenster und Schalter
js/explain/config.js            ALLE Werte: Breite, Abstände, Platzierungsreihenfolge, Tipp-Toleranz, Beschriftungen
js/explain/registry.js          Register: registerExplanations(), resolveExplanation() (reine Funktionen)
js/explain/placement.js         Platzierung am Element, bleibt im sichtbaren Bereich (reine Funktion)
js/explain/popover.js           Das Fenster (role="dialog", ein Fenster zugleich, Pfeil, ×-Knopf)
js/explain/state.js             Schalter an/aus (localStorage)
js/explain/index.js             Tippen erkennen, Schließen, Nachführen bei Zoom/Scrollen, Schalter im Header
js/explanations/ql1.js          Texte QL1-Vorderseite
js/rear/explanations.js         Texte QL1-Rückseite (aus INFO in rear/config.js)
js/stagemix/explanations.js     Texte StageMix
js/explain/fallback.js          Allgemeiner Text nach Elementtyp für Geräte ohne eigene Texte (Regeln: EXPLAIN.fallback)
js/devices/<hersteller>/<gerät>/explanations.js   Texte je Gerät (vorhanden: QuickQ 20, MQ250M, grandMA3 light)
```

Video-Geräte (alle bedienbaren Elemente haben einen Text; Muster mit `*` decken Eingänge, Dauer, Mikrofone usw. ab):

| Gerät | Datei | Texte (Schlüssel) |
|---|---|---|
| ATEM Mini Pro | `js/devices/blackmagic/atem-mini-pro/explanations.js` | 48 |
| Epson EB Beamer | `js/devices/epson/eb-projector/explanations.js` | 32 |
| Monitor mit OSD | `js/devices/generic/osd-monitor/explanations.js` | 9 |

### Texte hinzufügen (neues Gerät oder neue Elemente)

1. Neben der `config.js` des Geräts eine `explanations.js` anlegen: Standard-Export ist ein Objekt, **Schlüssel = `data-control`-ID** des Elements (dieselben IDs wie in `targets.js`):

   ```js
   export default {
     'atem-cut': { title: 'CUT', text: 'Schaltet das Preview-Bild sofort auf Program.', tip: 'Optional: ein Tipp.' },
     'atem-input-*': { title: 'Eingang {1}', text: 'Legt Kamera {1} auf Preview.' },  // Muster mit *
     'atem-still': 'Kurzform: nur ein Text.'
   };
   ```

2. Im `device.js` eintragen: `import EXPLANATIONS from './explanations.js';` und `explanations: EXPLANATIONS` im Export. `js/devices/index.js` registriert die Texte beim Aufbau des Geräts (`registerExplanations`); mehr ist nicht nötig.

Regeln:
- `title` (kurz, z. B. Tastenname), `text` (1–2 Sätze, Pflicht), `tip` (optional, erscheint als „Tipp: …“).
- `*` im Schlüssel steht für beliebigen Text; der Treffer steht in den Texten als `{1}`, `{2}` … Der genaueste Schlüssel gewinnt (genau vor Muster, dann mehr feste Zeichen). So decken wenige Muster z. B. alle Kanal-Fader ab.
- Sitzt der Tipp auf einem Element ohne Text, wird das nächste Elternelement mit `data-control` und Text genommen (z. B. Bereich statt Einzelteil). Sehr große Elemente (mehr als `largeAnchorFraction` des Bereichs) zeigen das Fenster an der Tippstelle.
- Fallback: Hat ein Element in einer Geräteansicht (nicht QL1) weder eigenen Text noch einen Text eines Elternbereichs, erzeugt `js/explain/fallback.js` einen allgemeinen Text nach Elementtyp (Taste, Fader, Drehregler, LED, Anzeige, Bereich) mit der aria-Beschriftung als Titel. Neue Geräte zeigen so sofort Hinweise; eigene Texte in `explanations.js` haben immer Vorrang.
- Doppelte Schlüssel werden in der Konsole gemeldet und nicht überschrieben; jedes Gerät nutzt seinen ID-Präfix.
- Nur Text, kein HTML (wird als Text eingesetzt). Länge: höchstens `EXPLAIN.maxTextLength` Zeichen (wird im Test geprüft).

### Verhalten

- Auslöser: `click`, aber nur, wenn es ein Tippen war (Bewegung ≤ `EXPLAIN.tap.slopPx`): Ziehen an Fadern/Reglern, Scrollen und Pinch öffnen nichts. Tastatur (Enter/Leertaste auf fokussierten Tasten) öffnet das Fenster mit Fokus.
- Schließen: Tippen außerhalb, Esc, ×, erneutes Tippen aufs selbe Element, Ansichtswechsel, Element scrollt aus dem Bild.
- Alle Listener liegen am `window` (Capture) und stoppen nichts: Klick-Handler der Elemente (Tasten schalten wie bisher) und die Tutorial-Weiterschaltung laufen ungestört. Das markierte Tutorial-Ziel zeigt kein Fenster (der Schritt geht weiter); wechselt die Markierung, schließt das Fenster. Tipp in die Zoom-Zone zoomt weiter wie bisher (die Zone fängt ihn vorher ab).
- Das Fenster liegt im `<body>` (`position: fixed`, Bildschirm-Pixel) und wird mit Zoom/Scrollen nachgeführt; es bleibt immer im sichtbaren Bereich (`placement.js`, Reihenfolge `EXPLAIN.popover.placementOrder`).
- Rückseite: bei eingeschaltetem Erklärfenster ersetzt es das angeheftete Info-Label (Hover-Label mit der Maus bleibt, weicht aber dem Fenster).

## Lokal starten

```
cd /workspace/ql1-tutorials
python3 -m http.server 8000
```

Anschließend http://localhost:8000 im Browser öffnen (direkt zur Rückseite: http://localhost:8000/#rear, StageMix: http://localhost:8000/#stagemix, QuickQ 20: http://localhost:8000/#quickq20, MQ250M: http://localhost:8000/#mq250m, grandMA3 light: http://localhost:8000/#gma3light, Astera App: http://localhost:8000/#astera-app, ATEM Mini Pro: http://localhost:8000/#atem-mini-pro, Beamer: http://localhost:8000/#beamer, Monitor: http://localhost:8000/#monitor). (ES-Module brauchen einen Server, ein Doppelklick auf `index.html` reicht nicht.)

## Referenzquellen

- Yamaha QL5/QL1 Owner's Manual, Abschnitt „Controls and functions / Top panel“ (S. 11–15): https://cdn11.bigcommerce.com/s-sath7bqsj0/content/PDFs/QL1-QL5_Owner_s_Manual.pdf (auch in der Yamaha Manual Library: https://usa.yamaha.com/support/manuals/)
- Yamaha-Produktseite QL1 mit Produktfotos (Draufsicht): https://yamaha.co.za/product/ql1/
- Technische Daten (16 + 2 Fader, 100-mm-Motorfader, +10 dB bis −138 dB, −∞): https://www.thomannmusic.com/yamaha_ql1.htm, https://www.canford.co.uk/Products/95-8951_YAMAHA-QL1-MIXER-Digital-Dante-16-mono-8stereo-inputs-8-outputs-16+2-faders

- Tutorials: Yamaha QL5/QL1 Owner's Manual, „Function access area“ (S. 20) und Quick Guide (S. 36–40: „Using GEQ“, „Using Automixer“, „Applying effects“, „Setting up INSERT or DIRECT OUT“); Blockschaltbild (GEQ RACK 1–8, Automixer 8ch in RACK 1–4)
- Rückseite: Yamaha QL5/QL1 Owner's Manual, „Rear panel“ (S. 16–17, Nummerierung und Funktionen). Das Handbuch-Diagramm zeigt das QL5, die Anordnung folgt deshalb dem QL1-Rückseitenfoto: https://yamaha.co.za/wp-content/uploads/2023/10/pa6_003.jpg (Produktseite https://yamaha.co.za/product/ql1/)
- Yamaha Manual Library (Pro Audio): https://usa.yamaha.com/products/contents/proaudio/downloads/manuals/index.html
- QL StageMix User Guide (V6), Kap. 4 „Mixer window“ / Meter Bridge / Master-Bank: https://www.mjhsound.co.uk/content/files/yamaha-ql-series-stagemix-ver6-user-guide.pdf
- Yamaha QL StageMix Produktseite: https://usa.yamaha.com/business/audio/products/software-apps/ql-stagemix/

- Chamsys QuickQ 20: Produktseite mit Fotos https://chamsyslighting.com/product/quickq-20/ und QuickQ-Handbuch v13 https://docs.chamsys.co.uk/quickq/13.0/manual/ (getting started, QuickQ user interface, new shows/patch, recording cues, recorded cues)
- MA Lighting grandMA3 light: grandMA3 User Manual 2.5 https://help.malighting.com/grandMA3/2.5/HTML/ (do_console_light.html mit Draufsicht, do_screen_allocation.html, do_control_executor.html, do_control_master.html, do_control_command.html, do_control_grand.html, keys.html, patch_add_fixtures.html, cue_store.html, qsg_cue_executor.html, executor_assign.html); Produktseite https://www.malighting.com/product/grandma3-light-4010502/
- Chamsys MagicQ MQ250M: Produktseite mit Fotos https://chamsyslighting.com/product/magicq-mq250m-stadium-console/ und MagicQ-Handbuch 1.9.9.x https://docs.chamsys.co.uk/magicq/1.9.9.x/manual/ (quick_start.html, console_layout.html, patching.html, playback.html)

- Blackmagic Design ATEM Mini: „ATEM Mini Installation and Operation Manual“ (Switching your Production, Transition Styles and DVEs, AFV, Using the Multiview, Record, Program Preview) https://www.manualslib.com/manual/4256713/Blackmagicdesign-Atem-Mini.html und Getting Started https://www.blackmagicdesign.com/products/atemmini/gettingstarted
- Epson EB-Serie: Bedienungsanleitungen der EB-Projektoren (Teile und Funktionen, Projizieren, Bildform korrigieren, A/V Mute, Freeze, Aspect, Ausschalten) über https://www.epson.de/de_DE/support

Die Referenzbilder selbst sind nicht im Repository enthalten (Urheberrecht). Alle Darstellungen sind eigene Nachzeichnungen; Markenlogos werden nicht reproduziert.

## Öffentliche URL

GitHub Pages: https://raphaelzuzak.github.io/ql1-tutorials/

## Setups: mehrere Geräte gemeinsam (Verknüpfungen)

Video-Setups: `#setup=atem-beamer` und `#setup=roland-monitor` (auch über die Geräteauswahl → Setups). Chat-Synonyme pro Tutorial stehen in `intentWords` (js/tutorials/crossDevice/tutorials/*.js, ausgewertet in runner.js), Beispielfragen und Platzhalter pro Setup in `examples`/`placeholder` (connections.js). Große Ziele (z. B. Leinwand) begrenzen den Zonen-Zoom über `LAYOUT.zoom.targetFitFraction` (js/config.js), damit sie ganz sichtbar bleiben.

Welche Geräte zusammenpassen, steht zentral in `js/devices/connections.js` (Verbindungsarten, Zubehör wie Sender und Kabel, Setups mit Verbindungskette und Tutorials). Daraus entstehen:

- **Setup-Ansicht** `#setup=<id>` (z. B. `#setup=quickq20-mq250m`) oder frei kombiniert `#setup=quickq20+gma3light` (2–3 Geräte): Die Geräteflächen stehen nebeneinander bzw. übereinander (Raster wählt automatisch die größte Darstellung); am Handy ist immer ein Gerät sichtbar, umgeschaltet wird über die Tabs. Die fokussierte Fläche (gelber Rahmen) bekommt Zoom, Pinch und „⤢ Gesamtansicht“; Antippen fokussiert eine Fläche. Erklärfenster funktionieren wie in der Einzelansicht.
- **Verbindungsleiste** über den Flächen: Geräte-Tabs, Kette (z. B. „QuickQ 20 ⎓ DMX → AsteraBox“, kabellose Wege gestrichelt) und „Benötigt“-Chips (AsteraBox/CRMX-Sender, DMX-Kabel, USB-Stick, HDMI-Kabel) mit Infokarte.
- **Geräteübergreifende Tutorials** (`js/tutorials/crossDevice/`): Jeder Schritt nennt sein Gerät; Fokus/Tab wechseln automatisch, die rote Markierung und die Zoom-Zone erscheinen auf der richtigen Fläche, Zubehör-Schritte lassen den Chip in der Leiste pulsieren. Pult-Schritte werden mit `segment()` aus den Geräte-Tutorials übernommen (eine Quelle für Texte und Handbuch-Belege).
- **Geräteauswahl**: Abschnitt „Passt zu …“ bzw. „Setups (mehrere Geräte)“ über den Geräten; Suche findet Setups über Stichwörter (z. B. „crmx“, „usb“). Setups mit Geräten, die noch kein Modul haben, sind grau („bald“); ihre Adresse zeigt einen Hinweis mit Zubehör und dem fehlenden Gerät.

| Setup | Geräte | Verbindung / Zubehör | Tutorials | Status |
|---|---|---|---|---|
| `quickq20-mq250m` | QuickQ 20, MQ250M | USB-Stick, DMX-Kabel | Show vom QuickQ 20 aufs MQ250M; Patch-Vergleich | live |
| `mq250m-gma3` | MQ250M, grandMA3 light | DMX-Kabel | Patch-Vergleich MQ250M ↔ grandMA3 light | live |
| `atem-beamer` | ATEM Mini Pro, Beamer | HDMI-Kabel (atem-hdmi-out → eb-hdmi-in), VIDEO OUT auf PGM | „Beamer an ATEM anschliessen und Quelle wählen“, „Program-Bild auf den Beamer bringen“ | live |
| `astera-chamsys`, `astera-mq250m` | QuickQ 20 / MQ250M, Astera App | DMX → AsteraBox ART7 → CRMX, App per Bluetooth (Sender nötig) | Astera-Leuchten am Pult (Bridge koppeln, DMX Configuration in der App, Patch + Farbe am Pult) | live |
| `cameo-chamsys`, `cameo-mq250m`, `cameo-gma3` | Pult, Cameo Moving Head | DMX-Kabel + Terminator | Cameo Moving Heads am Pult | bald (wartet auf Cameo-Modul) |
| `dante-ql1` | QL1, Dante Controller | Dante-Netzwerk: Rio1608-D2 → Dante-Switch → QL1 (PRIMARY/SECONDARY), Dante Controller am selben Switch | Dante Patch zwischen QL1 und Rio einrichten (17 Schritte); Clock-Master prüfen (9 Schritte) | live |
| `atem-monitor` | ATEM Mini Pro, Monitor | HDMI-Kabel, Multiview auf dem Monitor | ATEM-Multiview auf den Monitor | live |
| `roland-monitor` | Roland V-8HD, Monitor | HDMI-Kabel (v8hd-hdmi-out-3 bzw. -1 → mon-hdmi-in) | „Monitor an V-8HD anschliessen und Multiview anzeigen“, „Program-Bild auf den Monitor bringen“ | live |

**QL1 als Fläche** (`js/devices/ql1Pane.js`): Das QL1 ist kein eingehängtes Gerätemodul, hat aber `setupPane: true` in `js/devices/config.js`. Die Setup-Ansicht hängt die drei vorhandenen QL1-Ansichten (Vorderseite, Rückseite, StageMix) in eine Hülle um (kein zweiter Aufbau; beim Verlassen kommen sie zurück). Die Leiste bekommt Knöpfe „Vorderseite / Rückseite / StageMix“; `layout.views` im Setup wählt die Startansicht (`dante-ql1`: Rückseite). Geräteübergreifende Schritte wählen die Ansicht automatisch aus dem Ziel (`resolveTarget` in `runner.js`): Dante-Ports auf der Rückseite, Patch-Bildschirm und Meter vorne.

**Eigenes Setup**: Die Geräteauswahl hat unter den Setups „Eigenes Setup zusammenstellen“ (`js/devices/setupCustom.js`): 2–3 Geräte antippen, „Setup öffnen“ → `#setup=a+b+c`. Passt die Auswahl zu einem registrierten Setup, wird es automatisch erkannt.

**Chat-Brücke** (`js/tutorials/crossDevice/bridge.js`): Fragen in einem Einzelgeräte-Chat öffnen bei passenden Stichwörtern das Setup und starten das Tutorial, z. B. im QL1-Chat „Dante Patch QL1 Rio“, „Wie verbinde ich QL1 mit Dante Controller?“ oder „Clock-Master prüfen“; im ATEM-/Monitor-Chat „Wie verbinde ich den Monitor mit dem ATEM?“. Jede Brücke hat `match: { chats, groups }` (Gerät des Chats + Stichwortgruppen, alle Gruppen müssen treffen) – bewusst eng, damit Einzelgeräte-Tutorials („Wie patche ich die Rio auf Kanal 5?“) nicht überdeckt werden. Im Setup-Chat funktionieren dieselben Fragen direkt.

Neues Setup: Eintrag in `CONNECTIONS` (`js/devices/connections.js`), Tutorial-Datei in `js/tutorials/crossDevice/tutorials/`, im Register `js/tutorials/crossDevice/index.js` eintragen. Sobald alle Geräte eines Setups ein Modul haben, ist es automatisch live. Für Cameo in `fixtureLinks.js` die Textschritte der Leuchte durch Ziele (`target`/`screen`) des neuen Moduls ersetzen (Astera nutzt bereits die Tutorials der Astera App).

Dateien: `js/devices/connections.js` (Register + Abfragen), `js/devices/setupConfig.js` (Maße, Texte), `js/devices/setupView.js` (Ansicht, Fokus, Raster), `js/devices/setupPanel.js` (Verbindungsleiste), `js/devices/setupPicker.js` + `setupCustom.js` (Abschnitte in der Geräteauswahl), `js/devices/ql1Pane.js` (QL1 als Fläche), `js/tutorials/crossDevice/{bridge,ql1Setup}.js`, `js/tutorials/crossDevice/{index,segments,runner}.js` und `tutorials/`, `css/setup.css`.

Annahmen/Unsicher (Setups): Der Dante-Controller-Ablauf (Abo-Matrix, Clock-Status, „Preferred Master“) folgt dem Dante-Controller-Modul (`js/devices/software/**`, nicht verändert) und der Audinate-Doku; reale Fenster können je nach Version abweichen. Die QL1-Rückseite zeigt PRIMARY/SECONDARY nur als Anschlussziel, die Dante-Konfiguration am Pult (Patch → I/O Device) steht im QL1-Tutorial `dante-patch`. Rio1608-D2 und der Dante-Switch sind Zubehör (Chips), keine eigenen Flächen.
