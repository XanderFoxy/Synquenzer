# Gegenprüfung Rom + Weltküche (Logik 1–5)
Stand: Start 29.11. (Agent 3, Gegenprüfung)
Ausgang: Rom rom-2-c7fdce0e (FASSUNG 2), Weltküche weltkueche-6-10074cda (FASSUNG 6) – Bericht des Bauers siehe auto-weiter-alle-apps--bauen-rom-auto-weiter.md
Sicherungen vor Gegenprüfung: .sicherung/rom-vor-gegenpruefung/rom.tar, .sicherung/weltkueche-vor-gegenpruefung/weltkueche.tar
Achtung: in weltkueche/daten/neu und _bau_sued_gb_wiki arbeitet parallel ein Recherche-Agent – dort nichts anfassen.
## Nächster Schritt
Rom app.js Quiz/Zeitreise/Karten lesen, Fehlerfälle nachspielen.
- ERLEDIGT Rom Gegenprobe (gegen-rw/rom_gegen.js): Quiz ok (Doppeltipp, Weiter-Doppeltipp, hidden, Reload Antwort/Frage, Longtasks 4x keine).
  BEFUND+BEHOBEN Rom app.js: (a) Zeitreise-Runde ging bei Seiten-Wegwurf verloren -> jetzt in sessionStorage roma-laufend {art:'zr'}; (b) Ziehen ohne pointerup (Unterbrechung) ließ Karte hängen -> visibilitychange/lostpointercapture legt ab.
- Nächster Schritt: Rom bauen (FASSUNG bleibt 2? nein -> 3), pruefung.js; dann Weltküche.
- Rom gebaut rom-2-2599fb06, pruefung.js 185 ok (Alles ok).
- Weltküche Gegenprobe (gegen-rw/wk_gegen.js): BEFUND+BEHOBEN stil.css .zeilen grid minmax(0,1fr): Suchtreffer + Merkliste waren breiter als der Bildschirm (bis 536 px seitlich scrollbar, Pfeil/Entfernen-X außerhalb, auch alte Fassung) -> jetzt 0 in allen 3 Größen.
- Offen WK: Merkliste-X Doppeltipp-Sperre, Zurück nach Seiten-Wegwurf (verlauf in sessionStorage), Suche-Longtasks 4x 57-70 ms nachmessen.
