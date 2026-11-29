# Fortschritt: Gral Horror + Ab18
Stand: Analyse erledigt
Erkenntnisse:
- bau_app.py liest alle daten/*.json per glob; gleicher "bereich"-Name => Kategorien werden in diesen Bereich zusammengeführt.
  Plan: filme-horror.json mit bereich "Filme, Serien und Dokus" => Horror-Kategorien landen als normales Genre im Filmbereich (ids horror-*).
- Format Kategorie: id,name,warum_wichtig,gral,preis_leistung,geheimtipp,alternativen,worauf_achten,vermeiden,quellen(titel,url,art),sicherheit,neu_pruefen
  Produkt: produkt,hersteller("Regie: ..."),jahr,laenge,preis_ca_eur,preis_hinweis,warum,einzigartig{was_nur_er_kann,gegenueber,beleg},horrorfrei,inhalt_hinweis,wo_sehen_de,links[{shop,url}],fsk,worauf_die_leute_schwoeren
- Ab18: Build verwirft Bilder in ab18 ohnehin (if not ab18). Links mit "Hersteller" im shop-Titel werden zuerst als Knopf gezeigt.
Nächster Schritt: TEIL A filme-horror.json bauen (Baustein-Skript in scratchpad/arbeit/gral/_bau_horror.py)
- Titelliste (11 Kategorien inkl. Zombies) gespeichert: scratchpad/arbeit/gral/_horror/titel.py
- Wikipedia-API geht mit User-Agent (curl -A "Mozilla/5.0 (compatible; GralDatenCheck/1.0)"); rottentomatoes/letterboxd vom Proxy gesperrt.
Nächster Schritt: _horror/wiki_holen.py -> wiki.json (de-Titel, FSK, Länge, Regie, Jahr aus de-Infobox)
- ERLEDIGT: _horror/wiki.json (de-Titel, FSK, Länge, Regie, Jahr aus de-Wikipedia-Infobox) – nicht erneut holen (Rate-Limit!)
Nächster Schritt: _horror/bau_horror.py schreiben (Kategorien als Python-Daten) -> daten/filme-horror.json
- Fakten geprüft (Wikipedia-Auszüge _horror/ext1.txt, ext2.txt): Sinners 16 Nominierungen/4 Oscars (98.), Weapons: Oscar Amy Madigan, Substance Cannes-Drehbuch, Rammbock 2010 Marvin Kren, Hagazussa 2017 Feigelfeld.
- Entscheidungen: Braindead NICHT empfehlen (laut Wiki § 131 beschlagnahmt) -> in "vermeiden". Night of the Living Dead: US-gemeinfrei, DE unklar (Abkommen 1892) -> als günstige Blu-ray. Nosferatu 1922 gemeinfrei (EU) -> PL kostenlos.
- Bau in 2 Bausteinen: _horror/bau_teil1.py (Helfer + Kat. 1-6), _horror/bau_teil2.py (Kat. 7-11 + Datei schreiben)
- ERLEDIGT: _horror/bau_teil1.py (Helfer + 6 Kategorien: klassiker, uebernatuerlich, psycho, neuere-meisterwerke, slasher, zombies) – läuft
Nächster Schritt: _horror/bau_teil2.py (found-footage, komoedie, folk, body, serien + Datei schreiben + filme-doku-Hinweis ändern)
- ERLEDIGT: daten/filme-horror.json geschrieben (11 Kategorien, 85 Alternativen) via python3 _horror/bau_teil2.py
Nächster Schritt: Wikipedia-Links prüfen (_horror/wiki_urls.txt), dann filme-doku.json Hinweis ändern
- ERLEDIGT TEIL A: 56 Wikipedia-Links geprüft (alle OK); filme-doku.json: Ausschluss-Satz ersetzt + FSK-Hinweis ergänzt (Sicherung _horror/filme-doku.vorher.json).
  Probebau in _horror/testbau (Kopie!): filme-horror wird mit filme-doku zusammengeführt -> 27 Kategorien. Echte App NICHT gebaut.
Nächster Schritt TEIL B: ab18-*.json lesen; (1) laut-Presse-Markierung, (2) Bilder (es gibt KEINE bild-Felder) -> Hersteller-Foto-Knopf, (3) Freihand-Kategorie erweitern, (4) Prüfung 184l/Porno
- TEIL B Analyse: ab18-Dateien haben KEINE bild-Felder und keine Produkt-Links (nur kaufen/quellen je Kategorie). Keine Porno-Domains in Links. Kandidaten für "laut Presse": _horror/ab18_kandidaten.txt
  Plan: (1) Inline "laut Presse (Quelle)" + quellen.art setzen; (2) je Gerät Link {"shop":"Foto beim Hersteller (offizielle Produktseite)"} – URLs per WebSearch belegen; Puppen: bewusst KEIN Hersteller-Link (Seiten ungeprüft, 184l-Risiko) + Hinweis; (3) Freihand-Kategorie umbauen; (4) Video-Sync-Formulierungen neutral.
  Baustein: _horror/ab18_hersteller_links.json (gefundene URLs), _horror/ab18_patch.py
- (2) Netz: Herstellerseiten gesperrt (ENOTFOUND hotoctopuss.com), WebSearch indexiert Herstellerseiten nicht. NICHT weiter probieren.
  Entscheidung: Hersteller-Knopf nur mit belegter Domain: Lelo Hugo 2 -> sites.google.com/lelo.com/leloassets/for-men/hugo-2 (Produktseite);
  Startseiten (aus Daten belegt): arcwave.com, we-vibe.com, satisfyer.com (erotik-ab18), lovense.com, kiiroo.com, www.electrastim.com (Trustpilot-Domains), thehandy.com (Notiz) + ElectraStim-Katalog-PDF.
  Rest: kein Knopf, offener Punkt. Puppen: bewusst keine Hersteller-Links.
Nächster Schritt: (3) Preise Halterungen per WebSearch (Fleshlight Shower Mount, Flight Adapter, Quickshot Adapter, Lovense Grip-Kit, Zero Mount, Liberator Whammy)
- (3) Recherche Halterungen ERLEDIGT: Shower Mount ca. 29,49 € (aio.lv) bis 34,95 € (eBay.de); Flight-Adapter 16,95 € (eBay.de, Datum unklar);
  Liberator Fleshlight Mount "On a Mission" ca. 198 € (varle.lt), Galaxus.de 6322409 gelistet; Quickshot-Adapter: Shop Apotheke nicht lieferbar, kein Preis;
  Zero Mount: kein Preis -> raus; Lovense Pro Grip Kit Galaxus.fr 67459594 ohne Preis -> nur Hinweis; Aarhus DokkX listet Shower Mount (dokkx.aarhus.dk/.../fleshlight-shower-mount)
- ERLEDIGT (1): _horror/ab18_patch_presse.py (66 Ersetzungen, idempotent; Originale in _horror/ab18_vorher/). Hinweis "laut Presse" an "hinweis" angehängt, quellen.art gesetzt.
Nächster Schritt: _horror/ab18_patch_links.py (Hersteller-Knöpfe) + Puppen-Suchlinks entfernen; dann _horror/ab18_patch_freihand.py
- ERLEDIGT (3): _horror/ab18_patch_freihand.py (Kategorie freihand-halterung ersetzt freihaendig-halterungen, Position 7)
- ERLEDIGT (2): _horror/ab18_patch_links.py (Hersteller-Knöpfe + Puppen-Such/Kategorie-Links entfernt). Reihenfolge: presse -> freihand -> links (alle idempotent)
Nächster Schritt: Prüfen (JSON, grep Freihändig-Verweise, Probebau in _horror/testbau), Bericht
- ERLEDIGT: Probebau (Kopie) ok: filme-doku 27 Kat., ab18-maenner 10 Kat. mit freihand-halterung, Hersteller-Knöpfe sichtbar. testbau gelöscht.
- ALLES FERTIG. Nur noch Bericht.
