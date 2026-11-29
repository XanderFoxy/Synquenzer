import json, os
HIER = os.path.dirname(os.path.abspath(__file__))

def amz(q):
    return {"shop": "Amazon.de (Suche)", "url": "https://www.amazon.de/s?k=" + q.replace(" ", "+")}

K = []

# 5 Kaffeevollautomat
K.append({
 "id": "kaffeevollautomat",
 "name": "Kaffeevollautomat",
 "warum_wichtig": "Espresso und Milchkaffee aus frischen Bohnen auf Knopfdruck – für viele das teuerste Küchengerät, also lohnt der genaue Vergleich.",
 "gral": {
  "produkt": "Jura E8 (Modell 2024)",
  "hersteller": "Jura",
  "preis_ca_eur": 1000,
  "preis_hinweis": "ca., Stand Nov 2026 (aus_wissen; ca. 950–1.150 €)",
  "warum": "In Foren und Tests die zuverlässige Premiumwahl zum Einschalten und Vergessen: Puls-Extraktion (P.E.P.) für Ristretto und Espresso, selbstreinigendes Milchsystem, Farbdisplay und App-Bedienung. Ein Tester verglich P.E.P. mit gleichmäßigem Durchfluss bei denselben Bohnen und fand den Espresso näher am Siebträger als bei jedem anderen Vollautomaten. Nachteil: Die Brühgruppe ist nicht herausnehmbar, Pflege nur über Reinigungsprogramme.",
  "einzigartig": {
   "was_nur_er_kann": "Puls-Extraktionsprozess (P.E.P.): Das Wasser wird in kurzen Stößen statt in einem gleichmäßigen Strom durch das Kaffeemehl gedrückt – das gibt kurzen Getränken mehr Aroma.",
   "gegenueber": "De'Longhi, Philips, Melitta, Siemens und Saeco extrahieren mit gleichmäßigem Wasserstrom; P.E.P. gibt es nur bei Jura.",
   "beleg": "Whole Latte Love: Review Jura E8 mit P.E.P.; Coffeeness: Jura-E8-Test."
  },
  "links": [
   {"shop": "Hersteller", "url": "https://www.jura.com/de-de"},
   amz("Jura E8 Kaffeevollautomat")
  ]
 },
 "preis_leistung": {
  "produkt": "Philips Series 3300 LatteGo (EP3343/EP3347)",
  "preis_ca_eur": 400,
  "preis_hinweis": "ca., Stand Nov 2026; ca. 399–480 € je nach Farbe",
  "warum": "Bester Einstieg für Milchgetränke: Das LatteGo-Milchsystem besteht aus zwei Teilen ohne Schläuche, ist in Sekunden abgespült und spülmaschinenfest. Keramikmahlwerk, im Coffeeness-Test leise (63 dB beim Mahlen), AquaClean-Filter. Kostet etwa 40 % eines Jura E8.",
  "einzigartig": {
   "was_nur_er_kann": "LatteGo: Milchaufschäumer ohne einen einzigen Schlauch – nur zwei Steckteile.",
   "gegenueber": "Jura, De'Longhi (LatteCrema-Karaffe), Melitta und Siemens führen die Milch durch Schläuche oder Leitungen, die gespült werden müssen.",
   "beleg": "Philips-Herstellerangaben; Coffeeness: Philips-3300-LatteGo-Test."
  },
  "links": [
   {"shop": "Hersteller (Startseite)", "url": "https://www.philips.de/"},
   amz("Philips 3300 LatteGo EP3343")
  ]
 },
 "geheimtipp": {
  "produkt": "De'Longhi Rivelia (EXAM440.55 bzw. Hot&Cold)",
  "preis_ca_eur": 630,
  "preis_hinweis": "ca., Stand Nov 2026; Herstellershop 559–630 €, früher UVP 799,90 €",
  "warum": "Für rund 60 % eines Jura E8: zwei austauschbare 250-g-Bohnenbehälter (z. B. Espresso-Bohne und entkoffeiniert), großes Farb-Touchdisplay, LatteCrema-Milchsystem, in der Hot&Cold-Variante auch kalter Milchschaum. netzwelt hob das Gerät im Vergleich von 19 Vollautomaten genau wegen dieser Besonderheit hervor.",
  "einzigartig": {
   "was_nur_er_kann": "Bean Switch: Bohnenbehälter in Sekunden tauschen; der Switch-Modus mahlt vorher die Restbohnen im Mahlwerk leer.",
   "gegenueber": "Jura E8, Philips LatteGo und die meisten Vollautomaten haben einen fest eingebauten Bohnenbehälter; Geräte mit zwei festen Bohnenkammern (z. B. Melitta Barista, Siemens EQ.900) kosten meist mehr (aus_wissen).",
   "beleg": "De'Longhi-Shopseite (zwei austauschbare 250-g-Behälter, Ersatzbehälter 15 €); Coffeeness: Rivelia-Test; netzwelt-Vergleich."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: De'Longhi ist die meistempfohlene Marke für den Alltag, Rivelia der aktuelle Liebling wegen des Bohnenwechsels; Jura kauft man, wenn man nie basteln will; Philips LatteGo, wenn man Milchschläuche hasst. (Vergleichsseiten mit Reddit-Bezug; Reddit war nicht direkt abrufbar)",
  "links": [
   {"shop": "Hersteller", "url": "https://www.delonghi.com/de-de/p/rivelia-rivelia-kaffeevollautomat-exam440.55.b/EXAM440.55.B.html"},
   amz("DeLonghi Rivelia")
  ]
 },
 "alternativen": [
  {"produkt": "Jura Z10", "wofuer": "Heiß- und Kaltextraktion für Cold-Brew-Getränke, Oberklasse", "preis_ca_eur": 2000},
  {"produkt": "Melitta Barista Smart / TS", "wofuer": "zwei feste Bohnenkammern, viele Rezepte", "preis_ca_eur": 900},
  {"produkt": "Philips Series 2300 LatteGo", "wofuer": "günstigster Einstieg mit schlauchlosem Milchsystem", "preis_ca_eur": 300},
  {"produkt": "De'Longhi Magnifica Evo", "wofuer": "einfach, robust, ohne viel Schnickschnack", "preis_ca_eur": 300}
 ],
 "worauf_achten": [
  "Herausnehmbare Brühgruppe (selbst abspülen) oder feste Gruppe mit Reinigungsprogramm",
  "Milchsystem mit oder ohne Schläuche – entscheidet über den täglichen Putzaufwand",
  "Entkalken ohne Sulfamidsäure und Stromverbrauch im Standby (Kriterien der Stiftung Warentest)",
  "Reparierbarkeit und Ersatzteile",
  "Mahlgrad fein genug einstellbar"
 ],
 "vermeiden": [
  "Nach Zahl der Rezepte kaufen – acht gute Getränke schlagen dreißig mittelmäßige",
  "Wasserfilter nicht wechseln und dann über Kalk klagen",
  "Gerät mit Milchschläuchen ohne automatische Spülung, wenn man ungern putzt",
  "Zum vollen Listenpreis kaufen: Rivelia, Philips und Jura sind fast immer reduziert"
 ],
 "quellen": [
  {"titel": "Stiftung Warentest: Kaffeevollautomaten im Test (2026: 36 Geräte, 13 neu)", "url": "https://www.test.de/kaffeevollautomat/", "art": "test"},
  {"titel": "Whole Latte Love: Review Jura E8 with PEP", "url": "https://wholelattelove.com/blogs/reviews/review-jura-e8-espresso-machine-with-pep", "art": "test"},
  {"titel": "Coffeeness: Jura E8 Review", "url": "https://www.coffeeness.de/en/jura-e8-review", "art": "test"},
  {"titel": "Coffeeness: De'Longhi Rivelia Test", "url": "https://www.coffeeness.de/delonghi-rivelia-test/", "art": "test"},
  {"titel": "Coffeeness: Philips 3300 LatteGo Test", "url": "https://www.coffeeness.de/philips-3300-lattego-test/", "art": "test"},
  {"titel": "netzwelt: 19 Kaffeevollautomaten im Test", "url": "https://www.netzwelt.de/news/260639-19-kaffeevollautomaten-test-platz-9-bietet-einzigartiges-feature.html", "art": "presse"},
  {"titel": "De'Longhi: Rivelia Produktseite", "url": "https://www.delonghi.com/de-de/p/rivelia-rivelia-kaffeevollautomat-exam440.55.b/EXAM440.55.B.html", "art": "hersteller"}
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-01 (Testsieger Stiftung Warentest 2026 freischalten, Nachfolger Jura E8)"
})

# 6 Siebträger
K.append({
 "id": "siebtraeger",
 "name": "Siebträgermaschine (Espresso von Hand)",
 "warum_wichtig": "Der beste Espresso zu Hause – vorausgesetzt, eine gute Mühle ist dabei; die Maschine entscheidet über Temperaturstabilität, Milchschaum und wie weit man sich entwickeln kann.",
 "gral": {
  "produkt": "Lelit Bianca V3 (PL162T)",
  "hersteller": "Lelit",
  "preis_ca_eur": 1900,
  "preis_hinweis": "ca., Stand Nov 2026; Händler ca. 1.829–2.044 € (Juni 2026)",
  "warum": "Dualboiler mit 0,8-l-Brüh- und 1,5-l-Dampfkessel, zwei PID-Regler, leise Rotationspumpe, Tank oder Festwasseranschluss. Das Holzpaddel an der E61-Brühgruppe regelt den Durchfluss während des Bezugs: sanft vorbrühen, Druck aufbauen, wieder abfallen lassen – wie bei einer Hebelmaschine. Die V3 bringt elektronisches Low-Flow und 4 Temperaturprofile.",
  "einzigartig": {
   "was_nur_er_kann": "Flow-Control-Paddel ab Werk plus Dualboiler plus Rotationspumpe in einer Maschine unter 2.000 € – Druckprofile von Hand ohne Nachrüstung.",
   "gegenueber": "La Marzocco Linea Micra (etwa doppelt so teuer, ohne Profiling ab Werk), Dualboiler von Profitec und ECM (Flow Control nur als Nachrüst-Kit), Sage Bambino und Gaggia (kein Dualboiler) – Vergleich teils aus_wissen.",
   "beleg": "roastmarket-Test Bianca V3 (Paddel, klare Empfehlung); Galaxus-Beschreibung V3 (Low-Flow, 4 Temperaturprofile); happycoffee und bluepick (Preise, Kesselgrößen)."
  },
  "links": [
   {"shop": "Hersteller", "url": "https://lelit.com/"},
   amz("Lelit Bianca V3 PL162T")
  ]
 },
 "preis_leistung": {
  "produkt": "Sage Bambino Plus",
  "preis_ca_eur": 380,
  "preis_hinweis": "ca., Stand Nov 2026 (aus_wissen; ca. 330–450 €); Mühle extra einplanen",
  "warum": "In etwa 3 Sekunden betriebsbereit (ThermoJet), sehr kompakt, und die Dampflanze schäumt die Milch automatisch auf die gewählte Temperatur und Schaumstärke – Latte Art ohne Übung. Viele Vergleiche 2026 nennen ihn die richtige Maschine für die meisten Einsteiger.",
  "einzigartig": {
   "was_nur_er_kann": "Automatische Milchaufschäumung mit Temperaturfühler am Kännchen in einer kleinen Siebträgermaschine.",
   "gegenueber": "Gaggia Classic Evo Pro, Profitec Go und Lelit-Einkreiser schäumen nur von Hand (aus_wissen).",
   "beleg": "Vergleichs-Guides 2026 (3-Sekunden-Aufheizzeit, automatische Milch); Sage-Herstellerangaben (aus_wissen)."
  },
  "links": [
   {"shop": "Hersteller", "url": "https://www.sageappliances.com/de-de"},
   amz("Sage Bambino Plus")
  ]
 },
 "geheimtipp": {
  "produkt": "Gaggia Classic Evo Pro (mit Gaggiuino-Umbau)",
  "preis_ca_eur": 450,
  "preis_hinweis": "ca., Stand Nov 2026 (aus_wissen); Umbauteile zusätzlich ca. 100–200 € (2022 ca. 100 $)",
  "warum": "Kommerzieller 58-mm-Siebträger, seit Jahrzehnten bewährte Technik, jedes Teil einzeln erhältlich. Mit dem Community-Projekt Gaggiuino (Mikrocontroller, Drucksensor, Thermoelement) bekommt sie Temperaturregelung, Pre-Infusion, Druck- und Flussprofile und Waagen-Steuerung – Funktionen, die sonst erst Maschinen ab etwa 2.000 € haben.",
  "einzigartig": {
   "was_nur_er_kann": "Für sie gibt es ein komplettes Umbauprojekt samt Software, das aus einer Einsteigermaschine eine Profiling-Maschine macht (Gaggiuino).",
   "gegenueber": "Bambino Plus, Profitec Go und Rancilio Silvia haben kein vergleichbar ausgereiftes Profiling-Umbauprojekt (aus_wissen).",
   "beleg": "Hackaday und Hackster zu Gaggiuino (Funktionsliste, ca. 100 $ Hardware 2022; Lizenz nicht kommerziell, nicht OSI-Open-Source)."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: Gaggia Classic Pro plus gute Mühle ist der Klassiker-Rat für Einsteiger mit Bastellust, Gaggiuino gilt als der Umbau schlechthin. Achtung: Eingriff am Netzspannungsgerät, Garantie erlischt – nur mit Elektrik-Erfahrung. (aus Wissen und Fachpresse; Reddit war nicht direkt abrufbar)",
  "links": [
   {"shop": "Hersteller", "url": "https://www.gaggia.com/"},
   {"shop": "Gaggiuino-Projekt", "url": "https://gaggiuino.github.io/"},
   amz("Gaggia Classic Evo Pro")
  ]
 },
 "alternativen": [
  {"produkt": "Decent DE1", "wofuer": "komplett programmierbare Druck- und Flussprofile mit Tablet, ideal für helle Röstungen", "preis_ca_eur": 4000},
  {"produkt": "La Marzocco Linea Micra", "wofuer": "Dualboiler im Gastro-Stil, App, sehr schneller Milchdampf", "preis_ca_eur": 3500},
  {"produkt": "Profitec Go", "wofuer": "PID ab Werk, robuste Einkreiser-Maschine", "preis_ca_eur": 800}
 ],
 "worauf_achten": [
  "Mindestens ein Drittel des Budgets für die Mühle",
  "PID-Temperaturregelung",
  "58-mm-Standard-Siebträger (Zubehör wie Siebe, Tamper, bodenloser Träger)",
  "Einkreiser, Zweikreiser oder Dualboiler: Wie viele Milchgetränke hintereinander?",
  "Aufheizzeit: E61-Gruppen brauchen 20–30 Minuten, Thermoblock Sekunden"
 ],
 "vermeiden": [
  "Teure Maschine mit billiger Mühle kombinieren",
  "Angaben wie 15 bar als Qualitätsmerkmal sehen – Espresso braucht rund 9 bar",
  "Gaggiuino-Umbau ohne Elektrik-Kenntnisse",
  "Maschinen mit druckunterstützten Sieben kaufen, wenn man das Handwerk lernen will"
 ],
 "quellen": [
  {"titel": "roastmarket: Lelit Bianca V3 im Test", "url": "https://www.roastmarket.de/magazin/die-lelit-bianca-v3/", "art": "test"},
  {"titel": "happycoffee: Lelit Bianca (Preise Juni 2026)", "url": "https://www.happycoffee.org/de-de/e/lelit-bianca", "art": "presse"},
  {"titel": "bluepick: Lelit Bianca PL162T V3", "url": "https://www.bluepick.de/siebtraegermaschinen/ahtgic7/lelit-bianca-pl162t-v3", "art": "test"},
  {"titel": "Home-Barista: Decent vs. La Marzocco Linea Micra", "url": "https://www.home-barista.com/advice/decent-vs-la-marzocco-linea-micra-t102113.html", "art": "reddit"},
  {"titel": "Hackaday: Homebrew Espresso Maker Modding with Gaggiuino", "url": "https://hackaday.com/2022/11/20/homebrew-espresso-maker-modding-with-gaggiuino", "art": "presse"},
  {"titel": "Hackster: Upgrade your Gaggia with Gaggiuino", "url": "https://www.hackster.io/news/upgrade-your-gaggia-espresso-machine-to-a-professional-level-with-gaggiuino-bc111cf568fc", "art": "presse"},
  {"titel": "Coffeeness: Best Espresso Machine for Beginners", "url": "https://www.coffeeness.de/en/best-espresso-machine-for-beginners/", "art": "test"}
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-04 (Bianca-Nachfolger? Preise Linea Micra und Decent, neue Profiling-Maschinen)"
})

# 7 Wasserkocher
K.append({
 "id": "wasserkocher",
 "name": "Wasserkocher",
 "warum_wichtig": "Wird mehrmals täglich benutzt: Für Tee und Filterkaffee entscheidet die Temperatur über den Geschmack, für alle zählen Tempo, Sicherheit und Schadstofffreiheit.",
 "gral": {
  "produkt": "Fellow Stagg EKG Pro",
  "hersteller": "Fellow",
  "preis_ca_eur": 140,
  "preis_hinweis": "ca., Stand Nov 2026; ca. 129–153 €",
  "warum": "Schwanenhals-Wasserkocher für Pour-Over und Tee: Temperatur in 1-Grad-Schritten, Warmhalten bis 60 Minuten, Farbdisplay, Signalton. In Vergleichen der genaueste: hält die Temperatur auf etwa ±0,5 °C. Der Ausgießer gibt einen sehr gleichmäßigen, dünnen Strahl. Schwächen: 0,9 l und nur 1.200 W (langsam), Menü nur auf Englisch.",
  "einzigartig": {
   "was_nur_er_kann": "Eingebaute Brüh-Stoppuhr im Sockel plus die genaueste Temperaturhaltung im Vergleich (±1 °F über bis zu 60 Minuten).",
   "gegenueber": "Cosori Gooseneck und klassische Temperatur-Wasserkocher (Rommelsbacher, Severin) haben keine Stoppuhr; Stoppuhr teils aus_wissen.",
   "beleg": "Vergleich Fellow vs. Cosori (Präzisionswert ±1 °F); Reviewed (Fellow als beste Upgrade-Wahl); bluepick (Ton, 1.200 W, Menü Englisch)."
  },
  "links": [
   {"shop": "Hersteller", "url": "https://fellowproducts.com/"},
   amz("Fellow Stagg EKG Pro")
  ]
 },
 "preis_leistung": {
  "produkt": "Rommelsbacher WK 3000 (Sunny)",
  "preis_ca_eur": 55,
  "preis_hinweis": "ca., Stand Nov 2026; ca. 50–70 €",
  "warum": "Stiftung Warentest 03/2025: bester Wasserkocher mit Temperaturwahl, gut (2,0). 1,7 Liter und 3.000 W – kocht also schnell. Für Grüntee (70–80 °C) genau genug.",
  "einzigartig": {
   "was_nur_er_kann": "Testsieger mit Temperaturwahl und 3.000 W – schneller als die meisten Temperatur-Wasserkocher.",
   "gegenueber": "Fellow (1.200 W) braucht deutlich länger, viele Geräte haben 2.200 W (z. B. Severin WK 3410).",
   "beleg": "t-online-Bericht zum Test 03/2025; heise-Preisvergleich (3.000 W, 1,7 l)."
  },
  "links": [
   {"shop": "Hersteller", "url": "https://www.rommelsbacher.de/"},
   amz("Rommelsbacher WK 3000")
  ]
 },
 "geheimtipp": {
  "produkt": "Cosori Schwanenhals-Wasserkocher (Original)",
  "preis_ca_eur": 60,
  "preis_hinweis": "ca., Stand Nov 2026 (aus_wissen)",
  "warum": "Reviewed kürt ihn zum besten elektrischen Schwanenhals-Wasserkocher: Er bestand alle Tests. Vergleiche sprechen von rund 90 % des Fellow-Erlebnisses für weniger als die Hälfte: fünf Temperatur-Voreinstellungen, 60 Minuten Warmhalten.",
  "einzigartig": {
   "was_nur_er_kann": "Kein echtes Alleinstellungsmerkmal: Sein Trumpf ist Fellow-ähnliche Präzision zum halben Preis.",
   "gegenueber": "Fellow Stagg EKG Pro (genauer, schöner, mit Stoppuhr, aber mehr als doppelt so teuer).",
   "beleg": "Reviewed: The best electric kettles; Vergleich Fellow vs. Cosori."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: Wer kein Designstück braucht, nimmt den Cosori; der Fellow ist schöner und genauer, kostet aber das Doppelte. (Vergleichsseiten; Reddit war nicht direkt abrufbar)",
  "links": [
   {"shop": "Hersteller (Startseite)", "url": "https://cosori.com/"},
   amz("Cosori Schwanenhals Wasserkocher")
  ]
 },
 "alternativen": [
  {"produkt": "Severin WK 3410", "wofuer": "Preistipp der Stiftung Warentest ohne Temperaturwahl, gut (2,2), 1 l", "preis_ca_eur": 30},
  {"produkt": "Fellow Corvo EKG", "wofuer": "Temperaturwahl mit normalem Ausgießer für Tee", "preis_ca_eur": 150},
  {"produkt": "Fellow Stagg EKG (ohne Pro)", "wofuer": "Vorgänger, teils teurer als der Pro – lohnt nicht", "preis_ca_eur": 190}
 ],
 "worauf_achten": [
  "Innenraum und Deckel ohne Kunststoff im Wasserkontakt (Edelstahl oder Glas)",
  "Temperaturwahl, wenn man Grüntee oder Pour-Over macht",
  "Herausnehmbarer Kalkfilter im Ausguss",
  "Leistung: 2.200–3.000 W kochen schnell, 1.200 W langsam",
  "Außenwand, die nicht heiß wird (Doppelwand)"
 ],
 "vermeiden": [
  "Billig-Kocher ohne Prüfzeichen – bei der Stiftung Warentest 03/2025 fielen zwei Geräte wegen Schadstoffen auf",
  "Kocher ohne Trockengehschutz",
  "Deckelmechanik nicht prüfen – Leser bemängeln sie beim Rommelsbacher"
 ],
 "quellen": [
  {"titel": "t-online: Stiftung Warentest hat Wasserkocher getestet (03/2025)", "url": "https://www.t-online.de/ratgeber/haushalt-und-wohnen/kuechengeraete/id_100618716/stiftung-warentest-hat-verschiedene-wasserkocher-getestet.html", "art": "presse"},
  {"titel": "Stiftung Warentest: Wasserkocher im Test – zwei fallen wegen Schadstoffen auf", "url": "https://www.test.de/news/Wasserkocher-im-Test-der-Stiftung-Warentest-Viele-Wasserkocher-koennen-ueberzeugen-zwei-fallen-wegen-Schadstoffen-auf-6257790-0/", "art": "test"},
  {"titel": "Reviewed: The best electric kettles", "url": "https://www.reviewed.com/cooking/best-right-now/the-best-electric-kettles", "art": "test"},
  {"titel": "Fellow Stagg EKG vs Cosori Gooseneck (2026)", "url": "https://thehomepicker.com/?p=10947", "art": "test"},
  {"titel": "bluepick: Fellow Stagg EKG Pro", "url": "https://www.bluepick.de/wasserkocher/h5l76zg/fellow-stagg-ekg-pro", "art": "test"},
  {"titel": "heise Preisvergleich: Rommelsbacher WK 3000", "url": "https://preisvergleich.heise.de/rommelsbacher-wk-3000-a3076826.html", "art": "presse"}
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-03 (neuer Wasserkocher-Test der Stiftung Warentest)"
})

# 8 Messer
K.append({
 "id": "kochmesser",
 "name": "Kochmesser",
 "warum_wichtig": "Ein wirklich gutes Kochmesser erledigt 90 % der Schneidearbeit – Messerblöcke mit 15 Teilen braucht kaum jemand.",
 "gral": {
  "produkt": "Mac Professional MTH-80 (20 cm, mit Grübchen)",
  "hersteller": "Mac Knife (Japan)",
  "preis_ca_eur": 190,
  "preis_hinweis": "ca., Stand Nov 2026 (aus_wissen; ca. 170–220 €)",
  "warum": "Seit über zwanzig Jahren Empfehlung von Profiköchen und Kochschulen; laut Berichten bestes Allround-Kochmesser bei NYT Wirecutter und Platz 1 bei BestReviews 2026. Dünne Klinge (gemessen 2,1 mm, Herstellerangabe 2,5 mm) aus hartem Stahl um 59–61 HRC: bleibt lange scharf und schneidet Zwiebeln und Kräuter, ohne zu quetschen. Die Grübchen helfen, dass Kartoffel- und Apfelscheiben weniger kleben.",
  "einzigartig": {
   "was_nur_er_kann": "Japanisch dünne, harte Klinge mit westlichem Profil und Kropf – Gyuto-Schärfe mit der Handhabung eines europäischen Kochmessers.",
   "gegenueber": "Wüsthof Classic und Zwilling Pro sind dicker und weicher (ca. 56–58 HRC, aus_wissen) und brauchen öfter Nachschliff; reine Gyutos wie Tojiro DP haben keinen Kropf und ein flacheres Profil.",
   "beleg": "TechGearLab-Test (2,10 mm gemessen), Mac-Herstellerseite (2,5 mm, Grübchen), Prudent Reviews (HRC 59, NYT-Bestwahl), Cutlery and More (61 HRC) – Härteangaben schwanken je nach Quelle."
  },
  "links": [
   {"shop": "Hersteller", "url": "https://www.macknife.com/collections/chefs-knives/products/professional-series-8-chefs-knife-with-dimples-mth-80"},
   amz("Mac MTH-80 Kochmesser")
  ]
 },
 "preis_leistung": {
  "produkt": "Victorinox Swiss Classic / Fibrox Kochmesser 20 cm",
  "preis_ca_eur": 40,
  "preis_hinweis": "ca., Stand Nov 2026 (aus_wissen)",
  "warum": "Favorit von America's Test Kitchen (Stand Juli 2026): leicht, rutschfester Griff, scharf ab Werk, für etwa ein Fünftel des Mac-Preises. Der weichere Stahl verzeiht Fehler und ist leicht nachzuschärfen. Einzelne Käufer bekamen stumpfe Exemplare (BestReviews).",
  "einzigartig": {
   "was_nur_er_kann": "Gastronomie-Standard mit hygienischem, rutschfestem Kunststoffgriff zum Taschengeldpreis.",
   "gegenueber": "Holzgriff-Messer (Wüsthof Classic Ikon, Mac) sind empfindlicher bei Nässe und kosten das Drei- bis Fünffache.",
   "beleg": "America's Test Kitchen Buying Guide (Update Juli 2026); BestReviews (Budget-Wahl)."
  },
  "links": [
   {"shop": "Hersteller", "url": "https://www.victorinox.com/de-DE/"},
   amz("Victorinox Kochmesser 20 cm Swiss Classic")
  ]
 },
 "geheimtipp": {
  "produkt": "Tojiro DP Gyuto 210 mm (F-808)",
  "preis_ca_eur": 85,
  "preis_hinweis": "ca., Stand Nov 2026 (aus_wissen; ca. 70–100 €)",
  "warum": "Kern aus VG10-Stahl mit ca. 60 HRC, ummantelt von rostfreiem Stahl – fast Mac-Schärfe zum halben Preis. Händler und Tester nennen es eines der besten Preis-Leistungs-Messer überhaupt; bessere Messer kosten meist das Zwei- bis Dreifache. Ab Werk sehr scharf.",
  "einzigartig": {
   "was_nur_er_kann": "Dreilagiger VG10-Stahl mit rund 60 HRC unter 100 €.",
   "gegenueber": "Victorinox und Wüsthof nutzen in dieser Preisklasse weicheren Monostahl um 56 HRC (aus_wissen).",
   "beleg": "Chef Knives To Go, Knifewear, The Rational Kitchen, Nothing But Knives (Stahl, Härte, Wertung)."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: Auf r/chefknives der Standardrat für das erste japanische Messer – danach kommt oft der Wunsch nach Takamura oder Misono. Griff schlicht, Klingenrücken etwas kantig. (aus Wissen; Reddit war nicht direkt abrufbar)",
  "links": [
   {"shop": "Fachhändler (Knifewear)", "url": "https://knifewear.com/products/tojiro-dp-gyuto-210mm-f-808"},
   amz("Tojiro DP Gyuto 210 F-808")
  ]
 },
 "alternativen": [
  {"produkt": "Wüsthof Classic Kochmesser 20 cm", "wofuer": "geschmiedet, robust, verzeiht grobe Arbeit", "preis_ca_eur": 130},
  {"produkt": "Misono UX10 Gyuto 210 mm", "wofuer": "Upgrade: sehr fein, rostfrei, edle Verarbeitung", "preis_ca_eur": 220},
  {"produkt": "Takamura R2 Migaki Gyuto 210 mm", "wofuer": "extrem dünn, Pulverstahl, Liebling der Enthusiasten", "preis_ca_eur": 180},
  {"produkt": "Kombi-Schleifstein 1000/6000", "wofuer": "Pflicht für japanische Messer", "preis_ca_eur": 40}
 ],
 "worauf_achten": [
  "Härte: 56–58 HRC robust und leicht zu schärfen, 59–62 HRC länger scharf, aber spröder",
  "Klingenstärke am Rücken und direkt hinter der Schneide (dünn schneidet besser)",
  "Griff in der eigenen Hand (Zangengriff an der Klinge)",
  "Schärfen einplanen: Schleifstein oder Schärfdienst",
  "Länge 20–21 cm für Allround"
 ],
 "vermeiden": [
  "Messerblock-Sets mit vielen mittelmäßigen Messern",
  "Keramikmesser als Hauptmesser (bricht, kaum nachschärfbar)",
  "Durchzieh-Schärfer mit Hartmetall-Kerben – ruinieren harte Schneiden",
  "Harte japanische Messer für Knochen oder Gefrorenes",
  "Schneidebretter aus Glas oder Stein"
 ],
 "quellen": [
  {"titel": "America's Test Kitchen: Essential Knives", "url": "https://www.americastestkitchen.com/buying-guides/421-essential-knives-for-every-kitchen", "art": "test"},
  {"titel": "BestReviews: Best chef's knives", "url": "https://bestreviews.com/kitchen/knives/best-chefs-knives", "art": "test"},
  {"titel": "TechGearLab: Mac Professional MTH-80", "url": "https://techgearlab.com/reviews/kitchen/chef-knife/mac-professional-series-8-with-dimples-mth-80", "art": "test"},
  {"titel": "Prudent Reviews: Mac Knives Review", "url": "https://prudentreviews.com/mac-knives-review/", "art": "test"},
  {"titel": "The Rational Kitchen: Tojiro Knife Review", "url": "https://therationalkitchen.com/tojiro-knife-review/", "art": "test"},
  {"titel": "Chef Knives To Go: Tojiro DP", "url": "https://chefknivestogo.com/tojiro-dp-f-8081.html", "art": "presse"},
  {"titel": "Stiftung Warentest: Kochmesser im Test (älterer Test)", "url": "https://www.test.de/Kochmesser/", "art": "test"}
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-06 (Messer ändern sich kaum – nur Preise und Verfügbarkeit prüfen)"
})

# 9 Pfannen
K.append({
 "id": "pfannen",
 "name": "Bratpfannen (Edelstahl, Eisen, Antihaft)",
 "warum_wichtig": "Die Pfanne entscheidet über Kruste und Bratergebnis – und bei Beschichtungen über PFAS und Lebensdauer.",
 "gral": {
  "produkt": "Demeyere Proline 7 (28 cm)",
  "hersteller": "Demeyere (Zwilling-Gruppe, Belgien)",
  "preis_ca_eur": 215,
  "preis_hinweis": "ca., Stand Nov 2026; ca. 185–259 € (UVP 259 €)",
  "warum": "Siebenlagiges Edelstahl-Aluminium-Material bis zum Rand, 4,8 mm stark: speichert Hitze fast wie Gusseisen und verteilt sie gleichmäßig – ideal für Steak-Kruste und Pfannensoßen. Silvinox-Oberflächenbehandlung hält den Stahl silbern und leichter sauber, TriplInduc-Boden für Induktion. Hält bei normaler Pflege ein Leben lang.",
  "einzigartig": {
   "was_nur_er_kann": "Sieben Lagen bis zum Rand mit 4,8 mm Wandstärke – deutlich mehr als übliche Mehrschicht-Pfannen; dazu Silvinox-Oberfläche.",
   "gegenueber": "All-Clad D3, WMF, Fissler und Made In nutzen meist drei- oder fünflagiges, dünneres Material (aus_wissen).",
   "beleg": "Zwilling/Demeyere-Produktseite (7-Schicht-Material bis zum Rand, 4,8 mm, Silvinox, TriplInduc); Reddit-Auswertung (Demeyere als Edelstahl fürs Leben)."
  },
  "links": [
   {"shop": "Hersteller", "url": "https://www.zwilling.com/de/demeyere-proline-7-bratpfanne-28-cm-18%2F10-edelstahl-silber-40850-938-0/40850-938-0.html"},
   amz("Demeyere Proline 7 Bratpfanne 28")
  ]
 },
 "preis_leistung": {
  "produkt": "de Buyer Mineral B (28 cm, Karbonstahl)",
  "preis_ca_eur": 60,
  "preis_hinweis": "ca., Stand Nov 2026 (aus_wissen)",
  "warum": "Eisenpfanne aus Frankreich mit Bienenwachs-Schutzschicht: wird mit jeder Nutzung antihaftender, verträgt Höchsthitze, Induktion und Backofen – ohne Beschichtung, ohne PFAS. In Reddit-Auswertungen die meistgenannte Pfanne fürs Leben, die beschichtete Pfannen ersetzen kann. Dicker Stahl, verzieht sich kaum; Nachteil: schwer, will gepflegt werden.",
  "einzigartig": {
   "was_nur_er_kann": "Natürliche Antihaftschicht durch Einbrennen statt chemischer Beschichtung – wird mit den Jahren besser statt schlechter.",
   "gegenueber": "Beschichtete Pfannen (PTFE oder Keramik) verlieren die Antihaftwirkung nach einigen Jahren; Edelstahl bleibt immer haftend.",
   "beleg": "GummySearch-Reddit-Auswertung (Mineral B und Fissler Original-Profi als Top-Wahl), de-Buyer-Herstellerangaben."
  },
  "links": [
   {"shop": "Hersteller", "url": "https://www.debuyer.com/"},
   amz("de Buyer Mineral B 28")
  ]
 },
 "geheimtipp": {
  "produkt": "Rösle Silence Pro (Keramik-Antihaft, 28 cm)",
  "preis_ca_eur": 70,
  "preis_hinweis": "ca., Stand Nov 2026 (aus_wissen)",
  "warum": "Für Eier, Pfannkuchen und Fisch braucht es Antihaft – und hier gibt es fast nur Enttäuschungen: Im Test der Stiftung Warentest 1/2025 waren nur 2 von 13 Keramikpfannen gut. Die Rösle Silence Pro war die beste (2,3), vor allem beim Braten und bei der Sicherheit. PTFE-frei.",
  "einzigartig": {
   "was_nur_er_kann": "Beste Keramik-Antihaftpfanne im aktuellen Test der Stiftung Warentest – eine von nur zwei mit gut.",
   "gegenueber": "Tefal Renewal, Berndes b.free, Fissler Ceratal Comfort, Woll eco logic und die Lidl-Pfanne erreichten kein gut; nur die Ballarini Ledro (2,4) kam ebenfalls auf gut.",
   "beleg": "Chip-Bericht über Stiftung Warentest 1/2025 (via Yahoo); test.de-Pfannentest (Modellliste)."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: Eine Antihaftpfanne nur für Empfindliches, alles andere in Eisen oder Edelstahl; Antihaftpfannen sind Verschleißteile, also nicht viel Geld hineinstecken. (aus Wissen; Reddit war nicht direkt abrufbar)",
  "links": [
   {"shop": "Hersteller (Startseite)", "url": "https://www.roesle.de/"},
   amz("Rösle Silence Pro Pfanne")
  ]
 },
 "alternativen": [
  {"produkt": "Lodge Gusseisenpfanne 26 cm", "wofuer": "günstig, unverwüstlich, schwer", "preis_ca_eur": 40},
  {"produkt": "Fissler Original-Profi Collection Bratpfanne", "wofuer": "Edelstahl aus Deutschland, sehr langlebig", "preis_ca_eur": 120},
  {"produkt": "Ballarini Ledro", "wofuer": "zweite gute Keramikpfanne bei Stiftung Warentest 1/2025 (2,4)", "preis_ca_eur": 40}
 ],
 "worauf_achten": [
  "Material nach Zweck: Edelstahl für Soßen und Kruste, Eisen für große Hitze, Antihaft nur für Empfindliches",
  "Bodenstärke und Induktionstauglichkeit",
  "Ofenfest (Metallgriff)",
  "Gewicht: 28–32 cm Eisen oder dicker Edelstahl ist schwer",
  "PFAS-frei, wenn gewünscht (Keramik, Edelstahl, Eisen)"
 ],
 "vermeiden": [
  "Teure beschichtete Pfannen – Stiftung Warentest: teure Pfannen enttäuschten",
  "Antihaftpfannen leer auf höchster Stufe vorheizen",
  "Eisen- und Gusspfannen in die Spülmaschine",
  "Dünne Billig-Edelstahlpfannen, die sich auf Induktion verziehen"
 ],
 "quellen": [
  {"titel": "Stiftung Warentest: Pfannen im Test", "url": "https://www.test.de/Pfannen-im-Test-5440108-0/", "art": "test"},
  {"titel": "Stiftung Warentest: Antihaftpfannen – teure Pfannen enttäuschen", "url": "https://www.test.de/news/Antihaftpfannen-im-Test-der-Stiftung-Warentest-Teure-Pfannen-enttaeuschen-sehr-guenstige-Lidl-Pfanne-im-guten-Mittelfeld-6274298-0/", "art": "test"},
  {"titel": "Yahoo/Chip: Antihaft-Pfannen bei Stiftung Warentest", "url": "https://de.nachrichten.yahoo.com/antihaft-pfannen-stiftung-warentest-nummer-112300381.html", "art": "presse"},
  {"titel": "GummySearch: Pans reviews from Reddit", "url": "https://gummysearch.com/tools/best-products/pans/", "art": "reddit"},
  {"titel": "Zwilling: Demeyere Proline 7 Bratpfanne 28 cm", "url": "https://www.zwilling.com/de/demeyere-proline-7-bratpfanne-28-cm-18%2F10-edelstahl-silber-40850-938-0/40850-938-0.html", "art": "hersteller"},
  {"titel": "de Buyer: Carbon Steel Collections", "url": "https://www.debuyer-usa.com/pages/carbon-steel-collections", "art": "hersteller"}
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-01 (neuer Pfannentest der Stiftung Warentest, Preise)"
})

# 10 Wasserfilter
K.append({
 "id": "wasserfilter",
 "name": "Wasserfilter (Tischfilter, Untertisch, Osmose)",
 "warum_wichtig": "Viele kaufen Filter aus Sorge – die ehrliche Antwort spart Geld und Keime: Deutsches Leitungswasser ist streng kontrolliert, seit Januar 2026 auch auf PFAS.",
 "gral": {
  "produkt": "Carbonit Aktivkohle-Blockfilter (Auftisch Vario-HP oder Untertisch) mit PFAS-Kombipatrone",
  "hersteller": "Carbonit",
  "preis_ca_eur": 300,
  "preis_hinweis": "ca., Stand Nov 2026 (aus_wissen; Gerät je nach Ausführung ca. 200–400 €, Patrone ca. alle 6 Monate)",
  "warum": "Gesinterter Aktivkohle-Block mit sehr feinen Poren (Premium-Patrone 0,3 µm) hält Chlor, Geschmacksstoffe und viele organische Spurenstoffe zurück; die Kombipatrone aus Aktivkohle und Absorberharz zielt zusätzlich auf PFAS. Mineralien bleiben drin, kein Abwasser, kein Strom, kein Tank. Sinnvoll für Geschmack und bei Sorge um Spurenstoffe – nötig ist er bei normalem Leitungswasser nicht.",
  "einzigartig": {
   "was_nur_er_kann": "Filterpatrone aus gesinterter Aktivkohle plus PFAS-Absorberharz, deren PFAS-Rückhalt 2026 vom ISWA der Universität Stuttgart untersucht wurde – ohne Mineralien zu entfernen.",
   "gegenueber": "Tischfilter-Kannen (Brita, BWT) nutzen loses Granulat und Ionentauscher, verkeimen schnell und haben kaum PFAS-Daten; Umkehrosmose entfernt zwar fast alles, verwirft aber pro Liter etwa 2–3 Liter Wasser und entmineralisiert.",
   "beleg": "ISWA-PFAS-Report 2026 (in Zusammenarbeit mit Carbonit/instrAction – nicht unabhängig); Carbonit-Datenblatt (Herstellerangabe: EPA-Werte für PFOA/PFOS werden erreicht); Stiftung Warentest Wasserfilter 2022."
  },
  "links": [
   {"shop": "Hersteller", "url": "https://www.carbonit.com/"},
   amz("Carbonit Vario HP")
  ]
 },
 "preis_leistung": {
  "produkt": "Kein Filter: Leitungswasser (bei Altbau vorher testen lassen)",
  "preis_ca_eur": 0,
  "preis_hinweis": "Wasseranalyse beim Versorger meist kostenlos; Laboranalyse für Blei bei Altbau ca. 30–100 € (aus_wissen)",
  "warum": "Stiftung Warentest 2022: Tischfilter (u. a. Brita, BWT, Philips) überflüssig bis schädlich – Keime in allen Kannen, Schimmel in einer, Enthärtung nach wenigen Litern kaum noch messbar. Seit 12.01.2026 gilt ein Grenzwert für PFAS im Trinkwasser (Summe von 20 PFAS: 0,1 µg/l; ab 12.01.2028 zusätzlich 0,02 µg/l für vier besonders kritische). Probleme entstehen meist erst in alten Hausleitungen (Blei in Häusern vor 1973).",
  "einzigartig": {
   "was_nur_er_kann": "Kostet nichts, verkeimt nicht und wird vom Versorger laufend überwacht.",
   "gegenueber": "Jeder Filter kann ohne Wartung zur Keimquelle werden (Öko-Test, Verbraucherzentrale).",
   "beleg": "Stiftung Warentest Wasserfilter 2022; Umweltbundesamt und ZDF zu den PFAS-Grenzwerten; Öko-Test und Verbraucherzentrale Hamburg."
  },
  "links": [
   {"shop": "Verbraucherzentrale (Ratgeber)", "url": "https://www.verbraucherzentrale.de/wissen/umwelt-haushalt/wasser/wasserfilter-sind-sie-aus-hygienischer-sicht-notwendig-5534"},
   {"shop": "Amazon.de (Suche: Trinkwasser-Test)", "url": "https://www.amazon.de/s?k=Trinkwasser+Test+Labor"}
  ]
 },
 "geheimtipp": {
  "produkt": "Waterdrop G3P800 (tanklose Umkehrosmose mit Remineralisierung)",
  "preis_ca_eur": 550,
  "preis_hinweis": "ca., Stand Nov 2026 (aus_wissen; mit Remineralisierungs-Stufe; Filter herstellergebunden)",
  "warum": "Nur für echte Problemfälle (Hausbrunnen, alte Leitungen, Messwerte über Grenzwert): höchste Wertung aller tanklosen Osmoseanlagen im Labortest von Water Filter Guru (9,21/10), zertifiziert nach NSF/ANSI 42, 53, 58 und 372. Ohne Tank kommt das Wasser direkt aus der Membran, mit Remineralisierungs-Stufe fehlen nicht alle Mineralien.",
  "einzigartig": {
   "was_nur_er_kann": "Tanklose Osmose mit hohem Durchfluss (800 Gallonen/Tag) und NSF-58-Zertifikat – kein stehendes Wasser im Speichertank, in dem Keime wachsen.",
   "gegenueber": "Klassische Osmoseanlagen mit Drucktank speichern Wasser stundenlang; Aktivkohlefilter senken Nitrat und gelöste Salze nicht.",
   "beleg": "Water Filter Guru (Labortest), Reviewed (Zertifikate), Bob Vila (herstellergebundene Filter, Wechsel 6 Monate bis 2 Jahre)."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: Erst testen, dann filtern. In US-Foren gilt Osmose als 'alles raus'-Lösung; in Deutschland raten Verbraucherschützer davon als Dauerlösung ab (Mineralien fehlen, viel Abwasser). (aus Wissen; Reddit war nicht direkt abrufbar)",
  "links": [
   {"shop": "Hersteller", "url": "https://www.waterdropfilter.com/"},
   amz("Waterdrop G3P800")
  ]
 },
 "alternativen": [
  {"produkt": "Brita-Kanne (z. B. Marella)", "wofuer": "nur gegen Kalk in Tee und Kaffee; Kartusche alle 4 Wochen, kühl lagern", "preis_ca_eur": 20},
  {"produkt": "Grohe Blue Home", "wofuer": "Untertisch mit Kühlung und Sprudel – Komfort statt Gesundheit", "preis_ca_eur": 1200},
  {"produkt": "Waterdrop X12", "wofuer": "größere Osmoseanlage mit Display für Vielverbraucher", "preis_ca_eur": 900}
 ],
 "worauf_achten": [
  "Erst testen: Wasseranalyse des Versorgers, bei Altbau eigene Probe (Blei, Kupfer)",
  "Zertifikate: NSF/ANSI 53 (Schadstoffe), 58 (Osmose), 401 (Spurenstoffe), in Deutschland DVGW",
  "Folgekosten der Patronen pro Jahr",
  "Wechselintervall einhalten – sonst Keimschleuder",
  "Bei Osmose: Abwasser-Verhältnis und Remineralisierung"
 ],
 "vermeiden": [
  "Tischfilter-Kannen, die man nicht regelmäßig wechselt und kühl lagert",
  "Osmose als 'gesünder' für alle – entmineralisiertes Wasser bringt bei deutschem Leitungswasser meist keinen Vorteil",
  "Wunderfilter mit 'Energetisierung' oder 'Strukturierung'",
  "Küchenfilter gegen Legionellen – die kommen aus Warmwasserleitungen"
 ],
 "quellen": [
  {"titel": "Stiftung Warentest: Wasserfilter im Test – überflüssig bis schädlich", "url": "https://www.test.de/Wasserfilter-im-Test-Ueberfluessig-bis-schaedlich-4840828-0/", "art": "test"},
  {"titel": "Stiftung Warentest Presse: Wasserfilter – kein einziger ist empfehlenswert", "url": "https://www.test.de/presse/pressemitteilungen/Wasserfilter-Kein-einziger-ist-empfehlenswert-5895997-0/", "art": "test"},
  {"titel": "Öko-Test: Sind Wasserfilter wie Brita und Co. sinnvoll?", "url": "https://www.oekotest.de/essen-trinken/Wasser-filtern-Sind-Wasserfilter-wie-Brita-und-Co-sinnvoll-_600943_1.html", "art": "test"},
  {"titel": "Verbraucherzentrale: Wasserfilter aus hygienischer Sicht", "url": "https://www.verbraucherzentrale.de/wissen/umwelt-haushalt/wasser/wasserfilter-sind-sie-aus-hygienischer-sicht-notwendig-5534", "art": "presse"},
  {"titel": "ZDFheute: PFAS-Grenzwerte im Trinkwasser verschärft", "url": "https://www.zdfheute.de/wissen/pfas-trinkwasser-grenzwert-trinkwasserverordnung-100.html", "art": "presse"},
  {"titel": "Umweltbundesamt: Empfehlung zu PFAS-20 und PFAS-4", "url": "https://www.umweltbundesamt.de/system/files/document/uba_empfehlung_umgang_abweichungen_pfas20_und_4.pdf", "art": "presse"},
  {"titel": "Utopia: Osmosewasser – gesund oder Hype?", "url": "https://utopia.de/ratgeber/osmosewasser-gesundes-wasser-oder-unnoetiger-hype_143107/", "art": "presse"},
  {"titel": "Water Filter Guru: Waterdrop G3P800 Labortest", "url": "https://waterfilterguru.com/waterdrop-g3p800-review", "art": "test"},
  {"titel": "ISWA Uni Stuttgart: PFAS-Entfernung aus Trinkwasser", "url": "https://www.iswa.uni-stuttgart.de/tuc/projects/removal-of-per--and-polyfluoroalkyl-substances-pfas-from-drinking-water/", "art": "test"}
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-01 (erste Messdaten zum PFAS-Grenzwert 2026, neuer Filtertest der Stiftung Warentest)"
})

json.dump(K, open(os.path.join(HIER, "teil_b.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("teil_b", len(K))
