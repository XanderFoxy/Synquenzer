# Fortschritt: Weltküche Fassung 7 einbauen
Start: 2026-11-29
## Erledigt
- (noch nichts)
## Nächster Schritt
- Sicherung nach scratchpad/.sicherung/weltkueche-vor-7/, dann README/bau_app.py/app.js lesen
- [x] Sicherung: scratchpad/.sicherung/weltkueche-vor-7/weltkueche.tar (ohne _fotos_*, _bau_*, neu/_recherche-*)
- [x] Gelesen: README, bau_app.py, app.js (letzter Logik-Agent: Fassung 6 weltkueche-6-10074cda, Verlauf/Merkliste-Sperre/Suchstücke – erhalten!)
- [x] Alle 65 Korrekturen gelistet: werkzeug-wk7/korrekturen_alle.txt (Dubletten macht bau_app.py schon)
- Plan: bau_app.py bekommt Stufe "Ergänzungen" (liest daten/neu/*.json + werkzeug-wk7/korrekturen_fest.py für Fragment-Korrekturen); Rohdaten bleiben unverändert. IDs bleiben iso-slug(original) (Foto-Agent nutzt sie).
- [x] Baustein B1: skripte/ergaenzen.py (Korrekturen inkl. FEST-Tabelle, Nauru neu formuliert, weltberühmt, neue Gerichte, Referenz zuerst, Verweis MR→SN, SS→SD, TG→GH). bau_app.py: FASSUNG 7, ruft ergaenzen, DOPPELT_ERLAUBT {harisa, manti, gallo pinto}, Index-Felder r/w. Alte bau_app: werkzeug-wk7/bau_app.vor7.py
- [x] Erster Bau ok: 194 Länder, 788 Gerichte. ABER k-<kontinent>.json 100–770 KB -> Entscheidung: je Land eine Datei daten/app/l-<iso>.json (nächster Schritt), index 233 KB
- [x] Baustein B2: bau_app.py schreibt jetzt daten/app/index.json (103 KB, gz 34; ohne Kurztexte außer 3 Highlights 'hl'), daten/app/kurz.json (141 KB, gz 50; lädt nach dem Start), daten/app/l-<iso>.json (4–38 KB; {land:{name,warum,quelle,verweis}, g:{id:voll}}). Index-Felder: r=Referenz, w=weltberühmt, Land v=Verweis-Ziel-ID. sw.js: SCHALE + kurz.json, istDaten = l-*.json, alte k-*.json werden beim Aktivieren aus dem Datenspeicher gelöscht. Version weltkueche-7-…; alle alten IDs stabil (geprüft).
- Nächster Schritt: Baustein B3 app.js (Länderseite #/l/<iso>, Favoriten, weltberühmt-Filter+Plakette, ladeLand statt ladeKontinent, kurz.json lazy)
- [x] warum-Texte bereinigt (ergaenzen.warum_text: Arbeitsnotizen „jetzt ergänzt/vorhanden/App sollte“ raus, Verweise als Lesetext). Prüfliste werkzeug-wk7/warum_nachher.txt
- Nächster Schritt: Tests lesen (Kompatibilität), dann app.js/index.html/stil.css (B3–B5)
- Plan B3 (app.js) steht: Routen #/l/<iso>, #/favoriten (+Alias #/merkliste); Favoriten-Speicher wk.favoriten (+ Spiegel wk.merkliste für Tests/Zurückwechseln); Chip „Weltberühmt“ (S.welt) zeigt Gerichtkarten je Kontinent; Karten .gk mit Herz [data-fav]; kurz.json lazy (ladeKurz), Beinoten aus Anführungszeichen in der Suche (Punkte 5/4); Länderseite: l-held, „Das Gericht des Landes“ (refKarte), Verweis, details „Warum dieses Gericht?“ aus l-<iso>.json, „Mehr aus <Dativ>“.
- [x] B3a/B3b angewendet (werkzeug-wk7/patch_app_1.py, patch_app_2.py; app.js Fassung 6 gesichert: werkzeug-wk7/app.vor7.js)
- [x] B3c angewendet (patch_app_3.py): Länderseite, Gericht-Abzeichen, Zufall, Ereignisse, Fuß
- [x] B4 index.html (patch_html.py) + B5 stil.css (Block 'Fassung 7' angehängt; Sicherung werkzeug-wk7/stil.vor7.css, index.vor7.html). Nächster Schritt: erster Playwright-Blick, dann Tests anpassen
- [x] Erster Blick (werkzeug-wk7/blick.js, Bilder werkzeug-wk7/bilder/): Start, Land DE/MR, Gericht, weltberühmt, Suche dumplings, Favoriten – keine Konsolenfehler. Nächster Schritt: Tests anpassen (pruefung.js, pruefung_offline.js, pruefung_logik.js)
- [x] B6 Tests angepasst (werkzeug-wk7/patch_tests.py; alte Tests werkzeug-wk7/pruefung*.vor7.js). Nächster Schritt: Testläufe, Ausgaben in werkzeug-wk7/lauf-*.txt
- [x] Tests grün: pruefung.js 162 ok (3 Größen), pruefung_logik.js 22 ok, pruefung_offline.js 94 ok. Ausgaben werkzeug-wk7/lauf-*.txt. Nächster Schritt: Bilder quer/aufgeklappt ansehen, README, gegenprobe.js optional
- [x] gegenprobe.js: Erwartung #/favoriten ergänzt; Longtasks alt/neu gleich (0 unter 4x Drossel, einmal 61 ms = Schwankung)
- [x] Symbole: 31 neue Gerichte fielen auf 'eintopf' zurück + ~50 offensichtlich falsche (Pfannkuchen=süß, Croissant=Blatt …) -> SYMBOL_FEST.update in bau_app.py; Version jetzt weltkueche-7-4b36c381. Nächster Schritt: README, Schlussläufe
- [x] README Fassung 7; Länderkarte bei Verweis-Ländern zeigt Landesnamen des Gerichts (index 'rn')
- [x] Dunkel-Bilder ok; Zufall-Karte Plakette auf eigener Zeile. Schlussbau 194 Länder, 788 Gerichte, Version weltkueche-7-d2af9ba6. Nächster Schritt: Schlussläufe aller Tests
- [x] Schlussläufe: pruefung 162 ok, logik 22 ok, offline 94 ok, gegenprobe siehe werkzeug-wk7/lauf-gegenprobe.txt. Version weltkueche-7-d2af9ba6. Nächster Schritt: Bericht
- [x] B3d Suche schneller (patch_app_4.py: Land-Index statt localeCompare, Restzeilen lazy, Untertitel-Cache). Messung werkzeug-wk7/mess_suche.js: alt6 vs neu gleichauf (Rauschen ~50–57 ms bei 4x Drossel, Rechner Last 3). Version weltkueche-7-85f39d02. Nächster Schritt: Schlussläufe erneut
- [x] FERTIG: alle Läufe grün (pruefung 162, logik 22, offline 94, gegenprobe 16). Version weltkueche-7-85f39d02. alt6-Auszug gelöscht (Sicherung bleibt in .sicherung/weltkueche-vor-7/). Offen: knoepfe.js nicht gelaufen. Bericht geschrieben.
