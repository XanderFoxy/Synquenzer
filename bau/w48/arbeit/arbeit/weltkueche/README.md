# Weltküche – ein Gericht aus jedem Land

Statische Web-App ohne Bibliotheken: von jedem Land (UN-Mitglieder plus Taiwan, 194 Länder, 788 Gerichte)
das Gericht des Landes und dazu, was man dort sonst gern isst (große Küchen bis zu 10 Gerichte). Woher es kommt, wer es berühmt machte, das Ur-Rezept, was heute
daraus wurde, Echt vs. Abwandlung, Zutaten mit Portionsrechner, Schritte zum Abhaken, Kochmodus (Bildschirm
bleibt an, wenn der Browser es erlaubt; Timer aus dem Schritt-Text), Quellen-Links, Favoriten, Filter „weltberühmt“.

## Veröffentlichen (nach /Synquenzer/weltkueche/)
App-Dateien: `index.html`, `stil.css`, `app.js`, `sw.js`, `manifest.webmanifest`, `icon.svg`, `icon-180.png`,
`icon-192.png`, `icon-512.png`, `daten/app/*.json`.
Nicht nötig: `daten/*.json` (Rohrecherche je Region), `daten/neu/` (Ergänzungs-Recherche Fassung 7), `daten/fotos/`,
`skripte/`, `_bau_*/`, `_fotos_*/` (Bauskripte der Recherche), `werkzeug-wk7/` (Bau-Bausteine), `_pruefung/` (Prüfbilder).

## Laden
Start lädt nur `daten/app/index.json` (~103 KB, gepackt ~34 KB: Länder, Gerichtnamen, Symbol, Zeit, Schwierigkeit,
Kennzeichen r = Gericht des Landes, w = weltberühmt, v = Verweis aufs Nachbarland). Gleich danach (im Leerlauf oder beim
Antippen der Suche) kommen die Kurztexte `daten/app/kurz.json` (~141 KB, gepackt ~50 KB) – damit findet die Suche auch
Namens-Beinoten („Dumplings“, „Swedish meatballs“). Die Rezepte kommen je Land (`daten/app/l-<iso>.json`, 4–38 KB, mit
„Warum dieses Gericht?“ und Quellen) erst beim Öffnen des Landes oder Gerichts – schon beim Antippen vorgeholt.
Bis Fassung 6 waren es Kontinent-Dateien bis 770 KB; der Service Worker löscht sie beim Update aus dem Speicher.
Der Service Worker speichert die App-Schale (mit index.json und kurz.json) beim Installieren und jede geöffnete
Länder-Datei für offline; wer ein Gericht zu den Favoriten legt, lädt dessen Land gleich mit.

## Ändern
1. Recherche in `daten/*.json` bearbeiten (eine Datei je Region; `daten/nachtrag_gb_ie.json` kommt aus
   `skripte/nachtrag_gb_ie.py`).
   Ergänzungen ab Fassung 7 stehen in `daten/neu/*.json` (je Recherche-Region: Referenzgericht mit Begründung,
   neue Gerichte, Korrekturen, weltberühmt mit Grund). `skripte/ergaenzen.py` wendet sie beim Bauen an; Korrekturen,
   die nur als Bruchstück („…“) geliefert wurden, sind dort in `FEST` ausformuliert, Nauru neu (`NAURU`), und die
   Begründungstexte werden von Arbeitsnotizen („jetzt ergänzt“, „vorhanden“) befreit (`warum_text`).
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

## Fassung 7 (Ausbau)
Daten: 492 neue Gerichte aus sieben Recherche-Dateien (`daten/neu/`), 53 Korrekturen angewendet (12 bewusst nicht:
9 Dubletten vereint `bau_app.py` schon, 3 standen in der vereinten Fassung schon so), 107 Gerichte „weltberühmt“ mit
Begründung. Jedes Land hat ein Referenzgericht (`referenz: true`, steht in der Liste zuerst); Mauretanien, Südsudan und
Togo verweisen auf das Rezept beim Nachbarland (Senegal, Sudan, Ghana). Beispiele: Deutschland 10 Gerichte (Bratwurst mit
Sauerkraut), Tschechien 8 (u. a. Svíčková, Szegediner Gulasch), Spanien „Baskischer Käsekuchen (San Sebastián Cheesecake)“.
Alle alten Gericht-Adressen (`#/g/<id>`) bleiben gleich.
Oberfläche: Länderkarten führen zur neuen Länderseite (`#/l/<iso>`): oben groß „Das Gericht des Landes“ mit
„Warum dieses Gericht?“ (Begründung + Quellen, eingeklappt), darunter „Mehr aus <Land>“ als Karten. Plakette
„weltberühmt“ (gezeichnet). Merkliste heißt jetzt „Favoriten“ (Herz oben rechts, auf der Startseite mit Wort; Herz auf
jeder Gerichtkarte, in Suchtreffern, Highlights und beim Zufall; Ansicht „Meine Favoriten“ unter `#/favoriten`, die alte
Adresse `#/merkliste` geht weiter). Gespeichert unter `wk.favoriten`; die alte `wk.merkliste` wird übernommen und
weiter mitgeschrieben. Startseite: Filter „Weltberühmt“ (zeigt die Gerichte selbst, nach Kontinent; wirkt auch auf
Suche und Zufall). Gericht-Seite: Reiter beginnen mit der Länderseite; Abzeichen „Das Gericht des Landes“ / „Auch typisch“.
Symbole der neuen Gerichte von Hand nachgesehen (`SYMBOL_FEST.update` in `bau_app.py`).
Prüfskripte angepasst (Länderseite, Daten je Land, Favoriten, weltberühmt, Beinoten-Suche, Zurück zur Länderseite an
derselben Stelle).


Prüfrunde Fassung 7 (30 Stichproben quer über alle Kontinente, `werkzeug-wk7/pruef7/`): Referenzgerichte, Originalnamen,
„weltberühmt“ und Rezeptmengen plausibel. Behoben: Gerichte mit Originalnamen nur in äthiopischer Schrift bekamen leere
Adressen („et-“, „et--3“, „er-“) – `bau_app.py` nimmt jetzt die Umschrift in der Klammer (`et-injera`, `et-yemisir-wat`,
`er-hilbet` …; alle Adressen bis Fassung 6 unverändert). Tschad: Arbeitsnotiz „(siehe vorhanden)“ aus dem Text entfernt.