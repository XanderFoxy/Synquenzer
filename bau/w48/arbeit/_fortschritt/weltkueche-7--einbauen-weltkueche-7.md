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
