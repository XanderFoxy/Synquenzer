# Fortschritt: Koran-App 1.3 – Farben/Legende + Widerspruchs-Netz (bauen-B-farben-netz)
Arbeitsordner: arbeit/koran/ (Stand 1.2, SW koran-1.2-08635766). Bausteine: arbeit/koran-netz-bausteine/

## Start
- Fortschrittsdatei angelegt. Nächster Schritt: App lesen (bau.py, app.js, stil.css, daten), Sicherung 1.2 anlegen.

## Schritt 1 fertig: App gelesen, Sicherung 1.2, Netz-Prototyp
- Sicherung 1.2: arbeit/koran-netz-bausteine/{app-1.2.js, stil-1.2.css, bau-1.2.py, sw-1.2.js, index-1.2.html, test-1.2.cjs, test-arabisch-1.2.cjs}
- Baustein arbeit/koran-netz-bausteine/netz_teil.py (für bau.py): LEIT-Arten (w Widerspruch[widerspruch,naht,abrogation], s Wissenschaft,
  p Psychologie, h Geschichte/Überlieferung[ueberlieferung,parallele,wunder], g Gewalt, e Ethik & Recht[ethik,recht,frauen,andersglaeubige], l Sprache),
  leit_von_kat (Notiz/Vers: meiste Kategorien, Gleichstand erste), leit_sure (hervortretend: geglätteter Anteil/Koran-Anteil, Glättung 6),
  netz_bauen -> daten/netz/NNN.json {s, v:{vers:[[art,ziel,qi,satz?]]}, q:[quellen], g:[gruppen], vg:{vers:[gi]}}
  Arten: a Aufhebung, w Widerspruch, g Gegenstimme, b Bezug (nur rückwärts, ohne Satz). Satz-/Satzteil-Regeln, Bibel-/Talmud-Filter, Subjekt-Regel.
- Probelauf: arbeit/koran-netz-bausteine/probe_netz.py (-t Beispiele). Messwerte: 6605 Verknüpfungen an 3204 Versen (a148 w310 g91 b6056),
  228 Themen-Gruppen, 1,13 MB gesamt, Sure 2: 106 kB / 33 kB gz. Suren-Leit hervortretend: s26 p17 h15 l15 g12 e11 w11 leer7.
- Nächster Schritt: netz_teil.py in bau.py einbauen (FASSUNG 1.3, 'l' in index/notizen/suche/kategorien, 'leit' in index.json, netz/ leeren, Prüfung)

## Schritt 2 fertig: bau.py 1.3 (Patch arbeit/koran-netz-bausteine/patch_bau13.py, läuft auf bau-1.2.py + netz_teil.py)
- bau.py: FASSUNG 1.3, netz/ geleert+gebaut, 'l' in Notizen (s/NNN), 'vl' je Sure (Vers-Leit), index.json suren[].l + 'leit' (Namen/Kategorien),
  kategorien.json notiz[id][3]=Leit, suche-de.json n[i][4]=Leit + 'l' {ref:Leit}, netz_pruefen(). Thesen-Gruppen-Titel als 'label' (Privatsphäre-Prüfung).
- Lauf: OK, Privatsphäre ✓, SW koran-1.3-1617c96f (vor App-Änderungen). Netz 114 Dateien 1,13 MB.
- Nächster Schritt: app.js (Leit-Symbole, Legende-Blatt, Rahmen an Surenkacheln/Notiz-Chips/Suchtreffern, Netz-Zeile, Netz-Blatt, Weg-Leiste, Wischen) + stil.css
- Plan app.js (Patch patch_app13.py auf app-1.2.js, neuer Block baustein-netz-leit.js vor „Klicks“):
  Leit-Symbole LEIT_IK (w Blitz, s Kolben, p Kopf, h Sanduhr, g Schwert, e Hammer, l Sprechblase), leitMarke(), Legende-Blatt (data-act=legende),
  Surenkachel Rand+Pille, .nc zweizeilig (Art-Zeile), Suchtreffer/Filter mit Rahmen, Netz je Sure lazy (netz/NNN.json) -> .netz-zeile + netzBlatt(a),
  Weg: history.state.i Positionen, weg=[{i,label}] in sessionStorage, Leiste mit Krümeln + ×, Wischen (Rand im Browser frei lassen).
- baustein-netz-leit.js geschrieben (Leit, Legende, Netz-Zeile/Blatt, Weg, Wischen); nächster: stil-netz.css + patch_app13.py + index.html

## Schritt 3: App-Patch angewendet (noch ungetestet)
- arbeit/koran-netz-bausteine/patch_app13.py (Ausgang app-1.2.js/index-1.2.html/stil-1.2.css + baustein-netz-leit.js + stil-netz.css) -> koran/app.js, index.html, stil.css
- node --check app.js OK. Nächster Schritt: bau.py (Prüfsummen), dann werkzeug/test.cjs + test-arabisch.cjs laufen lassen, neuen Test test-netz.cjs schreiben, Fotos ansehen.
- test-netz.cjs neu: alles ok bis auf Playwright-SW-Warnung (gefiltert). Fotos in arbeit/koran-netz-bausteine/fotos/. test.cjs ok. test-arabisch: SW-Prüfung auf Fassung aus index.json umgestellt.
- Runde 2 Korrekturen (aus Fotos): Gleichstand -> Reihenfolge LEIT (w zuerst); Netz: Bereich+Einzelvers zusammengeführt, „Erwähnt in“ ohne Doppel,
  Karten mit gleichen Belegen zusammengefasst, Titel ohne doppelte „“, Krümel-Trenner, Leit-Band kürzer, Surenkachel-Zeile mit Ellipse (760 px Überlauf), bdi für arab. Ziffern.
  bau.py OK, SW koran-1.3-94404fff. Nächster Schritt: alle drei Tests erneut + Fotos ansehen.
- Runde 3: Gegenstimme nur zeigen, wenn die Notiz an einem Ende der Verknüpfung steht; Präfix „Gegenstimme:“ entfernt. SW koran-1.3-15f1ac69.
  Alle drei Tests (test.cjs, test-arabisch.cjs, test-netz.cjs): Alles ok (428×926, 926×428, 760×1000).

## FERTIG (Fassung 1.3, SW koran-1.3-15f1ac69)
- Prüfungen: node --check app.js/sw.js/orient.js/Tests ok; bau.py OK + Privatsphäre ✓ + Netz-Prüfung ✓; test.cjs, test-arabisch.cjs, test-netz.cjs: Alles ok
  (428×926, 926×428, 760×1000, keine Konsolenfehler, kein waagerechtes Scrollen, Tippflächen ≥ 44 px). Probe: Netz kommt 1,5 s später -> Zielvers verschiebt sich 0 px. Dunkelmodus angesehen.
- Größen: app.js gz 33,2 -> 42,9 KB, stil.css gz 11,3 -> 13,7 KB; Netz je Sure gz Median 2 KB, max 32 KB (Sure 2), nur mit der Sure geladen.
- Nächster Schritt: Bericht per SubagentHandback (Hauptsitzung veröffentlicht)
