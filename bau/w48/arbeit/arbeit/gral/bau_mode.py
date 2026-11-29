# Baut daten/mode-individuell.json (Heiliger Gral, Bereich Mode individuell). Stand Nov 2026.
import json, os

ZIEL = os.path.join(os.path.dirname(os.path.abspath(__file__)), "daten", "mode-individuell.json")

def L(shop, url): return {"shop": shop, "url": url}
def Q(titel, url, art): return {"titel": titel, "url": url, "art": art}
def B(datei, url, seite, lizenz, urheber): return {"datei": datei, "url": url, "seite": seite, "lizenz": lizenz, "urheber": urheber}
def A(produkt, hersteller, preis, warum, link=None):
    d = {"produkt": produkt, "hersteller": hersteller, "preis_ca_eur": preis, "warum": warum}
    if link: d["link"] = link
    return d

K = []

# 1 ---------------------------------------------------------------- Bohlen
K.append({
 "id": "bohlen-buehnenstil",
 "name": "Dieter Bohlens Bühnen-Looks – was wirklich belegt ist",
 "warum_wichtig": "Xanders Vorbild für ‚Sachen, wo man denkt: wo kommt das denn her?‘. Hier steht nur, was sich in Berichten nachweisen ließ – Gerüchte sind extra markiert.",
 "gral": {
  "produkt": "Handbemalte Unikat-Lederjacke (‚Poptitan‘-Tourjacke)",
  "hersteller": "dekLart – Dennis Klapschus, Graffiti-Künstler aus Düsseldorf",
  "preis_ca_eur": None,
  "preis_hinweis": "Auftragsarbeit, kein Listenpreis bekannt – direkt beim Künstler anfragen.",
  "warum": "Das ist die belegte ‚Lederjacke von einer Firma, von der man nie gehört hat‘: kein Label, sondern ein Künstler, der Bohlen eine Jacke mit der Sprühdose individuell gestaltet hat. Das Prinzip lässt sich nachmachen – eine gute schlichte Lederjacke kaufen und von einem Künstler veredeln lassen. Ergebnis: ein Einzelstück, das garantiert niemand sonst hat.",
  "links": [
   L("WZ-Bericht zur Tourjacke", "https://www.wz.de/nrw/duesseldorf/duesseldorfer-dennis-klapschus-designt-tour-jacke-fuer-dieter-bohlen_aid-45234947"),
   L("Porträt dekLart (Mercedes-Benz Classic Magazin)", "https://www.mercedes-benz.com/en/exclusive/classic-magazine/the-make-over-artist/")
  ]
 },
 "preis_leistung": {
  "produkt": "Camp David – Bohlens TV-Hausmarke",
  "hersteller": "Camp David (Clinton Großhandels-GmbH)",
  "preis_ca_eur": 300,
  "preis_hinweis": "Camp-David-Lederjacken werden z. B. bei eBay um 300 € angeboten; Hemden/Polos deutlich günstiger.",
  "warum": "Belegt: Bohlen war ab 2010 Markenbotschafter und trug bei DSDS fast nur Camp David (Polos, Hemden, Hoodies), 2020 gab es sogar eine Lidl-Kollektion mit ihm und Carina Walz. Ehrlich gesagt: Das ist Logo-Look für viele – Bohlen-Original, aber kein Unikat.",
  "links": [
   L("FashionUnited: Lidl-Kollektion mit Bohlen", "https://fashionunited.de/nachrichten/mode/camp-david-soccx-lidl-sonderkollektion-mit-dieter-bohlen-und-carina-walz/2020041535250"),
   L("eBay: Camp-David-Lederjacken", "https://www.ebay.de/b/Camp-David-Jacken-aus-Leder/57988/bn_86575501")
  ]
 },
 "geheimtipp": {
  "produkt": "Der Bohlen-Trick: Stilbruch mit Absicht",
  "preis_ca_eur": None,
  "warum": "Bohlens auffälligste Auftritte kamen nicht von einer Marke, sondern vom bewussten Bruch: Fliege zur Lederjacke in der Liveshow, ein Spiegel-Sakko bei DSDS 2018, eine Jacke, die vorher DSDS-Sieger Alphonso Williams getragen hatte.",
  "worauf_die_leute_schwoeren": "Laut Bericht fragte Bohlen seine Stylistin, was ‚überhaupt nicht geht‘ – und zog genau das an. Das Spiegel-Sakko spaltete das Netz: Aufmerksamkeit ist garantiert.",
  "links": [
   L("Das Einstecktuch: Fliege und Lederjacke", "https://daseinstecktuch.de/dieter-bohlen-fliege-und-lederjacke/"),
   L("Promiflash: Spiegel-Sakko DSDS 2018", "https://www.promiflash.de/news/2018/05/06/verrueckter-dsds-look-dieters-spiegel-sakko-spaltet-netz.html"),
   L("Promiflash: Bohlen mit Alphonsos Jacke", "https://www.promiflash.de/news/2018/05/06/vom-dsds-vorjahressieger-geklaut-dieter-mit-alphonsos-jacke.html")
  ]
 },
 "belegt_oder_nicht": [
  {"aussage": "Düsseldorfer Künstler dekLart (Dennis Klapschus) hat Bohlen eine individuelle Lederjacke gestaltet.", "status": "belegt (WZ)"},
  {"aussage": "Bohlen war ab 2010 Markenbotschafter von Camp David.", "status": "belegt (FashionUnited, klatsch-tratsch.de)"},
  {"aussage": "Seit 2023 ist Bohlen nicht mehr offizieller Camp-David-Botschafter.", "status": "laut taz-Bericht, nicht gegengeprüft"},
  {"aussage": "Spiegel-Sakko bei DSDS 2018; Fliege + Lederjacke in einer Liveshow.", "status": "belegt, aber ohne Markenangabe"},
  {"aussage": "Bohlen trug Philipp Plein, D&G, Ed Hardy, La Martina oder ‚Jaded by Knight‘.", "status": "unbelegt – nur Forenmeinung von 2010"},
  {"aussage": "Eine Jacke der Marke ‚Pirates‘ auf der Bühne.", "status": "nicht gefunden – weder Marke noch Auftritt ließen sich belegen"}
 ],
 "alternativen": [
  A("Jaded by Knight (London, Strass/Nieten-Looks)", "Jaded by Knight", None, "Im Forum mit Bohlen in Verbindung gebracht – unbelegt, aber stilistisch genau dieser Glam-Look.", "https://de.pokerstrategy.com/forum/thread.php?threadid=831732"),
  A("Philipp Plein (Totenkopf-, Nieten-Lederjacken)", "Philipp Plein", None, "Deutsches Label mit lautem Glam-Rock-Stil; Bohlen-Bezug nur Forenmeinung.", "https://www.1stdibs.com/fashion/clothing/jackets/philipp-plein-embossed-skull-layered-leather-jacket/id-v_22596052")
 ],
 "worauf_achten": [
  "Bei Künstler-Unikaten vorher klären: welche Farbe (Lederfarbe, flexibel?), Versiegelung, Pflege und ob Fotos/Skizzen vorab abgestimmt werden.",
  "Eine gute Basis-Lederjacke zuerst passend kaufen – bemalen lässt sich nur, was sitzt."
 ],
 "vermeiden": [
  "Angebote ‚wie Bohlen trägt‘ ohne Markennachweis – das ist fast immer nur Werbesprache.",
  "Normale Sprühfarbe auf Leder: bricht beim Tragen. Nur Lederfarben verwenden lassen."
 ],
 "quellen": [
  Q("Düsseldorfer Dennis Klapschus designt Tour-Jacke für Dieter Bohlen", "https://www.wz.de/nrw/duesseldorf/duesseldorfer-dennis-klapschus-designt-tour-jacke-fuer-dieter-bohlen_aid-45234947", "Presse"),
  Q("The make-over artist (dekLart)", "https://www.mercedes-benz.com/en/exclusive/classic-magazine/the-make-over-artist/", "Presse"),
  Q("Camp David & Soccx: Lidl-Sonderkollektion mit Dieter Bohlen und Carina Walz", "https://fashionunited.de/nachrichten/mode/camp-david-soccx-lidl-sonderkollektion-mit-dieter-bohlen-und-carina-walz/2020041535250", "Fachpresse"),
  Q("Dieter Bohlen und Camp David: alles über diese textile Liebe", "https://www.klatsch-tratsch.de/stars-promis/dieter-bohlen-und-camp-david-alles-ueber-diese-textile-liebe-798370/", "Presse"),
  Q("Camp David erlebt gerade einen seltsamen Hype", "https://taz.de/Camp-David-erlebt-gerade-einen-seltsamen-Hype/!6110474/", "Presse"),
  Q("Dieter Bohlen – Fliege und Lederjacke", "https://daseinstecktuch.de/dieter-bohlen-fliege-und-lederjacke/", "Blog"),
  Q("Verrückter DSDS-Look: Dieters Spiegel-Sakko spaltet Netz", "https://www.promiflash.de/news/2018/05/06/verrueckter-dsds-look-dieters-spiegel-sakko-spaltet-netz.html", "Presse"),
  Q("DSDS vom 20.2.10 – Jacke Dieter Bohlen (Forum)", "https://de.pokerstrategy.com/forum/thread.php?threadid=831732", "Forum")
 ],
 "sicherheit": "mittel – die dekLart-Jacke und Camp David sind in Presseberichten belegt; konkrete Bühnen-Marken fehlen meist, ‚Pirates‘ ließ sich nicht nachweisen.",
 "neu_pruefen": "bei neuen Bohlen-Auftritten (Tour 2026/27) – Fotos mit Bildagentur-Angaben nach Marken durchsuchen",
 "bilder": []
})

