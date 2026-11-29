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
## Nächster Schritt
- kern.js: katalog-Block bauen (Baustein-Datei F/_baustein-katalog.js), dann einsetzen
