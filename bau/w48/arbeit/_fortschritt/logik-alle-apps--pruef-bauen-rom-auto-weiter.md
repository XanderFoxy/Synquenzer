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