# 2 ---------------------------------------------------------------- Sci-Fi-/Avantgarde-Lederjacken
K.append({
 "id": "lederjacke-scifi-avantgarde",
 "name": "Lederjacken mit Sci-Fi-/Avantgarde-Wow",
 "warum_wichtig": "Die eine Jacke, bei der Leute fragen ‚Wo gibt es so was?‘ – ungewöhnliche Schnitte, Nähte, Reißverschlüsse wie aus einem Science-Fiction-Film.",
 "gral": {
  "produkt": "Rick Owens ‚Stooges‘ Lederjacke (z. B. Lukes oder Bauhaus Stooges)",
  "hersteller": "Rick Owens (Paris)",
  "preis_ca_eur": 3000,
  "preis_hinweis": "neu ca. 2.900–5.100 €, im Sale teils ab ca. 800–1.300 €, gebraucht ab ca. 550 €.",
  "warum": "Die Referenz der dunklen Avantgarde: kurzer Biker-Schnitt, extrem weiches Leder, schräge Reißverschlüsse – sieht nach Zukunft aus, ohne Kostüm zu sein. Wurde durch Kate Moss in der Vogue Paris berühmt und hält seinen Wert auf dem Gebrauchtmarkt.",
  "links": [
   L("MR PORTER (Bauhaus Stooges)", "https://www.mrporter.com/en-us/mens/product/rick-owens/clothing/leather-jackets/bauhaus-stooges-slim-fit-leather-biker-jacket/46376663162875942"),
   L("END. Clothing (Stooges, oft im Sale)", "https://endclothing.com/us/rick-owens-stooges-leather-jacket-ru19s2764lcw-9.html"),
   L("Vestiaire Collective (gebraucht)", "https://us.vestiairecollective.com/men-clothing/jackets/rick-owens/black-leather-rick-owens-jacket-66957904.shtml")
  ]
 },
 "preis_leistung": {
  "produkt": "Maßgefertigte Lederjacke nach eigenem Entwurf",
  "hersteller": "The Jacket Maker (online)",
  "preis_ca_eur": 320,
  "preis_hinweis": "ab ca. 350 $ (≈ 320 €), je nach Leder und Extras mehr.",
  "warum": "Man gestaltet Schnitt, Leder, Futter und Details selbst und gibt die eigenen Maße ein – so entsteht ein Einzelstück zum Preis einer Kaufhausjacke. Ideal, um Applikationen oder einen Sci-Fi-Kragen umzusetzen, den es so nirgends gibt.",
  "links": [
   L("The Jacket Maker – Jacken-Baukasten", "https://thejacketmaker.com/products/custom-leather-jacket-builder"),
   L("Erfahrungsbericht (The Modest Man)", "https://www.themodestman.com/the-jacket-maker-review/")
  ]
 },
 "geheimtipp": {
  "produkt": "Isaac Sellam Experience – Lederjacken aus Paris",
  "preis_ca_eur": 2000,
  "preis_hinweis": "neu ca. 1.000–4.500 €, gebraucht teils ab ca. 700 €.",
  "warum": "Kleines Pariser Label (seit 2002), das kaum jemand kennt: Lammleder, made in France, mit sichtbaren ‚Wirbelsäulen‘-Metallreißverschlüssen und verdrehten Schnitten – genau der ‚Wo kommt das her?‘-Effekt.",
  "worauf_die_leute_schwoeren": "Sammler schätzen das sehr weiche Leder und die Handwerksdetails; auf Grailed/Vestiaire tauchen Stücke deutlich unter Neupreis auf.",
  "links": [
   L("italist (neu)", "https://italist.com/de/men/clothing/coats-jackets/leather-jackets/leather-jacket/15214909/15382566/isaac-sellam"),
   L("Vestiaire Collective (Metal-Spine-Jacke, gebraucht)", "https://us.vestiairecollective.com/men-clothing/jackets/isaac-sellam/green-leather-isaac-sellam-jacket-68309220.shtml")
  ]
 },
 "alternativen": [
  A("Demobaza (Sofia) – dystopische, post-apokalyptische Mode", "Demobaza", None, "Am stärksten ‚wie aus einem Sci-Fi-Film‘: eigene Dune-Kollektion, asymmetrische Schnitte. Preise direkt beim Hersteller prüfen; Kundenbewertungen gemischt (Farbe nach Wäsche).", "https://designyoutrust.com/2018/09/a-wind-from-the-future-world-amazing-post-apocalyptic-and-futuristic-outfits-by-demobaza"),
  A("Acronym J1A-GT (Techwear-Jacke, kein Leder)", "ACRONYM (Errolson Hugh, Michaela Sachenbacher)", 1500, "Der Gral der Techwear – Gurtsysteme, Spezialtaschen; gebraucht ca. 1.000–2.100 €.", "https://www.grailed.com/browse/acronym-j1a-gt"),
  A("Guerrilla Group (Taiwan) – Militär trifft Sci-Fi", "Guerrilla Group", None, "Großer Techwear-Name, der Militärkleidung futuristisch umbaut; oft schnell ausverkauft.", "https://hbx.com/brands/guerrilla-group"),
  A("Thedi Leathers – Maßjacke vom Handwerker", "Thedi (Bestellung per Instagram/Mail)", None, "Passt bestehende Schnitte an eigene Maße und Wünsche an; Kenner loben die Lederqualität, Wartezeiten möglich.", "https://www.thefedoralounge.com/threads/thedi-direct-order-vs-thurston-bros-seeking-advice.122500/post-3249918"),
  A("Julius, Boris Bidjan Saberi, ALYX, Horikawa", "diverse", None, "Weitere dunkle Avantgarde-Labels im Umfeld von Rick Owens.", "https://www.apartstyle.com/post/brands-like-rick-owens")
 ],
 "worauf_achten": [
  "Lammleder ist weich und edel, aber empfindlicher als Rind – für Alltag und Motorrad lieber dickeres Leder.",
  "Avantgarde-Größen fallen oft schmal und lang; Maßtabellen (Schulter, Brust, Ärmel) mit einer eigenen Jacke vergleichen.",
  "Bei Maßanfertigung online: eine Lieblingsjacke flach vermessen und diese Maße mitschicken – das senkt das Risiko einer Neuanfertigung."
 ],
 "vermeiden": [
  "Billige ‚Techwear‘-Shops mit Fantasienamen, die Massenware weiterverkaufen (Dropshipping) – Community-Listen warnen z. B. vor Black Tailor.",
  "Rick-Owens-Fälschungen auf Marktplätzen: bei Preisen weit unter 500 € für ‚neu‘ skeptisch sein."
 ],
 "quellen": [
  Q("Rick Owens (Wikipedia)", "https://en.wikipedia.org/wiki/Rick_Owens", "Lexikon"),
  Q("Rick Owens Bauhaus Stooges – MR PORTER", "https://www.mrporter.com/en-us/mens/product/rick-owens/clothing/leather-jackets/bauhaus-stooges-slim-fit-leather-biker-jacket/46376663162875942", "Händler"),
  Q("Rick Owens Lukes Stooges – Harrods", "https://harrods.com/en-th/p/rick-owens-lukes-stooges-leather-jacket-000000000007632418", "Händler"),
  Q("The Jacket Maker Review", "https://www.themodestman.com/the-jacket-maker-review/", "Fachpresse"),
  Q("Custom-Leather-Startup ab 350 $ (Business Insider)", "https://businessinsider.in/this-custom-leather-jacket-startup-makes-any-jacket-you-want-starting-at-350-heres-what-the-design-process-is-like-and-how-my-jacket-stacked-up/articleshow/71014883.cms", "Fachpresse"),
  Q("Isaac Sellam Lederjacke – italist", "https://italist.com/de/men/clothing/coats-jackets/leather-jackets/leather-jacket/15214909/15382566/isaac-sellam", "Händler"),
  Q("Demobaza – futuristische Outfits (Design You Trust)", "https://designyoutrust.com/2018/09/a-wind-from-the-future-world-amazing-post-apocalyptic-and-futuristic-outfits-by-demobaza", "Fachpresse"),
  Q("Demobaza Bewertungen (Trustpilot)", "https://www.trustpilot.com/review/demobaza.com", "Bewertungsportal"),
  Q("Thedi direct order vs Thurston Bros (The Fedora Lounge)", "https://www.thefedoralounge.com/threads/thedi-direct-order-vs-thurston-bros-seeking-advice.122500/post-3249918", "Forum"),
  Q("Techwear DIY / Marketing vs. echt (Highsnobiety)", "https://highsnobiety.com/p/techwear-diy", "Fachpresse")
 ],
 "sicherheit": "mittel-hoch für Rick Owens (viele Händler, klarer Ruf); mittel für Isaac Sellam/Jacket Maker (Händlerpreise, wenige unabhängige Tests).",
 "neu_pruefen": "Mai 2027 – Saisonpreise und Sale-Phasen ändern sich halbjährlich",
 "bilder": [
  B("2008 Rick Owens woman's jacket, leather, cotton, and rayon 01.jpg", "https://upload.wikimedia.org/wikipedia/commons/d/d6/2008_Rick_Owens_woman%27s_jacket%2C_leather%2C_cotton%2C_and_rayon_01.jpg", "https://commons.wikimedia.org/wiki/File:2008_Rick_Owens_woman%27s_jacket,_leather,_cotton,_and_rayon_01.jpg", "CC0", "RISD Museum (Fotograf des Museums)")
 ]
})

