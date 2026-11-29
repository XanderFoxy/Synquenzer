# Mein Vorteil (push/mein-vorteil, sw CACHE mein-vorteil-15) – Notizen
Kein CSP-Meta. Helfer lies/merk je Datei (index.html:908-909, woche.js:78-79, filme.js:78-79, essen.js:40-41, spartricks.js:38-39, ausfluege.js:23-24).
Alle Schlüssel synchron localStorage, Präfix mein-vorteil- (+ alt: vorteile-weg, konz-alle). Kein IDB, keine Cookies.
## Nutzerdaten (unverzichtbar)
- mein-vorteil-krypto {v:2,coins:{c:{kaeufe:[{betrag,kurs|menge}],aktuell}}} index.html:2758, laden 2777, merken 2790 kryptoMerken; Import #krypto= 588-609 (im <head>, vor allem!)
- mein-vorteil-krypto-zone (zuletzt gemeldete Zone je Coin) 2759/2791
- mein-vorteil-krypto-thema (privates ntfy-Thema; NICHT in Klartext-Tabelle ohne Schutz) 2760, 3012, 3023; Import #ntfy= 612-621
- mein-vorteil-filme-besitz {v:1,roh:[<=3000 Titel],modus,nicht[<=500]} filme.js:588/628/635; Import #besitz= index.html:624-645 -> bis ~100-150 KB
- mein-vorteil-filme-besitz-neu {n} (Einmal-Meldung) filme.js:1362-1364
- mein-vorteil-filme-hab {v:1,ids:[<=3000]} abgeleitet aus Besitz (filme.js:760-771) -> neu berechenbar
- mein-vorteil-produkte {aus:[],eigene:[]} index.html:1170-1172, Schreibstellen 3389-3397
- mein-vorteil-woche-produkte {v:1,liste:[{w,sorte,seit}]} <=12  woche.js:297/301
- mein-vorteil-woche-gemerkt {v:1,liste,gesendet,offen} woche.js:312/318
- mein-vorteil-essen-gemerkt [ids] essen.js:662/800; -gemerkt-gesendet {zeit,offen} 670-677
- mein-vorteil-spartricks-gemerkt [ids] spartricks.js:276/385; -geburtstag "MM-TT" 426/387
- mein-vorteil-bewerbung {v:1,profil{hoerprobe,video,fotos,kontakt},texte{<=40}} index.html:2590-2599 (bewMerken) – Texte bis ~40×2 KB
- mein-vorteil-weg [<=300 ids] index.html:1753/3375/3379 (+ alt vorteile-weg)
- mein-vorteil-woche-standort {v,lat,lon,t} (~1 km gerundet, Standort = sensibel) woche.js:796/827
## Einstellungen (angenehm)
woche-stufe, woche-markt, woche-weitere, essen-chip, essen-filter, filme-chip, filme-filter, filme-auswahl, spartricks-chip,
ausfluege-filter, neben-filter, konz-alle, umzug, filme-wunsch/most/advent-gesehen (Signaturen, nur Meldungs-Logik)
## Zwischenspeicher (NICHT in die Cloud, neu holbar)
mein-vorteil-daten-{angebote,vorteile,konzerte} (je 25-80 KB, index.html:973-974/1007), -daten-filme (25-105 KB filme.js:1260),
-daten-filmkatalog/-daten-musik (filme.js:783-799), mein-vorteil-ausfluege, mein-vorteil-bands, mein-vorteil-kurs,
mein-vorteil-essen-kachel, -spartricks-kachel, -woche-merk-kachel (Auszüge für Start), -daten-spartricks (alt, wird gelöscht)
Cache API: mein-vorteil-15 (Schale), mv-woche, mv-essen, mv-spartricks (Datenstände), synq-app-1 (nur gelesen/repariert 3504-3515)
## Schreibrate: nur auf Tipp; Daten-Caches bei jedem Laden (alle 60 s Kurs: merk(KURS) 2835)
## Gefahren: localStorage geteilt mit Synquenzer auf github.io (5-MB-Grenze, ~0,3-0,8 MB Daten-Caches). Krypto/ntfy/Standort privat.
Zahlen per Link-Import im <head> -> Cloud-Sicherung nach dem Import auslösen. ntfy Merkliste schon „Cloud-ähnlich“ (Radar).
