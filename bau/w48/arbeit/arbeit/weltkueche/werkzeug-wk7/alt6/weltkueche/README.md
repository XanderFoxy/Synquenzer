# Weltküche – ein Gericht aus jedem Land

Statische Web-App ohne Bibliotheken: von jedem Land (UN-Mitglieder plus Taiwan, 194 Länder, 296 Gerichte)
das typische Nationalgericht, oft ein zweites. Woher es kommt, wer es berühmt machte, das Ur-Rezept, was heute
daraus wurde, Echt vs. Abwandlung, Zutaten mit Portionsrechner, Schritte zum Abhaken, Kochmodus (Bildschirm
bleibt an, wenn der Browser es erlaubt; Timer aus dem Schritt-Text), Quellen-Links, Merkliste.

## Veröffentlichen (nach /Synquenzer/weltkueche/)
App-Dateien: `index.html`, `stil.css`, `app.js`, `sw.js`, `manifest.webmanifest`, `icon.svg`, `icon-180.png`,
`icon-192.png`, `icon-512.png`, `daten/app/*.json`.
Nicht nötig: `daten/*.json` (Rohrecherche je Region), `skripte/`, `_bau_*/` (Bauskripte der Recherche),
`_pruefung/` (Prüfbilder).

## Laden
Start lädt nur `daten/app/index.json` (~83 KB, gepackt ~25 KB). Die ganzen Gerichte kommen je Kontinent
(`daten/app/k-<kontinent>.json`) erst beim Öffnen eines Gerichts – schon beim Antippen der Karte vorgeholt.
Der Service Worker speichert die App-Schale beim Installieren und jede geöffnete Kontinent-Datei für offline.

## Ändern
1. Recherche in `daten/*.json` bearbeiten (eine Datei je Region; `daten/nachtrag_gb_ie.json` kommt aus
   `skripte/nachtrag_gb_ie.py`).
2. `python3 skripte/bau_app.py` – führt alles zusammen (Länder, die in zwei Dateien standen, werden vereint:
   die ausführlichere Fassung je Gericht, Quellen ergänzt), ordnet jedem Gericht ein gezeichnetes Symbol zu,
   prüft Pflichtfelder/Dubletten/https, schreibt `daten/app/` und trägt Version + Dateilisten in `sw.js` ein.
   Neue Fassung: `FASSUNG` im Skript hochzählen. `--liste` zeigt die Symbol-Zuordnung.
3. `node skripte/pruefung.js` – Prüflauf hochkant/quer/aufgeklappt.
   `node skripte/pruefung_offline.js` – Gegenprüfung: Suche (Akzente, Umlaute, HTML), Filter + Suche,
   Kochmodus (Tasten, Wischen, Timer, Direktlink, bis zum Ende), Tippflächen ≥ 44 px, offline mit Service Worker.
   `node skripte/pruefung_logik.js` – Unterbrechungen und Abläufe: Zurück-Weg, Scroll-Stelle, Doppeltipp im Kochmodus,
   Bildschirm wach nach App-Wechsel, Timer im Hintergrund / nach Neuladen, Ton nach Anruf, Haken nach Neuladen.
   `node skripte/knoepfe.js` – tippt jeden Knopf-Typ einmal an (CPU 4× gedrosselt): ohne Wirkung, > 50 ms, Links ins Leere.
   `node skripte/gegenprobe.js [app-ordner]` – Gegenprobe: Doppeltipp auf „Entfernen“ in der Merkliste, kein seitliches
   Scrollen in Suche/Merkliste, Zurück nach Seiten-Wegwurf, Kochmodus nach Neuladen schließen, Ruckler (> 50 ms) bei
   Filter/Suche/Gericht/Zufall unter 4× gedrosselter CPU. Die Ruckler-Werte schwanken, wenn der Rechner ausgelastet ist.
4. App-Symbol neu zeichnen: `node skripte/icons.js`

## Fassung 2 (Gegenprüfung)
Fakten berichtigt: Koshari ist seit 2025 UNESCO-Kulturerbe (stand als „vorgeschlagen“); Confit byaldi geht auf
Michel Guérard (1976) zurück, Keller hat es für den Film angepasst; Koch der Chili-Krabbe heißt Hooi Kok Wai;
Cajsa Wargs Kochbuch ist von 1755; beim Wiener Schnitzel die nicht nachprüfbare 1893-Lexikon-Angabe ersetzt.
Tippflächen Sprungmarken und Wach-Anzeige 40 → 44 px, Lösch-Knopf der Suche mit größerer Tippfläche.

## Fassung 6 (Logik-Prüfung)
„Zurück“ führt dorthin, wo man herkam (z. B. zur Merkliste), nicht immer zum Start. Der Timer steht im Gerätespeicher:
er zählt weiter, wenn das iPhone die Seite im Hintergrund wegwirft, und klingelt beim Zurückkommen; der Ton wird nach
Anruf/App-Wechsel wieder eingeschaltet. Kochmodus: Doppeltipp auf Weiter überspringt keinen Schritt mehr; Bildschirm-wach
wird nach der Rückkehr genau einmal neu angefordert. Abgehakte Zutaten bleiben gespeichert („Alle Haken entfernen“
löscht beide). Ein schon gewählter Kontinent-Filter zeichnet die Liste nicht neu.
Gegenprüfung (noch Fassung 6): Suchtreffer und Merkliste waren breiter als der Bildschirm (Pfeil und „Entfernen“ lagen
außerhalb, die Seite ließ sich seitlich schieben) – jetzt werden lange Untertitel gekürzt. Doppeltipp auf „Entfernen“
nimmt nur ein Gericht. Der Zurück-Weg wird für die Sitzung gemerkt (`sessionStorage`, Schlüssel `wk.verlauf`), so führt
„Zurück“ auch nach einem Seiten-Wegwurf zur Merkliste. Suchtreffer erscheinen in Stücken (erst 24, dann der Rest), damit
das Tippen nicht stockt.