# 3 ---------------------------------------------------------------- Kunstleder / vegan
K.append({
 "id": "kunstleder-vegan",
 "name": "Kunstleder, vegan & neu gemacht – mit Rockstar-Look",
 "warum_wichtig": "Für alle, die den Lederjacken-Look wollen, aber kein neues Tierleder – oder einfach günstiger auffallen möchten.",
 "gral": {
  "produkt": "Deadwood ‚River‘ Biker-Jacke",
  "hersteller": "Deadwood (Stockholm)",
  "preis_ca_eur": 530,
  "preis_hinweis": "ca. 585 $ (≈ 530 €), im Sale teils ca. 290 €.",
  "warum": "Rock-’n’-Roll-Lederjacken aus Leder-Resten und alten Kleidungsstücken neu gemacht, dazu eine Linie mit Biomaterialien wie Pilz- und Kaktusleder. Sieht nach Bühne aus, ist aber kein Neutierleder. Achtung: Die River-Jacke selbst ist recyceltes Echtleder, nicht vegan.",
  "links": [
   L("SSENSE – Deadwood Lederjacken", "https://www.ssense.com/en-hk/men/designers/deadwood/leather-jackets")
  ]
 },
 "preis_leistung": {
  "produkt": "Will’s Vegan Store Biker Jacket",
  "hersteller": "Will’s Vegan Store (London, gefertigt in der Toskana)",
  "preis_ca_eur": 200,
  "preis_hinweis": "169 £ bzw. 209 $.",
  "warum": "Vegane Biker-Jacke in kleinen Serien aus genarbtem italienischem Kunstleder – deutlich besser verarbeitet als typische Kaufhausware, laut Käufern. Good On You bewertet die Marke mit ‚Good‘.",
  "links": [
   L("Will’s Vegan Store – Biker Jacket", "https://wills-vegan-shoes.com/products/vegan-biker-jacket-womens"),
   L("Will’s Vegan Store – Herrenjacken", "https://wills-vegan-shoes.com/collections/vegan-coats-jackets-mens")
  ]
 },
 "geheimtipp": {
  "produkt": "Punk Rave ‚Death Bound‘ Jacke",
  "preis_ca_eur": 75,
  "warum": "Chinesisches Alternative-Label mit Schnitten, Schnallen und Riemen, die man so im Laden nie sieht – der ‚Kommt das aus China?‘-Effekt im besten Sinn, zum Kleinpreis.",
  "worauf_die_leute_schwoeren": "Viel Design fürs Geld; in Goth-Guides oft unter den Top-Marken auch für Männer. Käufer loben einzelne Stücke, die Qualität schwankt aber.",
  "links": [
   L("Punk Rave – Death Bound Jacket", "https://punkrave.ch/products/death-bound-jacket")
  ]
 },
 "alternativen": [
  A("A Kind of Guise ‚Valon‘ – pflanzenbasierte Lederalternative", "A Kind of Guise (München)", 795, "Bio-basiertes Material statt reinem Plastik-Kunstleder.", "https://akindofguise.com/product/valon-vegan-leatherjacket"),
  A("Devil Fashion Kunstleder-Punkjacke", "Devil Fashion", 230, "Viktorianisch-punkige Details; Polyester/Polyamid, gefertigt in China.", "https://www.ebay.com/itm/157444406278"),
  A("Killstar Lunar Lycan Jacket", "Killstar (UK)", 60, "Okkult-dunkler Look, leicht, fällt etwas groß aus.", "https://killstar.com/products/lunar-lycan-jacket")
 ],
 "worauf_achten": [
  "Material genau lesen: Mirum kommt ohne PU-Beschichtung aus, Kaktusleder (Desserto) und Apfelleder enthalten oft einen großen Kunststoffanteil (Frumat z. B. ca. 50 % PU).",
  "Kunstleder kann mit der Zeit brechen – nicht in der Sonne liegen lassen, nicht heiß waschen, gelegentlich pflegen.",
  "Bei Billigmarken immer Maße statt Größenbuchstaben vergleichen (asiatische Größen fallen kleiner)."
 ],
 "vermeiden": [
  "Produkte, die ‚Baumwoll-Wildleder‘ versprechen, aber laut Etikett fast nur Polyester sind – bei Will’s Moto-Jacke so von einem Käufer berichtet.",
  "Billige PU-Jacken ohne Materialangabe: schälen sich oft nach ein bis zwei Wintern."
 ],
 "quellen": [
  Q("Deadwood Lederjacken – SSENSE", "https://www.ssense.com/en-hk/men/designers/deadwood/leather-jackets", "Händler"),
  Q("Will’s Vegan Store Biker Jacket", "https://wills-vegan-shoes.com/products/vegan-biker-jacket-womens", "Hersteller"),
  Q("Sustainable vegan leather jackets (Good On You)", "https://goodonyou.eco/sustainable-vegan-leather-jackets/", "Fachpresse"),
  Q("What is vegan leather? (Plant Based News)", "https://plantbasednews.org/?p=351792", "Fachpresse"),
  Q("Punk Rave Death Bound Jacket", "https://punkrave.ch/products/death-bound-jacket", "Hersteller"),
  Q("Complete Guide to Gothic Jackets", "https://www.thedarkattitude.com/blog/gothic-jackets-style-guide", "Blog"),
  Q("A Kind of Guise – Valon Vegan Leather Jacket", "https://akindofguise.com/product/valon-vegan-leatherjacket", "Hersteller")
 ],
 "sicherheit": "mittel – Preise von Händler-/Herstellerseiten, Qualität vor allem aus Käuferbewertungen.",
 "neu_pruefen": "Mai 2027 – neue Biomaterialien kommen schnell auf den Markt",
 "bilder": []
})

# 4 ---------------------------------------------------------------- Wendejacken
K.append({
 "id": "wendejacken",
 "name": "Wendejacken – zwei Jacken, doppelter Wow-Effekt",
 "warum_wichtig": "Xander liebt Wendejacken: einmal umdrehen, und man steht in einem ganz anderen Look da.",
 "gral": {
  "produkt": "Sukajan (japanische Souvenirjacke) zum Wenden",
  "hersteller": "Tailor Toyo (Toyo Enterprise, Japan)",
  "preis_ca_eur": 450,
  "preis_hinweis": "Acetat-Modell bei Beams 74.800 Yen (≈ 430 €), Sondereditionen bis ca. 1.000–1.400 €.",
  "warum": "Die Mutter aller coolen Wendejacken: Satin mit aufwendig gestickten Tigern, Drachen oder Adlern – auf der anderen Seite ein komplett anderes Motiv. Tailor Toyo macht das seit Jahrzehnten originalgetreu nach dem Vorbild der 1950er.",
  "links": [
   L("BEAMS (Japan)", "https://www.beams.co.jp/en/item/beams/blouson/11186779086"),
   L("Son of a Stag (UK) – Kosho-Sonderedition", "https://sonofastag.com/products/tailor-toyo-x-kosho-co-special-edition-reversible-sukajan-souvenir-jacket-black")
  ]
 },
 "preis_leistung": {
  "produkt": "MA-1 Heritage Bomberjacke (innen Signal-Orange)",
  "hersteller": "Alpha Industries",
  "preis_ca_eur": 190,
  "preis_hinweis": "190 € beim Hersteller, im Sale teils ca. 85–115 €.",
  "warum": "Der Klassiker: außen Militärgrün oder Schwarz, innen knallorange – eigentlich als Rettungsfarbe gedacht. Unkompliziert, robust, überall kombinierbar.",
  "links": [
   L("Alpha Industries – MA-1 Heritage", "https://www.alphaindustries.eu/uk/ma-1-heritage/100101"),
   L("END. Clothing – MA-1 Modelle", "https://endclothing.com/nl/alpha-industries-classic-ma-1-jacket-100101-413.html")
  ]
 },
 "geheimtipp": {
  "produkt": "Kapital ‚Bone Boa‘ Wendejacke (Skelett-Fleece / Nylon)",
  "preis_ca_eur": 900,
  "warum": "Eine Seite flauschiges Fleece mit Skelett-Motiv, die andere wetterfestes Nylon – typisch Kapital: verrückt, handwerklich und sofort ein Gesprächsthema.",
  "worauf_die_leute_schwoeren": "Kapital gilt als Kult-Label aus Japan; die Muster sind so eigen, dass man fast nie jemandem mit derselben Jacke begegnet.",
  "links": [
   L("MR PORTER – Kapital Bone Boa", "https://www.mrporter.com/en-hk/mens/product/kapital/clothing/lightweight-waterproof-jackets/bone-boa-reversible-printed-fleece-and-nylon-jacket/1647597345955191")
  ]
 },
 "alternativen": [
  A("Sacai x Levi’s Wendejacke", "Sacai / Levi’s", 850, "Eine Seite gesteppter Blouson, die andere eine echte Levi’s-Jeansjacke.", "https://havenshop.com/products/sacai-x-levis-denimxmatelassetwill-reversible-black-x-blue-ss25"),
  A("Stone Island 30/30 Multi Jacket", "Stone Island", None, "Technisch die aufwendigste: Wende-Innenjacke, die auch allein getragen werden kann.", "https://www.firmamentberlin.com/stone-island/23683/30/30-multi-jacket.html")
 ],
 "worauf_achten": [
  "Bei Sukajans auf Stickdichte und Futterqualität achten – billige Kopien haben dünne Stickerei, die Fäden ziehen.",
  "Bei Wendejacken die Taschen prüfen: Sind sie auf beiden Seiten nutzbar?",
  "Japanische Größen fallen kleiner – Maßtabelle lesen."
 ],
 "vermeiden": [
  "No-Name-‚Sukajans‘ mit aufgedruckten statt gestickten Motiven.",
  "Wendejacken mit Reißverschluss nur auf einer Seite – auf der Rückseite sieht das dann schief aus."
 ],
 "quellen": [
  Q("Tailor Toyo 1950s Style Acetate Souvenir Jacket – BEAMS", "https://www.beams.co.jp/en/item/beams/blouson/11186779086", "Händler"),
  Q("Tailor Toyo x Kosho Reversible Sukajan – Son of a Stag", "https://sonofastag.com/products/tailor-toyo-x-kosho-co-special-edition-reversible-sukajan-souvenir-jacket-black", "Händler"),
  Q("MA-1 Heritage Bomber – Alpha Industries", "https://www.alphaindustries.eu/uk/ma-1-heritage/100101", "Hersteller"),
  Q("Kapital Bone Boa Reversible – MR PORTER", "https://www.mrporter.com/en-hk/mens/product/kapital/clothing/lightweight-waterproof-jackets/bone-boa-reversible-printed-fleece-and-nylon-jacket/1647597345955191", "Händler"),
  Q("Sacai x Levi’s Reversible – HAVEN", "https://havenshop.com/products/sacai-x-levisdenimxmatelassetwill-reversible-black-x-blue-ss25", "Händler")
 ],
 "sicherheit": "hoch für Alpha Industries (Herstellerpreis), mittel für Tailor Toyo/Kapital (Händlerpreise, Wechselkurse).",
 "neu_pruefen": "März 2027 – Frühjahrskollektionen",
 "bilder": [
  B("\"Sukajan\"(Japanese souvenir jacket) - 01.jpg", "https://upload.wikimedia.org/wikipedia/commons/8/89/%22Sukajan%22%28Japanese_souvenir_jacket%29_-_01.jpg", "https://commons.wikimedia.org/wiki/File:%22Sukajan%22(Japanese_souvenir_jacket)_-_01.jpg", "CC BY-SA 4.0", "Quercus acuta"),
  B("MA-1 Jacket in petrol.jpg", "https://upload.wikimedia.org/wikipedia/commons/d/df/MA-1_Jacket_in_petrol.jpg", "https://commons.wikimedia.org/wiki/File:MA-1_Jacket_in_petrol.jpg", "CC BY 2.5", "Spuggie (englische Wikipedia)")
 ]
})

