# Weltküche (push/weltkueche, FASSUNG 5, sw VERSION weltkueche-5-78f15d17 von skripte/bau_app.py) – Notizen
Ein Helfer sp (app.js:15-20), Präfix wk., alles localStorage, kein CSP-Meta, kein IDB, keine Cookies, kein Export.
- wk.filter (Kontinent-Chip) app.js:25 lesen, 188 setzeFilter schreiben – Bequemlichkeit
- wk.merkliste [Gericht-ids] app.js:25 lesen, 205 merkUmschalten, 689 (weg aus Liste) – UNVERZICHTBAR, < 2 KB
- wk.portionen.<id> Zahl app.js:380 lesen, 399 portionenAendern – angenehm, je < 10 B
- wk.schritte.<id> [bool] app.js:382 lesen, 426 schrittSetzen, 684 zurücksetzen – Koch-Fortschritt, angenehm
- zutatHaken nur im Arbeitsspeicher
Cache API: weltkueche-5-* (Schale), weltkueche-daten (Kontinent-JSON) – keine Nutzerdaten.
Start: los() app.js:748 (await ladeIndex 753). Schreibrate: nur auf Tipp. Mehrere Tabs: letzter gewinnt (Merkliste = Menge -> Vereinigung + Löschliste).
Einhängen: sp.schreiben/sp.weg = einzige Schreibstelle (app.js:17-19) -> Cloud-Spiegel dort; Start: S.merk in Zeile 25 sofort lokal, Cloud nach los() nachladen und merkZahl()/zeigeStartInhalt() neu.
Aufwand: sehr klein.
