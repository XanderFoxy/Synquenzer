# Um die Ecke – Bauen B (Werkzeuge + Feinschliff)
Arbeitsordner: .../scratchpad/arbeit/umdieecke/app/  (Bausteine: .../umdieecke/bau-app/)
## Plan (festgelegt 1. Runde)
- bau-app/werkzeuge.py (neu, läuft nach verschlanken.py, idempotent): app/daten/werkzeug.json {ff: Finder-Paare+Suchtext mit Synonymen, re: Spar-Rechner-Liste kuratiert},
  start.json += tag (Pool Kniff des Tages, gemischt), ix (id->Kapitel für #kniff-id-Links), rid (Rechner-ids); k-not.json += vb (Vorbilder, ohne Xander-Sätze, Shopnamen neutral), vbn
- Kapitel not -> Titel „Aus der Not eine Tugend“ (in verschlanken.py-Tabelle)
- app.js: Routen #/finder, #/rechner[/id], #<id> bzw. #kniff-<id>; Kniff des Tages + Werkzeug-Kacheln + Hinweis heiliger-gral auf Start; Erzählkarten + Bücher im Kapitel not;
  Teilen-Knopf (share/clipboard + Toast); Weihnachten-Kasten -> weihnachts-app; Fuß mit Spendenlink paypal.me/XanderFox
- sw.js VERSION ude-2; Test bau-app/test-b.cjs (3 Größen, 'Draht biegen' -> Büroklammer)
## Stand
- Daten gesichtet (ff nur in zweckentfremden.json, 50 Paare; 14 Vorbilder; ids eindeutig)
## Nächster Schritt
- werkzeuge.py schreiben + laufen lassen
