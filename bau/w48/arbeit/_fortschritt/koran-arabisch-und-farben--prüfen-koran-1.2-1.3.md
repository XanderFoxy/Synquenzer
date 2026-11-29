# Prüfung Koran 1.2–1.3 (adversarial) – Fortschritt
Arbeitsordner: arbeit/koran/. Prüf-Bausteine: arbeit/koran-pruef-bausteine/ (Skripte + Ergebnisse)

## (1) Text – FERTIG, ohne Befund
- p1_text.py: alle 6236 Verse daten/u == Tanzil quran-uthmani-1.1.txt (Basmala-Feld bas + ' ' + v1 == Quellzeile, 95/97 Schadda-Form), 0 Fehler;
  Versanzahl je Sure == quran-data.xml == deutsche Datei s/NNN.json; keine Steuerzeichen, keine Doppel-Leerzeichen. sha256 beider Quelldateien OK.
- p1b_spiegel.py: zweiter Spiegel (sqlite rashad) 6236/6236 gleich.
- Lizenzblock lizenz-tanzil.txt == Original-Block der Quelldatei (identisch). Stichprobe 50 (probe50.json) -> Render-Prüfung im Browser steht noch aus.
## (2) Orientierung
- p2_ref.py: eigene Referenz aus quran-data.xml (ref_lage.json). p2_orient.cjs: Lage aller 6236 Verse 0 falsch, Marken 0 falsch.
  Stichproben: 2:142 J2 H3 S22, 2:255 J3 H5 S42, 18:1 J15 H30 S293, 67:1 J29 H57 S562, Seite 604 = 112:1.
- Sprungfeld 149 Eingaben, 15 echte Lücken: traditionelle Juzʾ-Namen (لن تنالوا, لا يحب الله, وإذا سمعوا, يعتذرون, وما من دابة, ربما, أمن خلق,
  اتل ما أوحي, وما لي, قال فما خطبكم, قد سمع الله = Eingabe länger als gespeicherte 2 Wörter), Ordnungszahlen (الجزء الثالث/الثلاثون),
  Alias „تبارك“ (67), „ن“ (68). (صفحة ٢٩٣ -> 17:105 ist RICHTIG, Seite beginnt dort.)
- Entscheidung: orient.js wird von bau.py aus religion/... kopiert -> Fix als App-Fassung werkzeug/orient.js, bau.py nimmt diese bevorzugt.
## Nächster Schritt: weitere Prüfungen sammeln (Lizenz in Über, RTL-Layout, Netz, Leistung), dann Fixes bündeln
## (3) Netz – Prüfung + Fix FERTIG (bau.py gepatcht, läuft OK)
- p3_netz.py: jede Verknüpfung gegen Quelltext (Notiz text/psy/vgl/wiss/frage/qv/th, Dossier text+verse): 0 erfundene Ziele/Quellen.
- Aber Arten falsch (Handdurchsicht aller 96 w-/68 a-Sätze, Listen netz_w_liste.txt / netz_ag_liste.txt): ~16 w + ~14 a falsch, z. B.
  29:39↔40:24 „Widerspruch“ (beide sagen dasselbe), 17:15↔17:31, 7:157↔29:48, 2:75↔4:157 (Bibel vs Koran), 12:4↔12:100 „Aufhebung“
  („hebt sie auf den Thron“), 2:106↔16:101 (Lehre), „ohne Widerspruch“, „umgekehrt“, Zitate „viel Widerspruch“.
- Fix: patch_netz_131.py + 131b + 131c (Sicherung alt: koran-pruef-bausteine/sicherung-1.3/). Neu: Aufhebung nur bei ausdrücklicher
  Aussage, Zitate zählen nicht, Bibel-vs-Koran = Bezug, „siehe/wie in“ = Verweis, Paar nur wenn Lücke ein Gegeneinander zeigt
  (Aufzählung -> Beziehung zum Vers der Notiz, unklar -> Bezug), Mehrteil-Notiz ohne Satz = Bezug, Auszug zeigt Zielstelle.
  Ergebnis: 6575 Verknüpfungen (a124 w308 g90 b6053); Diff netz_diff_131.txt durchgesehen, alle neuen Arten richtig. p3 = 0 echte Befunde.
## Nächster Schritt: orient.js-Fix als werkzeug/orient.js (Juzʾ-Namen, Ordnungszahlen, تبارك/ن), bau.py nimmt App-Fassung
## (2b) orient.js-Fix FERTIG
- arbeit/koran/werkzeug/orient.js = App-Fassung (Juzʾ-Traditionsnamen 1–30, Ordnungszahlen الأول…الثلاثون/التلاتين, Alias تبارك=67, ن=68,
  Eingabe länger als Name). bau.py kopiert diese bevorzugt (Patch im arabisch_kopieren). Tests: p2_orient 149/149, Original test-orient 65/65.
