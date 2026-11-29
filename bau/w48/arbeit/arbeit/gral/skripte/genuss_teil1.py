# Genuss, Teil 1: Schokoriegel, Fruchtgummi, Chips, Vollmilch, Zartbitter, Eis
from urllib.parse import quote_plus

def amz(q):
    return {"shop": "Amazon.de (Suche)", "url": "https://www.amazon.de/s?k=" + quote_plus(q)}

def her(url, name="Hersteller (Startseite)"):
    return {"shop": name, "url": url}

WP = "presse"  # Wikipedia-Artikel werden als 'presse' eingeordnet

K1 = []

K1.append({
 "id": "schokoriegel",
 "name": "Schokoriegel",
 "warum_wichtig": "Der Riegel ist der Alltags-Genuss schlechthin: für 1 Euro an jeder Kasse, und fast jeder hat seinen Favoriten.",
 "konsens_staerke": {"stufe": "mittel", "warum": "Snickers, Twix, Kinder Bueno und Lion tauchen in fast jeder Bestenliste auf; welcher davon vorne liegt, ist reine Geschmackssache."},
 "gral": {
  "produkt": "Snickers",
  "hersteller": "Mars",
  "preis_ca_eur": 1.1,
  "preis_hinweis": "ca., Stand Nov 2026, pro 50-g-Riegel; im Mehrfachpack deutlich günstiger (aus_wissen)",
  "warum": "Der Riegel, auf den sich die meisten Menschen einigen können: weicher Nougatboden, darüber Karamell mit ganzen gerösteten Erdnüssen, alles in Milchschokolade. Er ist süß, salzig und sättigend zugleich. In Deutschland gibt es ihn seit 1968, in den USA ist er laut Wikipedia der meistverkaufte Riegel.",
  "einzigartig": {
   "was_nur_er_kann": "Ganze Erdnüsse in Karamell auf Nougat: drei Texturen (weich, zäh, knackig) und echter Salz-Süß-Kontrast in einem Riegel.",
   "gegenueber": "Mars (ohne Nüsse), Twix (Keks statt Nuss), Lion (Waffel und Crispies), Bounty (Kokos) – keiner der Klassiker kombiniert Nuss, Karamell und Nougat so.",
   "beleg": "Aufbau und Markteinführung laut Wikipedia-Artikel ‚Snickers‘; Beliebtheit aus_wissen."
  },
  "links": [her("https://www.mars.com"), amz("Snickers Riegel")]
 },
 "preis_leistung": {
  "produkt": "Erdnuss-Karamell-Riegel der Discounter-Eigenmarken (Aldi, Lidl)",
  "preis_ca_eur": 0.45,
  "preis_hinweis": "ca., Stand Nov 2026, pro Riegel im Mehrfachpack (aus_wissen)",
  "warum": "Die Eigenmarken bauen den Snickers fast eins zu eins nach und kosten im Mehrfachpack etwa die Hälfte. Wer den Riegel vor allem als Energie- oder Naschquelle sieht, verliert wenig; der Unterschied liegt meist im etwas weniger kräftigen Karamell.",
  "links": [her("https://www.lidl.de", "Lidl (Startseite)"), her("https://www.aldi-sued.de", "Aldi Süd (Startseite)")]
 },
 "geheimtipp": {
  "produkt": "Kinder Bueno",
  "preis_ca_eur": 1.2,
  "preis_hinweis": "ca., Stand Nov 2026, Packung mit 2 Riegeln (43 g) (aus_wissen)",
  "warum": "Für fast denselben Preis ein ganz anderes Erlebnis: hauchdünne, knusprige Waffel, gefüllt mit Milch-Haselnuss-Creme, nur dünn mit Milchschokolade überzogen. Er wirkt leichter als ein klassischer Karamellriegel, und die Packung lässt sich in zwei 21,5-g-Riegel teilen.",
  "einzigartig": {
   "was_nur_er_kann": "Luftige Waffelhülle mit cremiger Haselnussfüllung im Inneren statt Karamell oder Keks, dazu zwei getrennt verpackbare Hälften.",
   "gegenueber": "Snickers, Mars und Twix sind dichte Karamellriegel; Hanuta und Knoppers sind Waffelschnitten ohne Schokoladenüberzug in dieser Form.",
   "beleg": "Riegelgewicht 21,5 g und Zutaten (Milchschokolade 31,5 %, Haselnüsse 10,8 %) laut Wikipedia-Artikel ‚Kinder Bueno‘."
  },
  "worauf_die_leute_schwoeren": "In Snack-Foren (z. B. r/snackexchange) gilt Kinder Bueno sinngemäß als ‚der beste Riegel, den Amerikaner nicht kennen‘; Besucher aus den USA nennen ihn oft als Entdeckung in Europa (aus_wissen).",
  "links": [her("https://www.ferrero.de"), amz("Kinder Bueno")]
 },
 "alternativen": [
  {"produkt": "Twix", "wofuer": "Keks-Fans: Mürbeteig plus Karamell", "preis_ca_eur": 1.0},
  {"produkt": "Lion", "wofuer": "Mehr Biss: Waffel, Karamell und Crispies", "preis_ca_eur": 1.0},
  {"produkt": "Kinder Bueno White", "wofuer": "Für Weißschokoladen-Fans", "preis_ca_eur": 1.2}
 ],
 "worauf_achten": [
  "Grundpreis pro 100 g vergleichen: Einzelriegel an der Kasse kosten oft doppelt so viel wie im Mehrfachpack.",
  "Gewicht prüfen: Riegel werden gern schleichend kleiner (Shrinkflation).",
  "Nusshaltige Riegel bei Allergien meiden; Spuren-Hinweise lesen.",
  "Zuckergehalt (meist 45–55 g pro 100 g) im Blick behalten."
 ],
 "vermeiden": [
  "‚Protein‘-Versionen klassischer Riegel nur wegen des Wortes kaufen: oft teurer, Geschmack und Konsistenz deutlich anders.",
  "Riegel im Sommer aus dem warmen Auto oder Kiosk-Fenster: der Fettreif (grauer Belag) ist harmlos, schmeckt aber schlechter."
 ],
 "quellen": [
  {"titel": "Snickers (Wikipedia)", "url": "https://de.wikipedia.org/wiki/Snickers", "art": WP},
  {"titel": "Kinder Bueno (Wikipedia)", "url": "https://de.wikipedia.org/wiki/Kinder_Bueno", "art": WP},
  {"titel": "r/snackexchange (Community, kein einzelner Thread geprüft)", "url": "https://www.reddit.com/r/snackexchange/", "art": "reddit"}
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-06 (Preise wegen Kakaopreis schwankend)"
})

K1.append({
 "id": "fruchtgummi",
 "name": "Gummibärchen & Fruchtgummi",
 "warum_wichtig": "Deutschland ist das Ursprungsland des Gummibärchens, und die Unterschiede in Biss, Geschmack und Zutaten (Gelatine oder nicht) sind größer, als man denkt.",
 "konsens_staerke": {"stufe": "hoch", "warum": "Die Haribo-Goldbären sind in Deutschland unangefochten der Maßstab; streiten kann man nur über Biss (fest oder weich) und über Gelatine."},
 "gral": {
  "produkt": "Haribo Goldbären (deutsche Produktion)",
  "hersteller": "Haribo",
  "preis_ca_eur": 1.4,
  "preis_hinweis": "ca., Stand Nov 2026, Beutel 175 g (aus_wissen)",
  "warum": "Das Original: Hans Riegel erfand den Vorläufer ‚Tanzbär‘ 1922 in Bonn. Die Goldbären haben den typisch festen, elastischen Biss, und für den deutschen Markt werden sie mit Frucht- und Pflanzenextrakten gefärbt statt mit künstlichen Farbstoffen.",
  "einzigartig": {
   "was_nur_er_kann": "Der Ur-Gummibär mit über 100 Jahren Rezeptgeschichte und dem festen ‚Haribo-Biss‘, an dem alle anderen gemessen werden.",
   "gegenueber": "Trolli, Katjes und die Eigenmarken sind meist weicher oder anders gewürzt; keine andere Marke hat diese Wiedererkennung.",
   "beleg": "Erfindung 1922, Farbstoffe und Werke laut Wikipedia-Artikel ‚Goldbären‘."
  },
  "links": [her("https://www.haribo.com/de-de"), amz("Haribo Goldbären 175g")]
 },
 "preis_leistung": {
  "produkt": "Fruchtgummi-Bären der Discounter-Eigenmarken (Aldi, Lidl)",
  "preis_ca_eur": 0.9,
  "preis_hinweis": "ca., Stand Nov 2026, Beutel 200–300 g (aus_wissen)",
  "warum": "Kosten pro 100 g oft nur etwa die Hälfte. Meist etwas weicher und süßer als Haribo, für Kindergeburtstage und große Schalen aber völlig ausreichend.",
  "links": [her("https://www.lidl.de", "Lidl (Startseite)"), her("https://www.aldi-nord.de", "Aldi Nord (Startseite)")]
 },
 "geheimtipp": {
  "produkt": "Katjes Fruchtgummi (z. B. ‚Wunderland‘, ‚Yoghurt-Gums‘)",
  "preis_ca_eur": 1.5,
  "preis_hinweis": "ca., Stand Nov 2026, Beutel 175 g (aus_wissen)",
  "warum": "Für fast denselben Preis ohne tierische Gelatine: Katjes stellt sein Fruchtgummi mit pflanzlichen Geliermitteln her. Dadurch können auch Vegetarier, viele Veganer und Menschen, die aus religiösen Gründen keine Schweinegelatine essen, mitnaschen. Der Biss ist etwas kürzer und saftiger.",
  "einzigartig": {
   "was_nur_er_kann": "Ein großes Marken-Sortiment ganz ohne Gelatine, das man in fast jedem Supermarkt bekommt.",
   "gegenueber": "Die klassischen Haribo-Goldbären und die meisten Eigenmarken-Bären enthalten Gelatine; vegane Sorten gibt es dort nur vereinzelt.",
   "beleg": "aus_wissen (Herstellerangabe ‚ohne Gelatine‘, Zutatenliste je Sorte prüfen)."
  },
  "worauf_die_leute_schwoeren": "In deutschen Foren sinngemäß: ‚Wer weichen, saftigen Fruchtgummi mag, landet bei Katjes; wer festen Biss will, bleibt bei Haribo‘ (aus_wissen).",
  "links": [her("https://www.katjes.de"), amz("Katjes Fruchtgummi vegan")]
 },
 "alternativen": [
  {"produkt": "Haribo Saft-Goldbären", "wofuer": "Weicher, fruchtiger, mit Saftanteil", "preis_ca_eur": 1.5},
  {"produkt": "Trolli Saure Glühwürmchen / Saure Bären", "wofuer": "Für Fans von sauer", "preis_ca_eur": 1.3}
 ],
 "worauf_achten": [
  "Gelatine oder pflanzliches Geliermittel (Pektin, Stärke) – steht in der Zutatenliste.",
  "Produktionsland: deutsche Haribo-Ware schmeckt anders als Ware aus Werken im Ausland (z. B. USA), weil Rezeptur und Farbstoffe abweichen.",
  "Zuckergehalt und Grundpreis pro 100 g vergleichen.",
  "Bei Kindern: Farbstoffe der Gruppe ‚Azo‘ (Warnhinweis auf der Packung) meiden."
 ],
 "vermeiden": [
  "Billig-Importware mit künstlichen Azofarbstoffen und Warnhinweis ‚kann Aktivität und Aufmerksamkeit bei Kindern beeinträchtigen‘.",
  "Angebrochene Beutel offen liegen lassen: Fruchtgummi wird an der Luft hart."
 ],
 "quellen": [
  {"titel": "Goldbären (Wikipedia)", "url": "https://de.wikipedia.org/wiki/Goldb%C3%A4ren", "art": WP},
  {"titel": "r/de (Community, kein einzelner Thread geprüft)", "url": "https://www.reddit.com/r/de/", "art": "reddit"}
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-06"
})

K1.append({
 "id": "chips",
 "name": "Kartoffelchips",
 "warum_wichtig": "Der beliebteste salzige Snack; Geschmack, Knusprigkeit und Acrylamid-Gehalt unterscheiden sich stark zwischen den Marken.",
 "konsens_staerke": {"stufe": "mittel", "warum": "In Deutschland ist ‚Chipsfrisch ungarisch‘ der Klassiker, aber bei der Sorte (Paprika, Salz, Essig) gehen die Vorlieben weit auseinander."},
 "gral": {
  "produkt": "funny-frisch Chipsfrisch ungarisch",
  "hersteller": "Intersnack (funny-frisch)",
  "preis_ca_eur": 2.0,
  "preis_hinweis": "ca., Stand Nov 2026, Beutel 150 g (aus_wissen)",
  "warum": "Die Sorte, die in Deutschland fast jeder kennt und die viele für die beste Paprika-Würzung halten: kräftig, leicht scharf, mit deutlichem Zwiebel-Paprika-Aroma. Dünn geschnitten und gleichmäßig knusprig.",
  "einzigartig": {
   "was_nur_er_kann": "Die ‚ungarische‘ Würzmischung – rauchig-scharfer als normale Paprikachips –, die seit Jahrzehnten als eigener Geschmack gilt.",
   "gegenueber": "Lay's, Pringles und die meisten Eigenmarken haben eine mildere, süßlichere Paprika-Würzung.",
   "beleg": "aus_wissen (Marktposition und Geschmackskonsens nicht mit aktuellem Test belegt)."
  },
  "links": [her("https://www.funny-frisch.de"), amz("funny-frisch Chipsfrisch ungarisch")]
 },
 "preis_leistung": {
  "produkt": "Crusti Croc Kartoffelchips (Lidl)",
  "preis_ca_eur": 1.2,
  "preis_hinweis": "ca., Stand Nov 2026, Beutel 200 g (aus_wissen)",
  "warum": "Lidls Eigenmarke ist bei Chips einer der bekanntesten günstigen Ersatz für Markenware: größerer Beutel, deutlich niedrigerer Grundpreis, ordentlicher Geschmack.",
  "links": [her("https://www.lidl.de", "Lidl (Startseite)")]
 },
 "geheimtipp": {
  "produkt": "Tyrrell's Hand Cooked Crisps (z. B. Sea Salt & Cider Vinegar)",
  "preis_ca_eur": 3.0,
  "preis_hinweis": "ca., Stand Nov 2026, Beutel 150 g (aus_wissen)",
  "warum": "Für etwa einen Euro mehr ein anderes Kaliber: dicker geschnitten, mit Schale, in Chargen im Kessel frittiert. Dadurch sind sie richtig hart-knusprig statt luftig und brechen nicht zu Krümeln.",
  "einzigartig": {
   "was_nur_er_kann": "Kessel-Frittierung in kleinen Chargen mit Schale: eine glasig-harte Kruste und deutlich mehr Kartoffelgeschmack.",
   "gegenueber": "Normale Chips (Chipsfrisch, Lay's, Crusti Croc) laufen im Durchlauf-Frittierer und sind dünner und weicher im Biss.",
   "beleg": "aus_wissen (Herstellungsweise laut Verpackung/Hersteller)."
  },
  "worauf_die_leute_schwoeren": "In Snack-Foren gelten Kessel-Chips (Kettle-Chips) sinngemäß als ‚das, was Chips sein sollten‘; Salz-Essig-Sorten haben eine eingeschworene Fangemeinde (aus_wissen).",
  "links": [her("https://www.tyrrellscrisps.co.uk"), amz("Tyrrells Crisps")]
 },
 "alternativen": [
  {"produkt": "Pringles Original", "wofuer": "Bruchsicher in der Dose, gleichmäßig – eher Snack als ‚echte‘ Kartoffelscheibe", "preis_ca_eur": 2.5},
  {"produkt": "Lorenz Naturals", "wofuer": "Mit Schale, weniger Zusatzstoffe", "preis_ca_eur": 2.2}
 ],
 "worauf_achten": [
  "Farbe: sehr dunkle, braune Chips enthalten mehr Acrylamid – eher hellgoldene wählen.",
  "Zutatenliste: gute Chips brauchen nur Kartoffeln, Öl, Salz (plus Gewürze).",
  "Grundpreis pro 100 g: Beutel enthalten oft viel Luft.",
  "Sonnenblumen- oder Rapsöl statt Palmöl."
 ],
 "vermeiden": [
  "Große ‚Party‘-Beutel, die nach dem Öffnen offen stehen: Chips werden in wenigen Stunden weich.",
  "Chips mit Glutamat-Würzmischung, wenn man empfindlich darauf reagiert (steht als Geschmacksverstärker in der Liste)."
 ],
 "quellen": [
  {"titel": "Funny-frisch (Wikipedia)", "url": "https://de.wikipedia.org/wiki/Funny-frisch", "art": WP},
  {"titel": "r/snackexchange (Community, kein einzelner Thread geprüft)", "url": "https://www.reddit.com/r/snackexchange/", "art": "reddit"}
 ],
 "sicherheit": "aus_wissen",
 "neu_pruefen": "2027-03 (aktuelle Stiftung-Warentest-/Öko-Test-Ergebnisse zu Chips nachtragen)"
})

K1.append({
 "id": "vollmilchschokolade",
 "name": "Vollmilchschokolade (Tafel)",
 "warum_wichtig": "Die meistgegessene Schokoladensorte in Deutschland; seit dem Kakaopreis-Schock 2024/25 lohnt der Blick auf Grundpreis und Packungsgröße mehr denn je.",
 "konsens_staerke": {"stufe": "niedrig", "warum": "Milka, Ritter Sport und Lindt haben jeweils treue Fans; Blindtests zeigen oft, dass Eigenmarken kaum schlechter abschneiden."},
 "gral": {
  "produkt": "Ritter Sport Alpenvollmilch (100 g)",
  "hersteller": "Alfred Ritter GmbH",
  "preis_ca_eur": 1.9,
  "preis_hinweis": "ca., Stand Nov 2026, Tafel 100 g (aus_wissen; Preise seit 2024 mehrfach erhöht)",
  "warum": "Die deutsche Tafel, die man im Ausland als Mitbringsel kennt: kräftig-milchig, dicker als die meisten Tafeln und in vielen Sorten. Ritter hat sich vor Gericht gegen ein ‚mangelhaft‘ der Stiftung Warentest (Voll-Nuss, 2013) durchgesetzt und investiert in eigenen Kakaoanbau in Nicaragua.",
  "einzigartig": {
   "was_nur_er_kann": "Quadratisch (seit 1932) mit Knick-Pack (seit 1976): Die Tafel passt in jede Jackentasche, und die Verpackung lässt sich durch einen Knick öffnen und wieder verschließen.",
   "gegenueber": "Milka, Lindt und die Eigenmarken haben rechteckige Tafeln in Papier/Folie ohne Wiederverschluss.",
   "beleg": "Format seit 1932, Knick-Pack 1976, Gerichtsverfahren 2013/2014 und Plantage ‚El Cacao‘ laut Wikipedia-Artikel ‚Ritter Sport‘."
  },
  "links": [her("https://www.ritter-sport.de"), amz("Ritter Sport Alpenvollmilch")]
 },
 "preis_leistung": {
  "produkt": "Fin Carré Alpenvollmilch (Lidl)",
  "preis_ca_eur": 1.3,
  "preis_hinweis": "ca., Stand Nov 2026, Tafel 100 g (aus_wissen)",
  "warum": "Lidls Eigenmarke liegt im Grundpreis deutlich unter den Marken und schneidet in Geschmacksvergleichen der Verbraucherpresse traditionell solide ab. Für den Alltag reicht sie völlig.",
  "links": [her("https://www.lidl.de", "Lidl (Startseite)")]
 },
 "geheimtipp": {
  "produkt": "Tony's Chocolonely Vollmilch 32 % (180 g)",
  "preis_ca_eur": 4.5,
  "preis_hinweis": "ca., Stand Nov 2026, Tafel 180 g, also ca. 2,50 € pro 100 g (aus_wissen)",
  "warum": "Pro 100 g nur wenig teurer als die großen Marken, aber dicker, cremiger und deutlich karamelliger. Dazu ein echtes Lieferketten-Versprechen: Tony's will Schokolade ohne Kinderarbeit und zahlt Kakaobauern einen höheren Preis.",
  "einzigartig": {
   "was_nur_er_kann": "Absichtlich ungleich große Stücke als Zeichen für die ungleiche Verteilung der Gewinne im Kakaohandel – und ‚Tony's Open Chain‘, über die andere Firmen (z. B. Aldi, Ben & Jerry's) Tonys Einkaufsregeln übernehmen.",
   "gegenueber": "Milka, Ritter Sport und Lindt setzen auf Zertifikate, haben aber keine öffentlich geteilte Lieferkette dieser Art und gleichmäßige Stücke.",
   "beleg": "Stückform, Open Chain (über 20 Partner, u. a. Aldi und Ben & Jerry's) und Gründung 2005 laut Wikipedia-Artikel ‚Tony's Chocolonely‘."
  },
  "worauf_die_leute_schwoeren": "In Schokoladen-Foren (r/chocolate) wird Tony's sinngemäß als ‚die Supermarktschokolade, die man mit gutem Gewissen und Genuss essen kann‘ gelobt; Karamell-Meersalz ist der Kultfavorit (aus_wissen).",
  "links": [her("https://tonyschocolonely.com/de/de"), amz("Tonys Chocolonely Vollmilch 180g")]
 },
 "alternativen": [
  {"produkt": "Lindt Alpenvollmilch", "wofuer": "Feinster Schmelz, sehr glatt", "preis_ca_eur": 2.5},
  {"produkt": "Milka Alpenmilch", "wofuer": "Sehr süß und weich – Kindheitsgeschmack", "preis_ca_eur": 1.9}
 ],
 "worauf_achten": [
  "Grundpreis pro 100 g, nicht Tafelpreis: Tafelgrößen ändern sich (100 g, 90 g, 180 g).",
  "Kakaoanteil: gute Vollmilch hat mindestens 30 %.",
  "Erste Zutat Zucker oder Kakao? Je weiter hinten Zucker steht, desto kakaoreicher.",
  "Echte Vanille statt Aroma, wenn einem das wichtig ist."
 ],
 "vermeiden": [
  "Mogelpackungen: Milka-Tafeln wurden 2025 von 100 auf 90 g verkleinert, die Verbraucherzentrale Hamburg kritisierte das als Mogelpackung (aus_wissen, Preis pro 100 g prüfen).",
  "Schokolade im Kühlschrank lagern: Zuckerreif und Geruchsaufnahme; besser kühl und dunkel bei 15–18 °C."
 ],
 "quellen": [
  {"titel": "Ritter Sport (Wikipedia)", "url": "https://de.wikipedia.org/wiki/Ritter_Sport", "art": WP},
  {"titel": "Tony's Chocolonely (Wikipedia)", "url": "https://de.wikipedia.org/wiki/Tony%E2%80%99s_Chocolonely", "art": WP},
  {"titel": "r/chocolate (Community, kein einzelner Thread geprüft)", "url": "https://www.reddit.com/r/chocolate/", "art": "reddit"}
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-03 (Kakaopreise, Packungsgrößen)"
})

K1.append({
 "id": "zartbitterschokolade",
 "name": "Zartbitterschokolade (ab 70 %)",
 "warum_wichtig": "Weniger Zucker, mehr Kakao-Aroma – aber auch das Feld, in dem Schwermetalle (Cadmium, Blei) und Mineralöl in Tests immer wieder auffallen.",
 "konsens_staerke": {"stufe": "mittel", "warum": "Lindt Excellence ist die Standardempfehlung für Einsteiger; Kenner schwören eher auf Bean-to-Bar-Hersteller, deren Tafeln deutlich teurer sind."},
 "gral": {
  "produkt": "Lindt Excellence 70 % (100 g)",
  "hersteller": "Lindt & Sprüngli",
  "preis_ca_eur": 3.2,
  "preis_hinweis": "ca., Stand Nov 2026, Tafel 100 g (aus_wissen)",
  "warum": "Die meistgenannte dunkle Supermarkt-Schokolade: sehr dünn, schmilzt glatt, kaum Säure, bitter, aber nicht herb. Es gibt sie in einer Treppe von 70 über 85 und 90 bis 99 %, sodass man sich Schritt für Schritt hocharbeiten kann.",
  "einzigartig": {
   "was_nur_er_kann": "Die Firma von Rodolphe Lindt, der 1879 die Conche erfand – das lange Rühren und Wärmen, das Schokolade erst zartschmelzend macht. Das zeigt sich bis heute im besonders glatten Schmelz der Excellence-Reihe.",
   "gegenueber": "Ritter Sport, Milka und Eigenmarken haben keine so lückenlose Reihe von 70 bis 99 % Kakao im normalen Supermarkt.",
   "beleg": "Erfindung der Conche 1879 laut Wikipedia-Artikel ‚Conchiermaschine‘; Sortiment aus_wissen."
  },
  "links": [her("https://www.lindt.de"), amz("Lindt Excellence 70%")]
 },
 "preis_leistung": {
  "produkt": "Moser Roth Edel-Bitter 70 % (Aldi, 5 × 25 g)",
  "preis_ca_eur": 1.9,
  "preis_hinweis": "ca., Stand Nov 2026, Packung 125 g (aus_wissen)",
  "warum": "Aldis Premium-Eigenmarke kostet pro 100 g etwa die Hälfte von Lindt und ist in 25-g-Täfelchen einzeln verpackt. Das hält frisch und hilft beim Maßhalten.",
  "links": [her("https://www.aldi-sued.de", "Aldi Süd (Startseite)")]
 },
 "geheimtipp": {
  "produkt": "Hachez Cocoa d'Arriba 77 % (100 g)",
  "preis_ca_eur": 3.0,
  "preis_hinweis": "ca., Stand Nov 2026, Tafel 100 g (aus_wissen)",
  "warum": "Zum Preis einer Lindt-Tafel bekommt man Edelkakao aus Ecuador (Arriba Nacional), der blumig-fruchtig statt nur bitter schmeckt. Wer dunkle Schokolade bisher ‚nur herb‘ fand, merkt hier den Unterschied zwischen Massenkakao und Aromakakao.",
  "einzigartig": {
   "was_nur_er_kann": "Sortenreiner Arriba-Edelkakao in einer Tafel, die man im normalen Supermarkt bekommt.",
   "gegenueber": "Lindt Excellence, Moser Roth und Ritter Sport verwenden Mischungen ohne ausgewiesene Edelkakao-Herkunft.",
   "beleg": "aus_wissen (Herkunftsangabe laut Verpackung; nicht in dieser Recherche abgerufen)."
  },
  "worauf_die_leute_schwoeren": "In Schokoladen-Foren lautet der Rat sinngemäß: ‚Herkunft schlägt Prozentzahl‘ – eine 70-%-Tafel aus gutem Kakao schmeckt besser als 85 % Massenware (aus_wissen).",
  "links": [her("https://www.hachez.de"), amz("Hachez Cocoa d'Arriba 77%")]
 },
 "alternativen": [
  {"produkt": "Tony's Chocolonely Zartbitter 70 %", "wofuer": "Faire Lieferkette, dicke Tafel", "preis_ca_eur": 4.5},
  {"produkt": "Zotter Labooko (Bean-to-Bar, Österreich)", "wofuer": "Für Kenner: Einzelherkünfte, Bio und fair", "preis_ca_eur": 4.5}
 ],
 "worauf_achten": [
  "Herkunft des Kakaos (Land, Region) statt nur Prozentzahl.",
  "Kurze Zutatenliste: Kakaomasse, Zucker, Kakaobutter, evtl. Vanille.",
  "Testergebnisse zu Cadmium, Blei und Mineralöl (Stiftung Warentest, Öko-Test) prüfen – die Werte schwanken je Charge.",
  "Bio-Siegel und Fairtrade, wenn Lieferkette wichtig ist."
 ],
 "vermeiden": [
  "Große Mengen sehr dunkler Schokolade täglich: Verbraucherschützer (u. a. Consumer Reports, USA, 2022) fanden in vielen Tafeln – auch in Lindt Excellence 70 und 85 % – auffällige Blei- und Cadmiumwerte (aus_wissen).",
  "‚Zartbitter‘ mit nur 50 % Kakao kaufen, wenn man eigentlich dunkle Schokolade sucht."
 ],
 "quellen": [
  {"titel": "Conchiermaschine (Wikipedia)", "url": "https://de.wikipedia.org/wiki/Conchiermaschine", "art": WP},
  {"titel": "r/chocolate (Community, kein einzelner Thread geprüft)", "url": "https://www.reddit.com/r/chocolate/", "art": "reddit"}
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-03 (neue Schwermetall-Tests)"
})

K1.append({
 "id": "eis",
 "name": "Eis aus dem Supermarkt (Becher)",
 "warum_wichtig": "Bei Eis zahlt man oft für Luft: Der Luftanteil, die Zutaten und der Preis pro Liter unterscheiden sich enorm.",
 "konsens_staerke": {"stufe": "mittel", "warum": "Ben & Jerry's ist der Kultbecher, Häagen-Dazs der Favorit der Puristen – beide stehen in fast jeder Empfehlung."},
 "gral": {
  "produkt": "Ben & Jerry's Cookie Dough",
  "hersteller": "Ben & Jerry's (The Magnum Ice Cream Company)",
  "preis_ca_eur": 6.0,
  "preis_hinweis": "ca., Stand Nov 2026, Becher 465 ml; im Angebot oft um 4 € (aus_wissen)",
  "warum": "Der Becher, auf den sich alle einigen: Vanilleeis mit großen Stücken rohem Keksteig und Schokostückchen. Ben & Jerry's ist dicht, schwer und voller großer Einlagen – Cookie Dough zählt laut Wikipedia zu den beliebtesten Sorten in Deutschland.",
  "einzigartig": {
   "was_nur_er_kann": "Besonders große und viele Einlagen (‚Chunks & Swirls‘): ganze Keksteigbrocken statt kleiner Krümel.",
   "gegenueber": "Mövenpick, Langnese und die meisten Eigenmarken haben deutlich kleinere und weniger Stücke.",
   "beleg": "Beliebtheit in Deutschland, Bechergröße und Eigentümer laut Wikipedia-Artikel ‚Ben & Jerry's‘; Einlagenmenge aus_wissen."
  },
  "links": [her("https://www.benjerry.de"), amz("Ben and Jerrys Cookie Dough")]
 },
 "preis_leistung": {
  "produkt": "Mövenpick Bourbon Vanille (900 ml)",
  "preis_ca_eur": 4.5,
  "preis_hinweis": "ca., Stand Nov 2026, Packung 900 ml, also ca. 5 € pro Liter (aus_wissen)",
  "warum": "Etwa ein Drittel des Literpreises der Premium-Becher und trotzdem mit echter Bourbon-Vanille. Für Familien und als Begleitung zu Kuchen das beste Verhältnis.",
  "links": [her("https://www.moevenpick-icecream.com"), amz("Mövenpick Eis Bourbon Vanille")]
 },
 "geheimtipp": {
  "produkt": "Häagen-Dazs Vanilla",
  "preis_ca_eur": 6.5,
  "preis_hinweis": "ca., Stand Nov 2026, Becher 460 ml (aus_wissen)",
  "warum": "Zum gleichen Preis wie Ben & Jerry's, aber das reinere Eis: sehr wenig Luft eingerührt, hoher Sahneanteil und außer Eigelb keine Emulgatoren oder Stabilisatoren. Das Ergebnis ist dichter und cremiger, und man schmeckt die Vanille statt der Zusätze.",
  "einzigartig": {
   "was_nur_er_kann": "Ein Supermarkt-Markeneis praktisch ohne Zusatzstoffe: Sahne, Milch, Zucker, Eigelb, Vanille – sonst nichts.",
   "gegenueber": "Ben & Jerry's, Mövenpick, Langnese und die Eigenmarken arbeiten mit Stabilisatoren (z. B. Guarkernmehl, Johannisbrotkernmehl) und mehr Luft.",
   "beleg": "Wenig Luft, keine Emulgatoren/Stabilisatoren außer Eigelb laut englischem Wikipedia-Artikel ‚Häagen-Dazs‘; Zutatenliste je Sorte prüfen."
  },
  "worauf_die_leute_schwoeren": "In Eis-Foren (z. B. r/icecream) gilt Häagen-Dazs Vanilla sinngemäß als ‚Maßstab für Vanilleeis aus dem Supermarkt‘ – wenige Zutaten, sehr dicht (aus_wissen).",
  "links": [her("https://www.haagen-dazs.de"), amz("Häagen-Dazs Vanilla")]
 },
 "alternativen": [
  {"produkt": "Gelatelli Premium (Lidl)", "wofuer": "Günstige Becher im Ben-&-Jerry's-Stil", "preis_ca_eur": 2.5},
  {"produkt": "Magnum Classic (Stieleis)", "wofuer": "Stieleis mit dicker Schokohülle", "preis_ca_eur": 4.0}
 ],
 "worauf_achten": [
  "Gewicht pro Becher (g) im Verhältnis zum Volumen (ml): je schwerer, desto weniger Luft.",
  "Zutatenliste: Sahne und Milch vorne, wenige Zusatzstoffe.",
  "Literpreis statt Becherpreis vergleichen.",
  "‚Eis‘ mit Pflanzenfett ist rechtlich kein ‚Rahmeis‘ oder ‚Milchspeiseeis‘ – Bezeichnung lesen."
 ],
 "vermeiden": [
  "Angetaute und wieder gefrorene Becher (Eiskristalle, sandige Struktur) – im Laden auf harte, formstabile Packungen achten.",
  "Becher mit hohem Luftanteil zu Premium-Preisen; das zeigt sich im geringen Gewicht."
 ],
 "quellen": [
  {"titel": "Ben & Jerry's (Wikipedia)", "url": "https://de.wikipedia.org/wiki/Ben_%26_Jerry%E2%80%99s", "art": WP},
  {"titel": "Häagen-Dazs (Wikipedia, englisch)", "url": "https://en.wikipedia.org/wiki/H%C3%A4agen-Dazs", "art": WP},
  {"titel": "r/icecream (Community, kein einzelner Thread geprüft)", "url": "https://www.reddit.com/r/icecream/", "art": "reddit"}
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-05 (vor der Eissaison: neue Tests)"
})
