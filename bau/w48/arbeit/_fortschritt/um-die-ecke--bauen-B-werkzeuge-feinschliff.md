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
- 05:35 Baustein 1 FERTIG: bau-app/werkzeuge.py (läuft am Ende von verschlanken.py mit). Erzeugt app/daten/werkzeug.json (ff 50 Paare [a,b,weil,kap,kniffId,gef,tags,kniffTitel], re 41 Rechner-Einträge [kap,id,t,ea,eb,ma,mb,einheit,takt,vorschlag,ic]),
  app/daten/ix.json (id-Verzeichnis, nur für #kniff-id-Links), start.json += tag (89, [kap,id,t,ic,ea,eb,ma,mb,gf,be]) + rid; k-not.json += vb (14 Bücher, ohne Xander-Sätze, Shopnamen neutral) + vbn.
  start.json 21 KB (8,1 KB gz). Kapitel not heißt jetzt „Aus der Not eine Tugend“. Nur k-not/start/suche geändert (Schnappschuss alt: bau-app/vorher/).
- Nächster: app.js-Erweiterungen (Baustein 2), dann stil.css (Baustein 3), index.html-Fuß, motive buch/rechner, sw ude-2, test-b.cjs
