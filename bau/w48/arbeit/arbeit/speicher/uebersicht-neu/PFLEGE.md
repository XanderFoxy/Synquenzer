# Übersicht „Alle Apps“ – Pflege

Die Seite ist eine einzige Datei (`index.html`) und lädt nichts nach außer den Versionsnummern der Apps.
Die Texte stehen in zwei Dateien daneben; `einbetten.py` prüft sie und kopiert sie in die Seite.

## So sieht die Seite aus (seit 29.11.2026)

- **Start = Home-Bildschirm:** farbige Kacheln (Symbol, Name, Versions-Plakette, „Neu“ wenn die App in der laufenden Woche
  Montag–Sonntag einen Eintrag in `verlauf.json` hat). Antippen öffnet die App.
- **Mehr zu einer App:** das **i** rechts oben auf der Kachel oder **lange drücken** → Blatt mit Öffnen-Knopf, Kurzlink-Adresse
  (Kopieren), `kurz`, Probier aus, In Arbeit, Brauche ich von dir, Werkzeug-Hinweis, Woche für Woche, Blättern zur nächsten App.
  Beim Synquenzer steht dort auch „Wo finde ich was im Synquenzer?“ (zugeklappt).
- **Oben:** „Neu“-Knopf (Zahl = Apps mit „Neu“) → Blatt „Was ist neu“ Woche für Woche; Hell/Dunkel; Suche (Enter öffnet den
  ersten Namens-Treffer); gelbe Zeile „Brauche ich von dir“ (nur wenn etwas aussteht) → Blatt mit allen Punkten;
  Chips Musik · Lernen · Alltag · Werkzeuge (antippen filtert, nochmal antippen zeigt alle).
- **Adressen:** `#app=ID`, `#neu`, `#woche=JJJJ-MM-TT` (bzw. `#woche=aelter`), `#brauche`, `#finden` öffnen das passende Blatt.
  Die Zurück-Geste schließt das Blatt.
- Farben der Kacheln rechnet die Seite aus `farbe` (Farbton) so dunkel, dass weiße Schrift gut lesbar bleibt.

| Datei | Was drin steht |
|---|---|
| `index.html` | Seite. In `APPS` je App (alles in **einer Zeile** mit `id`): Name, Link, Farbe, Symbol, **`gruppe`**, **`ver: '…'`** (bekannte Version), `quelle` (woher die Seite die Version frisch liest), optional `chip` (kurzer Name für die Kachel) und `extern: true` (eigene Seite – kleiner Pfeil am Symbol). |
| `apps.json` | Je App: `kurz`, `ausprobieren` (2–4 kurze Sätze), `in_arbeit`, `brauche` (nur echte offene Punkte). Dazu `werkzeuge` (z. B. Ton-Post) und `weg` (bewusst nicht gezeigt, mit Grund). |
| `verlauf.json` | Je App die Wochen **Montag bis Sonntag**, neueste zuerst: `von`, `bis`, `version` (Stand am Ende der Woche), `neu` (1–5 Punkte, Neuestes zuerst). |
| `einbetten.py` | Prüft beide Dateien (und `gruppe` in `APPS`) und schreibt sie in `<script id="daten">` in `index.html`. |

## Bei jeder neuen Fassung (Beispiel Synquenzer 4.83.0)

1. **Version wie bisher:** in `index.html` `ver: '4.82.0'` durch `ver: '4.83.0'` ersetzen (kommt genau einmal vor).
   Beispiel: `sed -i "s/ver: '4.82.0'/ver: '4.83.0'/" index.html`
2. **`verlauf.json`** → `apps.synq.wochen`:
   - Liegt die Fassung in der obersten Woche (gleicher Montag): Punkt **oben** in `neu` einfügen, `version` auf `4.83.0` setzen. Mehr als 5 Punkte: schwächsten streichen oder zusammenfassen.
   - Sonst eine neue Woche **ganz oben** anlegen: `{ "von": "2026-11-23", "bis": "2026-11-29", "version": "4.83.0", "neu": ["…"] }`.
     Damit bekommt die Kachel die Plakette „Neu“.
3. **`apps.json`** → App `synq`: `version` angleichen, `ausprobieren` neu schreiben (was er jetzt testen kann), `in_arbeit` und `brauche` nachziehen. Erledigtes aus `brauche` löschen – leere Liste = kein gelber Kasten.
4. In beiden Dateien `"stand"` auf das heutige Datum setzen.
5. `python3 einbetten.py` – ohne diesen Schritt zeigt die Seite die alten Texte. Hinweise (z. B. „ver ≠ verlauf“) lesen; bei FEHLER wird nichts geschrieben.
6. Veröffentlichen: `index.html`, `icon-180.png`, `apps.json`, `verlauf.json`. Nicht nötig: `_test/`, `fotos/`.

