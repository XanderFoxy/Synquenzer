# Roma – Geschichte & Stadt

Statische Web-App (ohne Bibliotheken; nur die Karte lädt Leaflet 1.9.4 bei Bedarf von cdnjs, mit Prüfsumme):
römische Geschichte spielerisch lernen (Zeitstrahl, Personen, Quiz in 3 Stufen, Zeitreise, Karteikarten, Sterne/Ränge)
und Rom entdecken (67 Orte mit Liste/Karte, 3 Spaziergänge, Erleben, Geheimtipps, Praktisch).

## Veröffentlichen (nach /Synquenzer/rom/)
App-Dateien: `index.html`, `stil.css`, `app.js`, `sw.js`, `manifest.webmanifest`, `icon.svg`, `icon-180.png`,
`icon-192.png`, `icon-512.png`, `daten/app/geschichte.json`, `daten/app/orte.json`.
Nicht nötig: `daten/geschichte.json`, `daten/orte.json` (Rohdaten), `skripte/`, `werkzeug/`, `_pruefung/` (Prüfbilder).

## Ändern
1. Rohdaten in `daten/geschichte.json` / `daten/orte.json` bearbeiten (Orte-Generator: `werkzeug/`).
2. `python3 skripte/bau_app.py` – führt beide Dateien zusammen, prüft alle Ortskennungen, ergänzt Verknüpfungen
   Ereignis↔Ort, baut die Spaziergänge, schreibt `daten/app/` und trägt Version + Dateiliste in `sw.js` ein.
   Für eine neue Fassung `FASSUNG` im Skript hochzählen.
3. `node skripte/pruefung.js [leaflet-ordner]` – Prüflauf hochkant 428×926, quer 926×428, aufgeklappt 760×1000.
   Ohne Netz zu cdnjs den Ordner `package/dist` aus `npm pack leaflet@1.9.4` angeben, sonst wird nur die Ersatzliste geprüft.
4. Icons neu zeichnen: `node skripte/icons.js`.
5. `node skripte/knoepfe.js [leaflet-ordner]` – tippt jeden Knopf-/Link-Typ jeder Ansicht einmal an (hochkant, Touch,
   CPU 4× gedrosselt): meldet Knöpfe ohne Wirkung, lange Aufgaben > 50 ms, Layout-Sprünge, Konsolenfehler und
   interne Links ins Leere. Ergebnis in `_pruefung/knoepfe.json`.
6. `node skripte/gegenprobe.js [app-ordner]` – Gegenprobe: Doppeltipps (Quiz, Prüfen, Karten), Unterbrechung im Countdown,
   Neuladen mitten im Quiz/in der Zeitreise, Unterbrechung mitten im Ziehen, Ruckler beim Antworten (CPU 4×).

## Gespeichert (nur im Browser, Schlüssel `roma-v1`)
Quiz-Bestwerte, Zeitreise, Karteikarten („gewusst“), Merkliste, „gesehen“, Filter.
Nur für die Sitzung (`sessionStorage`, Schlüssel `roma-laufend`): die laufende Quiz-Runde bzw. Zeitreise-Runde. Wirft das
iPhone die Seite im Hintergrund weg (Mitteilung, App-Wechsel, Anruf), geht es danach bei derselben Frage mit demselben
Stand weiter bzw. mit denselben Karten in derselben Reihenfolge.

## Fassung 2 (Automatisch weiter, Logik-Prüfung)
Quiz: nach der Antwort läuft ein Countdown-Balken (richtig 1,2 s, falsch 2,5 s mit Erklärung), dann geht es von selbst
weiter; Antippen hält an, der Weiter-Knopf bleibt; Doppeltipp zählt nichts doppelt; im Hintergrund hält der Countdown an.
Zeitreise: nach dem Prüfen rutschen die Karten an ihren Platz, dann neue Runde (3 s / 6,5 s, Tippen hält an).
Karteikarten: Gewusst/Nochmal zeigt sofort die nächste Karte, Doppeltipp zählt einmal. Schon gewählter Filter zeichnet
die Liste nicht neu.
Gegenprüfung: Die Zeitreise-Runde übersteht einen Seiten-Wegwurf (gleiche Karten, gleiche Reihenfolge). Wird man mitten im
Ziehen unterbrochen (Anruf, App-Wechsel), wird die Karte abgelegt statt hängen zu bleiben.
