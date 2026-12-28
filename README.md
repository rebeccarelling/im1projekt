# Bezzera Mitica – IM1 Projekt

Webseite über meine Lieblings-Espressomaschine, die Bezzera Mitica.
Studienprojekt im Modul Interaktive Medien 1 (IM1), Bachelor Multimedia Production, FHGR, Herbstsemester 2026.

**Live-Webseite:** https://im1projekt.enibapiw.myhostpoint.ch
**Figma-Prototyp:** https://www.figma.com/design/qapjkHgLq673bL15s9B7Vf

## Seiten

| Seite | Inhalt |
| --- | --- |
| `index.html` | Startseite: die Maschine mit 8 Hotspots (Pro, Contra, meine Erfahrung), Highlights, Teaser |
| `ueber-mich.html` | Über mich, warum die Mitica, Impressum |
| `kontakt.html` | Kontaktformular mit Pop-up-Animation (die Nachricht wird «gebrüht») |

## Funktionen

- Interaktive Hotspots mit Info-Karten
- Dark Mode und Light Mode mit Schalter, die Wahl bleibt gespeichert (localStorage)
- Responsive für Desktop und Handy, mit Burger-Menü
- Pop-up nach dem Absenden des Formulars (das Formular sendet keine Daten)
- Barrierefreiheit: semantisches HTML, aria-Attribute, alt-Texte, Bedienung mit Tastatur (Esc)

## Aufbau

```
im1projekt/
├── index.html
├── ueber-mich.html
├── kontakt.html
├── css/
│   ├── variables.css    Farben (Light und Dark) und Schriften
│   ├── base.css         Grundeinstellungen
│   ├── layout.css       Header, Footer, Seitenbereiche
│   └── components.css   Links, Buttons, Schalter, Hotspots, Formular
├── js/
│   ├── theme.js         gespeicherten Modus laden (vor der Anzeige)
│   └── main.js          Hotspots, Pop-up, Burger-Menü, Dark-Mode-Schalter
├── img/
└── fonts/
```

## Technik

- HTML, CSS (Grid, Flexbox, CSS-Variablen, Media Queries) und JavaScript ohne Bibliotheken
- Schriften selbst gehostet, damit keine Daten an Google gehen
- Bilder optimiert (WebP und JPG), rund 70 % kleiner
- Ablauf: Figma → PhpStorm → GitHub, Upload per FTP auf Hostpoint

## Validierung

- HTML: W3C-Validator, 0 Fehler
- CSS: CSS-Validator, 0 Fehler (Warnungen nur zu Variablen, die in `variables.css` stehen)

## Reflexion

### Was lief gut?
<!-- Worauf bist du stolz? z. B. Hotspots, Dark Mode, Pop-up-Animation, Struktur im Code -->


### Was war schwierig?
<!-- Wo bist du hängen geblieben und wie hast du es gelöst? -->


### Was habe ich gelernt?
<!-- Was verstehst du jetzt, das du vor dem Projekt nicht verstanden hast? -->


### Was würde ich anders machen?
<!-- Was würdest du beim nächsten Projekt von Anfang an anders angehen? -->


### Einsatz von KI
<!-- Wofür hast du KI genutzt (Bilder, Erklärungen, Code-Vorschläge, Fehlersuche) und wie hast du sichergestellt, dass du den Code verstehst? -->


## Quellen

- Schriften: Praise und Roboto (Google Fonts)
- Foto Kaffeemaschine und Grafik Kaffeebohne: KI-generiert mit ChatGPT
- Tassen-Illustrationen (SVG): im Figma-Prototyp erstellt
