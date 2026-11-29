import json, os
HIER = os.path.dirname(os.path.abspath(__file__))

def amz(q):
    return {"shop": "Amazon.de (Suche)", "url": "https://www.amazon.de/s?k=" + q.replace(" ", "+")}

K = []

# 1 Heißluftfritteuse
K.append({
 "id": "heissluftfritteuse",
 "name": "Heißluftfritteuse (Airfryer, Korbgerät)",
 "warum_wichtig": "Das meistgekaufte Küchengerät der letzten Jahre: Pommes, Gemüse und Reste werden mit wenig Öl knusprig, ohne den Backofen vorzuheizen.",
 "gral": {
  "produkt": "Philips Airfryer 5000 Series mit Dampf (NA547/07)",
  "hersteller": "Philips",
  "preis_ca_eur": 190,
  "preis_hinweis": "ca., Stand Nov 2026; UVP 319,99 €, online meist 185–200 €",
  "warum": "Nach Berichten über den Test der Stiftung Warentest (Heft 09/2026) das beste Gerät mit einem Garraum: Gesamturteil gut (2,1), Sicherheit sehr gut. 7,2-Liter-Korb, 2.000 W. Zusätzlich gibt er aus einem Wassertank Dampf in den Garraum: Hähnchen und Fisch bleiben innen saftig, Gemüse lässt sich dämpfen, Brot bekommt eine Kruste wie im Dampfofen.",
  "einzigartig": {
   "was_nur_er_kann": "Dampf und Heißluft im selben Korb-Airfryer kombinieren: erst saftig dämpfen, dann knusprig fertig garen. Ein normaler Airfryer trocknet Fleisch eher aus.",
   "gegenueber": "Cosori TurboBlaze, Ninja Crispi, Ninja FlexDrawer und die üblichen Doppelkorb-Geräte haben keine Dampffunktion. Bei Ninja gibt es Dampf plus Heißluft nur in den teureren Multikochern (Foodi 15-in-1, Combi).",
   "beleg": "Philips-Produktseite NA547/07 (Airfryer mit Dampf); Gerät in der Testdatenbank von test.de; Note laut mydealz-Bericht zum Test 09/2026 (Tabelle selbst kostenpflichtig, nicht direkt eingesehen)."
  },
  "links": [
   {"shop": "Hersteller", "url": "https://www.philips.de/c-p/NA547_07/novaplus-philips-airfryer-5000-series-with-steam-and-rail-7.2L"},
   amz("Philips NA547/07 Airfryer Steam")
  ]
 },
 "preis_leistung": {
  "produkt": "Cosori TurboBlaze 6,0 l",
  "preis_ca_eur": 120,
  "preis_hinweis": "ca., Stand Nov 2026 (aus_wissen; oft 100–130 € im Angebot)",
  "warum": "In US-Tests und Reddit-Auswertungen der meistgenannte Einzelkorb-Airfryer für 2026: PFAS-freie Keramikbeschichtung, leise (ca. 53 dB laut Herstellerangabe), 9 Programme. Stiftung Warentest 09/2026: Gute Airfryer gibt es schon unter 100 €, Cosori-Modelle zählen laut Presseberichten zu den Bestbewerteten (genaue Modelle hinter der Bezahlschranke).",
  "einzigartig": {
   "was_nur_er_kann": "Gleichstrom-Lüfter mit wählbarer Stärke (TurboBlaze): sanft für Kuchen, voll für Pommes.",
   "gegenueber": "Viele Geräte unter 150 € (auch der Philips NA547) haben einen Lüfter mit fester Drehzahl.",
   "beleg": "aus_wissen (Cosori-Produktbeschreibung); Lautstärke und Beschichtung laut Vergleichsseiten 2026."
  },
  "links": [
   {"shop": "Hersteller (Startseite)", "url": "https://cosori.com/"},
   amz("Cosori TurboBlaze 6L")
  ]
 },
 "geheimtipp": {
  "produkt": "Ninja Foodi FlexDrawer (AF500EU)",
  "preis_ca_eur": 200,
  "preis_hinweis": "ca., Stand Nov 2026 (aus_wissen; schwankt ca. 170–230 €)",
  "warum": "Für wenig mehr als den Philips: 10,4 Liter in einer Schublade mit herausnehmbarer Trennwand. Mit Trennwand zwei Zonen mit eigener Zeit und Temperatur, die per Sync-Taste gleichzeitig fertig werden. Ohne Trennwand eine große Zone für ein ganzes Hähnchen oder die Familienportion Pommes.",
  "einzigartig": {
   "was_nur_er_kann": "Eine Schublade, die per Trennwand zwischen zwei getrennten Zonen und einer großen Zone wechselt.",
   "gegenueber": "Klassische Doppelkorb-Geräte (Ninja AF400, Philips 3000 Dual, Cosori Dual) haben zwei feste Körbe, in die kein großes Stück passt; Einkorbgeräte garen keine zwei Gerichte getrennt.",
   "beleg": "Testsammlung testit.de (Pro: teilbare Kapazität; Contra: kein Sichtfenster, keine Schüttel-Erinnerung, schwer und eher laut)."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: Die Dual-Zone-Geräte von Ninja sind auf Reddit die meistgenannten Airfryer überhaupt; wer für eine Familie kocht, will nie wieder nur einen Korb. Kritik: groß und schwer auf der Arbeitsplatte. (Reddit war nicht direkt abrufbar; über Auswertungsseiten und aus Wissen)",
  "links": [
   {"shop": "Hersteller (Startseite)", "url": "https://ninjakitchen.de/"},
   amz("Ninja FlexDrawer AF500EU")
  ]
 },
 "alternativen": [
  {"produkt": "Philips 5000 Series Steam Dual Basket (NA555/00)", "wofuer": "Dampf plus zwei Körbe für Familien", "preis_ca_eur": 260},
  {"produkt": "Ninja Double Stack XL (SL400EU)", "wofuer": "zwei Schubladen übereinander, wenig Stellfläche", "preis_ca_eur": 230},
  {"produkt": "Instant Vortex Plus mit Sichtfenster", "wofuer": "US-Testsieger (Food Network, Reviewed): sehr gleichmäßig, mit Sichtfenster", "preis_ca_eur": 130}
 ],
 "worauf_achten": [
  "Größe: 1–2 Personen 4–6 l, Familie 8–10 l oder zwei Zonen",
  "Beschichtung: PTFE-frei (Keramik) oder Edelstahl, wenn man PFAS meiden will",
  "Sichtfenster und Schüttel-Erinnerung",
  "Stellfläche und Lautstärke (unter ca. 55 dB angenehm)",
  "Korb und Einsatz spülmaschinenfest"
 ],
 "vermeiden": [
  "Billiggeräte mit dünner Beschichtung, die nach Monaten abblättert",
  "Korb überladen: Pommes werden dann matschig statt knusprig",
  "Ninja Crispi Pro AS101EU nur wegen des Namens kaufen: bei Stiftung Warentest 09/2026 laut Presseberichten nur knapp befriedigend",
  "Ofen-Airfryer mit vielen Blechen, wenn man vor allem Pommes macht: Korbgeräte werden gleichmäßiger knusprig"
 ],
 "quellen": [
  {"titel": "Stiftung Warentest: Heißluftfritteusen-Test – Airfryer werden immer besser", "url": "https://www.test.de/news/Heissluftfritteusen-Test-der-Stiftung-Warentest-Airfryer-werden-immer-besser-6335940-0/", "art": "test"},
  {"titel": "Stiftung Warentest: Heißluftfritteusen im Test (Übersicht)", "url": "https://www.test.de/Heissluftfritteusen-im-Test-5115675-0/", "art": "test"},
  {"titel": "mydealz Magazin: Philips Steam Airfryer im Warentest", "url": "https://www.mydealz.de/magazin/?p=73081", "art": "presse"},
  {"titel": "Philips NA547/07 Produktseite", "url": "https://www.philips.de/c-p/NA547_07/novaplus-philips-airfryer-5000-series-with-steam-and-rail-7.2L", "art": "hersteller"},
  {"titel": "testit.de: Ninja Foodi FlexDrawer Testsammlung", "url": "https://www.testit.de/product/5z7NW1s2IoHnqRfRlVKL.html", "art": "test"},
  {"titel": "Reviewed: The best air fryers", "url": "https://reviewed.com/cooking/best-right-now/the-best-air-fryers", "art": "test"},
  {"titel": "GummySearch: Best air fryer on Reddit (Auswertung)", "url": "https://gummysearch.com/tools/best-products/air-fryer/", "art": "reddit"}
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-03 (Tabelle Stiftung Warentest 09/2026 freischalten, Preise nach Black Friday, Philips-/Ninja-Nachfolger)"
})

# 2 Multikocher
K.append({
 "id": "multikocher",
 "name": "Multikocher mit Heißluft (Schnellkochtopf und Airfryer in einem)",
 "warum_wichtig": "Ein Gerät für Eintopf in 20 Minuten, Reis, Joghurt und knusprigen Abschluss – ersetzt bis zu drei Geräte auf der Arbeitsplatte.",
 "xanders_wahl": {
  "produkte": ["Ninja Foodi MAX 15-in-1 SmartLid (OL750)"],
  "ehrlicher_vergleich": "Der Ninja ist der vielseitigste Multikocher am Markt: ein Deckel für Druckgaren, Heißluft und die Kombination aus Dampf und Heißluft. Einen Kontrahenten mit mehr Funktionen für weniger Geld gibt es nicht. Am nächsten kommt das Instant Pot Duo Crisp mit Ultimate Lid: 13 Funktionen, ebenfalls nur ein Deckel und meist günstiger (UK-Listenpreis 230 £ statt 300 £), aber ohne die Dampf-Heißluft-Kombimodi und ohne Kernthermometer. Achtung beim Kauf: In der EU läuft der OL750EU oft als 14-in-1; der 15. Modus (Steam Roast) und das Digital-Thermometer gehören zur 15-in-1-Ausführung. Ehrliche Schwäche: Als reiner Airfryer ist er schwächer als ein Ninja-Korbgerät (Expert Reviews). Wer vor allem frittiert, fährt mit einem Instant Pot Duo plus separatem Airfryer günstiger und kann beides gleichzeitig nutzen."
 },
 "gral": {
  "produkt": "Ninja Foodi MAX 15-in-1 SmartLid (OL750, 7,5 l)",
  "hersteller": "SharkNinja",
  "xanders_wahl": True,
  "preis_ca_eur": 300,
  "preis_hinweis": "ca., Stand Nov 2026; je nach Händler ca. 277–380 € (Amazon-Prime-Angebot 277 €, Euronics 379,99 €)",
  "warum": "7,5-Liter-Topf für bis zu 8 Portionen; ein Schieberegler am Deckel wählt Druck-, Heißluft- oder Kombi-Dampf-Modus. Expert Reviews lobt vor allem das Druckgaren (Reis und Fleisch schnell und auf den Punkt), Which? bewertet ihn als Schnellkochtopf und als Airfryer gut. Das Digital-Thermometer (Smart Cook System) schaltet ab, wenn das Fleisch die Kerntemperatur erreicht.",
  "einzigartig": {
   "was_nur_er_kann": "Ein einziger Deckel (SmartLid) für Druckgaren, Heißluft und die gleichzeitige Kombination von Dampf und Heißluft (Steam Air Fry, Steam Bake, Steam Roast): saftig gedämpft und knusprig in einem Gang.",
   "gegenueber": "Instant Pot Duo Crisp mit Ultimate Lid kann Druck und Heißluft mit einem Deckel, aber keine Dampf-Heißluft-Kombination (aus_wissen); ältere Ninja Foodi (OP-Reihe) und Instant Pot Pro Crisp brauchen zwei Deckel; reine Airfryer garen nicht unter Druck.",
   "beleg": "Ninja-UK-Produktseite OL750UK (15 Funktionen, SmartLid-Schieber, Combi-Steam, Digitalfühler); Expert-Reviews-Test; Galaxus-Kundenfrage zum Unterschied EU 14-in-1 / UK 15-in-1."
  },
  "links": [
   {"shop": "Hersteller (UK-Seite des Modells)", "url": "https://www.ninjakitchen.co.uk/products/ninja-foodi-max-smartlid-multi-cooker-7-5l-ol750uk-zidOL750UK"},
   amz("Ninja Foodi MAX SmartLid OL750EU")
  ]
 },
 "preis_leistung": {
  "produkt": "Instant Pot Duo 7-in-1 (5,7 l) plus separater Korb-Airfryer",
  "preis_ca_eur": 200,
  "preis_hinweis": "ca., Stand Nov 2026 (aus_wissen): Instant Pot Duo ca. 90–110 €, guter Airfryer ab ca. 90 €",
  "warum": "Zusammen meist günstiger als der Ninja, beide Geräte laufen gleichzeitig (Eintopf unter Druck, Beilage im Airfryer), und ein Korbgerät wird knuspriger als ein Heißluftdeckel. Nachteil: zwei Geräte brauchen mehr Platz.",
  "einzigartig": {
   "was_nur_er_kann": "Druckgaren und Heißluft gleichzeitig für zwei verschiedene Gerichte.",
   "gegenueber": "Jeder Kombi-Multikocher (Ninja, Instant Crisp) kann immer nur eine Betriebsart auf einmal.",
   "beleg": "aus_wissen (Logik der Geräte); Expert Reviews: Air-Fry-Teil des Ninja schwächer als dessen Korbgerät."
  },
  "links": [
   {"shop": "Hersteller (Startseite)", "url": "https://www.instantpot.com/"},
   amz("Instant Pot Duo 7-in-1 5,7")
  ]
 },
 "geheimtipp": {
  "produkt": "Instant Pot Duo Crisp mit Ultimate Lid (13-in-1)",
  "preis_ca_eur": 230,
  "preis_hinweis": "ca., Stand Nov 2026 (aus_wissen); in Deutschland nicht bei allen Händlern, UK-Listenpreis 230 £, gebraucht/Retoure oft deutlich günstiger",
  "warum": "Fast alles, was der Ninja kann – Druckgaren und Heißluft unter einem Deckel, 13 Programme – meist 50–100 € günstiger. Expert Reviews titelte zum Test: Zeit für ein Upgrade. Die meisten Schnellkochtopf-Rezepte im Netz sind für Instant Pot geschrieben.",
  "einzigartig": {
   "was_nur_er_kann": "Kein echtes Alleinstellungsmerkmal gegenüber dem Ninja: Sein Trumpf ist, dass er die Ein-Deckel-Lösung für Druck und Heißluft am günstigsten anbietet.",
   "gegenueber": "Ninja Foodi 15-in-1 (teurer, aber mit Dampf-Kombimodi und Thermometer); Instant Pot Pro Crisp (zwei Deckel).",
   "beleg": "Expert Reviews und TechRadar zum Instant Pot Duo Crisp mit Ultimate Lid (13 Funktionen, ein Deckel, 229,99 £)."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: Den Airfryer-Teil eines Multikochers nicht überbewerten; das Herz ist der Schnellkochtopf. Instant Pot gilt als die Marke mit der größten Rezept-Gemeinde, Ninja als die vielseitigere. (aus Wissen; Reddit war nicht direkt abrufbar)",
  "links": [
   {"shop": "Hersteller (Startseite)", "url": "https://www.instantpot.com/"},
   amz("Instant Pot Duo Crisp Ultimate Lid")
  ]
 },
 "alternativen": [
  {"produkt": "Ninja Foodi MAX 9-in-1 (OP350EU)", "wofuer": "günstiger Ninja mit zwei Deckeln (Druck und Heißluft getrennt)", "preis_ca_eur": 200},
  {"produkt": "Instant Pot Pro Crisp 11-in-1 (8 l)", "wofuer": "großer Topf für Familien, zwei Deckel", "preis_ca_eur": 250},
  {"produkt": "Ninja Combi 12-in-1 (SFP700EU)", "wofuer": "ganzes Menü auf zwei Ebenen mit Dampf und Heißluft, ohne Druckgaren", "preis_ca_eur": 250}
 ],
 "worauf_achten": [
  "Ein Deckel oder zwei (ein zweiter Deckel braucht Stauraum)",
  "Genaues Modell prüfen: EU 14-in-1 oder 15-in-1 mit Thermometer",
  "Topfgröße: 5,7–7,5 l – groß heißt auch: viel Platz auf der Arbeitsplatte",
  "Innentopf-Beschichtung (Keramik bzw. PTFE-frei, wenn PFAS gemieden werden sollen)",
  "Ersatzdichtungen erhältlich?"
 ],
 "vermeiden": [
  "Multikocher als Airfryer-Ersatz kaufen, wenn man fast nur Pommes macht",
  "Dichtungsring nie tauschen – er nimmt Gerüche an; Ersatzring bereithalten",
  "Billige No-Name-Schnellkochtöpfe ohne geprüfte Sicherheitsventile"
 ],
 "quellen": [
  {"titel": "Expert Reviews: Ninja Foodi Max 15-in-1 SmartLid Test", "url": "https://www.expertreviews.co.uk/home-garden/small-appliances/ninja-foodi-max-15-in-1-review", "art": "test"},
  {"titel": "Which?: Best Ninja air fryers and more", "url": "https://www.which.co.uk/news/article/best-ninja-air-fryers-and-more-which-ninja-kitchen-appliance-is-right-for-you-aFbVA4W9VorO", "art": "test"},
  {"titel": "Ninja UK: Foodi MAX 15-in-1 SmartLid OL750UK", "url": "https://www.ninjakitchen.co.uk/products/ninja-foodi-max-smartlid-multi-cooker-7-5l-ol750uk-zidOL750UK", "art": "hersteller"},
  {"titel": "Expert Reviews: Instant Pot Duo Crisp with Ultimate Lid Test", "url": "https://www.expertreviews.co.uk/home-garden/small-appliances/instant-pot-duo-crisp-with-ultimate-lid-review", "art": "test"},
  {"titel": "TechRadar: Instant Pot Duo Crisp with Ultimate Lid review", "url": "https://www.techradar.com/reviews/instant-pot-duo-crisp-with-ultimate-lid", "art": "test"},
  {"titel": "Galaxus: Unterschied OL750EU und OL750UK (Kundenfrage)", "url": "https://www.galaxus.at/en/s2/questionandanswer/what-is-the-difference-between-the-ol750eu-and-the-ol750uk-the-uk-one-is-advertised-as-15-in-1-the-e-620528", "art": "presse"},
  {"titel": "mydealz: Ninja Foodi MAX OL750EU für 277 €", "url": "https://www.mydealz.de/deals/amazon-prime-ninja-foodi-max-ol750eu-14-in-1-multikocher-75-l-fur-277-eur-statt-30485-eur-schnellkochtopf-airfryer-slow-cooker-2848844", "art": "presse"}
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-03 (neuer Ninja-Multikocher? Verfügbarkeit Instant Pot Ultimate Lid in DE)"
})

# 3 Standmixer
K.append({
 "id": "standmixer",
 "name": "Standmixer / Hochleistungsmixer",
 "warum_wichtig": "Grüne Smoothies, Nussmus, heiße Suppe, Crushed Ice: Ein starker Mixer ersetzt mehrere Geräte und hält im besten Fall Jahrzehnte.",
 "gral": {
  "produkt": "Vitamix Ascent (A3500i bzw. neue Ascent-X-Reihe)",
  "hersteller": "Vitamix",
  "preis_ca_eur": 800,
  "preis_hinweis": "ca., Stand Nov 2026 (aus_wissen): in DE je nach Modell ca. 600–1.000 €; Ascent X2/X4/X5 in den USA 550–750 $",
  "warum": "rtings nennt Vitamix den besten Mixer, den sie je getestet haben. Ascent-Sockel erkennen über einen Chip im Behälter dessen Größe (Self-Detect) und passen Programme und Höchstlaufzeit an; der X5 hat 10–11 Programme plus Selbstreinigung. In den USA 10 Jahre Vollgarantie inklusive Teile, Arbeit und Versand in beide Richtungen.",
  "einzigartig": {
   "was_nur_er_kann": "Self-Detect: Der Motorblock erkennt, welcher Behälter (Becher, Schüssel, großer Krug) draufsteht, und stellt Programme und Laufzeit darauf ein; dazu der Stößel, mit dem man dicke Massen im laufenden Betrieb nachdrückt.",
   "gegenueber": "Braun PowerBlend 9, Ninja und Bosch erkennen den Behälter nicht; Blendtec arbeitet ohne Stößel (eigene Krugform) und gibt laut Vergleichsseiten 8 statt 10 Jahre Garantie.",
   "beleg": "Vitamix-Pressemitteilung zur Ascent-X-Reihe (2024), Vitamix-US-Produktseite (10-Year Full Warranty), Abt-Vergleich (Self-Detect bei X4/X5), rtings Vitamix-Übersicht. Garantie in DE beim Händler prüfen (Angaben schwanken 5–10 Jahre)."
  },
  "links": [
   {"shop": "Hersteller (US-Seite Ascent X2)", "url": "https://www.vitamix.com/us/en_us/shop/ascent-x2"},
   amz("Vitamix Ascent A3500i")
  ]
 },
 "preis_leistung": {
  "produkt": "Braun PowerBlend 9 (JB 9040)",
  "preis_ca_eur": 140,
  "preis_hinweis": "ca., Stand Nov 2026; UVP 250 €, oft 125–150 €",
  "warum": "Testsieger der Hochleistungsmixer bei Stiftung Warentest 12/2024: gut (1,8), Haltbarkeit sehr gut (1,0). 1.600 W, 2-Liter-Krug, der zwei Liter Flüssigkeit in einem Durchgang schafft. Kostet etwa ein Fünftel eines Vitamix Ascent.",
  "einzigartig": {
   "was_nur_er_kann": "Testsieg bei den Hochleistungsmixern mit Haltbarkeit 1,0 für unter 150 €.",
   "gegenueber": "Die anderen getesteten Hochleistungsmixer, darunter der viel teurere Vitamix Explorian E320, landeten im selben Test dahinter.",
   "beleg": "Testberichte zu Stiftung Warentest 12/2024 (testsieger.de, Galaxus-Zusammenfassung, mydealz)."
  },
  "links": [
   {"shop": "Hersteller", "url": "https://www.braunhousehold.com/de-de"},
   amz("Braun PowerBlend 9 JB9040")
  ]
 },
 "geheimtipp": {
  "produkt": "Vitamix Explorian E310",
  "preis_ca_eur": 450,
  "preis_hinweis": "ca., Stand Nov 2026; ca. 444–499 € (in DE-Shops 5 Jahre Garantie genannt)",
  "warum": "Der Einstieg in die Vitamix-Welt für rund die Hälfte eines Ascent: gleiche Bauweise mit Stößel, stufenloser Drehregler und Puls, 1,4-l-Krug. Für Smoothies, Nussmus und Suppe reicht das völlig; man verzichtet nur auf Programme, Timer und Self-Detect.",
  "einzigartig": {
   "was_nur_er_kann": "Vitamix-Antrieb mit stufenloser Drehzahl und Stößel unter 500 €.",
   "gegenueber": "Ascent-Modelle kosten etwa das Doppelte; Ninja-Mixer arbeiten mit festen Stufen und Programmen statt stufenlosem Drehregler (aus_wissen).",
   "beleg": "Shop-Angaben (grueneperlen, bluepick); aus_wissen zur Ausstattung."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: Einmal Vitamix, nie wieder etwas anderes – viele kaufen ein Explorian- oder generalüberholtes Modell und nutzen es zehn Jahre und länger. Kritik: laut, und der Krug wandert beim Eis-Crushen auf dem Sockel (finder.com.au). (Reddit war nicht direkt abrufbar; aus Wissen)",
  "links": [
   {"shop": "Hersteller (Startseite)", "url": "https://www.vitamix.com/"},
   amz("Vitamix Explorian E310")
  ]
 },
 "alternativen": [
  {"produkt": "Ninja Hochleistungsmixer (z. B. HB150EU)", "wofuer": "Eis und Frozen Drinks, Testsieger bei vergleich.org (Stand 06/2026)", "preis_ca_eur": 150},
  {"produkt": "Bianco di Puro Gusto α", "wofuer": "deutsche Marke im Vitamix-Stil", "preis_ca_eur": 600},
  {"produkt": "Blendtec Total Classic", "wofuer": "Programme statt Stößel, 3 PS, 8 Jahre Garantie (USA)", "preis_ca_eur": 450}
 ],
 "worauf_achten": [
  "Garantie und Ersatzteile (Messer, Kupplung, Krug einzeln kaufbar)",
  "Stößel für dicke Massen (Nussmus, Smoothie-Bowls)",
  "Krugmaterial: Tritan (BPA-frei) oder Glas",
  "Lautstärke – Hochleistungsmixer liegen oft über 90 dB",
  "Höhe: Passt der Krug unter den Hängeschrank?"
 ],
 "vermeiden": [
  "Watt-Angaben überbewerten: Motor, Messer und Krugform zählen mehr",
  "No-Name-Mixer mit 2.000+ W auf dem Karton und Kunststoff-Kupplung",
  "Heiße Flüssigkeit im geschlossenen Krug ohne Entlüftung mixen (Druck!)"
 ],
 "quellen": [
  {"titel": "Stiftung Warentest: Standmixer im Test", "url": "https://www.test.de/Standmixer-im-Test-5073614-0/", "art": "test"},
  {"titel": "testsieger.de: Braun PowerBlend 9 im Test", "url": "https://www.testsieger.de/testportal/braun-powerblend-9-jb-9040-standmixer-im-test-der-kriegt-fast-alles-klein/", "art": "test"},
  {"titel": "Galaxus: Stiftung Warentest testet Standmixer", "url": "https://www.galaxus.de/en/page/smoothies-baby-porridge-soup-stiftung-warentest-tests-stand-mixers-35600", "art": "presse"},
  {"titel": "rtings: Vitamix-Mixer im Test", "url": "https://rtings.com/blender/reviews/vitamix", "art": "test"},
  {"titel": "Vitamix: Launch der Ascent-X-Reihe", "url": "https://www.vitamix.com/us/en_us/corporate-information/media-center/press-releases/2024/vitamix-launches-the-new-ascent-x-series/", "art": "hersteller"},
  {"titel": "Abt: Vitamix-Vergleich", "url": "https://www.abt.com/blog/vitamix-blender-comparison", "art": "presse"},
  {"titel": "finder.com.au: Vitamix Explorian E310 review", "url": "https://finder.com.au/vitamix-explorian-e310-review", "art": "test"}
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-06 (neuer Mixertest der Stiftung Warentest, Ascent X in Deutschland, Garantiebedingungen DE)"
})

# 4 Protein-Shaker
K.append({
 "id": "protein-shaker",
 "name": "Protein-Shaker für unterwegs (elektrisch und klassisch)",
 "warum_wichtig": "Wer täglich Shakes trinkt, will klumpenfrei mischen, dicht transportieren und in Sekunden sauber machen.",
 "xanders_wahl": {
  "produkte": ["VOLTRX Gallium (elektrischer Shaker)"],
  "ehrlicher_vergleich": "Der VOLTRX Gallium ist unter den elektrischen Shakern der stärkste: 6.000 U/min mit Klinge statt nur Wirbel, 700-ml-Becher, 15 Sekunden pro Shake, Akku über USB-C hält laut Hersteller rund zwei Monate. Garage Gym Reviews gibt 4,78 von 5, der Promixx Pro kommt dort nur auf 4,04. Einen besseren elektrischen Shaker für Pulver gibt es nicht wirklich. Besser für unterwegs ist etwas anderes nur in zwei Fällen: (1) Wer Obst, gefrorene Beeren, Haferflocken oder Eis mitmixen will, braucht einen Akku-Mixer wie den Ninja Blast Max (570 ml, Crush-Modus für Eis, bis 25 Mixvorgänge pro Ladung). (2) Wer den Shake kalt halten und den Becher in die Spülmaschine stecken will, nimmt den VOLTRX ChillMix aus Edelstahl mit magnetisch abnehmbarem Motor. Für reines Pulver mit Wasser oder Milch tut es auch ein guter klassischer Shaker ohne Akku (Helimix, BlenderBottle) – leichter und unkaputtbar."
 },
 "gral": {
  "produkt": "VOLTRX Gallium (700 ml)",
  "hersteller": "VOLTRX",
  "xanders_wahl": True,
  "preis_ca_eur": 30,
  "preis_hinweis": "ca., Stand Nov 2026 (aus_wissen; ca. 25–35 € je nach Farbe)",
  "warum": "6.000 U/min und eine patentierte Klinge mischen Protein- und Mahlzeitenshakes in etwa 15 Sekunden klumpenfrei, auch dickere Pulver und etwas Fruchtpüree. 700-ml-Becher (480 ml Flüssigkeit plus bis zu 3 Messlöffel), Tritan ohne BPA, Sockel nach IPX5 abspülbar, Laden per USB-C.",
  "einzigartig": {
   "was_nur_er_kann": "Klinge mit 6.000 U/min im Becherboden statt bloßem Wirbel: mischt in 15 Sekunden, wo Wirbel-Shaker Klümpchen lassen.",
   "gegenueber": "Promixx Pro und der hauseigene VOLTRX VortexBoost arbeiten mit einem Wirbel und brauchen etwa 30 Sekunden; klassische Shaker (Helimix, BlenderBottle) brauchen Muskelkraft.",
   "beleg": "Garage Gym Reviews (4,78/5, Klingendesign, ca. 2 Monate Akku); Händlerangaben bei Newegg/Walmart (6.000 U/min, 15 s, 700 ml, IPX5); Vergleichsseite zu VortexBoost (30 s)."
  },
  "links": [
   {"shop": "Hersteller", "url": "https://voltrx.com/"},
   amz("VOLTRX Gallium Shaker")
  ]
 },
 "preis_leistung": {
  "produkt": "Helimix 2.0 Vortex Blender Shaker (ohne Akku)",
  "preis_ca_eur": 15,
  "preis_hinweis": "ca., Stand Nov 2026 (aus_wissen)",
  "warum": "Ohne Batterie und ohne Mixkugel: Die Form im Inneren erzeugt beim Schütteln einen Wirbel. In einem Dichtigkeits-Vergleich 2026 (fitnessvolt) Platz 1. Leicht, nichts kann kaputtgehen, komplett spülbar.",
  "einzigartig": {
   "was_nur_er_kann": "Mischt ohne Kugel oder Gitter nur durch die Wirbelform im Becher.",
   "gegenueber": "BlenderBottle braucht die Drahtkugel, die klappert; elektrische Shaker brauchen Akku und Pflege des Motors.",
   "beleg": "fitnessvolt: 10 Best Shaker Bottles of 2026 (Leak-Tested); Funktionsweise aus_wissen."
  },
  "links": [
   {"shop": "Hersteller (Startseite)", "url": "https://helimix.com/"},
   amz("Helimix Shaker")
  ]
 },
 "geheimtipp": {
  "produkt": "Ninja Blast Max (BC251EU, Akku-Mixer)",
  "preis_ca_eur": 85,
  "preis_hinweis": "ca., Stand Nov 2026; UVP 99,99 €, oft 75–100 €",
  "warum": "Ein echter Akku-Mixer statt Shaker: zerkleinert gefrorene Beeren, Haferflocken und im Crush-Modus sogar Eis. 570-ml-Becher mit Trinkdeckel und Griff, bis 25 Mixvorgänge pro Ladung, USB-C. Für rund 50 € mehr als ein elektrischer Shaker bekommt man Smoothie und Proteinshake in einem Gerät.",
  "einzigartig": {
   "was_nur_er_kann": "Crush-Modus für Eis in einem tragbaren Akku-Mixer – laut rtings viel besser beim Eis als der normale Ninja Blast.",
   "gegenueber": "VOLTRX, Promixx und andere Shaker können weder Eis noch ganze Früchte (VOLTRX schreibt das selbst im ChillMix-Angebot); der günstigere Ninja Blast BC151 schafft vor allem weiche Zutaten.",
   "beleg": "rtings-Bewertung (über Suchergebnisse), Tom's Guide und TechRadar zum Blast Max; Herstellerangaben über Alternate (570 ml, 25 Mixvorgänge); testsieger.de-Test zum Blast BC151 (gut für weiche Zutaten)."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: Für Pulver reicht ein Shaker, wer Obst oder Eis will, holt sich den Blast Max. Kritik: Unter der Klinge schwer zu reinigen, der Becher ist eher klein, und mit Becher wiegt er fast 800 g. (Testberichte; Reddit war nicht direkt abrufbar)",
  "links": [
   {"shop": "Hersteller (Startseite)", "url": "https://ninjakitchen.de/"},
   amz("Ninja Blast Max BC251EU")
  ]
 },
 "alternativen": [
  {"produkt": "VOLTRX ChillMix (Edelstahl, 16 oz)", "wofuer": "isoliert, Motor magnetisch abnehmbar, Becher spülmaschinenfest, auch als Trinkflasche", "preis_ca_eur": 40},
  {"produkt": "Promixx Pro", "wofuer": "Wirbel-Shaker mit rund einem Monat Akku", "preis_ca_eur": 30},
  {"produkt": "BlenderBottle Classic / ProStak", "wofuer": "Klassiker mit Kugel und Pulverfächern", "preis_ca_eur": 15},
  {"produkt": "Ninja Blast (BC151EU)", "wofuer": "günstiger Akku-Mixer für weiche Zutaten", "preis_ca_eur": 55}
 ],
 "worauf_achten": [
  "Nur Pulver oder auch Obst und Eis? Danach Shaker oder Akku-Mixer wählen",
  "Dichtheit: Schraubdeckel mit Klappverschluss, über Kopf mit Wasser testen",
  "Wasserschutz des Sockels (IPX5/IPX7) und abnehmbarer Motor zum Spülen",
  "Laden per USB-C",
  "Füllmenge: Flüssigkeit plus Pulver muss passen (Gallium: 480 ml plus 3 Messlöffel)"
 ],
 "vermeiden": [
  "Elektrische Shaker mit fest verbautem Motor in die Spülmaschine stecken",
  "Kohlensäure oder heiße Getränke einfüllen (Überdruck)",
  "Eis oder Tiefkühlobst in Wirbel-Shaker – dafür sind sie nicht gebaut",
  "Fertigen Shake stundenlang warm in der Sporttasche lassen (Keime, Geruch)"
 ],
 "quellen": [
  {"titel": "Garage Gym Reviews: VOLTRX Gallium", "url": "https://www.garagegymreviews.com/equipment/voltrx-gallium-electric-protein-shaker-bottle", "art": "test"},
  {"titel": "Garage Gym Reviews: Promixx Pro", "url": "https://www.garagegymreviews.com/equipment/promixx-pro-electric-shaker-bottle", "art": "test"},
  {"titel": "Stack3d: VOLTRX ChillMix aus Edelstahl", "url": "https://www.stack3d.com/2025/11/voltrx-stainless-steel-shaker.html", "art": "presse"},
  {"titel": "fitnessvolt: 10 Best Shaker Bottles of 2026", "url": "https://fitnessvolt.com/best-shaker-bottles/", "art": "test"},
  {"titel": "Tom's Guide: Ninja Blast Max review", "url": "https://tomsguide.com/home/home-appliances/ninja-blast-max-review", "art": "test"},
  {"titel": "TechRadar: Ninja Blast Max review", "url": "https://www.techradar.com/home/juicers-blenders/ninja-blast-max-review", "art": "test"},
  {"titel": "testsieger.de: Ninja Blast im Test", "url": "https://www.testsieger.de/testportal/ninja-blast-im-test-eine-gute-wahl-fuer-unterwegs/", "art": "test"}
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-03 (neue VOLTRX-Modelle, Nachfolger Ninja Blast Max)"
})

json.dump(K, open(os.path.join(HIER, "teil_a.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("teil_a", len(K))
