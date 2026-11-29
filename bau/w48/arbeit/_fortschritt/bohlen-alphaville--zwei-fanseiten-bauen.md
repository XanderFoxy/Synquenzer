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
- (5) Karte: F/bau-werkzeug/karte-europa.json (S=24, TOL=0.8; 21 KB Land + 6 KB Grenzen) aus scratchpad/arbeit/fanseiten-werkzeug-karte/karte.js
- (6) Orte: F/bau-werkzeug/musik_orte.py (ORTE, orte_aus, karte_fuer), Koordinaten per F/bau-werkzeug/hole_orte.py -> orte-koordinaten.json
  (Wikipedia-API 429 häufig; colimit=max nötig; holt nur Fehlende nach)
- (7) F/bau-werkzeug/musik_hilfe.py (SUCH-Links, datum, Filter-Tags, Belegstufen) + musik_daten.py (daten/bohlen.json, daten/alphaville.json)
- (8) adapter_bohlen.py fertig: normalisiere -> FEHLT 0 (7 Bereiche, 13 Wusstest-Karten). Staubelsbad bewusst nicht auf der Seite.
- (9) themen/bohlen.json + alphaville.json, themen/zeichne_musik.py -> *-buehne.svg/*-icon.svg (Kassette/Memphis; Sternenhimmel/Stadt/Mondsichel)
  ACHTUNG: themen/zeichne.py überschreibt alf-buehne.svg (vorbestehend) -> nicht laufen lassen bzw. danach aus _vorher-musik zurückholen (erledigt, Hinweis in zeichne.py)
- (10) bohlen gebaut (baue.py . bohlen): 7 Bereiche, 1696 Einträge, ~820 KB (gz Daten ~80 KB); Screens ok, Karte ok. Koordinaten 83/84 (nur Burbank fehlt).
- (11) musik_hilfe.marken_raus (TikTok/YouTube/setlist.fm/… in Fließtexten umschreiben), in adapter_bohlen eingebaut, FEHLT 0
- (12) adapter_alphaville.py fertig (war schon geschrieben), normalisiere: FEHLT 0 (Fix in normalisiere.py: Texte mit " maskiert vergleichen; adapter: doppelte Anmerkung 'Text: …' ausgelassen)
- (13) alphaville gebaut (380 Einträge, 412 KB), Screens Start/Disko/Konzerte ok. Server: python3 -m http.server 8765 --bind 127.0.0.1 im Ordner F
- (14) musik_hilfe.LESER/fuer_leser: Recherche-Umgebungs-Notizen ('aus dieser Umgebung nicht erreichbar', 'Schwester-Recherche', 'Suchindex') in Lesersprache; über MARKE auch in auslassen; beide FEHLT 0
- (15) Screens alphaville 428/926/760 ok (F/_schau.js = Prüfbilder mit JSON-Schritten). Fixes: songtext_link-Text (LESER), sortkey nur-Jahr -> 'JJJJ-99' (ans Jahresende), Quellenart 'Offizielle Website'. alphaville+bohlen neu gebaut.
- (16) pruefe.js erweitert (THEMEN 6, LIEDER je 5, Merken im Katalog, Filter Singles, Karte, Fremdadressen nur gezählt), node --check ok
- (17) KORREKTUR ALF: gültig ist die Ausgabe von themen/zeichne_alf.py (kompakte Bühne 10926 B + alf-motiv-fernseher.svg, Stand ALF-Bau 06:19). Früherer Hinweis 'alf-buehne zurückholen' war falsch -> zeichne_alf.py neu laufen lassen (erledigt), Hinweis in zeichne.py korrigiert.
- (18) Alle 6 gebaut; alte Seiten: daten + Bühne identisch zum Vorher-Stand (ALF = Stand 06:19, gesichert in F/_vorher-alf-0619), nur geschwister+version neu.
- (19) pruefe.js Lauf 1: 6 Fehler = pageerror in Suche (los() nach Ansichtswechsel, #such-info null) -> kern.js abgesichert; bohlen+alphaville danach ALLES OK (5/5 Lieder je Seite)
- (20) Lauf 2 alle 6: ALLES OK (5/5 Lieder bohlen+alphaville, Filter, Karte, Merken, Offline). Prüfbilder in F/prueffotos-alle angesehen.
- (21) kern: Suchtreffer im Katalog scrollt mit block:'start' + scroll-margin-top (Titel sichtbar, v. a. quer); CSS auch in _baustein-katalog.css
- (22) Lauf 3 alle 6 ALLES OK. Danach: Bohlen-Hinweise mit rohen Video-Adressen -> Quellen ('Nutzer-Upload, nicht offiziell'); Apple-ID-Satz raus (LESER); Alphaville-Weblink-Namen ohne Marken (ohne_marken). bohlen+alphaville neu gebaut, FEHLT 0.
- (23) Schlusslauf pruefe.js bohlen+alphaville: ALLES OK (Protokolle F/_pruef-lauf3.txt alle 6, F/_pruef-lauf4.txt Musik). FERTIG.
## Nächster Schritt
- nur noch Bericht an Hauptsitzung (nichts veröffentlicht, kein git) (bohlen/alphaville: 5 Lieder Suche, Merken im Katalog, Katalog-Filter), alle 6 bauen + prüfen
- danach alle 6 bauen, pruefe.js erweitern (bohlen/alphaville, 5 Lieder je Seite), Prüfbilder
