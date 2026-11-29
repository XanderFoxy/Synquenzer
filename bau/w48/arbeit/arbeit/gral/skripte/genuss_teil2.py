# Genuss, Teil 2: Kaffeebohnen, Schwarztee, Cola, alkoholfreies Bier, Nuss-Nougat-Creme
from urllib.parse import quote_plus

def amz(q):
    return {"shop": "Amazon.de (Suche)", "url": "https://www.amazon.de/s?k=" + quote_plus(q)}

def her(url, name="Hersteller (Startseite)"):
    return {"shop": name, "url": url}

WP = "presse"

K2 = []

K2.append({
 "id": "kaffeebohnen",
 "name": "Kaffeebohnen (Espresso & Vollautomat)",
 "warum_wichtig": "Die Bohne entscheidet mehr über den Geschmack als die Maschine; Frische (Röstdatum) ist dabei wichtiger als die Marke.",
 "konsens_staerke": {"stufe": "hoch", "warum": "In Kaffee-Foren gilt fast einstimmig: frisch geröstet schlägt jede Supermarktbohne; unter den Supermarktbohnen ist Lavazza Super Crema die Standardempfehlung."},
 "gral": {
  "produkt": "Lavazza Super Crema (1 kg)",
  "hersteller": "Lavazza",
  "preis_ca_eur": 20,
  "preis_hinweis": "ca., Stand Nov 2026, Beutel 1 kg; Kaffeepreise sind seit 2024 stark gestiegen (aus_wissen)",
  "warum": "Die Supermarktbohne, die in Espresso-Foren am häufigsten empfohlen wird: mittlere Röstung, Mischung aus Arabica und Robusta, mild-nussig mit dicker Crema. Sie verzeiht viel, läuft im Vollautomaten wie im Siebträger und ist überall zu bekommen.",
  "einzigartig": {
   "was_nur_er_kann": "Ehrlich gesagt keine technische Alleinstellung. Die Besonderheit ist die Gutmütigkeit: Durch den Robusta-Anteil bildet sie auch nach Wochen im Regal noch eine stabile Crema, und die Mischung bleibt seit Jahren gleich – darum ist sie der Bezugspunkt, an dem andere Bohnen gemessen werden.",
   "gegenueber": "Reine Arabica-Supermarktbohnen (z. B. viele ‚Caffè Crema‘-Sorten) verlieren nach dem Öffnen schneller Crema und Aroma.",
   "beleg": "aus_wissen (Foren-Konsens r/espresso; Mischungsangabe laut Verpackung)."
  },
  "links": [her("https://www.lavazza.de"), amz("Lavazza Super Crema 1kg")]
 },
 "preis_leistung": {
  "produkt": "Tchibo Barista Caffè Crema (1 kg)",
  "preis_ca_eur": 18,
  "preis_hinweis": "ca., Stand Nov 2026, Beutel 1 kg; oft im Angebot (aus_wissen)",
  "warum": "In Deutschland die günstige Allround-Bohne für Vollautomaten: mild, wenig Säure, in fast jedem Supermarkt und in Tchibo-Filialen. Im Angebot spürbar billiger als Lavazza.",
  "links": [her("https://www.tchibo.de"), amz("Tchibo Barista Caffè Crema 1kg")]
 },
 "geheimtipp": {
  "produkt": "Coffee Circle (Berliner Rösterei, z. B. ‚Yirgacheffe‘ oder ‚Espresso Classico‘)",
  "preis_ca_eur": 32,
  "preis_hinweis": "ca., Stand Nov 2026, pro kg (aus_wissen)",
  "warum": "Für rund ein Drittel mehr pro Kilo bekommt man frisch gerösteten Spezialitätenkaffee mit Röstdatum statt Wochen bis Monate alter Supermarktware. Der Unterschied ist sofort zu schmecken: deutlich mehr Frucht und Süße, weniger Bitterkeit. Versand direkt nach Hause, auch im Abo.",
  "einzigartig": {
   "was_nur_er_kann": "Ein Berliner Start-up, das Kaffee direkt in Äthiopien und anderen Ländern einkauft, mit Röstdatum versendet und pro Kilo einen festen Betrag in Projekte im Anbauland gibt.",
   "gegenueber": "Lavazza, Tchibo, Dallmayr und Eigenmarken drucken nur ein Mindesthaltbarkeitsdatum, kein Röstdatum, und haben keine so direkte Lieferkette.",
   "beleg": "aus_wissen (Herstellerangaben; Seite in dieser Recherche nicht abrufbar)."
  },
  "worauf_die_leute_schwoeren": "In r/espresso und r/Kaffee lautet die Regel sinngemäß: ‚Kauf Bohnen mit Röstdatum, nicht älter als vier bis sechs Wochen – das bringt mehr als jede neue Mühle‘ (aus_wissen).",
  "links": [her("https://www.coffeecircle.com"), amz("Coffee Circle Kaffeebohnen")]
 },
 "alternativen": [
  {"produkt": "Rösterei vor Ort", "wofuer": "Frischeste Bohnen, Beratung, oft gleicher Preis wie Coffee Circle", "preis_ca_eur": 30},
  {"produkt": "Dallmayr Crema d'Oro", "wofuer": "Sehr milde Alternative aus dem Supermarkt", "preis_ca_eur": 19}
 ],
 "worauf_achten": [
  "Röstdatum (nicht nur Mindesthaltbarkeit): ideal 1–6 Wochen alt.",
  "Ganze Bohnen statt Pulver, erst kurz vor dem Brühen mahlen.",
  "Röstgrad passend zur Maschine: Vollautomat eher mittel, Siebträger mittel bis dunkel.",
  "Ventil-Beutel, nach dem Öffnen luftdicht und dunkel lagern."
 ],
 "vermeiden": [
  "Sehr ölige, dunkel glänzende Bohnen im Vollautomaten: Das Öl verklebt das Mahlwerk.",
  "Großpackungen kaufen, die man nicht in etwa vier Wochen verbraucht."
 ],
 "quellen": [
  {"titel": "r/espresso (Community, kein einzelner Thread geprüft)", "url": "https://www.reddit.com/r/espresso/", "art": "reddit"},
  {"titel": "r/Kaffee (Community, kein einzelner Thread geprüft)", "url": "https://www.reddit.com/r/Kaffee/", "art": "reddit"}
 ],
 "sicherheit": "aus_wissen",
 "neu_pruefen": "2027-03 (Stiftung-Warentest-Ergebnisse zu Espresso/Crema nachtragen; Kaffeepreise)"
})

