# Fortschritt: Gral Horror + Ab18
Stand: Analyse erledigt
Erkenntnisse:
- bau_app.py liest alle daten/*.json per glob; gleicher "bereich"-Name => Kategorien werden in diesen Bereich zusammengeführt.
  Plan: filme-horror.json mit bereich "Filme, Serien und Dokus" => Horror-Kategorien landen als normales Genre im Filmbereich (ids horror-*).
- Format Kategorie: id,name,warum_wichtig,gral,preis_leistung,geheimtipp,alternativen,worauf_achten,vermeiden,quellen(titel,url,art),sicherheit,neu_pruefen
  Produkt: produkt,hersteller("Regie: ..."),jahr,laenge,preis_ca_eur,preis_hinweis,warum,einzigartig{was_nur_er_kann,gegenueber,beleg},horrorfrei,inhalt_hinweis,wo_sehen_de,links[{shop,url}],fsk,worauf_die_leute_schwoeren
- Ab18: Build verwirft Bilder in ab18 ohnehin (if not ab18). Links mit "Hersteller" im shop-Titel werden zuerst als Knopf gezeigt.
Nächster Schritt: TEIL A filme-horror.json bauen (Baustein-Skript in scratchpad/arbeit/gral/_bau_horror.py)
