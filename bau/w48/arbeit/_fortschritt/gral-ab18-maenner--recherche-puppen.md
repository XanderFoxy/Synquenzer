# Fortschritt: gral-ab18 Puppen-Recherche
Ziel: arbeit/gral/daten/ab18-puppen.json (Format wie ab18-reizstrom-vibration.json: id,name,erklaerung,gral,preis_leistung,geheimtipp,leiseste,weitere,worauf_achten,sicherheit,kaufen,quellen,unsicher,beleg)
- [x] Start, Fortschrittsdatei angelegt
- [x] Format gelesen (erotik-ab18.json hat keine Puppen-Kategorie -> keine Doppelung)
- [ ] Recherche (läuft). Hinweis: WebFetch geht nicht (Netz gesperrt), nur WebSearch.
Notizen bisher:
- § 184l StGB seit 1.7.2021; BVerfG 21.5.2026 (2 BvR 1096/22) bestätigt, 6:2. Käufer/Besitz bis 3 J., Hersteller/Händler bis 5 J.
  Quellen: gesetze-im-internet.de/stgb/__184l.html ; bundesverfassungsgericht.de Pressemitteilung bvg26-038 ; lto.de
- TPE: poröser, günstiger, weicher, ölt aus, Puder nötig; Silikon: pflegeleichter, formstabil, teurer, Make-up versiegelbar
- Fake-Shops: malwaretips Berichte (de-mrlsexdoll.com u.a.), Warnzeichen: zu billig, keine Firmendaten
- Innerbody: WM Doll "favorite brand for most people"
Nächster Schritt: Hersteller (RealDoll, WM, Irontech, Starpery, Zelex, Tantaly-Torso), Heizung/Robotik, DE-Shops, Zoll
Notizen Runde 2 (Websuche):
- Galaxus (CH) führt Zelex, Irontech, WM Doll; Zelex Full Silicone Sif 170 cm = CHF 2690 (galaxus.ch/de/s17/product/zelex-full-silicone-doll-sif-170-cm-sexpuppe-56367887); Zelex Hybrid (Silikonkopf+TPE) Eva 168, Lara 170 usw.
  Galaxus Kategorie: galaxus.at/de/s17/producttype/sexpuppe-3504 (ID 3504 gleich in allen Ländern)
- Zelex SLE = eigene Silikonmischung, günstiger; Reseller: 164 cm SLE ca. 1620 USD; EU-Händler 170 cm 1889 € netto / 2116 € inkl. MwSt
- WM Doll TPE: 157 cm ~920-1020 USD, 29 kg; 164 cm 33 kg; Irontech 165 TPE ~740-820 USD, 36 kg (Reseller-Angaben)
- Innerbody: WM Doll "favorite brand for most people"
- Starpery: Köpfe immer Silikon, Körper Silikon/TPE; Optionen bewegliche Augen, implantierte Haare, Heizung; Owner-Lob Realismus
- Heizung als Option: Aufpreis ca. 85–150 USD (Vergleichstabelle, Datum unklar); Tantaly USB-Heizstab 21,99 USD; Wikipedia: Besitzer wärmen mit Heizdecke/Bad
- Tantaly: Torsos 149,99 bis >800 USD; Britney 2.0 399,99 USD (TPE); Rebecca 27 kg Torso mit Beinen 5490 DKK (pricerunner.dk)
- Realbotix: Echo 11.950 USD (Tisch) / 59.950 USD (Ganzkörper), 2. HJ 2027, nur USA, App-Abo ab 19,99 USD/Monat; Abyss Creations (RealDoll) gehört zu Realbotix seit 2024
- Wikipedia Sex doll: Silikon/TPE ~ halbes Menschengewicht; Abyss seit 2009 Platin-Silikon; RealDoll PVC-Skelett mit Stahlgelenken
- Zoll: Verbraucherzentrale – Drittland: EUSt 19 %, seit 1.7.2021 keine Freigrenze; über 150 € auch Zoll; Servicepauschale Post 6 €
- Fake-Shops: malwaretips (de-mrlsexdoll.com, sale-doll.com), Trend Micro (rsgdolls.com)
Notizen Runde 3:
- Verbraucherzentrale NRW "Sex-Puppe stinkt": Weichmacher eher PVC als TPE, Geruch kein sicheres Schadstoffzeichen, REACH-Anfrage (45 Tage, SVHC >0,1 %), Lebensmittelüberwachung
- Starpery "AI Doll" = 5 Berührungssensoren + Lautsprecher, keine echte KI (macmyths); Preis 1500 USD von 2024 nicht aktuell
- RealDoll X/Harmony: Kopf früher ca. 7350–10000 USD + Körper, App-Abo; 2026 kein Preis auf Seite; RealDoll Logan (männlich) 16.11.2026
- Pflege: Maisstärke/Renewal-Puder statt Talkum; dunkle Kleidung färbt ab (waschen bis klar, 24-h-Test); weißes Baumwolltuch; keine Plastiktüten; Fleckentferner-Creme; Tantaly-Reparaturset (Heizeisen, TPE-Kleber, Bleichcreme)
- Fälschungen: VSDolls angeblich WM-Fotos mit entfernten Logos (ratingfacts); WM Anti-Fake-Code laut SexDollCenter (unbestätigt); Likeness-Fall Yael Cohen Aris (Irontech-Vorwurf 2021)
- Nicht verifiziert: Sino-doll, Game Lady -> nicht aufnehmen
Kategorien-Plan (8): recht-grenze(pflicht), material-tpe-silikon, ganzkoerper-silikon, ganzkoerper-tpe, torso-leicht, ausstattung, pflege-lagerung, sicher-kaufen
Nächster Schritt: Generator-Skript bau/puppen_json.py schreiben -> JSON
- [x] bau-puppen/teil1.py (Kopf + K1-K4) fertig
- [x] bau-puppen/teil2.py (K5-K8) fertig
- [x] arbeit/gral/daten/ab18-puppen.json geschrieben (8 Kategorien, ~52 KB), mit python3 geprüft, keine ID-Überschneidung mit erotik-ab18.json
- Generator: bau-puppen/bauen.py (teil1.py, teil2.py) -> neu bauen: python3 bau-puppen/bauen.py arbeit/gral/daten/ab18-puppen.json
- FERTIG. Nur noch Handback.