# 5 ---------------------------------------------------------------- Uhren < 300
K.append({
 "id": "uhren-unter-300",
 "name": "Uhren mit Hingucker-Look unter 300 €",
 "warum_wichtig": "‚Hey, was hast du denn da?‘ – ohne dafür Tausende auszugeben.",
 "gral": {
  "produkt": "MoonSwatch (Bioceramic, z. B. Mission to Mercury/Jupiter)",
  "hersteller": "Swatch x Omega",
  "preis_ca_eur": 280,
  "preis_hinweis": "in den USA 285 $; Euro-Preis im Swatch-Laden prüfen. Die goldene ‚1969‘-Sonderedition kostet ca. 600 € und ist darüber.",
  "warum": "Der Look der legendären Omega Speedmaster ‚Moonwatch‘ in knalligen Planetenfarben – fällt sofort auf und kostet einen Bruchteil. Nur in ausgewählten Swatch-Läden erhältlich.",
  "links": [
   L("Swatch – Mission to Mercury", "https://www.swatch.com/en-us/mission-to-mercury-so33a100/SO33A100.html"),
   L("Swatch – Bioceramic-MoonSwatch-Übersicht", "https://www.swatch.com/en-ie/bioceramic-moonswatch-collection/bioceramic-moonswatch/mission-to-the-moon.html")
  ]
 },
 "preis_leistung": {
  "produkt": "G-Shock GA-2100 ‚CasiOak‘",
  "hersteller": "Casio",
  "preis_ca_eur": 100,
  "preis_hinweis": "ca. 99–110 $; Solar/Bluetooth-Version GA-B2100 ca. 150 $.",
  "warum": "Achteckiges Gehäuse, das an die Luxusuhr Royal Oak erinnert, nur 51 g leicht und praktisch unzerstörbar. Fachpresse nennt sie ‚die günstigste coole Uhr, die man kaufen kann‘.",
  "links": [
   L("Worn & Wound – Test GA-2100", "https://wornandwound.com/review/review-g-shock-ga-2100-4a/"),
   L("Time+Tide – Uhr des Jahres 2021", "https://timeandtidewatches.com/?p=65672")
  ]
 },
 "geheimtipp": {
  "produkt": "Ziiiro Celeste – Uhr ohne Zeiger",
  "preis_ca_eur": 180,
  "preis_hinweis": "früher ca. 200 $; aktuelle Verfügbarkeit prüfen (oft Restposten/gebraucht).",
  "warum": "Zwei sich überlagernde, farbige Scheiben zeigen die Zeit als wanderndes Ringmuster – keine Zeiger, keine Zahlen. Sieht aus wie ein Gerät aus einem Raumschiff.",
  "worauf_die_leute_schwoeren": "Tester loben Design und Verarbeitung; Kritik: Metallband lässt sich nicht schnell verstellen, manche finden den Preis fürs Material hoch.",
  "links": [
   L("Wristwatch Review – Ziiiro Celeste", "https://wristwatchreview.com/review-ziiiro-celeste"),
   L("designboom – Celeste", "https://www.designboom.com/design/ziiiro-celeste-watch/")
  ]
 },
 "alternativen": [
  A("Swatch Sistem51 (Automatik)", "Swatch", 150, "Schweizer Automatikwerk aus 51 Teilen zum Kleinpreis, viele bunte Editionen.", "https://sfwatchlover.substack.com/p/review-swatch-sistem51-hodinkee-generation"),
  A("Xeric Trappist / Halograph", "Xeric (USA)", 250, "Sehr ungewöhnliche Zifferblätter (Weltraum-Optik); ablesen braucht Übung.", "https://www.reviews.io/company-reviews/store/xeric/M3"),
  A("Mr Jones Watches ‚The Last Laugh‘", "Mr Jones Watches (London)", 345, "Kunst am Handgelenk (Totenkopf, der beim Uhrzeit-Lesen lacht) – knapp über 300 €.", "https://mrjoneswatches.com/products/the-last-laugh")
 ],
 "worauf_achten": [
  "Bioceramic-Gehäuse (MoonSwatch) sind leicht, aber nicht kratzfest wie Stahl.",
  "Bei Designer-Uhren ohne Zeiger vorher prüfen, ob man die Zeit im Alltag schnell genug ablesen kann.",
  "Wasserdichtigkeit lesen: 3 bar = nur Spritzwasser."
 ],
 "vermeiden": [
  "MoonSwatch-Fälschungen und Wiederverkäufer mit hohem Aufschlag – die regulären Modelle gibt es im Swatch-Laden.",
  "Mystery-Boxen, wenn man ein bestimmtes Modell will – man weiß vorher nicht, was kommt."
 ],
 "quellen": [
  Q("Mission to Mercury – Swatch", "https://www.swatch.com/en-us/mission-to-mercury-so33a100/SO33A100.html", "Hersteller"),
  Q("MoonSwatch Mission to the Moon 1969 (Watches by SJX)", "https://watchesbysjx.com/2026/07/swatch-moonswatch-mission-to-the-moon-1969.html", "Fachpresse"),
  Q("Review: G-Shock GA-2100-4A (Worn & Wound)", "https://wornandwound.com/review/review-g-shock-ga-2100-4a/", "Fachpresse"),
  Q("Top Watch Review of 2021: CasiOak (Time+Tide)", "https://timeandtidewatches.com/?p=65672", "Fachpresse"),
  Q("Review: Ziiiro Celeste (Wristwatch Review)", "https://wristwatchreview.com/review-ziiiro-celeste", "Fachpresse"),
  Q("Xeric Kundenbewertungen (reviews.io)", "https://www.reviews.io/company-reviews/store/xeric/M3", "Bewertungsportal")
 ],
 "sicherheit": "hoch für MoonSwatch und Casio (Hersteller + Fachpresse); niedrig-mittel für Ziiiro (ältere Tests, Verfügbarkeit unklar).",
 "neu_pruefen": "Februar 2027 – Swatch bringt laufend neue MoonSwatch-Varianten",
 "bilder": [
  B("MoonSwatch collection.jpg", "https://upload.wikimedia.org/wikipedia/commons/9/9a/MoonSwatch_collection.jpg", "https://commons.wikimedia.org/wiki/File:MoonSwatch_collection.jpg", "CC BY-SA 4.0", "Bricetofly")
 ]
})

