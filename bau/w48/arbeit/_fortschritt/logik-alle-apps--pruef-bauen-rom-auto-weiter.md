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
- BEHOBEN WK app.js: Merkliste-Entfernen Doppeltipp-Sperre 400 ms (vorher 2 Gerichte weg); Verlauf in sessionStorage wk.verlauf (Zurück nach Seiten-Wegwurf = Merkliste); Kochmodus nach Neuladen schließen -> history.back wenn Gericht davor (kein toter Zurück-Tipp); Suchtreffer in Stücken zu 24 (Longtasks 4x vorher 50-80 ms, jetzt meist keine, max 54 unter Last).
- WK gebaut weltkueche-6-3cf23bd7 (Daten unverändert). Nächster Schritt: pruefung.js, pruefung_offline.js, pruefung_logik.js; README ergänzen.
- WK Suiten nach allen Änderungen: pruefung 114 ok (Alles grün), offline 88 ok, logik 21 ok. Gegenprobe skripte/gegenprobe.js in beiden Apps (neu), Gegenprobe gegen alte Fassung zeigt die Fehler (Rom 2, WK 4).
- Rom: alle 279 Routen x 3 Größen ohne seitliches Scrollen, keine Seitenfehler.
- READMEs ergänzt. SCHLUSS: Rom rom-2-2599fb06, Weltküche weltkueche-6-3cf23bd7. AUFGABE FERTIG, Rückgabe geschrieben.
