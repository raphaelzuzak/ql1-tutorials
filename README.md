# QL1 Tutorials

Interaktive Web-App für Yamaha-QL1-Tutorials. Die Oberfläche orientiert sich am echten QL1 und führt Schritt für Schritt durch Tutorials. Die App läuft im Browser auf allen Geräten (iPhone, iPad, Android, Mac, Windows), ist modular aufgebaut und vermeidet Magic Numbers zugunsten benannter Konstanten.

## Aktueller Stand

Eine einzelne `index.html` mit:

- Ladeanzeige (Overlay mit Fortschritt in Prozent)
- QL1-Oberfläche (Touchscreen und 16 Channel Strips)
- Tutorial-Liste (Automixer einrichten, Gain & HPF, EQ einstellen)

## Lokal starten

```
cd /workspace/ql1-tutorials
python3 -m http.server 8000
```

Anschließend http://localhost:8000 im Browser öffnen.

## Öffentliche URL

GitHub Pages: https://raphaelzuzak.github.io/ql1-tutorials/