# 6 ---------------------------------------------------------------- Avantgarde-Uhren
K.append({
 "id": "uhren-avantgarde",
 "name": "Avantgarde-Uhren – Maschinen fürs Handgelenk",
 "warum_wichtig": "Uhren, die eher wie Skulpturen oder Raumschiffe aussehen als wie Uhren.",
 "gral": {
  "produkt": "Horological Machine N°10 ‚Bulldog‘",
  "hersteller": "MB&F (Genf)",
  "preis_ca_eur": 105000,
  "preis_hinweis": "ca. 120.000 $ / 122.000 £; die günstigste ‚Machine‘ (HMX, 2015) lag bei 30.000 $.",
  "warum": "MB&F baut ‚absolut verrückte Uhren‘ (Bloomberg): Gehäuse wie Tiere, Raumschiffe oder Motoren, Zeit auf Kuppeln statt Zifferblatt. Das ist die Spitze dessen, was es im Uhrenbau an Wow gibt.",
  "links": [
   L("Watches of Switzerland – HM10 Bulldog", "https://www.watches-of-switzerland.co.uk/MBand.F-Horological-Machine-No10-Bulldog-100.TL.BL/p/18520005"),
   L("Monochrome – HM10 Vorstellung mit Preis", "https://monochrome-watches.com/mbandf-hm10-bulldog-live-pics-price-introducing/")
  ]
 },
 "preis_leistung": {
  "produkt": "M.A.D.1 (Rotor oben, Zeit seitlich)",
  "hersteller": "M.A.D.Editions (Ableger von MB&F)",
  "preis_ca_eur": 3100,
  "preis_hinweis": "Start unter 2.000 CHF, RED-Edition 2.900 CHF, ‚Time to Love‘ 3.200 CHF; gebraucht ca. 4.400 €.",
  "warum": "Der Weg zu MB&F-Design für einen Bruchteil: Der Automatikrotor dreht sich sichtbar oben auf der Uhr, die Zeit liest man an der Seite ab. Verkauf vor allem über Losverfahren an Fans.",
  "links": [
   L("Fratello – Was ist die M.A.D.1?", "https://www.fratellowatches.com/what-is-the-m-a-d-edition-mad1-project-and-what-does-it-mean-for-fans-of-mbf/"),
   L("MB&F – M.A.D.Editions", "https://mbandf.com/madeditions/mad1-blue")
  ]
 },
 "geheimtipp": {
  "produkt": "Mr Jones Watches (z. B. ‚The Last Laugh‘, ‚The Accurate‘)",
  "preis_ca_eur": 345,
  "preis_hinweis": "The Last Laugh 295 £; Kernpreis der Marke um 200 £; The Accurate ca. 595 $.",
  "warum": "Kleine Londoner Kult-Marke des Designers Crispin Jones: Zifferblätter als Kunstwerke mit Witz – z. B. ein Totenkopf, oder eine Uhr, die statt Zahlen Botschaften zeigt. Avantgarde für Normalverdiener.",
  "worauf_die_leute_schwoeren": "Fachpresse nennt sie ‚Cheap Thrills‘, die einem bei jedem Blick den Tag aufhellen; die Marke will bewusst bezahlbar bleiben.",
  "links": [
   L("Mr Jones Watches – The Last Laugh", "https://mrjoneswatches.com/products/the-last-laugh"),
   L("Europa Star – Aufstieg der Londoner Kult-Marke", "https://www.europastar.com/the-watch-files/watchmaking-in-the-uk/1004094009-the-secret-rise-of-london-cult-brand-mr-jones.html")
  ]
 },
 "alternativen": [
  A("Xeric Halograph", "Xeric (USA)", 300, "Futuristische Chronographen-Optik für wenig Geld; gewöhnungsbedürftig abzulesen.", "https://www.reviews.io/product-reviews/store/xeric/HLG-3015"),
  A("Urwerk UR-100 (Satelliten-Stunden)", "Urwerk (Genf)", None, "Weitere Avantgarde-Ikone; Preis nur beim Händler erfragen.", None)
 ],
 "worauf_achten": [
  "Bei limitierten Uhren (M.A.D.1) nur über Hersteller-Los oder seriöse Händler mit Echtheitsprüfung kaufen.",
  "Wartung exotischer Werke kann teuer und langwierig sein – vor dem Kauf fragen, wer sie wartet."
 ],
 "vermeiden": [
  "‚Hommage‘-Kopien von MB&F/Urwerk auf Marktplätzen – rechtlich und qualitativ heikel.",
  "Gebraucht-Angebote deutlich unter Marktpreis ohne Papiere."
 ],
 "quellen": [
  Q("MB&F HM10 Bulldog – Watches of Switzerland", "https://www.watches-of-switzerland.co.uk/MBand.F-Horological-Machine-No10-Bulldog-100.TL.BL/p/18520005", "Händler"),
  Q("MB&F HMX – günstigste Machine (Watches by SJX)", "https://watchesbysjx.com/2015/06/mbf-celebrates-10-years-with-the-hmx-the-most-affordable-machine-yet-with-originals-photos-price.html?amp=1", "Fachpresse"),
  Q("Out-There Watchmaker MB&F (Bloomberg)", "https://www.bloomberg.com/news/articles/2015-06-02/out-there-watchmaker-mb-f-hits-lower-price-point-for-anniversary", "Fachpresse"),
  Q("What is the M.A.D. Edition MAD1 (Fratello)", "https://www.fratellowatches.com/what-is-the-m-a-d-edition-mad1-project-and-what-does-it-mean-for-fans-of-mbf/", "Fachpresse"),
  Q("Why the Hype: M.A.D.1 (European Watch)", "https://europeanwatch.com/blog/m-a-d-edition-mad-1-mbandf-review", "Händler"),
  Q("Cheap Thrills: Mr. Jones Watches (Time+Tide)", "https://timeandtidewatches.com/?p=92064", "Fachpresse"),
  Q("6 Questions with Mr Jones Watches (Gear Patrol)", "https://www.gearpatrol.com/watches/a558103/6-questions-with-mr-jones-watches/", "Fachpresse")
 ],
 "sicherheit": "hoch – Preise aus Händlerlisten und Fachpresse übereinstimmend.",
 "neu_pruefen": "April 2027 – nach der Uhrenmesse in Genf",
 "bilder": []
})

# 7 ---------------------------------------------------------------- Sneaker / Schuhe
K.append({
 "id": "schuhe-die-keiner-hat",
 "name": "Schuhe, die keiner hat",
 "warum_wichtig": "Der Blick geht nach unten – und bleibt hängen: ‚Wo gibt es denn so was?‘",
 "gral": {
  "produkt": "Geobasket (High-Top-Sneaker)",
  "hersteller": "Rick Owens",
  "preis_ca_eur": 1150,
  "preis_hinweis": "ca. 1.050–1.300 €; Sondermodelle teurer.",
  "warum": "Der Kult-Sneaker der Avantgarde: geometrische Lederflächen, riesige Zunge, extrem hohe Silhouette. Wer ihn kennt, erkennt ihn sofort – alle anderen fragen nach.",
  "links": [
   L("Printemps – Geobasket", "https://us.printemps.com/shop/products/geobasket"),
   L("StockX – Hollywood Runway Geobasket", "https://stockx.com/rick-owens-hollywood-runway-geobasket-dust-milk")
  ]
 },
 "preis_leistung": {
  "produkt": "GROUNDS ‚Jewelry‘ – Sneaker mit durchsichtiger Kugelsohle",
  "hersteller": "GROUNDS (Japan)",
  "preis_ca_eur": 300,
  "preis_hinweis": "in Japan ca. 47.300–57.200 Yen (≈ 275–330 €) plus Versand/Zoll; in den USA ca. 370–465 $.",
  "warum": "Die Sohle besteht aus durchsichtigen Kugeln wie Schmucksteine, die beim Gehen nachgeben – genau der ‚Kommt das aus Japan?‘-Schuh. Für so viel Wow vergleichsweise bezahlbar.",
  "links": [
   L("GROUNDS – offizieller Shop (Japan)", "https://grounds-fw.jp/en/products/jewelry-highcut-bwbm"),
   L("H.Lorenzo – GROUNDS", "https://hlorenzo.com/collections/grounds-men")
  ]
 },
 "geheimtipp": {
  "produkt": "Tabi Ankle Boots (Zehenspalt-Stiefel)",
  "preis_ca_eur": 1190,
  "warum": "Der gespaltene Zeh nach japanischem Vorbild ist das Markenzeichen von Maison Margiela – irritiert, polarisiert und wird garantiert kommentiert.",
  "worauf_die_leute_schwoeren": "Gilt unter Modekennern als Ikone; es gibt sie sogar als Spiegel-Version. Im Sale/gebraucht teils deutlich günstiger.",
  "links": [
   L("Maison Margiela – Tabi Ankle Boots", "https://www.maisonmargiela.com/en-se/tabi-ankle-boots-8054326174077.html")
  ]
 },
 "alternativen": [
  A("GROUNDS x Bernhard Willhelm ‚Multiknobs‘", "GROUNDS", 340, "Noch verrückter: Noppen auf dem Schuh; Kollaboration mit dem Designer Bernhard Willhelm.", "https://grounds-fw.jp/en/products/jewelry-x-bernhard-willhelm-bstb"),
  A("Undercover x GROUNDS ‚Chaos Balance‘", "Undercover / GROUNDS", 300, "Kollaboration mit dem japanischen Kult-Label Undercover.", "https://footwearmagazine.com/?p=21893")
 ],
 "worauf_achten": [
  "GROUNDS fallen laut Händler eine Größe kleiner aus.",
  "Beim Import aus Japan Zoll und Einfuhrumsatzsteuer einrechnen (ab 150 € Warenwert Zoll möglich).",
  "Rick-Owens-Sneaker lieber anprobieren – die Passform ist eigen."
 ],
 "vermeiden": [
  "Geobasket-Fälschungen: auf Verkäuferbewertungen und Echtheitsprüfung (z. B. StockX/Grailed) achten.",
  "Tabi-‚Dupes‘ aus Kunststoff – wirken schnell billig."
 ],
 "quellen": [
  Q("Rick Owens Geobasket – Printemps", "https://us.printemps.com/shop/products/geobasket", "Händler"),
  Q("When VaporMax met Wallabee: th products x GROUNDS (Highsnobiety)", "https://highsnobiety.com/p/th-products-grounds", "Fachpresse"),
  Q("GROUNDS Jewelry Highcut – Hersteller", "https://grounds-fw.jp/en/products/jewelry-highcut-bwbm", "Hersteller"),
  Q("Undercover x Grounds Chaos Balance (Footwear Magazine)", "https://footwearmagazine.com/?p=21893", "Fachpresse"),
  Q("Tabi Ankle Boots – Maison Margiela", "https://www.maisonmargiela.com/en-se/tabi-ankle-boots-8054326174077.html", "Hersteller")
 ],
 "sicherheit": "hoch für Preise (Hersteller/Händler); Tragekomfort von GROUNDS kaum unabhängig getestet.",
 "neu_pruefen": "Mai 2027",
 "bilder": [
  B("Rick Owens Geobasket sneaker.jpg", "https://upload.wikimedia.org/wikipedia/commons/1/11/Rick_Owens_Geobasket_sneaker.jpg", "https://commons.wikimedia.org/wiki/File:Rick_Owens_Geobasket_sneaker.jpg", "CC0", "Reddeleon"),
  B("Tabi shoes modern (margiela).png", "https://upload.wikimedia.org/wikipedia/commons/a/a4/Tabi_shoes_modern_%28margiela%29.png", "https://commons.wikimedia.org/wiki/File:Tabi_shoes_modern_(margiela).png", "CC BY-SA 4.0", "Hajinishere")
 ]
})

