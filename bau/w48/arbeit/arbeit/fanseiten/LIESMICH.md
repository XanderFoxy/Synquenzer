# Fanseiten-Baukasten

Eine gemeinsame Grundlage für Fan-Lexika (Garfield, ALF, Serien der 80er – und später weitere).

## Neue Fanseite in 3 Schritten
1. `daten/<thema>.json` im Normformat `fanseite-1` anlegen (Aufbau siehe `bau-werkzeug/fs_hilfe.py`, Beispiel: `normiert/garfield.json`).
   Alternativ Rohdaten + `bau-werkzeug/adapter_<thema>.py` (so wie bei Garfield, ALF, 80er).
2. `themen/<thema>.json` (Farben, Kachelfarben, Schriften, Suchvorschläge, „Über diese Seite“) und in `themen/zeichne.py`
   ein eigenes Motiv für Bühne und App-Icon ergänzen (`python3 -I themen/zeichne.py`). Keine Figuren nachzeichnen.
3. `python3 -I bau-werkzeug/baue.py .` – baut alle Ordner neu (index.html, stil.css, app.js, sw.js, manifest, Icons, daten/).

## Bausteine (Blocktypen)
text (ton: frage/hinweis/unsicher) · fakten (stil: ausweis/mag) · karten (filter: plakette/chips) · zeitleiste · schritte ·
punkte (stil: haken/rang) · links · balken · tabelle · bilder · quellen · serien (80er-Filter) ·
liste (viele kurze Einträge mit eigener Suche und Filtern, z. B. 188 Serientitel) · programm (Sendeplan-Raster: Zeitraum → Uhrzeit/Was) ·
motiv (eigene SVG-Zeichnung mit Bildunterschrift). Karten können `details` (Liste k/v im Aufklapp-Teil) und `knopf` (Text des Aufklapp-Knopfs) haben;
Links, die mit `#/` beginnen, bleiben in der Seite.

## Thema: eigene Dateien
`"dateien": {"schrift/x.woff2": "<thema>-x.woff2"}` kopiert Dateien aus `themen/` in den Ordner (z. B. freie Schrift + Lizenz),
`"vorladen": ["schrift/x.woff2"]` lädt die Schrift früh vor. Adapter dürfen mit `auslassen(pfad, text)` bewusst Bau-Notizen
(interne Hinweise, Markennamen) von der Prüfung „nichts ausgelassen“ ausnehmen – nur mit Begründung im Adapter.

## Prüfen
`python3 -m http.server 8765` im Fanseiten-Ordner, dann `node bau-werkzeug/pruefe.js http://127.0.0.1:8765/ prueffotos`
(3 Formate: 428×926, 926×428, 760×1000; Kacheln, Suche, Merken, Filter, Links, Offline).

## Fotos
Nur frei lizenzierte Commons-Fotos mit Urheber/Lizenz. Sie werden zur Laufzeit von Wikimedia geladen.
Lokal ablegen (dann auch offline): `python3 -I bau-werkzeug/hole_bilder.py .` und danach neu bauen.

## Fassung
Der Bau setzt in `sw.js` und `index.html` automatisch eine neue Fassung (Prüfsumme über alle Dateien) – so kommt jedes Update auf dem iPhone an.

## „Wusstest du?“ (seit 29.11.2026)
`S.wusst(text, ziel, titel=…)` – jede Karte braucht eine Überschrift (Thema oder Frage). Beim Bau ergänzt
`fs_hilfe.wusstest_aufbereiten()` fehlende Titel aus dem Ziel-Eintrag, nimmt ganze Sätze (kein Schnitt nach „27.“ oder „Bros.“),
setzt Bereich, Jahr und bis zu 2 Quellen dazu. Ohne Titel im Eintrag gibt es einen Ersatztitel und eine Warnung im Bau.
Karten können `ersatz: {k: Kürzel, t: Hinweis}` haben (gezeichneter Platzhalter, wenn es kein freies Foto gibt);
Themen können eigene Symbole mitbringen (`"symbole": {name: SVG-Pfade}` in themen/<thema>.json).

## Strips & Bilder (seit 29.11.)
- Blocktyp `strip`: Strip-Kalender (Strip von heute / Zufall / Wunschtag / der allererste) – öffnet nur Links ins offizielle Archiv (`basis` + JJJJ/MM/TT, `start` = erster Tag), zeigt nichts Geschütztes. Mit `S.d['strip']` im Adapter erscheint dieselbe Karte kompakt auf der Startseite (optional `bild`, `mehr`).
- Blocktyp `streifen`: Blätterer für gemeinfreie Commons-Strips, `folge` = [[datum, 'J'|'G', 'a/ab', breite, höhe], …]; lädt immer nur ein Bild.
- Bilder: `form` ('streifen' | 'panel' = nie beschneiden), `wort` ('Zeichnung' statt 'Foto'), `gross` (Antippen öffnet Original).
- Adressen: `fs_hilfe.commons_bild` nimmt zuerst die Vorschau-Adresse, die die Wikipedia-API meldet (seit 2026 thumb.wikimedia.org), dann den klassischen upload-Pfad, dann das Original (≤1700 px). Liefert 5 Werte.

## Kauf-Knopf „Im Store kaufen“ (seit 29.11.2026)
`kern/kaufen.js` ist eigenständig (kein Bezug auf kern.js) und wird beim Bau vor kern.js in `app.js` gelegt – eine Datei, eine Anfrage.
Beim Aufklappen eines Katalog-Eintrags mit `lk` ⊃ `k` sucht der Knopf den Titel über die öffentliche Such-Schnittstelle des Stores
(`itunes.apple.com/search`, `country=de&media=music&entity=song|album&limit=10`, JSONP über `callback`, Zeitlimit 6 s), wählt die passende
Fassung (Interpret + Titel normalisiert; Single oder das Album aus den Daten vor Sammlungen; Erscheinungsjahr bevorzugt; Karaoke/Live/Remix
nach hinten) und setzt die Kaufseite mit `app=itunes` (öffnet auf dem iPhone die Store-App statt der Musik-App). Ergebnis je Lied 30 Tage
im Gerät (localStorage `fs-kauf1:*`, „nichts gefunden“ nur 1 Tag). Ohne Treffer oder offline: ehrlicher Hinweis + Suchlink.
Andere Seiten (z. B. Hit-Archiv): `kaufen.js` einbinden, `FsKaufen.knopfHtml({t, i, s, al, j, album}, symbolSvg)` ausgeben,
nach dem Einfügen `FsKaufen.vorbereiten(container)` und im Klick-Handler bei `data-act="kauf"` `FsKaufen.klick(a, event)` aufrufen.
Test mit nachgebildeter Store-Antwort: `node pruefung/test-kauf.js http://127.0.0.1:8765/ <bildordner>`.
`baue.py` → `KEINE_GESCHWISTER`: Seitenpaare, die sich bewusst nicht gegenseitig verlinken (Bohlen ↔ Alphaville).
