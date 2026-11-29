# Mein Amt (push/amt, eine index.html 108 KB, ein Inline-Skript ab Z.825) – Notizen
Kein Service Worker, kein Manifest, kein CSP-Meta, kein IDB, keine Cookies.
- localStorage jc-<karten-id> '1'/'0' Erledigt-Haken, 6 Karten: lies/schreib Z.876-877, gesetzt Z.980 (change) -> zeichne(false)
- localStorage jc-s-<karte>-<nr> '1'/'0' Schritt-Haken: lsGet/lsSet Z.984-985, gelesen 997, geschrieben 1005 schritt()
- Suche #q nicht gespeichert. Start: zeichne(true) Z.1051; Tageswechsel pruefTag 1066.
- Belege (belege/*.png, *.pdf, ~10 MB) sind FESTE Dateien im Repo, keine Browserdaten -> ziehen mit dem Deploy um, NICHT in die Datenbank nötig.
  Achtung (nicht Speicher, aber Hinweis): Sie sind unter der Adresse öffentlich abrufbar (amtliche, persönliche Unterlagen).
- Schreibrate: nur auf Tipp; Größe < 2 KB gesamt.
Einhängen: lies/schreib + lsGet/lsSet = alle Schreibstellen -> ein Objekt {jc-…: 0/1} in die Cloud; Start: nach Z.1051 Cloud holen, Haken setzen, zeichne(false).
Zusammenführen: je Schlüssel neuester Zeitstempel (heute ohne Zeit gespeichert -> Zeitstempel ergänzen).
Aufwand: sehr klein.