# 8 ---------------------------------------------------------------- Stiefel
K.append({
 "id": "stiefel-gothic-plateau",
 "name": "Gothic-, Plateau- und Metall-Stiefel",
 "warum_wichtig": "Stiefel mit Metall, Schnallen und hoher Sohle – der stärkste Auftritt, den Schuhe haben können.",
 "gral": {
  "produkt": "New Rock Stiefel (z. B. ‚Tank‘/‚Tower‘-Sohle, Metallkappen)",
  "hersteller": "New Rock (Yecla, Spanien)",
  "preis_ca_eur": 280,
  "preis_hinweis": "je nach Modell ca. 220–360 €.",
  "warum": "Die Gothic- und Metal-Ikone aus Spanien: Leder, verchromte Metallteile, Flammen- oder Panzersohlen. Sieht aus wie aus einem Endzeitfilm und ist trotzdem ein echter Lederstiefel.",
  "links": [
   L("PRM – New Rock Auswahl", "https://prm.com/eu/p/new-rock-leather-biker-boots-womens-black-color-m-wall083cct-s9-52155")
  ]
 },
 "preis_leistung": {
  "produkt": "Demonia Plateau-Stiefel/-Sneaker",
  "hersteller": "Demonia (Pleaser)",
  "preis_ca_eur": 110,
  "preis_hinweis": "ca. 80–150 €.",
  "warum": "Der Einstieg in hohe Plateaus mit Schnallen und Ketten. In der Reddit-Goth-Community loben Käufer echte Paare als gut verarbeitet.",
  "links": [
   L("Walmart – Demonia Bolt/Sneeker", "https://www.walmart.com/ip/Demonia-SNEEKER-405-Men-s-1-1-2-Platform-Rubber-Sole-Lace-Up-Front-Knee-High-Creeper-Sneaker-Boots-with-Chains/5080668073")
  ]
 },
 "geheimtipp": {
  "produkt": "Koi Footwear Plateau-Stiefel (viele Modelle vegan)",
  "preis_ca_eur": None,
  "preis_hinweis": "aktuellen Preis im Shop prüfen (nicht belegt).",
  "warum": "Britisches Alternative-Label mit Totenkopf-Hardware, Dreizack-Schnallen und Plateaus – vieles aus veganem Material.",
  "worauf_die_leute_schwoeren": "Käufer loben Komfort ‚ab dem ersten Tragen‘ (Bewertungen um 4,6–4,8 von 5); 6 Monate Herstellergarantie.",
  "links": [
   L("Koi Footwear – Deathwatch Trident Platform Boots", "https://www.koifootwear.com/products/deathwatch-trident-platform-boots"),
   L("Koi Footwear – FAQ/Garantie", "https://www.koifootwear.com/pages/faq")
  ]
 },
 "alternativen": [
  A("Dr. Martens 1460 / 1490", "Dr. Martens", None, "Der robuste Alltagsklassiker der Szene, wenn es weniger laut sein soll.", "https://gothicmood.com/mens-goth-style-guide-how-to-dress-dark-bold-gothic/")
 ],
 "worauf_achten": [
  "Plateaus über ca. 5 cm sind eher zum Stehen und Tanzen als für den ganzen Tag.",
  "Bei Koi eher eine halbe Nummer größer bestellen, wenn man zwischen zwei Größen liegt.",
  "Genähte statt nur geklebte Sohlen halten länger."
 ],
 "vermeiden": [
  "Demonia-/New-Rock-Kopien von Billigshops – Reddit-Nutzer berichten von deutlich schlechterer Qualität.",
  "Angeblich neue Paare zum Spottpreis, die schon getragen aussehen."
 ],
 "quellen": [
  Q("New Rock / Demonia etc. advice thread (r/GothFashion)", "https://www.reddit.com/r/GothFashion/comments/10tdzzo/new_rockdemonia_etc_advice_thread/", "Community (Reddit)"),
  Q("Chunky platform boots that aren’t a torture (r/GothStyle)", "https://www.reddit.com/r/GothStyle/comments/1gv0vnz/chunky_platform_boots_that_arent_a_torture_to/", "Community (Reddit)"),
  Q("Shoe brands like New Rock (Apartstyle)", "https://www.apartstyle.com/post/shoe-brands-like-new-rock", "Blog"),
  Q("New Rock Biker Boots – PRM", "https://prm.com/eu/p/new-rock-leather-biker-boots-womens-black-color-m-wall083cct-s9-52155", "Händler"),
  Q("Koi Footwear FAQ", "https://www.koifootwear.com/pages/faq", "Hersteller")
 ],
 "sicherheit": "mittel – Reddit-Meinungen sind geteilt (New Rock ‚früher besser‘ vs. ‚sehr hochwertig‘), Preise von Händlern.",
 "neu_pruefen": "Mai 2027",
 "bilder": [
  B("New Rock Boots.jpg", "https://upload.wikimedia.org/wikipedia/commons/6/6d/New_Rock_Boots.jpg", "https://commons.wikimedia.org/wiki/File:New_Rock_Boots.jpg", "CC BY-SA 4.0", "Jarle Hammen Knudsen (dubidubno)")
 ]
})

# 9 ---------------------------------------------------------------- Gothic / Dark Fashion
K.append({
 "id": "gothic-dark-fashion",
 "name": "Gothic- & Dark-Fashion-Labels",
 "warum_wichtig": "Von Luxus-Romantik bis Kleinpreis-Opulenz: die Labels, die in Goth-Kreisen wirklich genannt werden.",
 "gral": {
  "produkt": "Ann Demeulemeester – dunkel-romantische Jacken, Hemden, Mäntel",
  "hersteller": "Ann Demeulemeester (Antwerpen)",
  "preis_ca_eur": 1500,
  "preis_hinweis": "neu ca. 1.200–4.800 € (Weste bis Perfecto), gebraucht oft ab ca. 550 €.",
  "warum": "Die Luxus-Referenz für dunkle Poesie: lange Silhouetten, Schnürungen, Federn, viel Schwarz – Gothic ohne Kostüm. Archivstücke werden unter Kennern gesammelt.",
  "links": [
   L("Antonioli – Ann Demeulemeester", "https://antonioli.eu/en-hk/collections/designer-ann-demeulemeester"),
   L("Vestiaire Collective (gebraucht)", "https://us.vestiairecollective.com/men-clothing/jackets/ann-demeulemeester/black-cotton-ann-demeulemeester-jacket-8618285.shtml")
  ]
 },
 "preis_leistung": {
  "produkt": "Killstar – okkulte Dark-Fashion (z. B. Lunar Lycan Jacket)",
  "hersteller": "Killstar (UK)",
  "preis_ca_eur": 60,
  "preis_hinweis": "Lunar Lycan ca. 52,50 £ / 77 $; im Sale oft halber Preis.",
  "warum": "Moderne Designs mit okkulten Motiven und ordentlicher Verarbeitung – laut Szene-Guides auch für Männer eine der besten Anlaufstellen.",
  "links": [
   L("Killstar – Lunar Lycan Jacket", "https://killstar.com/products/lunar-lycan-jacket")
  ]
 },
 "geheimtipp": {
  "produkt": "Devil Fashion – viktorianische Samt-Fracks & Westen",
  "preis_ca_eur": 125,
  "preis_hinweis": "Samt-Frack ca. 137 $, bestickte Weste ca. 80 $.",
  "warum": "Chinesisches Label mit opulenten Fracks, Schwalbenschwanz-Jacken und Stickereien – aussehen wie ein Vampir-Aristokrat für unter 150 €.",
  "worauf_die_leute_schwoeren": "Szene-Guides nennen es eine der stärksten Optionen für Männer im viktorianischen Stil; Käufer nennen Stücke ‚atemberaubend‘. Stoff ist meist Polyester/Polyamid.",
  "links": [
   L("eBay – Devil Fashion Samt-Gothic-Mantel", "https://www.ebay.com/itm/173847882920"),
   L("American Gothic Times – Markenliste 2026", "https://americangothictimes.com/best-gothic-clothing-brands/")
  ]
 },
 "alternativen": [
  A("Punk Rave", "Punk Rave (China)", 75, "Viel Design fürs Geld, Herren- und Damenlinie.", "https://punkrave.ch/products/death-bound-jacket"),
  A("Tripp NYC", "Tripp NYC", None, "Alternative Streetwear mit echter, funktionierender Hardware.", "https://gothicmood.com/mens-goth-style-guide-how-to-dress-dark-bold-gothic/"),
  A("Shibori Threads, Kreepsville 666, Sourpuss", "diverse Indie-Labels", None, "Kleine Labels mit sehr eigener Handschrift (Horror-Camp-Prints u. a.).", "https://fuga-studios.com/en/blogs/journal/mall-goth-clothing-brands"),
  A("Boloria (Olivier Theyskens)", "Olivier Theyskens", None, "Neues Label eines Meisters der romantischen Gothic-Ästhetik, erste Kollektion 2026.", "https://fashionunited.com/news/fashion/gothic-aesthetic-a-dominant-trend/2025091968310")
 ],
 "worauf_achten": [
  "Bei chinesischen Labels (Devil Fashion, Punk Rave) über den offiziellen Shop oder bekannte Händler kaufen und die Maßtabelle genau lesen.",
  "Samt und Polyester: kalt waschen oder reinigen lassen, sonst glänzt der Flor ab."
 ],
 "vermeiden": [
  "Händler, die nachträglich Versandkosten abziehen oder Fotos fremder Marken nutzen (Trustpilot-Beschwerden über Zwischenhändler).",
  "Billige ‚Gothic‘-Massenware aus dem Mainstream, wenn es individuell sein soll."
 ],
 "quellen": [
  Q("21 Best Gothic Clothing Brands 2026 (American Gothic Times)", "https://americangothictimes.com/best-gothic-clothing-brands/", "Blog"),
  Q("Men’s Goth Style Guide (Gothic Mood)", "https://gothicmood.com/mens-goth-style-guide-how-to-dress-dark-bold-gothic/", "Blog"),
  Q("Gothic aesthetic: a dominant trend (FashionUnited)", "https://fashionunited.com/news/fashion/gothic-aesthetic-a-dominant-trend/2025091968310", "Fachpresse"),
  Q("Ann Demeulemeester – Antonioli", "https://antonioli.eu/en-hk/collections/designer-ann-demeulemeester", "Händler"),
  Q("Killstar Lunar Lycan Jacket", "https://killstar.com/products/lunar-lycan-jacket", "Hersteller"),
  Q("DarkinCloset Bewertungen (Trustpilot)", "https://uk.trustpilot.com/review/darkincloset.com?page=4", "Bewertungsportal")
 ],
 "sicherheit": "mittel – Markenlisten stammen aus Szene-Blogs, Reddit-Threads direkt waren nicht abrufbar; Preise von Hersteller-/Händlerseiten.",
 "neu_pruefen": "Mai 2027 – r/GothStyle und r/goth direkt nach aktuellen Empfehlungen durchsehen",
 "bilder": []
})

