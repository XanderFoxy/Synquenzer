# Fortschritt weltkueche-7 Recherche Amerika+Ozeanien (49 Länder)
## Erledigt
- Ordner: daten/neu/bau-amerika-ozeanien.json/ (Bausteine je Land, kompaktes Format), daten/neu/_recherche-ao/ (Recherche: nd.txt = en-wiki National dish, bestand.txt = Auszug Bestand)
- Bestand gelesen (amerika_nord_karibik.json 23 Länder, suedamerika_ozeanien.json 26 Länder; keine Doppel-Länder hier).
- Maßstab weltberühmt = wie dach-west.json (wörtlich übernommen).
## Plan (neue Gerichte je Land, ~106)
US6 MX6 BR5 PE5 AR4 CA4 CU2 JM3 CO3 CL3 VE3 EC3 BO2 PY2 UY2 GY2 SR2 | AG1 BS1 BB2 BZ2 CR2 DM1 DO2 SV2 GD1 GT2 HT1 HN1 NI2(Gallo pinto nica) PA2 KN1 LC1 VC1 TT2 | AU3 NZ3 FJ2 KI1 MH1 FM1 NR1 PW1 PG2 SB1 WS2 TO2(ʻota ʻika) TV1 VU1
## Bausteinformat (bau-amerika-ozeanien.json/XX.json)
zutaten als "menge|einheit|zutat", quellen als "titel|url", beruehmte_versionen als "wer|was"; bauen.py wandelt um.
## Länder fertig (Bausteine)
- US (7 neu), MX (6), BR (5), PE (5), AR (4), CA (4) – Fakten per en-Wiki geprüft
- AG BS BB BZ CR DM DO SV GD GT HT fertig (Karibik Teil 1)
- Karibik/Mittelamerika/Nordamerika KOMPLETT (23 Länder)
- Südamerika KOMPLETT (12 Länder)
- Ozeanien KOMPLETT (14 Länder). ALLE 49 Bausteine fertig.
- Offen: URL-Prüfung (alle Quellen per curl, en/de), Endbau, Bericht
- Pazifik-Plan: FJ Lovo+Curry, KI te ika, MH Brotfrucht, FM Fisch in Kokosmilch, NR Bananen-Kokos-Kuchen + KORREKTUR Kokosfisch=roh (en-wiki Nauruan cuisine/'Ota 'ika), PW Tama, PG Aigir+Saksak, SB Tapioka-Pudding, WS Sapasui+Koko alaisa, TO ʻOta ʻika (Ref, en-wiki 'national dish of Tonga') + Korrektur FJ/TO-Texte, TV Puleleti, VU Simboro, AU Lamm+Anzac+Damper, NZ Bacon-Egg-Pie+Hokey Pokey+Colonial Goose
- ifad.org nicht erreichbar (Netz)
- Hinweis: es./pt.wikipedia per Proxy gesperrt (403), en/de gehen; holen.py mit Pausen (429)
## Werkzeuge
- _recherche-ao/bauen.py baut Ziel-JSON + prüft; _recherche-ao/holen.py holt Wiki-Text (wiki/)
## Nächster Schritt
Wiki-Auszüge Pazifik/Karibik holen, dann Länder schreiben (Reihenfolge: US, MX, BR, PE, AR, CA, ... Pazifik).
## Stand 12:40 (nach Neustart)
- bauen.py läuft fehlerfrei: 49 Länder, 105 neue Gerichte, 5 Korrekturen, 7 weltberühmt neu. Ziel-JSON existiert.
- Jetzt: URL-Prüfung (Skript _recherche-ao/urlpruef.py), Ergebnis in _recherche-ao/urls.txt
- 12:55 URL-Prüfung: urlpruef.py (+ urlpruef2.py Nachprüfung, 429-Drosselung durch Wikipedia). Stand in _recherche-ao/urls.txt. de: Apple_Pie + Milanesa FEHLEN (ersetzen). Nicht-Wiki-Hosts + es/pt per Proxy gesperrt (nicht prüfbar).
- 13:10 URL-Prüfung FERTIG: alle 160 en-Wiki ok (4 Weiterleitungen ok). Fixes per _recherche-ao/urlfix.py angewandt (de Apple_Pie->Apfelkuchen, de Milanesa raus, es Chile_en_nogada, pt Brigadeiro_(doce), en Carimañola-Tippfehler, Chifrijo-Link raus, UNESCO Ceviche 01929->01952, UNESCO MX -> /RL/00400, moet.gov.vu-PDF (nicht belegbar) raus -> en Vanuatuan_cuisine, Kinderbuch-Satz raus). Nicht-Wiki-Seiten per WebSearch als existent bestätigt (islandtimes, pristineparadisepalau, vanuatu.travel, foreignfork, chefspencil, travelfoodatlas, mcgill, comfsm). Neu gebaut: 49 Länder/105 neu/5 Korr.
- Nächster Schritt: kurze Inhaltsprüfung (Namen/kurz-Beinoten), Endbau, Bericht.
- 13:20 FERTIG. Endprüfung Schema ok, JSON ok (python3). Bericht an Hauptsitzung gesendet. Nichts mehr offen außer: es/pt-Wiki nur über en-Langlinks bestätigt; ifad.org nicht erreichbar (nicht verwendet).