## Nächster Schritt: Browser-Prüfung p4_browser.cjs (Render 50 Verse, RTL 3 Größen, Sprungfeld UI, Ortszeile, Netz-Sprünge+Rückweg, Leistung, Offline)
## (4) Browser-Prüfung p4_browser.cjs – Lauf 1 (p4_lauf1.txt): Render 50/50 = Tanzil, Ortszeilen, Seite 604, Sprungfeld, Netz-Sprünge
  + Rückweg (Leiste, Browser-Zurück, Krümel) 12/12 Ziele richtig, Leistung/Offline ok. Befund nur Tippflächen (a.chip 36, kat-chip 30).
- Fixes stil.css: a.chip/kat-chip unsichtbarer Tipp-Rand (::after), .chips.zeile a.chip 44 px; Legende-Etiketten im Arabisch-Modus wieder
  deutsche Schrift; Querformat arabisch: Schiene rechts (gespiegelt). app.js: Legende-Satz zu den strengeren Netz-Regeln.
## Nächster Schritt: bau.py, p4 Lauf 2 + Fotos ansehen, dann Über-Text Sprungfeld-Beispiele, FASSUNG 1.3.1, alle Tests, Bericht
- p4 Lauf 3 (p4_lauf3.txt): Alles ok (Render 50/50, RTL 3 Größen ohne Überlauf/Überlappung, Tippflächen ≥44 inkl. Blätter, Ortszeilen,
  Seite 604, Sprungfeld neu, Netz 12/12 + Rückweg, Start/Offline). Zusätzlich gefixt: .ref-knopf 44, Tipp-Rand legende-knopf/nz-link/lg-kat a,
  Über: Sprung-Beispiele DE + AR (الانتقال). Test-Wackler 3:141 war nur Timing (p4_debug3.cjs: gleich).
## Nächster Schritt: Fotos 926x428 ansehen (Schiene rechts), Leistungszahlen gz, Privatsphäre-grep, FASSUNG 1.3.1, alle 3 Tests, Bericht
## Sitzung 2 (nach Neustart) 
- Geprüft: sw.js-Prüfsummen == aktuelle app.js/stil.css/index.html/orient.js (bau.py lief nach letzten Fixes). Foto 926x428 arabisch: Schiene rechts ok.
- Lizenz: u/*.json haben q-Hinweis, Über DE+AR nennen Tanzil+OFL, lizenz-tanzil.txt == Original. LÜCKE: s/*.json (einfacher Tanzil-Text) ohne Hinweis -> Fix: 'q' in bau.py (s-Dateien ändern sich in 1.3 ohnehin).
## Nächster Schritt: q-Fix s-Dateien, Privatsphäre religion/notiz, gz-Zahlen, FASSUNG 1.3.1, bau.py, Tests
- ERLEDIGT: bau.py FASSUNG 1.3.1 + TANZIL_EINFACH als 'q' in s/*.json; bau.py lief OK -> SW koran-1.3.1-fd23c06f, Privatsphäre OK (3 alte Thesen-Hinweise, nicht über ihn).
- Größen (p5_groessen.txt): Start 74 kB gz; s/002 138 kB gz, u/002 21, netz/002 32, Schrift 46 (alle 74 Zeichen abgedeckt, p6_glyphen.py), Suche 494 gz.
## Nächster Schritt: test.cjs, test-arabisch.cjs, test-netz.cjs, p4_browser.cjs laufen lassen, dann Bericht
- Tests nach 1.3.1-Bau: test.cjs, test-arabisch.cjs (SW 1.3.1 aktiv), test-netz.cjs, p4 Lauf 4 (p4_lauf4.txt) alle „Alles ok“.
- Neuer Befund aus Foto e1-weg 926x428: Hinweis (toast) fing 2,2 s lang Tipps ab (pointer-events auto ohne Knopf), Toast-Knopf 36 px.
  Fix stil.css: nur Knopf fängt Tipps, Knopf ::after-Tipprand 44 px (Sicherung: koran-pruef-bausteine/stil-vor-toast.css).
## Nächster Schritt: bau.py (zuletzt), p7_toast.cjs Kurzprüfung + test-arabisch, Bericht
- ERLEDIGT: bau.py zuletzt -> SW koran-1.3.1-a8e1f32d. p7_toast.cjs ok (beide Lagen), test.cjs/test-arabisch/test-netz „Alles ok“.
## Nächster Schritt: nur noch Bericht (SubagentHandback)
