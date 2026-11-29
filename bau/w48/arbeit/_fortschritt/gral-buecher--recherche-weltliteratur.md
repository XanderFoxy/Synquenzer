# Fortschritt: gral-buecher Recherche Weltliteratur
- Ziel: arbeit/gral/daten/buecher-weltliteratur.json (nur diese Datei)
- [x] Format angesehen (musik-hardware/kueche: bereich, stand, hinweise[], kategorien[...])
- [x] Recherche fast fertig: alle Belege in arbeit/gral/notizen/weltlit/funde.md (Kanonlisten, Ausgaben, gemeinfreie URLs)
- Netz: curl/WebFetch gesperrt -> nur WebSearch; Bilder (Commons) nicht prüfbar -> weglassen
- 17 Kategorien: epos-antike(Odyssee/Gilgamesch), mittelalter(Dante/Njáls saga), drama(Hamlet/Calderón), lyrik(Baudelaire/Enzensberger Museum), roman-anfaenge(Don Quijote/Tristram Shandy), roman-19jh(Bovary/Middlemarch), russisch(Anna Karenina/Oblomow), moderne(Ulysses/Svevo), lateinamerika(HJE/Pedro Páramo), china(Rote Kammer/Lu Xun), japan(Genji/Kopfkissenbuch), indien(Mahabharata/Shakuntala), afrika(Achebe/Mariama Bâ), arabisch(1001 Nacht/Tayeb Salih), sf-dystopie(1984/Samjatin Wir), fantasy(HdR/Erdsee), kinderbuch(Kleiner Prinz/Mumins)
- [x] notizen/weltlit/hilfe.py (links(), q(), Kanon-Quellen) + bau_teil1.py (Kat 1-6, lädt OK)
- [x] bau_teil2.py (Kat 7-12) fertig, lädt OK; Bokklubben-Behauptungen auf geprüfte Titel korrigiert (siehe funde.md)
- Nächster Schritt: bau_teil3.py (afrika, arabisch, sf-dystopie, fantasy, kinderbuch), dann bau.py -> JSON + python3-Prüfung: notizen/weltlit/bau_teil1.py (Kat 1-6), bau_teil2.py (7-12), bau_teil3.py (13-17), bau.py fügt zusammen -> daten/buecher-weltliteratur.json

- [x] bau_teil3.py + bau.py fertig; JSON geschrieben und mit python3 geprüft: arbeit/gral/daten/buecher-weltliteratur.json (17 Kategorien, ~130 KB, Pflichtfeld-/URL-/Wortprüfung OK)
- ERLEDIGT. Offen: Links einmal anklicken (Gutenberg-Seiten waren gesperrt), Preise mit neu_pruefen, Bilder fehlen (Commons gesperrt)