Andere Apps genauso, mit ihrer `id` (`mischpult`, `wall`, `mv`, `atem`, `foto`, `ticke`, `tiktok`, `c2`, `dmx`, `kb`; Werkzeug `tonpost`).

## Sonderfälle

- **Neue App:** eine Zeile in `APPS` (index.html, mit `gruppe: 'musik' | 'lernen' | 'alltag' | 'werkzeuge'`), ein Eintrag unter
  `haupt` (apps.json), ein Eintrag unter `apps` (verlauf.json), dann `einbetten.py`.
  Ohne `gruppe` steht die App unter „Weitere“ (einbetten.py meldet das als Hinweis).
  Beginnt ein Punkt der Woche mit „Neue App: …“, steht er in der neuesten Woche im Blatt oben unter „Neu – probier aus“.
- **Langer Name auf der Kachel:** in `chip` kürzer schreiben oder ein weiches Trennzeichen `­` setzen
  (z. B. `chip: 'Kaninchen­bau'` – unsichtbar, trennt nur, wenn es nicht passt).
- **Neue Gruppe:** in `GRUPPEN` (index.html) eine Zeile `schluessel: 'Name'` ergänzen; die Reihenfolge dort = Reihenfolge der Abschnitte und Chips.
- **Werkzeug nicht mehr gebraucht:** aus `werkzeuge` nach `weg` verschieben (mit Grund).
- **Die Namen der Wochen** („Dieses Wochenende“, „Voriges“, „Vorvoriges“, „Vor 3 Wochen“ …, „Älter“) rechnet die Seite selbst aus dem Datum. Die 5 neuesten Wochen haben einen Knopf, alles davor steht unter „Älter“.
- **Wege im Synquenzer** (im Blatt des Synquenzers, zugeklappt): `WEGE_ZEIGEN = false` in index.html blendet den Block aus.
- **Prüfen:** `nice -n 15 node _test/test.mjs [port] [ordner]` (Test liegt im Arbeitsordner, nicht im Repo; prüft standardmäßig diesen veröffentlichten Ordner, anderer Ordner über das 2. Argument oder `UEBERSICHT_ORT`; alle Erwartungen kommen aus den Daten der Seite selbst; startet einen eigenen kleinen Server, Standard-Port 8791):
  hochkant 428×926, quer 926×428, aufgeklappt 760×1000, hell/dunkel, Tippflächen ≥ 44 px, kein seitliches Scrollen,
  Namen/Plaketten und alle Texte mit „…“ ungekürzt (auch die Blättern-Knöpfe in jedem Blatt), kein Layout-Sprung, Blätter,
  Zurück-Geste, Suche, Chips, Kopieren, lange drücken mit Maus und Finger (Loslassen trifft nichts im Blatt), Wischen auf einer
  Kachel öffnet nichts, alte Adressen, Konsole.
  Fotos (Pixeldichte 2) landen im Arbeitsordner unter `fotos/` (oder `UEBERSICHT_FOTOS`), nie im geprüften Ordner.

## Regeln für die Texte

Sehr kurz, ohne Fachwörter, keine Markennamen, keine Namen, keine persönlichen Daten, keine Emojis.
Die Seite ist öffentlich. Eine Wortliste außerhalb dieses Ordners kann mitgeprüft werden:
`python3 einbetten.py --verboten /pfad/ausserhalb/liste.txt`

## Speicher-Code (Cloud-Speicher, seit 29.11.2026 im Bau)

- **Wolke oben** (vor Hell/Dunkel) → Blatt `#speicher`: Code erzeugen oder eingeben, Code groß mit „Kopieren“, „Alle Apps
  gesichert?“ (eine Anfrage `liste` an den Speicher), Abmelden auf diesem Gerät. Punkt an der Wolke: grün = alle gesichert,
  gelb = einige fehlen, lila = eingerichtet, aber noch keine App angeschlossen.
- **Zeile „Speicher einrichten“** erscheint nur ohne Code und nur, wenn mindestens eine App angeschlossen ist.
- **App anschließen:** in `APPS` beim Eintrag `sync: '<Name im Speicher>'` ergänzen (z. B. `sync: 'weltkueche'`). Nur dann
  hängen Kachel, Öffnen-Knopf und Enter in der Suche `#sync=CODE` an den Link. Erst setzen, wenn die App den Baustein
  `speicher.min.js` wirklich hat (sonst bliebe der Code in ihrer Adresszeile). „Kopieren“ gibt nie den Code mit.
- Der Code liegt im localStorage als `speicher-code` (derselbe Schlüssel wie im Baustein der Apps).
- Quelle des Bereichs: `arbeit/speicher/bau/` (sp-stil.css, sp-block.js, uebersicht_einbauen.py), Anleitung `arbeit/speicher/EINBAU.md`.
