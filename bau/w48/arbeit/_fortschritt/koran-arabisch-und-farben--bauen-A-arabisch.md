# Fortschritt: Koran-App 1.2 – arabische Leser (bauen-A-arabisch)
Arbeitsordner: arbeit/koran/ (Stand 1.1). Daten/Plan: religion/v2/arabisch/ (PLAN-ARABISCH.md)

## Start 
- Fortschrittsdatei angelegt, lese Plan + App.

## Gelesen + Entwurf (Schritt 0, fertig)
- Sicherung Stand 1.1: arbeit/koran-ar-bausteine/{app-1.1.js, stil-1.1.css, bau-1.1.py, sw-1.1.js, index-1.1.html}
- Entscheidungen:
  - bau.py: FASSUNG 1.2; Kopierschritt aus religion/v2/arabisch/app: u/*.json->daten/u/, meta.json->daten/ar-meta.json,
    orient.js->koran/orient.js, schrift/*->koran/schrift/, lizenz-tanzil.txt->koran/. index.json-Suren bekommen 'arn' (Tanzil-Name)
    und 'ou':1 wenn App-Ort != Tanzil-Ort (nur Sure 55). orient.js/woff2/OFL/lizenz NICHT in Schale, sondern in DATEN
    (lazy, Prüfsumme) -> sw.js fetch-Bedingung `DATEN[rel]` statt nur ./daten/.
  - App: einst.uth (Mushaf), einst.arUI (العربية, Pille im Kopf), einst.mk (Marken, nur sichtbar wenn uth||arUI).
    Standard unverändert. Ortszeile als 2. Zeile im Kopftitel (Sure), Tipp -> Sprung-Blatt (deute). Randmarken im
    Vers-Artikel (nicht als eigene Kinder von #verse, weil weiter() children.length zählt). Start-Reiter Suren/Juz/Hizb/Seiten
    nur wenn uth||arUI. Suche versteht deute() auch im Standard. #2:255 Kurzlink. Über: Abschnitt Arabisch + Lizenzen.

## Baustein 1 fertig: bau.py + sw.js
- Patch-Skript: arbeit/koran-ar-bausteine/patch_bau.py (idempotent). bau.py läuft: OK, Privatsphäre ✓, SW koran-1.2-b30066ea
  (7 App-Dateien Schale, 253 Datendateien lazy inkl. u/*, ar-meta.json, orient.js, schrift/*, lizenz-tanzil.txt)
- sw.js: fetch-Bedingung `if (DATEN[rel])` (lazy auch außerhalb daten/)
- index.json: arn (Tanzil-Name) je Sure, ou:'md' nur Sure 55
## Nächster Schritt: Baustein 2 = CSS (stil.css) für Mushaf/RTL/Marken/Reiter/Sprungblatt/Sprachpille

## Baustein 3 (app.js) in Arbeit – Stand: Helfer (T, zl, west, ortBereit, schriftLaden, deuteZiel, fehlerText),
  kopfSetzen mit Ortszeile, kopfOrt, obersterVers, uiSprache, seite() nur-de-Hinweis, route() Kurzlink #2:255,
  Startseite mit Reitern (reiterZeigen juz/hizb/seite) + arabische Surenzeile FERTIG. Zwischenstand: arbeit/koran-ar-bausteine/app-wip.js
- Noch: Sure (zeigeSure/sureAufbauen/basmala/versHTML Mushaf+Randmarken), Einstellungen, Sprungblatt, Suche, Fähnchen, Über,
  Klick-Verteiler (sprache, reiter, sprungblatt, vers-Kopie Kurzlink), index.html Pille, CSS (Baustein 2 noch offen!)

## Baustein 2+3 im Kasten (Stand vor erstem Test)
- stil.css: logische Ränder (margin-inline-start usw.) + Zusatzblock aus arbeit/koran-ar-bausteine/stil-arabisch.css angehängt
- index.html: Pille #knopf-sprache (data-act="sprache")
- app.js: Sure (arabVorbereiten, arabHTML Mushaf ۝, randHTML), Einstellungen (uth/mk/arUI), sprungBlatt, Suche (deute, kein 1,4-MB-Index bei arab. Eingabe),
  Fähnchen arabisch, Über (ar-box + Abschnitt „Arabischer Text und Orientierung“ + Lizenzen Uthmani/Metadaten/Amiri OFL), Klick: sprache/sprungblatt/sprung-tipp/reiter/vers-Kurzlink
## Nächster Schritt: bau.py laufen lassen, node werkzeug/test.cjs, dann werkzeug/test-arabisch.cjs schreiben + Fotos ansehen

## Erster Testlauf (werkzeug/test-arabisch.cjs neu, Fotos arbeit/koran-ar-bausteine/fotos/)
- test.cjs (Standard deutsch): Alles ok. test-arabisch.cjs: alles ok außer Testtext عَمَّ (Unicode-Reihenfolge) + Tippflächen .vn 36/.fa 40 px
- Korrigiert: .vn/.fa 44 px (Ränder ausgeglichen, Bild gleich), SVG im Ikon-Knopf ltr (war in RTL abgeschnitten),
  Ortszeile kürzer („آية ٢٥٥ · جزء ٣ · حزب ٥ · ص ٤٢“ / „V. 10 · Juzʾ 15 · Ḥizb 30 · S. 294“), Pille im Arabisch-Modus „DE“
## Nächster Schritt: bau.py + beide Tests erneut, Fotos ansehen, dann Bericht

## FERTIG (Fassung 1.2, SW koran-1.2-08635766)
- Glyphen ۝/ۚ aus Bedienungstext entfernt (Kästchen in Systemschrift); ۝ nur noch in Amiri-Spannen
- Prüfungen: node --check alle JS ok; test-orient 65/65; bau.py OK + Privatsphäre ✓; werkzeug/test.cjs Alles ok; werkzeug/test-arabisch.cjs Alles ok
  (428×926, 926×428, 760×1000, keine Konsolenfehler). Fotos: arbeit/koran-ar-bausteine/fotos2/ (selbst angesehen)
- Größen: app.js gz 20,6→33,2 KB, stil.css gz 9,4→11,3 KB; Arabisches (orient 3,9 KB, ar-meta 9,3 KB, Sure gz Ø3 KB, Schrift 46 KB) nur bei Bedarf
- Nächster Schritt: Bericht per SubagentHandback (Hauptsitzung veröffentlicht)