K2.append({
 "id": "schwarztee",
 "name": "Schwarztee",
 "warum_wichtig": "Kräftiger Schwarztee ist in Norddeutschland und Großbritannien Alltagskultur; Mischung und Wasserhärte machen den Unterschied.",
 "konsens_staerke": {"stufe": "mittel", "warum": "In Deutschland ist Ostfriesentee der Inbegriff von kräftigem Tee; international schwören Tee-Foren auf Yorkshire Tea."},
 "gral": {
  "produkt": "Bünting Grünpack (Echter Ostfriesentee)",
  "hersteller": "Bünting Tee (Leer, gegründet 1806)",
  "preis_ca_eur": 3.5,
  "preis_hinweis": "ca., Stand Nov 2026, lose, 250 g (aus_wissen)",
  "warum": "Der Klassiker der ostfriesischen Teekultur: eine Mischung überwiegend aus Assam, sehr dunkel, kräftig und malzig. Er ist gemacht für Kluntje (Kandis) und Sahne, hält aber auch pur oder mit Milch gut stand.",
  "einzigartig": {
   "was_nur_er_kann": "Teil einer Teekultur, die als immaterielles Kulturerbe anerkannt ist: Ostfriesentee aus einem der drei alten Teehäuser der Region, gemischt für das typische Ritual mit Kluntje und Sahne.",
   "gegenueber": "Teekanne, Meßmer und Eigenmarken bieten ‚Ostfriesen‘-Mischungen an, stammen aber nicht aus den traditionellen ostfriesischen Teehäusern.",
   "beleg": "Bünting (1806), Assam-Mischung und Aufnahme der ostfriesischen Teekultur ins bundesweite Verzeichnis des immateriellen Kulturerbes (Dez. 2016) laut Wikipedia-Artikel ‚Ostfriesische Teekultur‘."
  },
  "links": [her("https://www.buenting-tee.de"), amz("Bünting Grünpack Ostfriesentee")]
 },
 "preis_leistung": {
  "produkt": "Meßmer Ostfriesen-Tee (Beutel)",
  "preis_ca_eur": 2.5,
  "preis_hinweis": "ca., Stand Nov 2026, Packung mit 25 Beuteln (aus_wissen)",
  "warum": "In jedem Supermarkt, günstig und kräftig genug für den Alltag. Die Beutel ziehen schnell und werden auch bei kurzer Ziehzeit dunkel.",
  "links": [her("https://www.messmer.de"), amz("Meßmer Ostfriesen Tee")]
 },
 "geheimtipp": {
  "produkt": "Yorkshire Tea (in Gegenden mit hartem Wasser: Yorkshire Hardwater)",
  "preis_ca_eur": 7,
  "preis_hinweis": "ca., Stand Nov 2026, 80 Beutel als Import (aus_wissen)",
  "warum": "Für wenig mehr pro Tasse ein Tee, den britische Tee-Trinker fast religiös verehren: kräftig, rund, ohne bitter zu werden, ideal mit Milch. Viele Regionen in Deutschland haben hartes, kalkreiches Wasser – genau dafür gibt es eine eigene Mischung.",
  "einzigartig": {
   "was_nur_er_kann": "Eine eigens für hartes Wasser gemischte Sorte (Yorkshire Hardwater, grüne Packung): Kalk dämpft sonst Farbe und Geschmack und macht den ‚Film‘ auf dem Tee.",
   "gegenueber": "Bünting, Meßmer, Teekanne, Twinings und PG Tips bieten keine eigene Mischung für hartes Wasser an (aus_wissen).",
   "beleg": "Hardwater-Sorte für harte Wasser-Gebiete und Hersteller Taylors of Harrogate laut englischem Wikipedia-Artikel ‚Yorkshire Tea‘; Hardwater wird in Großbritannien verkauft, in Deutschland nur als Import."
  },
  "worauf_die_leute_schwoeren": "In r/tea und britischen Foren gilt Yorkshire Tea sinngemäß als ‚der Tee für jeden Tag – kräftig, nie bitter‘; der Rat für Hartwasser-Gegenden lautet: Hardwater-Version oder gefiltertes Wasser (aus_wissen).",
  "links": [her("https://www.yorkshiretea.co.uk"), amz("Yorkshire Tea Hardwater")]
 },
 "alternativen": [
  {"produkt": "Thiele oder Onno Behrends Ostfriesentee", "wofuer": "Die anderen beiden traditionellen ostfriesischen Teehäuser", "preis_ca_eur": 3.5},
  {"produkt": "Twinings English Breakfast", "wofuer": "Leichter, überall erhältlich", "preis_ca_eur": 3.0}
 ],
 "worauf_achten": [
  "Wasserhärte: bei hartem Wasser Filter nutzen oder Hartwasser-Mischung wählen.",
  "Lose Blätter oder ‚Broken‘ für kräftigen Tee; Beutel enthalten meist feinen ‚Fannings‘-Bruch.",
  "Ziehzeit 3–5 Minuten bei sprudelnd kochendem Wasser.",
  "Luftdicht und lichtgeschützt lagern."
 ],
 "vermeiden": [
  "Tee mit zu heißem Wasser ‚verkochen‘ ist bei Schwarztee kein Problem – wohl aber zu lange Ziehzeit (über 6 Minuten wird er bitter).",
  "Aromatisierte Billig-Mischungen, deren Grundtee kaum Eigengeschmack hat."
 ],
 "quellen": [
  {"titel": "Ostfriesische Teekultur (Wikipedia)", "url": "https://de.wikipedia.org/wiki/Ostfriesische_Teekultur", "art": WP},
  {"titel": "Yorkshire Tea (Wikipedia, englisch)", "url": "https://en.wikipedia.org/wiki/Yorkshire_Tea", "art": WP},
  {"titel": "r/tea (Community, kein einzelner Thread geprüft)", "url": "https://www.reddit.com/r/tea/", "art": "reddit"}
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-09 (Öko-Test/Stiftung Warentest zu Schwarztee nachtragen)"
})

K2.append({
 "id": "cola",
 "name": "Cola & Koffein-Limonade",
 "warum_wichtig": "Das beliebteste Erfrischungsgetränk; Zucker- und Koffeingehalt unterscheiden sich um mehr als das Doppelte.",
 "konsens_staerke": {"stufe": "hoch", "warum": "Coca-Cola ist weltweit der Maßstab; in Deutschland hat fritz-kola eine große eingeschworene Fangemeinde."},
 "gral": {
  "produkt": "Coca-Cola Original (am besten aus der Glasflasche)",
  "hersteller": "The Coca-Cola Company",
  "preis_ca_eur": 1.9,
  "preis_hinweis": "ca., Stand Nov 2026, 1,5-l-Flasche; 0,33-l-Glas ca. 1,20 € (aus_wissen)",
  "warum": "Der Geschmack, an dem alle Colas gemessen werden – Blindtests mit Discounter-Colas zeigen zwar oft knappe Ergebnisse, aber das typische Vanille-Zimt-Zitrus-Profil hat nur das Original. 10 mg Koffein pro 100 ml.",
  "einzigartig": {
   "was_nur_er_kann": "Die geheime Originalrezeptur, die seit über 130 Jahren als Referenz gilt; in Deutschland mit Zucker gesüßt (in den USA meist mit Maissirup), weshalb Amerikaner die ‚Europa-Cola‘ oft besser finden.",
   "gegenueber": "Pepsi ist süßer und zitroniger, Discounter-Colas (River, Freeway) treffen das Gewürzprofil nur ungefähr.",
   "beleg": "Koffein 10 mg/100 ml laut Wikipedia-Artikel ‚Fritz-kola‘ (Vergleichsangabe); Süßung und Rezeptur aus_wissen."
  },
  "links": [her("https://www.coca-cola.com/de/de"), amz("Coca-Cola Glasflasche")]
 },
 "preis_leistung": {
  "produkt": "River Cola (Aldi) / Freeway Cola (Lidl)",
  "preis_ca_eur": 0.6,
  "preis_hinweis": "ca., Stand Nov 2026, 1,5-l-Flasche zzgl. Pfand (aus_wissen)",
  "warum": "Rund ein Drittel des Markenpreises. In Blindverkostungen von Verbrauchersendungen liegen Discounter-Colas oft erstaunlich nah am Original; für Mischgetränke und Partys reicht das allemal.",
  "links": [her("https://www.aldi-nord.de", "Aldi Nord (Startseite)"), her("https://www.lidl.de", "Lidl (Startseite)")]
 },
 "geheimtipp": {
  "produkt": "fritz-kola",
  "preis_ca_eur": 1.3,
  "preis_hinweis": "ca., Stand Nov 2026, 0,33 l zzgl. Pfand (aus_wissen)",
  "warum": "Etwa gleich teuer wie eine Coca-Cola aus der Glasflasche, aber mit zweieinhalbmal so viel Koffein (25 mg statt 10 mg pro 100 ml) und herberem, zitronigem Geschmack. Das Hamburger Start-up (seit 2003) füllte bis Ende 2025 ausschließlich in Mehrweg-Glas ab.",
  "einzigartig": {
   "was_nur_er_kann": "25 mg Koffein pro 100 ml – so viel, dass eine Flasche etwa einem kleinen Espresso entspricht – in einer Mehrweg-Glasflasche.",
   "gegenueber": "Coca-Cola und Pepsi haben 10 mg pro 100 ml; ähnlich hoch liegt nur Afri-Cola (aus_wissen).",
   "beleg": "Koffein 25 mg vs. 10 mg/100 ml, Gründung 2003 in Hamburg und Mehrweg-Glas bis Dezember 2025 (seit Mai 2026 auch 0,33-l-Dosen) laut Wikipedia-Artikel ‚Fritz-kola‘."
  },
  "worauf_die_leute_schwoeren": "In r/de und Gastro-Foren sinngemäß: ‚fritz statt Coke, wenn man wach bleiben will‘ – beliebt in Kneipen, Clubs und Büros (aus_wissen).",
  "links": [her("https://fritz-kola.com"), amz("fritz-kola")]
 },
 "alternativen": [
  {"produkt": "Club-Mate", "wofuer": "Mate-Limo mit 20 mg Koffein und nur ca. 5 g Zucker pro 100 ml – Kultgetränk der Hackerszene", "preis_ca_eur": 1.2},
  {"produkt": "Coca-Cola Zero", "wofuer": "Ohne Zucker, Geschmack nah am Original", "preis_ca_eur": 1.9}
 ],
 "worauf_achten": [
  "Koffeingehalt pro 100 ml (steht auf dem Etikett ab 15 mg/100 ml Pflicht als ‚erhöhter Koffeingehalt‘).",
  "Zuckergehalt: um 10–11 g pro 100 ml sind Standard.",
  "Mehrweg-Glas statt Einweg-Plastik, wenn möglich.",
  "Literpreis inkl. Pfand vergleichen."
 ],
 "vermeiden": [
  "Koffeinreiche Colas am Abend oder für Kinder.",
  "Zu warme Lagerung: Cola schmeckt bei 4–7 °C am besten; warm wirkt sie deutlich süßer."
 ],
 "quellen": [
  {"titel": "Fritz-kola (Wikipedia)", "url": "https://de.wikipedia.org/wiki/Fritz-kola", "art": WP},
  {"titel": "Club-Mate (Wikipedia)", "url": "https://de.wikipedia.org/wiki/Club-Mate", "art": WP},
  {"titel": "r/de (Community, kein einzelner Thread geprüft)", "url": "https://www.reddit.com/r/de/", "art": "reddit"}
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-06 (Zuckersteuer-Debatte, Rezepturänderungen)"
})

K2.append({
 "id": "alkoholfreies-bier",
 "name": "Alkoholfreies Bier",
 "warum_wichtig": "Der am schnellsten wachsende Biermarkt in Deutschland; der Geschmack hat sich in den letzten Jahren stark verbessert.",
 "konsens_staerke": {"stufe": "mittel", "warum": "Erdinger Alkoholfrei ist der meistgenannte Favorit, beim Pils streiten sich Bitburger 0,0 und Krombacher 0,0; Craft-Fans schwören auf Ales."},
 "gral": {
  "produkt": "Erdinger Alkoholfrei",
  "hersteller": "Erdinger Weißbräu",
  "preis_ca_eur": 1.1,
  "preis_hinweis": "ca., Stand Nov 2026, 0,5 l zzgl. Pfand; Kasten 20 × 0,5 l ca. 17 € (aus_wissen)",
  "warum": "Das alkoholfreie Weißbier, das viele nach dem Sport trinken: vollmundig, leicht süß, nah am echten Weizen. Es wird als isotonisch und vitaminhaltig beworben und hat dadurch einen festen Platz bei Marathon- und Triathlon-Läufern.",
  "einzigartig": {
   "was_nur_er_kann": "Ein Bier, das sich konsequent als Sportgetränk aufgestellt hat – mit eigener Sportgemeinschaft ‚Team Erdinger Alkoholfrei‘ (fast 5.000 Profi- und Hobbyathleten, vor allem Triathlon und Biathlon).",
   "gegenueber": "Andere alkoholfreie Biere (Krombacher, Bitburger, Clausthaler) sind auch teils isotonisch, haben aber keine vergleichbare Sport-Gemeinschaft und kein so weizentypisches Profil.",
   "beleg": "Team Erdinger Alkoholfrei laut Wikipedia-Artikel ‚Erdinger Weißbräu‘; Werbeangaben (isotonisch, Vitamine) aus_wissen, Herstellerseite in dieser Recherche nicht abrufbar."
  },
  "links": [her("https://www.erdinger.de"), amz("Erdinger Alkoholfrei")]
 },
 "preis_leistung": {
  "produkt": "Alkoholfreies Pils der Discounter-Eigenmarken",
  "preis_ca_eur": 0.5,
  "preis_hinweis": "ca., Stand Nov 2026, 0,5 l zzgl. Pfand (aus_wissen)",
  "warum": "Etwa halb so teuer wie Markenbier. Geschmacklich meist dünner, aber als Durstlöscher zum Grillen völlig in Ordnung.",
  "links": [her("https://www.lidl.de", "Lidl (Startseite)"), her("https://www.aldi-sued.de", "Aldi Süd (Startseite)")]
 },
 "geheimtipp": {
  "produkt": "Störtebeker Atlantik-Ale Alkoholfrei",
  "preis_ca_eur": 1.6,
  "preis_hinweis": "ca., Stand Nov 2026, 0,5 l zzgl. Pfand (aus_wissen)",
  "warum": "Für ein paar Cent mehr ein alkoholfreies Bier, das wie ein Craft-Ale schmeckt: fruchtig-hopfig mit Zitrusnoten statt der typischen Würze-Süße. Wer alkoholfreie Biere ‚wässrig‘ findet, sollte hier ansetzen.",
  "einzigartig": {
   "was_nur_er_kann": "Ein obergäriges Ale mit deutlichem Aromahopfen im alkoholfreien Bereich, aus einer Brauerei, die im ganzen Bundesgebiet im Supermarkt steht.",
   "gegenueber": "Erdinger (Weizen), Krombacher, Bitburger und Clausthaler (Pils) haben kein vergleichbares Hopfenaroma.",
   "beleg": "aus_wissen (Sortenangabe der Brauerei; nicht in dieser Recherche abgerufen)."
  },
  "worauf_die_leute_schwoeren": "In r/de und Bier-Foren sinngemäß: ‚Alkoholfrei schmeckt dann am besten, wenn es kein Pils ist – Weizen oder Ale‘ (aus_wissen).",
  "links": [her("https://www.stoertebeker.com"), amz("Störtebeker alkoholfrei")]
 },
 "alternativen": [
  {"produkt": "Bitburger 0,0 %", "wofuer": "Herbes Pils ganz ohne Alkohol", "preis_ca_eur": 1.0},
  {"produkt": "Clausthaler Original", "wofuer": "Der Klassiker unter den alkoholfreien Pils", "preis_ca_eur": 1.0}
 ],
 "worauf_achten": [
  "‚Alkoholfrei‘ darf bis 0,5 % Alkohol enthalten; wer ganz verzichten muss (Schwangerschaft, Medikamente, trockene Alkoholiker), wählt 0,0 %.",
  "Kalorien: alkoholfreie Biere haben oft nur 20–30 kcal pro 100 ml, Weizen etwas mehr.",
  "Mindesthaltbarkeit: alkoholfreie Biere altern schneller, frische Ware schmeckt besser.",
  "Bierstil wählen: Weizen und Ale schmecken alkoholfrei meist voller als Pils."
 ],
 "vermeiden": [
  "Alkoholfreies Bier lange warm lagern: es wird schnell schal und süßlich.",
  "Für Autofahrer: 0,5 % sind unkritisch, aber für trockene Alkoholiker kann schon der Biergeschmack ein Auslöser sein."
 ],
 "quellen": [
  {"titel": "Erdinger Weißbräu (Wikipedia)", "url": "https://de.wikipedia.org/wiki/Erdinger_Wei%C3%9Fbr%C3%A4u", "art": WP},
  {"titel": "r/de (Community, kein einzelner Thread geprüft)", "url": "https://www.reddit.com/r/de/", "art": "reddit"}
 ],
 "sicherheit": "aus_wissen",
 "neu_pruefen": "2027-05 (neuer Stiftung-Warentest zu alkoholfreiem Bier möglich)"
})

K2.append({
 "id": "nuss-nougat-creme",
 "name": "Nuss-Nougat-Creme",
 "warum_wichtig": "Der Frühstücks-Klassiker; Haselnussanteil, Palmöl und Preis unterscheiden sich stark.",
 "konsens_staerke": {"stufe": "hoch", "warum": "Nutella ist der unangefochtene Maßstab; in Blindtests schneiden Eigenmarken aber oft ähnlich ab."},
 "gral": {
  "produkt": "Nutella",
  "hersteller": "Ferrero",
  "preis_ca_eur": 4.3,
  "preis_hinweis": "ca., Stand Nov 2026, Glas 450 g (aus_wissen)",
  "warum": "Der Geschmack, den fast jeder kennt: süß, nussig, milchig. 13 % Haselnüsse – mehr als die 10 %, die das deutsche Lebensmittelbuch mindestens verlangt. Die deutsche Rezeptur ist fester und kakaoreicher als die in Frankreich oder Italien.",
  "einzigartig": {
   "was_nur_er_kann": "Eine eigene, mattere und festere Rezeptur nur für Deutschland, abgestimmt auf Brot und Brötchen statt auf Baguette.",
   "gegenueber": "Eigenmarken (Nutoka, Nusskati) und andere Länder-Nutellas sind meist weicher und süßer; die Discounter-Cremes haben oft weniger Haselnuss.",
   "beleg": "Zutaten (Haselnüsse 13 %, Magermilchpulver 8,7 %, Kakao 7,4 %) und Länderrezepturen laut Wikipedia-Artikel ‚Nutella‘."
  },
  "links": [her("https://www.ferrero.de"), amz("Nutella 450g")]
 },
 "preis_leistung": {
  "produkt": "Nutoka (Lidl) / Nusskati (Aldi)",
  "preis_ca_eur": 2.2,
  "preis_hinweis": "ca., Stand Nov 2026, Glas 400–450 g (aus_wissen)",
  "warum": "Etwa halber Preis pro 100 g. In Blindverkostungen fällt der Unterschied vielen kaum auf; manche Sorten kommen sogar ohne Palmöl aus (Etikett prüfen).",
  "links": [her("https://www.lidl.de", "Lidl (Startseite)"), her("https://www.aldi-sued.de", "Aldi Süd (Startseite)")]
 },
 "geheimtipp": {
  "produkt": "Rigoni di Asiago Nocciolata",
  "preis_ca_eur": 4.8,
  "preis_hinweis": "ca., Stand Nov 2026, Glas 250–270 g (aus_wissen)",
  "warum": "Pro 100 g teurer, aber für viele die bessere Nutella: Bio-Zutaten, kein Palmöl, intensiver nach Haselnuss und Kakao, weniger klebrig-süß. Gerade wer wegen Palmöl kein Nutella mehr kauft, findet hier den nächsten Geschmack.",
  "einzigartig": {
   "was_nur_er_kann": "Bio-Nuss-Nougat-Creme ohne Palmöl, die geschmacklich am nächsten an Nutella herankommt und im normalen Supermarkt steht.",
   "gegenueber": "Nutella, Nutoka und Nusskati setzen (je nach Sorte) auf Palmöl; andere palmölfreie Bio-Cremes schmecken oft deutlich herber.",
   "beleg": "aus_wissen (Zutatenliste laut Etikett; Haselnussanteil je Charge prüfen). Kritik am Palmöl (Glycidyl-Fettsäureester, Abholzung) laut Wikipedia-Artikel ‚Nutella‘."
  },
  "worauf_die_leute_schwoeren": "In Foren wird Nocciolata sinngemäß als ‚die Nutella für Erwachsene‘ empfohlen – cremiger, nussiger, ohne Palmöl (aus_wissen).",
  "links": [her("https://www.rigonidiasiago.com"), amz("Rigoni di Asiago Nocciolata")]
 },
 "alternativen": [
  {"produkt": "Nutella Plant-Based", "wofuer": "Vegane Nutella-Variante", "preis_ca_eur": 4.5},
  {"produkt": "Rapunzel Samba", "wofuer": "Bio-Klassiker aus dem Naturkosthandel, palmölfrei", "preis_ca_eur": 5.0}
 ],
 "worauf_achten": [
  "Haselnussanteil (mind. 10 % für ‚Nuss-Nougat-Creme‘ in Deutschland; 13 % und mehr ist gut).",
  "Palmöl oder Sonnenblumen-/Kakaobutter.",
  "Zucker als erste Zutat ist bei allen üblich – je weiter hinten, desto besser.",
  "Grundpreis pro 100 g: Gläser werden in 350, 400, 450 und 750 g angeboten."
 ],
 "vermeiden": [
  "Billige Cremes mit unter 10 % Haselnuss, die eher nach Zucker und Fett als nach Nuss schmecken.",
  "Palmölhaltige Cremes in großen Mengen für Kinder: Beim Raffinieren entstehen Glycidyl-Fettsäureester (EFSA: wahrscheinlich krebserregend)."
 ],
 "quellen": [
  {"titel": "Nutella (Wikipedia)", "url": "https://de.wikipedia.org/wiki/Nutella", "art": WP}
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-03 (Öko-Test/Stiftung Warentest zu Nuss-Nougat-Creme nachtragen)"
})