# 10 ---------------------------------------------------------------- Schmuck
K.append({
 "id": "schmuck-wow",
 "name": "Schmuck & Accessoires mit Wow-Effekt",
 "warum_wichtig": "Ein schwerer Silberring oder eine Kette ist oft das Teil, auf das man zuerst angesprochen wird.",
 "gral": {
  "produkt": "Chrome Hearts Silberringe (z. B. Kreuz-, Dolch-, ‚Keeper‘-Ringe)",
  "hersteller": "Chrome Hearts (Hollywood, Los Angeles, seit 1988)",
  "preis_ca_eur": 650,
  "preis_hinweis": "Ringe ca. 450 € bis weit über 4.500 €; gebraucht z. B. Crosstail Ball Ring ca. 650 €.",
  "warum": "Die Kultmarke für Gothic-Rock-Silber, gegründet von Richard Stark – Rolling Stones, Drake und Bella Hadid arbeiteten mit ihr. Wird größtenteils in Hollywood selbst gefertigt; nur in eigenen Läden.",
  "links": [
   L("Chrome Hearts (Wikipedia)", "https://en.wikipedia.org/wiki/Chrome_Hearts"),
   L("1stDibs – Chrome Hearts Ringe (gebraucht)", "https://www.1stdibs.com/creators/chrome-hearts/jewelry/rings/band-rings")
  ]
 },
 "preis_leistung": {
  "produkt": "The Great Frog Totenkopfringe (z. B. ‚Smallest Evil‘)",
  "hersteller": "The Great Frog (London, seit 1972)",
  "preis_ca_eur": 250,
  "preis_hinweis": "Smallest Evil ca. 280 $, Anatomical Skull Medium ca. 645 $ (US-Preise).",
  "warum": "Seit 1972 der Rock-’n’-Roll-Juwelier aus der Carnaby Street – Totenkopfringe aus Sterlingsilber mit Geschichte, ein Bruchteil von Chrome Hearts.",
  "links": [
   L("The Great Frog – Geschichte", "https://www.thegreatfroglondon.com/heritage/"),
   L("Selfridges – Smallest Evil Ring", "https://www.selfridges.com/US/en/cat/the-great-frog-smallest-evil-sterling-silver-ring_R03811000/")
  ]
 },
 "geheimtipp": {
  "produkt": "Werkstatt:München – handgehämmertes, geschwärztes Silber",
  "preis_ca_eur": 400,
  "preis_hinweis": "Ringe ca. 330–600 € (279–516 £ bei Händlern).",
  "warum": "Deutsche Goldschmiede-Marke von Klaus Lohmeyer (seit 1996): jedes Stück handgemacht, gehämmert und oxidiert – Totenköpfe, Adler, Ketten oder ganz schlicht. In Tokio und New York begehrt, in Deutschland kennt es kaum jemand.",
  "worauf_die_leute_schwoeren": "Die leicht unregelmäßig gehämmerte Oberfläche spiegelt das Licht wie kleine Spiegel; der Kontrast entsteht durch Schwärzen.",
  "links": [
   L("Atelier New York – Werkstatt:München", "https://ateliernewyork.com/products/werkstatt-munchen-flat-crossed-ring-m1726"),
   L("Homo Faber – Porträt Werkstatt:München", "https://www.homofaber.com/fr/artisans/werkstattmnchen-jewellery-making-germany")
  ]
 },
 "alternativen": [
  A("Gaboratory, Bill Wall Leather", "diverse", None, "Weitere Namen für schweren Biker-/Totenkopf-Silberschmuck.", "https://www.apartstyle.com/post/jewelry-brands-like-chrome-hearts"),
  A("STRUGA (Bali)", "STRUGA", 150, "Geometrisch-dunkles Silber ab ca. 50–250 $; Achtung: Vergleiche stammen von der Marke selbst.", "https://strugadesign.com/blogs/journal/brands-like-chrome-hearts-affordable-dark-silver")
 ],
 "worauf_achten": [
  "Stempel 925 = Sterlingsilber; die dunkle Farbe kommt vom Schwärzen, nicht von besserem Silber.",
  "Ringgröße beim Juwelier messen lassen – schwere, breite Ringe brauchen oft eine halbe Größe mehr."
 ],
 "vermeiden": [
  "Chrome-Hearts-Fälschungen: nur in eigenen Läden neu – ‚neu‘ online zum Schnäppchenpreis ist fast immer falsch.",
  "Versilberter Modeschmuck ohne 925-Stempel – läuft an und färbt ab."
 ],
 "quellen": [
  Q("Chrome Hearts (Wikipedia)", "https://en.wikipedia.org/wiki/Chrome_Hearts", "Lexikon"),
  Q("The Great Frog – Heritage", "https://www.thegreatfroglondon.com/heritage/", "Hersteller"),
  Q("The Great Frog is Rock ’n’ Roll’s Crown Jeweller (10 Magazine)", "https://10magazine.com/?p=399419", "Fachpresse"),
  Q("Werkstatt:München – Homo Faber", "https://www.homofaber.com/fr/artisans/werkstattmnchen-jewellery-making-germany", "Fachpresse"),
  Q("Werkstatt:München Ringe – Lyst", "https://www.lyst.co.uk/shop/mens-werkstattmunchen-rings/", "Händler"),
  Q("19 Jewelry Brands like Chrome Hearts (Apartstyle)", "https://www.apartstyle.com/post/jewelry-brands-like-chrome-hearts", "Blog")
 ],
 "sicherheit": "mittel – Markengeschichte gut belegt, Preise teils aus Händler- und Konkurrenzseiten.",
 "neu_pruefen": "Mai 2027 – Silberpreis beeinflusst Listenpreise",
 "bilder": [
  B("Chrome Hearts Rings.jpg", "https://upload.wikimedia.org/wikipedia/commons/d/dc/Chrome_Hearts_Rings.jpg", "https://commons.wikimedia.org/wiki/File:Chrome_Hearts_Rings.jpg", "CC BY-SA 2.0", "puamelia")
 ]
})

