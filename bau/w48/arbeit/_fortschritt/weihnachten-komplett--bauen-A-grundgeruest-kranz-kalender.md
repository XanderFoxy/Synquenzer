# Weihnachts-App Schritt A (Grundgerüst + Kranz + Kalender)
Arbeitsordner: scratchpad/arbeit/weihnachten-app/
## Erledigt
- [x] Daten gesichtet (welt: ursprung 9, laender 34, was_dazugehoert 21; extras: gedichte 18, rezepte 22, adventskalender 24; geschichte: 10 Artikel; 6 musicxml)
- [x] Schriften lokal: fonts/ (Cinzel, Great Vibes, Nunito Sans latin(+ext), OFL) ~170 KB
- [x] _bau/daten-bauen.js -> daten/kalender.json 8.9K, gedichte 22K, rezepte 40K, welt 72K, lieder-artikel 38K, daten/noten/*.musicxml
      (Marken entfernt: Decca/Columbia/Epic/Billboard/CBS/Peanuts/Coca/Hal Leonard; nur_intern raus)
## Entscheidungen
- Tür N öffnet am N.12. (Berlin). Am 29.11. sind alle zu -> Startseite zeigt stattdessen "Zum 1. Advent" (Ursprung Adventskranz).
- Kalender-Layout: Fläche 36 (1x 2x2 = Tür 24, 9 Dominos, 14 Einzel) -> 4 Sp. (hochkant), 6 Sp. (760), 12 Sp. (quer); Layout per _bau/kalender-layout.js vorberechnet
- Schnee: CSS-transform-Flocken, aus bei reduced-motion, pausiert bei hidden
## Nächster Schritt
- kalender-layout.js, dann index.html / style.css / app.js / sw.js
