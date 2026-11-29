# Fortschritt: Gral Bücher – Sachbuch-Bestseller deutsch
Ziel: arbeit/gral/daten/buecher-sachbuch-bestseller.json (Format wie buecher-natur-technik.json: bereich, stand, hinweise, kategorien[...])
Bausteine: arbeit/gral/daten/_sachbuch-bausteine/ (je Kategorie eine .py/.json, am Ende zusammenbauen)

## Stand
- [x] Format der Nachbardateien gelesen (Felder: gral, preis_leistung, geheimtipp, alternativen, fuer_wen, lesezeit_ca_h, gemeinfrei, kostenlos_lesen_url, worauf_achten, vermeiden, quellen, sicherheit, neu_pruefen; bild in gral)
- Überschneidung vermeiden: schon vergeben in anderen Dateien: Sofies Welt, Kahneman, Harari, SPQR, Hawking, Sagan, Bryson, Sacks, Carson, Singh, Darwin
- Plan Kategorien (≈18): weltgeschichte-kurz (Gombrich), allgemeinbildung (Schwanitz), philosophie-einstieg (Precht / PL Nagel Reclam / GT Weischedel), koerper-gesundheit (Enders), psychologie-alltag (Stahl / GT Riemann), lebenssinn (Frankl), kommunikation (Schulz von Thun / GT Watzlawick), kinder-erziehung (Largo), natur (Wohlleben / GT Wulf / Humboldt frei), universum (?), gehirn (?), sprache-humor (Sick / Twain frei / GT Deutscher), reise (Kerkeling / GT Büscher / Goethe Ital. Reise frei), zeitgeschichte-ns (Haffner / Klemperer LTI), gesellschaft (Beck Risikogesellschaft / Mau / Reckwitz), wissenschaft-denken (Nguyen-Kim / GT Gigerenzer), zahlen-mathe (Enzensberger), wirtschaft-geld (?), rom (SPQR? + Mommsen frei)
- [ ] Recherche Belege (WebSearch)
- [ ] Bausteine schreiben
- [ ] Zusammenbau + python3-Prüfung
- [x] Recherche: WebSearch-Budget war schon erschöpft -> Belege per WebFetch nur von *.wikipedia.org (andere Hosts blockiert). Alle Belege in arbeit/gral/daten/_sachbuch-bausteine/belege.md
- Rom gestrichen (in buecher-geist-gesellschaft komplett), dafür tiere-verhalten (Lorenz). PL/GT gegenüber Nachbardateien variiert.
- Nächster Schritt: Bilder (Datei-Seiten auf de.wikipedia prüfen), dann Bausteine k01..k19 schreiben (je Kategorie JSON in _sachbuch-bausteine/)
- [x] Bilder geprüft (8 Stück, belege.md). [x] teil1.py fertig (6 Kategorien: weltgeschichte-kurz, allgemeinbildung, philosophie-einstieg, koerper-gesundheit, psychologie-alltag, lebenssinn-krise). Hilfe: _hilfe.py
- Nächster Schritt: teil2.py (kommunikation, kinder-erziehung, natur-wald, universum, gehirn, sprache-humor), dann teil3.py (reise-pilgern, zeitgeschichte-ns, gesellschaft, wissenschaft-denken, zahlen-mathe, geld-anlegen, tiere-verhalten), dann bauen.py
- [x] teil2.py fertig (kommunikation, kinder-erziehung, natur-wald, universum, gehirn-gedaechtnis, sprache-humor)
- Nächster Schritt: teil3.py (reise-pilgern, zeitgeschichte-ns, gesellschaft, wissenschaft-denken, zahlen-mathe, geld-anlegen, tiere-verhalten), dann bauen.py
- [x] teil3.py fertig (reise-pilgern, zeitgeschichte-ns, gesellschaft, wissenschaft-denken, zahlen-mathe, geld-anlegen, tiere-verhalten); unsichere Angaben entschärft
- Nächster Schritt: bauen.py (bereich, stand, hinweise, kategorien) -> ../buecher-sachbuch-bestseller.json, python3-Prüfung
- [x] FERTIG: arbeit/gral/daten/buecher-sachbuch-bestseller.json (19 Kategorien, 8 Bilder, ~122 KB), mit python3 geprüft (pruefen.py: OK)
- Bausteine verschoben nach _fortschritt/gral-sachbuch-bausteine/ (teil1-3.py, _hilfe.py, bauen.py, pruefen.py, belege.md), damit in daten/ nur die eine Datei liegt
- Nächster Schritt: nur noch Bericht (Handback)