# 11 ---------------------------------------------------------------- Sonnenbrillen
K.append({
 "id": "sonnenbrillen",
 "name": "Sonnenbrillen, die man nicht vergisst",
 "warum_wichtig": "Das Gesicht ist das Erste, was man sieht – eine außergewöhnliche Brille verändert den ganzen Look.",
 "gral": {
  "produkt": "Jacques Marie Mage (Kleinserien-Sonnenbrillen)",
  "hersteller": "Jacques Marie Mage (Los Angeles)",
  "preis_ca_eur": 800,
  "preis_hinweis": "ca. 450–1.000 €, Sonderserien höher; praktisch nie im Sale.",
  "warum": "Viele Modelle in sehr kleinen Stückzahlen, aufwendige Details, reparierbare Bügel – man trifft fast nie jemanden mit derselben Brille. Statussymbol unter Kennern.",
  "links": [
   L("Permanent Style – Sind JMM-Brillen gut? (2026)", "https://www.permanentstyle.com/2026/07/are-jacques-marie-mage-sunglasses-any-good.html"),
   L("Gear Patrol – Warum 2.000 $?", "https://www.gearpatrol.com/style/a685718/black-optical-x-jacques-marie-mage")
  ]
 },
 "preis_leistung": {
  "produkt": "Gentle Monster",
  "hersteller": "Gentle Monster (Seoul)",
  "preis_ca_eur": 300,
  "preis_hinweis": "ca. 240–390 € für die Hauptlinie; Kollaborationen teurer.",
  "warum": "Mutige, übergroße, editoriale Formen aus Korea – deutlich mehr Design als bei Massenmarken, aber weit unter Luxuspreisen.",
  "links": [
   L("Gentle Monster (offizielle Seite, Preise dort prüfen)", "https://www.gentlemonster.com/")
  ]
 },
 "geheimtipp": {
  "produkt": "Kuboraum ‚Masken‘",
  "preis_ca_eur": 500,
  "preis_hinweis": "ca. 270–1.200 € je nach Modell.",
  "warum": "Berliner Label (2012, Livio Graziottin und Sergio Eusebi): Brillen als Skulpturen, die das Gesicht neu formen – in Berlin entworfen, in Italien von Hand gefertigt. Sehr ‚Science-Fiction‘.",
  "worauf_die_leute_schwoeren": "Die Formen sind so eigen, dass sie in Avantgarde-Läden wie H.Lorenzo oder SSENSE als Statement-Stück laufen; im Sale teils deutlich günstiger.",
  "links": [
   L("Sunglass Curator – Kuboraum", "https://www.sunglasscurator.com/products/kuboraum-mask-r4-bs-sunglasses"),
   L("H.Lorenzo – Kuboraum", "https://www.hlorenzo.com/collections/kuboraum")
  ]
 },
 "alternativen": [
  A("Chrome Hearts Brillen", "Chrome Hearts", None, "Silberbeschläge und Kreuze am Bügel – passt zum Schmuck.", "https://en.wikipedia.org/wiki/Chrome_Hearts")
 ],
 "worauf_achten": [
  "UV-400-Schutz und CE-Kennzeichnung prüfen – Design allein schützt die Augen nicht.",
  "Sehr dunkle Gläser (Kategorie 4) sind zum Autofahren nicht erlaubt.",
  "Bei teuren Brillen fragen, ob Ersatzteile/Reparatur möglich sind."
 ],
 "vermeiden": [
  "Gentle-Monster-Fälschungen auf Marktplätzen – nur offizielle Läden oder autorisierte Händler.",
  "Billig-Kopien von Kuboraum/JMM ohne geprüfte Gläser."
 ],
 "quellen": [
  Q("Are Jacques Marie Mage sunglasses any good? (Permanent Style, 2026)", "https://www.permanentstyle.com/2026/07/are-jacques-marie-mage-sunglasses-any-good.html", "Fachpresse"),
  Q("These badass sunglasses cost $2,000 (Gear Patrol)", "https://www.gearpatrol.com/style/a685718/black-optical-x-jacques-marie-mage", "Fachpresse"),
  Q("Jacques Marie Mage (BonneGueule)", "https://bonnegueule.fr/en/blogs/marques/jacques-marie-mage", "Fachpresse"),
  Q("Kuboraum Sunglasses Style Guide (Mengotti Couture)", "https://mengotticouture.com/kuboraum-sunglasses-style-guide", "Händler"),
  Q("Kuboraum – H.Lorenzo", "https://www.hlorenzo.com/collections/kuboraum", "Händler")
 ],
 "sicherheit": "mittel-hoch für JMM und Kuboraum; niedrig-mittel für Gentle-Monster-Preise (nur schwache Quellen, beim Hersteller prüfen).",
 "neu_pruefen": "März 2027 – vor der Sonnenbrillen-Saison",
 "bilder": []
})

# 12 ---------------------------------------------------------------- Hemden
K.append({
 "id": "hemden-shirts",
 "name": "Hemden & Shirts mit besonderem Design",
 "warum_wichtig": "Ein Hemd mit wildem Muster ist der einfachste Weg zum ‚Wo hast du das her?‘.",
 "gral": {
  "produkt": "Seidenhemd mit Barocco-Muster",
  "hersteller": "Versace",
  "preis_ca_eur": 1250,
  "preis_hinweis": "neu ca. 1.000–1.300 €; gebraucht oft ab ca. 550 €.",
  "warum": "Das Goldbarock-Muster ist das lauteste Hemd der Modegeschichte – Glam-Pop pur, ganz im Geist der großen Bühnenlooks.",
  "links": [
   L("italist – Barocco-Hemd", "https://italist.com/en-ae/men/clothing/shirts/barocco-printed-button-shirt/14561005/14728696/versace"),
   L("Vestiaire Collective – Versace Seidenhemden (gebraucht)", "https://us.vestiairecollective.com/men-clothing/shirts/versace/multicolour-silk-versace-shirt-68143187.shtml")
  ]
 },
 "preis_leistung": {
  "produkt": "Sun Surf Hawaiihemd (Rayon)",
  "hersteller": "Sun Surf (Toyo Enterprise, Japan)",
  "preis_ca_eur": 200,
  "preis_hinweis": "ca. 200 € (Händlerangaben um 211–236).",
  "warum": "Originalgetreue Nachbauten von Hawaiihemden der 1930er–50er, mit aufwendigem Ätz- und Überdruck auf Rayon – Muster mit Tiefe, die ein Billighemd nie hat.",
  "links": [
   L("Redcast Heritage – Sun Surf", "https://redcastheritage.com/products/sun-surf-scenery-of-japan-hawaiian-shirt-brown"),
   L("Heddels – Sun Surf", "https://www.heddels.com/?p=157148")
  ]
 },
 "geheimtipp": {
  "produkt": "Wacko Maria Hawaiihemden",
  "preis_ca_eur": 330,
  "preis_hinweis": "ca. 250–380 €, oft im Sale (bis -50 %).",
  "warum": "Tokioter Kult-Label (Atsuhiko Mori, Keiji Ishizuka) mit Motiven aus Film, Musik und Kunst – z. B. Basquiat- oder Tattoo-Prints. Kaum jemand hier trägt das.",
  "worauf_die_leute_schwoeren": "Die Hawaiihemden sind das Markenzeichen; Rayon, made in Japan, jede Saison neue Kollaborationen.",
  "links": [
   L("Hypebeast – Wacko Maria Aloha-Hemden", "https://hypebeast.com/2016/6/wacko-maria-2016-aloha-shirts"),
   L("BDGA – Wacko Maria", "https://bdgastore.com/collections/wacko-maria/products/tim-lehi-hawaiian-shirt-l-s-type-5")
  ]
 },
 "alternativen": [
  A("Devil Fashion Gothic-Hemden", "Devil Fashion", None, "Rüschen, Wasserfallkragen, unregelmäßige Schnitte – Gothic statt Hawaii.", "https://www.ebay.de/itm/333257664110")
 ],
 "worauf_achten": [
  "Rayon (Viskose) knittert und läuft heiß ein – kalt waschen, hängend trocknen.",
  "Bei Seide auf Reinigungshinweis achten; Schweiß greift Seide an."
 ],
 "vermeiden": [
  "Versace-Fälschungen mit verwaschenem Druck und Billigknöpfen.",
  "Polyester-‚Hawaiihemden‘, die nach Kostüm aussehen."
 ],
 "quellen": [
  Q("Versace Barocco Printed Shirt – italist", "https://italist.com/en-ae/men/clothing/shirts/barocco-printed-button-shirt/14561005/14728696/versace", "Händler"),
  Q("Sun Surf – Heddels", "https://www.heddels.com/?p=157148", "Fachpresse"),
  Q("Sun Surf – Brand profile", "https://www.discobrands.co/brands/sun-surf", "Blog"),
  Q("Wacko Maria Aloha Shirts (Hypebeast)", "https://hypebeast.com/2016/6/wacko-maria-2016-aloha-shirts", "Fachpresse"),
  Q("Wacko Maria – Goodhood", "https://goodhoodstore.com/en-se/collections/wacko-maria", "Händler")
 ],
 "sicherheit": "mittel – Preise aus Händlerseiten; keine unabhängigen Langzeittests.",
 "neu_pruefen": "April 2027 – Sommerkollektionen",
 "bilder": []
})

daten = {
 "bereich": "Mode individuell – extravagante Sachen, die nicht jeder hat",
 "stand": "Nov 2026",
 "hinweise": [
  "Alle Preise ca., Stand Nov 2026; Fremdwährungen grob umgerechnet (1 $ ≈ 0,90 €, 1 £ ≈ 1,17 €, 100 Yen ≈ 0,58 €).",
  "Keine Affiliate-Links – nur direkte Hersteller-, Händler- und Quellenseiten.",
  "Bilder nur frei lizenziert (Wikimedia Commons, Lizenz und Urheber stehen dabei; bei CC BY/CC BY-SA Urheber nennen).",
  "Reddit-Threads waren nicht direkt abrufbar; wo Reddit genannt ist, stammt der Inhalt aus Suchergebnis-Auszügen."
 ],
 "kategorien": K
}

os.makedirs(os.path.dirname(ZIEL), exist_ok=True)
with open(ZIEL, "w", encoding="utf-8") as f:
    json.dump(daten, f, ensure_ascii=False, indent=1)
print("geschrieben:", ZIEL, len(K), "Kategorien")
