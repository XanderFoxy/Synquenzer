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
- 05:50 Baustein 2 FERTIG: bau-app/patch-b-app.py (arbeitet vom Schnappschuss bau-app/vorher/app.js -> app/app.js, idempotent), node --check ok.
  Neu: Kniff des Tages, Werkzeugleiste, Finder #/finder (Stamm+Wortteil-Suche, Paare + Kniffe aus suche.json), Spar-Rechner #/rechner/<id>, Direktlinks #<id>/#kniff-<id> über daten/ix.json,
  Teilen (share -> clipboard -> execCommand -> Toast mit Link), Erzählkarten (k.ex), Bücher (d.vb), Querlinks weihnachts-app/heiliger-gral, Hochrechnen-Link auf Karten.
- Nächster: Baustein 3 stil.css-Anhang (bau-app/stil-b.css -> anhängen), motive.js buch+rechner, index.html Fuß mit Spende, sw.js ude-2, dann test-b.cjs
- 06:00 Baustein 3 FERTIG: bau-app/stil-b.css, bau-app/bau-b.py (baut ALLES aus bau-app/vorher/: app.js via patch-b-app.py, stil.css+stil-b.css, motive.js +buch/rechner, index.html +Fuß Spende, sw.js ude-2). node --check ok.
  Neu bauen: python3 bau-app/werkzeuge.py (Daten) und python3 bau-app/bau-b.py (Code).
- Nächster: bau-app/test-b.cjs schreiben + laufen lassen, Prüfbilder ansehen
- 06:10 test-b.cjs: 3 Größen x 7 Schritte ALLES OK (Finder Draht biegen->Büroklammer, Rechner 819/983/227/324/180 €, Teilen+Kopieren, #k01/#kniff-z15, 19 Erzählkarten, 14 Bücher). Nächster: A-Test erneut, Prüfbilder ansehen
- 06:20 Feinschliff: Geschichten-Kapitel-Wörter (wahre Geschichten, stärkste Geschichte), keine Zeitmarke an Geschichten, Toast weg beim Seitenwechsel, 'MacGyver-Denken'->'Bastler-Denken' (werkzeuge.py). Neu gebaut, Test läuft.
- 06:25 FERTIG. test-b.cjs ALLES OK (3 Größen), test.cjs (A) ALLES OK. Prüfbilder bau-app/bilder/b-*.png angesehen (Start, Finder, Rechner, Karte, Not, Bücher, quer). Bericht abgegeben.
