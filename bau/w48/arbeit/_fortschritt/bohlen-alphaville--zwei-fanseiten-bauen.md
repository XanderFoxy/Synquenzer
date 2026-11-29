# Fortschritt: Bohlen + Alphaville – zwei Fanseiten bauen
Start: 29.11.2026 · Arbeitsordner: scratchpad/arbeit/fanseiten (F)
## Erledigt
- (0) Baukasten gesichtet (LIESMICH, baue.py, fs_hilfe, normalisiere, adapter_alf/bimbambino/achtziger, kern.js, pruefe.js)
- (1) Sicherung Vorher-Stand: F/_vorher-musik/ (kern, bau-werkzeug, themen, gebaut/<thema>/daten+index+sw)
- (2) Kartendaten: npm world-atlas@2.0.2 + topojson-client in scratchpad/arbeit/fanseiten-werkzeug-karte (Natural Earth, gemeinfrei)
## Plan (Entscheidungen)
- Neuer Blocktyp `katalog` in kern.js/kern.css (abwärtskompatibel): Suche + mehrere Filtergruppen (Projekt/Art/Jahrzehnt),
  Sortierung Zeit/Charts, stückweise Anzeige (60 + „mehr“), Aufklappen mit Details, Links (kaufen/Video/Songtext als Suchlinks
  zur Laufzeit aus Interpret+Titel gebaut -> spart ~1 MB), Stern merken, Tiefenlink aus Suche; optional Ansicht „Karte“ (SVG-Europakarte, Punkte je Ort).
- Linktexte ohne Markennamen: „Kaufen & hören“, „Video“, „Songtext (lizenziert)“.
- Staubelsbad-Kandidaten: NICHT auf die Seite (persönliche Frage, nicht für alle) – nur im Bericht.
- Wikipedia-API: ohne User-Agent rate-limited -> generischen UA setzen.
- (3) kern: Katalog-Block fertig: F/_baustein-katalog.js + F/_baustein-katalog.css, eingesetzt per F/_patch-kern-katalog.py (idempotent) -> kern/kern.js (node --check OK), kern.css angehängt.
  Schema: block {typ:'katalog', titel, intro, platzhalter, wort, wort1, gruppen:[{k,t,w:[[wert,label]]}], sortierung:[[zeit|neu|chart|abc,label]], such:{k,v,t,kt,tt}, karte:{vb,land,grenzen,orte:{key:[x,y,label]},ausschnitte:[[key,label,vb]],hinweis,label_ab}, posten:[...]}
  posten: {id,t,i,j,z(sortierdatum),a,al,ot,o(ortkey),c(chart),f:['p:mt','a:single','j:1980'],d:[[k,v|liste]],x,p:{t,ton},lk:'kvt',v(offizielles video),s(suchtext),l:[[label,url]],q:[idx]}
- (4) baue.py: KURZ + bohlen/alphaville, reihe, anzahl zählt posten; fs_hilfe.wusstest_aufbereiten kennt posten.
## Nächster Schritt
- Kartengrundlage (Europa-SVG aus world-atlas) erzeugen: F/../fanseiten-werkzeug-karte/karte.js -> F/bau-werkzeug/karte-europa.json
- Ortskoordinaten (Wikipedia-API mit UA, sonst Tabelle)
