# Fortschritt: Weltküche Recherche Afrika (Subsahara, 48 Länder)
Ziel: daten/neu/afrika.json (Bausteine je Land: daten/neu/bau-afrika.json/<ISO2>.json, Kompaktformat wie bau-amerika-ozeanien: z/q/bv/wb/wbg)
Bauskript: daten/neu/_recherche-afrika/bauen.py (Kopie von _recherche-ao/bauen.py, Pfade+Reihenfolge angepasst)
Recherche-Rohtexte: daten/neu/_recherche-afrika/wiki/ (holen.py), Notizen: _recherche-afrika/notizen.md
Format: wie neu/amerika-ozeanien.json (region, stand, weltberuehmt_massstab, laender[...])
Andere Quelldateien enthalten KEINES der 48 Länder (geprüft).

## Stand
- [x] Start 29.11., Ordner angelegt
- [x] Wikipedia National dish + Landesküchen geholt (wiki/, Auszug in notizen.md)
- [x] Bausteine je Land schreiben (48/48)
- Werkzeuge: _recherche-afrika/pruefe_titel.py (Existenz von Wiki-Artikeln, 50 je Anfrage; Wikipedia drosselt mit 429 -> holen.py NICHT mehr in Masse nutzen), _recherche-afrika/intro.py (Einleitungen, 20 je Anfrage -> intro/)
- Geprüft MISSING (nicht als Quelle nehmen): pt:Mufete?, Misir_wat, Tibs(->Ethiopian cuisine), Gomen, Miyan_kuka, Urojo, Eru, Garba, Gateau_piment, Vindaye, Liboke, Shisa_nyama, Poulet_yassa, Mishkaki, Zanzibar_pizza, Gboma_dessi, Pondu, Zigini, Placali, Mbongo_tchobi, Pepesup, Skoudehkaris, Dholl_puri, Ibihaza, Boko_boko, Mukeke, Malakwang, Vitumbua; Redirects: Banku->Banku_(dish), Kelewele/Alloco->Fried_plantain, Thiakry->Chakery, Pilau->Pilaf, Bredie->Tomato_bredie, Maafe->Peanut_stew, Nsima/Nshima/Sadza->Ugali, Doro_wat->Wat_(food), Canjeero->Lahoh, Attiéké->Acheke, Braai->Regional_variations_of_barbecue, Tuwo->Tuwon_shinkafa
- [x] Zusammenbauen + python3 prüfen: daten/neu/afrika.json (48 Länder, 79 neue Gerichte, 2 Korrekturen, 2 weltberühmt neu, 313 KB); pruefe_ergebnis.py ohne Probleme; 104 Wiki-URLs geprüft (alle vorhanden, 7 Weiterleitungen auf Hauptartikel umgestellt)
- [x] Letzte Prüfung der 9 umgestellten Titel: alle OK. FERTIG, Bericht abgegeben.

## Plan (Größe: groß 6-10 gesamt, mittel 3-5, klein >=2)
groß: ET (+Injera, Tibs, Misir wat, Gomen, Firfir, Genfo), NG (+Suya, Pepper soup, Moi moi, Akara, Efo riro, Puff-puff, Tuwo shinkafa/miyan kuka), ZA (+Braai Boerewors/Pap/Chakalaka, Biltong, Tomatenbredie, Malva pudding, Koeksisters, Umngqusho)
mittel: GH(+Banku/Tilapia, Kelewele, Red red), SN(+Thiakry, Soupou kandja, Fataya/Pastels), KE(+Ugali/Sukuma, Mukimo, Mandazi), TZ(+Pilau, Ndizi nyama, Urojo), CM(+Eru, Koki), CI(+Alloco, Sauce graine), SO(+Bariis iskukaris REF fehlt, Sambuusa, Xalwo), MG(+Ravitoto, Akoho sy voanio, Mofo gasy), MU(+Gâteaux piments, Vindaye), CD(+Poulet moambé REF, Liboke?), AO(+Calulu, Mufete), UG(+Rolex, ...), MZ(+Piri-piri-Huhn, Caril), ER(+Injera/Ga'at?)
klein: je +1..2, Referenz fehlt bei: BJ?, BF (Riz gras), TD (Boule), KE ok, LR (Dumboy), ML ok, NE (Dambou), RW (Isombe), ZM (Nshima mit Ifisashi vorhanden?), SS (Kisra), MR (Thieboudienne mauretanisch), GN (Poulet yassa->SN, Streit)

## Fertige Länder (Bausteine)
ALLE 48 FERTIG: AO GQ ET BJ BW BF BI CV CD CG GA DJ CI ER SZ GM GH GN GW CM KE KM LS LR MG MW ML MR MU MZ NA NE NG RW ZM ST SN SC SL SO ZW ZA SS TZ TG TD UG CF  (CG=Muamba nsusu als eigene Fassung; BW Magwinya gestrichen wg. Doppelung mit Puff-puff)
- Nächste: KE KM LS LR MG MW ML MR MU MZ NA NE NG RW ZM ST SN SC SL ZW SO ZA SS TZ TG TD UG CF (NG ohne Moin moin wg. Koki)
- MR nutzt referenz.verweis {iso2:SN, gericht} (bauen.py gepatcht, akzeptiert verweis). zeit_min ohne Gär-/Ruhezeiten > 2 h.
- Rest: ZW(+Madora, Korrektur Quelle Zimbabwean_cuisine->Zimbabwe), ZA(6), SS(verweis SD Kisra + Gurassa), TZ(Pilau, Mtori), TG(verweis GH Fufu + Koklo meme), TD(Boule+Mulah), UG(Rolex), CF(Kanda ti nyma). Danach bauen.py + URL-Prüfung
- Nächster Schritt: bauen.py laufen lassen, URL-Prüfung aller Quellen (pruefe_titel.py), Verweise prüfen
