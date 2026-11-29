# Kategorien 6-11: Weltgeschichte, Deutsche Geschichte, Antike/Rom, Politik und Staat, Soziologie, Religionen
from bgg_hilfe import amazon, booklooker, gutenberg, links, bild, q, GB, frei, pg_org

U_MOMMSEN = GB + "theodor-mommsen/books/roemische-geschichte-erstes-buch"
U_FUERST = "https://www.gutenberg.org/ebooks/39816"
U_WEBER = "https://www.ssoar.info/ssoar/handle/document/59864"
U_JAMES = "https://www.gutenberg.org/ebooks/621"

K = []

# 6 ---------------------------------------------------------------------------
K.append({
 "id": "geschichte-welt",
 "name": "Weltgeschichte",
 "warum_wichtig": "Wer den großen Bogen kennt – von der Steinzeit bis zur Globalisierung –, kann Nachrichten, Konflikte und Reiseziele einordnen.",
 "gral": {
  "produkt": "Eine kurze Geschichte der Menschheit",
  "hersteller": "Yuval Noah Harari",
  "jahr": 2011,
  "sprache_original": "Hebräisch (englisch: Sapiens. A Brief History of Humankind)",
  "deutsche_ausgabe": "DVA 2013; Taschenbuch bei Pantheon; Neuausgaben bei Penguin Random House",
  "preis_ca_eur": 15,
  "preis_hinweis": "Taschenbuch ca. 14–16 € (aus Wissen, nicht einzeln geprüft); gebraucht sehr häufig",
  "warum": "Harari erzählt in großen Bögen, wie aus einem unauffälligen Menschenaffen der Herrscher der Erde wurde: durch die kognitive Revolution, die Landwirtschaft und die wissenschaftliche Revolution. Seine Kernidee – Menschen können in riesiger Zahl zusammenarbeiten, weil sie an gemeinsame Erfindungen wie Geld, Staaten und Religionen glauben – ist eingängig und regt zum Widerspruch an. Mit weltweit rund 25 Millionen Exemplaren gehört es zu den meistgelesenen Geschichtsbüchern unserer Zeit.",
  "einzigartig": {
   "was_nur_er_kann": "Bringt 70.000 Jahre Menschheitsgeschichte auf eine einzige, leicht merkbare Leitfrage und verbindet Geschichte, Biologie und Wirtschaft.",
   "gegenueber": "Gombrich ist kindgerecht und älter, MacGregor erzählt über Gegenstände, Fachhistoriker wie Osterhammel sind genauer, aber auf ein Jahrhundert beschränkt.",
   "beleg": "Verkaufszahl 25 Mio. laut profil.at; laut Verlag über 350 Wochen auf der Spiegel-Bestsellerliste. Fachkritik an Vereinfachungen und spekulativen Thesen u. a. in Spektrum der Wissenschaft und bei Sozialanthropologen der Uni Bern."
  },
  "links": links("Eine kurze Geschichte der Menschheit", "Harari")
 },
 "preis_leistung": {
  "produkt": "Eine kurze Weltgeschichte für junge Leser",
  "hersteller": "Ernst H. Gombrich",
  "jahr": 1935,
  "preis_ca_eur": 12,
  "preis_hinweis": "Taschenbuch ca. 10–14 € (aus Wissen); gebraucht wenige Euro",
  "warum": "Der junge Wiener Kunsthistoriker schrieb sie 1935 in wenigen Wochen für Kinder – und gerade deshalb ist sie so klar und lebendig. In rund 40 kurzen Kapiteln geht es von der Steinzeit bis ins 20. Jahrhundert; übersetzt wurde das Buch in etwa 25 Sprachen. Ideal als erster Überblick für Jugendliche und Erwachsene, auch wenn der Blick eher europäisch ist.",
  "links": [amazon("Gombrich Eine kurze Weltgeschichte für junge Leser"), booklooker("Eine kurze Weltgeschichte für junge Leser")]
 },
 "geheimtipp": {
  "produkt": "Eine Geschichte der Welt in 100 Objekten",
  "hersteller": "Neil MacGregor",
  "jahr": 2010,
  "sprache_original": "Englisch (A History of the World in 100 Objects)",
  "deutsche_ausgabe": "C.H. Beck 2011, übersetzt von Waltraud Götting, Andreas Wirthensohn und Annabel Zettel (816 Seiten)",
  "preis_ca_eur": 40,
  "preis_hinweis": "gebunden 39,95 € laut Rezensionsangabe 2011; gebraucht deutlich günstiger",
  "warum": "Der damalige Direktor des British Museum erzählt Menschheitsgeschichte an hundert Gegenständen aus seiner Sammlung – vom Faustkeil über eine Kreditkarte bis zur Solarlampe. Jedes Objekt bekommt ein kurzes Kapitel und öffnet ein Fenster zu einer Zeit und Weltregion. Entstanden ist das Buch aus einer 100-teiligen Radioreihe von BBC Radio 4 und British Museum.",
  "einzigartig": {
   "was_nur_er_kann": "Erzählt Weltgeschichte gleichberechtigt aus allen Kontinenten – über Dinge, die man im Museum selbst ansehen kann.",
   "gegenueber": "Harari arbeitet mit großen Thesen, MacGregor mit konkreten Funden; man kann jedes Kapitel einzeln lesen.",
   "beleg": "Ausgabe, Übersetzer und Preis laut Perlentaucher; Radioreihe 2010 laut BBC/Wikipedia. Objektbeispiele aus_wissen."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: Das perfekte Buch zum Blättern – jeden Abend ein Objekt, und man geht danach ganz anders ins Museum. (sinngemäß aus Wissen)",
  "links": [amazon("MacGregor Eine Geschichte der Welt in 100 Objekten"), booklooker("Eine Geschichte der Welt in 100 Objekten")]
 },
 "alternativen": [
  {"produkt": "Licht aus dem Osten. Eine neue Geschichte der Welt", "hersteller": "Peter Frankopan", "wofuer": "Weltgeschichte von den Seidenstraßen und dem Nahen Osten aus erzählt statt von Europa (Rowohlt 2016, Taschenbuch 2017)"},
  {"produkt": "Arm und Reich. Die Schicksale menschlicher Gesellschaften", "hersteller": "Jared Diamond", "wofuer": "warum sich Kontinente so unterschiedlich entwickelten – Geografie, Pflanzen, Tiere (Pulitzer-Preis 1998)"},
  {"produkt": "Das Zeitalter der Extreme", "hersteller": "Eric Hobsbawm", "wofuer": "das 20. Jahrhundert von 1914 bis 1991 in einem Band"},
  {"produkt": "Die Verwandlung der Welt. Eine Geschichte des 19. Jahrhunderts", "hersteller": "Jürgen Osterhammel", "wofuer": "das maßgebliche deutsche Werk zur Globalgeschichte des 19. Jahrhunderts"}
 ],
 "fuer_wen": "Einsteiger",
 "lesezeit_ca_h": 14,
 "gemeinfrei": False,
 "worauf_achten": [
  "Harari ist eine anregende These, kein Lehrbuch: Seine Aussagen zu Glück, Religion und Zukunft sind teils umstritten.",
  "Wer Fakten nachschlagen will, nimmt ein Werk mit Zeittafel und Register."
 ],
 "vermeiden": [
  "Weltgeschichten, die fast nur Europa und Nordamerika behandeln, ohne das zu sagen"
 ],
 "quellen": [
  q("profil.at: Eine kurze Geschichte von Yuval Noah Harari", "https://profil.at/gesellschaft/eine-kurze-geschichte-von-yuval-noah-harari/402947553", "presse"),
  q("Spektrum der Wissenschaft: Buchkritik zu Sapiens", "https://www.spektrum.de/rezension/buchkritik-zu-sapiens/1810565", "rezension"),
  q("Universität Bern, Sozialanthropologie: Essay zu Harari", "https://www.anthro.unibe.ch/e40416/e96353/e106464/files634123/Essay_JennyNerlich_final_ger.pdf", "studie"),
  q("Falter: In sechs Wochen durch die Weltgeschichte (Gombrich)", "https://www.falter.at/zeitung/20111012/in-sechs-wochen-durch-die-weltgeschichte", "presse"),
  q("Austria-Forum: Ernst Gombrich", "https://austria-forum.org/af/AustriaWiki/Ernst_Gombrich", "lexikon"),
  q("Perlentaucher: MacGregor, Eine Geschichte der Welt in 100 Objekten", "https://www.perlentaucher.de/buch/neil-macgregor/eine-geschichte-der-welt-in-100-objekten.html", "rezension"),
  q("Perlentaucher: Frankopan, Licht aus dem Osten", "https://perlentaucher.de/buch/peter-frankopan/licht-aus-dem-osten.html", "rezension")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Taschenbuchpreise Harari und Gombrich"
})

# 7 ---------------------------------------------------------------------------
K.append({
 "id": "geschichte-deutschland",
 "name": "Deutsche Geschichte",
 "warum_wichtig": "Föderalismus, Erinnerungskultur, Westbindung, Wiedervereinigung: Vieles im heutigen Deutschland versteht man nur aus seiner Geschichte.",
 "gral": {
  "produkt": "Der lange Weg nach Westen. Deutsche Geschichte (2 Bände)",
  "hersteller": "Heinrich August Winkler",
  "jahr": 2000,
  "sprache_original": "Deutsch",
  "deutsche_ausgabe": "C.H. Beck 2000; Neuausgabe beider Bände im Schuber (kartoniert) 2020. Band 1: Vom Ende des Alten Reiches bis zum Untergang der Weimarer Republik; Band 2: Vom ‚Dritten Reich‘ bis zur Wiedervereinigung.",
  "preis_ca_eur": 40,
  "preis_hinweis": "beide Bände kartoniert ca. 35–45 € (aus Wissen, nicht geprüft)",
  "warum": "Winkler erzählt die deutsche Geschichte von 1806 bis 1990 entlang einer Leitfrage: Warum fand Deutschland erst so spät und über so katastrophale Umwege zu Demokratie und den politischen Werten des Westens? Er verbindet klare Erzählung mit genauen Belegen, von der gescheiterten Revolution 1848 über Kaiserreich und Weimar bis zu Teilung und Einheit. Das Werk wurde zum Bezugspunkt der Debatte über den ‚deutschen Sonderweg‘.",
  "einzigartig": {
   "was_nur_er_kann": "Gibt zwei Jahrhunderten deutscher Geschichte einen roten Faden, ohne die Widersprüche zu glätten.",
   "gegenueber": "Kurze Überblicke (Schulze) sind schneller gelesen, Spezialwerke (Herbert, Wehler) tiefer in einzelnen Abschnitten; Winkler hält die Mitte aus Umfang und Lesbarkeit.",
   "beleg": "Ausgaben laut C.H. Beck/jpc; laut Händlerangabe über 90.000 verkaufte Exemplare und sechs Übersetzungen; Rezensionsnotizen bei Perlentaucher."
  },
  "links": links("Der lange Weg nach Westen", "Winkler")
 },
 "preis_leistung": {
  "produkt": "Wie wir wurden, was wir sind. Eine kurze Geschichte der Deutschen – Ausgabe der Bundeszentrale für politische Bildung",
  "hersteller": "Heinrich August Winkler (bpb-Schriftenreihe Band 10681)",
  "jahr": 2020,
  "preis_ca_eur": 5,
  "preis_hinweis": "5 € zuzüglich Versand im bpb-Shop (Verlagsausgabe C.H. Beck: 22 €)",
  "warum": "Derselbe Autor fasst die deutsche Geschichte vom Mittelalter bis heute auf rund 250 Seiten zusammen – knapp, politisch und gut lesbar. Die Bundeszentrale für politische Bildung gibt das Buch für eine kleine Bereitstellungspauschale ab. Eine Rezension bemängelt, dass Sozial-, Wirtschafts- und Regionalgeschichte fehlen.",
  "links": [frei("bpb-Shop (5 € + Versand)", "https://www.bpb.de/shop/buecher/schriftenreihe/334988/wie-wir-wurden-was-wir-sind/"), amazon("Winkler Wie wir wurden was wir sind"), booklooker("Wie wir wurden, was wir sind")]
 },
 "geheimtipp": {
  "produkt": "Anmerkungen zu Hitler",
  "hersteller": "Sebastian Haffner",
  "jahr": 1978,
  "deutsche_ausgabe": "Original deutsch; Kindler 1978, Taschenbuch bei Fischer",
  "preis_ca_eur": 12,
  "preis_hinweis": "Fischer-Taschenbuch ca. 10–14 € (aus Wissen); gebraucht sehr günstig",
  "warum": "Auf rund 200 Seiten ordnet der Journalist Sebastian Haffner (eigentlich Raimund Pretzel), der 1938 nach England emigriert war, Hitlers Leben, Erfolge, Irrtümer, Fehler und Verbrechen in wenigen knappen Kapiteln. Ohne Fachjargon und mit klarem Urteil erklärt er, wie es zu Hitler kommen konnte und warum er scheiterte. Ein schmales Buch, das viele dicke Biografien aufwiegt.",
  "einzigartig": {
   "was_nur_er_kann": "Verdichtet das Thema auf ein Wochenende Lektüre, ohne zu vereinfachen.",
   "gegenueber": "Große Biografien (Kershaw, Longerich) bieten mehr Material; Haffner liefert die klare Deutung.",
   "beleg": "Ausgaben laut Deutscher Digitaler Bibliothek und Wikipedia (Kindler 1978, Fischer-Taschenbuch); Pseudonym laut Wikipedia; Kapitelaufbau aus_wissen."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: Das Buch, nach dem man endlich versteht, wie das alles passieren konnte – in einem Rutsch gelesen. (sinngemäß aus Wissen)",
  "links": [amazon("Haffner Anmerkungen zu Hitler"), booklooker("Anmerkungen zu Hitler")]
 },
 "alternativen": [
  {"produkt": "Kleine deutsche Geschichte", "hersteller": "Hagen Schulze", "wofuer": "kompakter Überblick mit Karten und Zeittafel (C.H. Beck 1996, dtv-Taschenbuch)"},
  {"produkt": "Deutschland. Erinnerungen einer Nation", "hersteller": "Neil MacGregor", "wofuer": "deutsche Geschichte über Orte und Gegenstände – auch in der bpb-Schriftenreihe"},
  {"produkt": "Preußen. Aufstieg und Niedergang 1600–1947", "hersteller": "Christopher Clark", "wofuer": "der Staat, der Deutschland am stärksten prägte"},
  {"produkt": "Geschichte Deutschlands im 20. Jahrhundert", "hersteller": "Ulrich Herbert", "wofuer": "das neuere Standardwerk für 1900 bis 2000 (C.H. Beck 2014)"}
 ],
 "fuer_wen": "Einsteiger (bpb-Band, Haffner) bis Fortgeschritten (Winkler, zwei Bände)",
 "lesezeit_ca_h": 45,
 "gemeinfrei": False,
 "worauf_achten": [
  "Erst im bpb-Shop schauen: Viele Standardwerke zur Geschichte gibt es dort für wenige Euro.",
  "Bei Büchern zur NS-Zeit auf Autor und Verlag achten – seriöse Werke belegen ihre Quellen."
 ],
 "vermeiden": [
  "Verschwörungs- oder ‚Was-man-nicht-sagen-darf‘-Bücher zur deutschen Geschichte ohne Quellenapparat"
 ],
 "quellen": [
  q("jpc: Winkler, Der lange Weg nach Westen I und II (C.H. Beck 2020)", "https://www.jpc.de/jpcng/books/detail/-/art/heinrich-august-winkler-der-lange-weg-nach-westen-deutsche-geschichte-i-und-ii/hnum/10293695", "haendler"),
  q("Perlentaucher: Winkler, Der lange Weg nach Westen, Band 2", "https://www.perlentaucher.de/buch/heinrich-august-winkler/der-lange-weg-nach-westen-band-2.html", "rezension"),
  q("bpb-Shop: Wie wir wurden, was wir sind (Schriftenreihe 10681)", "https://www.bpb.de/shop/buecher/schriftenreihe/334988/wie-wir-wurden-was-wir-sind/", "verlag"),
  q("Perlentaucher: Winkler, Wie wir wurden, was wir sind", "https://www.perlentaucher.de/buch/heinrich-august-winkler/wie-wir-wurden-was-wir-sind.html", "rezension"),
  q("Wikipedia: The Meaning of Hitler (Anmerkungen zu Hitler)", "https://en.wikipedia.org/wiki/The_Meaning_of_Hitler", "lexikon"),
  q("bpb-Shop: MacGregor, Deutschland (Schriftenreihe)", "https://www.bpb.de/shop/buecher/schriftenreihe/273794/deutschland/", "verlag")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Preis der Winkler-Kassette; Haffner-Taschenbuchpreis; ob der bpb-Band noch lieferbar ist"
})

# 8 ---------------------------------------------------------------------------
K.append({
 "id": "geschichte-antike-rom",
 "name": "Antike und Rom",
 "warum_wichtig": "Recht, Sprache, Straßen, Städte, Kalender: Das Römische Reich wirkt bis heute in unseren Alltag hinein.",
 "gral": {
  "produkt": "SPQR. Die tausendjährige Geschichte Roms",
  "hersteller": "Mary Beard",
  "jahr": 2015,
  "sprache_original": "Englisch (SPQR. A History of Ancient Rome)",
  "deutsche_ausgabe": "S. Fischer 2016, übersetzt von Ulrike Bischoff (656 Seiten); Fischer-Taschenbuch 2018, Neuausgabe Fischer Forum 2023",
  "preis_ca_eur": 16,
  "preis_hinweis": "Taschenbuch ca. 15–18 € (aus Wissen); gebundene Erstausgabe kostete 28 €",
  "warum": "Die Cambridge-Althistorikerin erzählt Rom von den Gründungsmythen bis zum Jahr 212, als fast alle freien Bewohner des Reiches das Bürgerrecht bekamen. Statt Kaiserlisten abzuarbeiten, fragt sie, woher wir überhaupt etwas wissen, und holt neben Senatoren auch Sklaven, Frauen und einfache Leute ins Bild. Das Buch wurde ein internationaler Bestseller und gehört zu den meistgelobten modernen Gesamtdarstellungen für Nicht-Fachleute.",
  "einzigartig": {
   "was_nur_er_kann": "Zeigt nicht nur, was geschah, sondern wie Historiker es aus Inschriften, Briefen und Funden rekonstruieren – man lernt das Handwerk gleich mit.",
   "gegenueber": "Mommsen ist der große Klassiker, aber 170 Jahre alt; Tom Holland erzählt spannender, Beard ist kritischer und näher an der Forschung.",
   "beleg": "Ausgaben, Übersetzerin und Preis laut Perlentaucher und Lesejury; Rezensionen gemischt (Die Welt eher ernüchtert, The Economist: ‚meisterhaft‘ laut Umschlag)."
  },
  "links": links("SPQR Die tausendjährige Geschichte Roms", "Mary Beard")
 },
 "preis_leistung": {
  "produkt": "Römische Geschichte – kostenlos online",
  "hersteller": "Theodor Mommsen",
  "jahr": "1854–1856 (Bände 1–3), Band 5 1885",
  "preis_ca_eur": 0,
  "preis_hinweis": "online 0 € (Projekt Gutenberg-DE, Project Gutenberg); Druckausgaben als dtv-Kassette gebraucht",
  "warum": "Mommsen bekam 1902 den Literaturnobelpreis als ‚größter lebender Meister der Geschichtsschreibung‘ – ausdrücklich mit Blick auf die ‚Römische Geschichte‘. Sie ist parteiisch und in Teilen überholt, aber glänzend geschrieben und gemeinfrei. Ideal, um zu sehen, wie Geschichtsschreibung zur Literatur werden kann.",
  "kostenlos_url": U_MOMMSEN,
  "links": [gutenberg(U_MOMMSEN), pg_org(3060, "Project Gutenberg: Buch 1 (deutsch, kostenlos)"), booklooker("Mommsen Römische Geschichte")]
 },
 "geheimtipp": {
  "produkt": "Alltag im Alten Rom. Ein Lexikon",
  "hersteller": "Karl-Wilhelm Weeber",
  "jahr": 1995,
  "deutsche_ausgabe": "Original deutsch; Artemis 1995, später Artemis & Winkler und weitere Neuausgaben; Ergänzungsband ‚Das Landleben‘",
  "preis_ca_eur": 25,
  "preis_hinweis": "ca. 20–30 € neu (aus Wissen, nicht geprüft); gebraucht deutlich günstiger",
  "warum": "In alphabetischen Stichwörtern beschreibt der Althistoriker, wie die Römer wohnten, aßen, arbeiteten, liebten und sich vergnügten – gestützt auf viele Originalstellen antiker Autoren. Man schlägt ein Stichwort nach und liest sich fest. Rezensenten nannten den Stadt-Band das Standardwerk seiner Reihe.",
  "einzigartig": {
   "was_nur_er_kann": "Beantwortet die Fragen, die Gesamtgeschichten auslassen: Wie sah ein normaler Tag in Rom aus?",
   "gegenueber": "Beard und Mommsen erzählen Politik und Ereignisse; Weeber das Leben dazwischen.",
   "beleg": "Ausgaben laut DAI-Bibliothekskatalog (Zenon) und Perlentaucher; Einschätzung als Standardwerk laut Rezension in Forum Classicum (2000)."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: Das beste Buch vor einer Rom-Reise – danach sieht man in jeder Ruine Menschen. (sinngemäß aus Wissen)",
  "links": [amazon("Weeber Alltag im Alten Rom Lexikon"), booklooker("Alltag im Alten Rom")]
 },
 "alternativen": [
  {"produkt": "Rubikon. Triumph und Tragödie der Römischen Republik", "hersteller": "Tom Holland", "wofuer": "das Ende der Republik bis Caesar und Augustus, erzählt wie ein Roman"},
  {"produkt": "Historien", "hersteller": "Herodot", "wofuer": "der ‚Vater der Geschichtsschreibung‘: Griechen gegen Perser (gemeinfrei)"},
  {"produkt": "Verfall und Untergang des römischen Imperiums", "hersteller": "Edward Gibbon", "wofuer": "der englische Klassiker des 18. Jahrhunderts zum Ende Roms (Original gemeinfrei)"},
  {"produkt": "Der Fall Roms", "hersteller": "Alexander Demandt", "wofuer": "warum Rom unterging – und wie viele Erklärungen es dafür gibt"}
 ],
 "fuer_wen": "Einsteiger bis Fortgeschritten",
 "lesezeit_ca_h": 18,
 "gemeinfrei": False,
 "worauf_achten": [
  "Mommsen endet mit Caesar; die Kaiserzeit (Band 4) hat er nie geschrieben.",
  "Für eine Reise lohnt ein Band mit Karten und Plänen der Stadt."
 ],
 "vermeiden": [
  "Bildbände ohne Text oder Quellen, wenn man wirklich etwas lernen will"
 ],
 "quellen": [
  q("Perlentaucher: Mary Beard, SPQR", "https://www.perlentaucher.de/buch/mary-beard/spqr.html", "rezension"),
  q("Lesejury: SPQR, Fischer-Taschenbuch", "https://www.lesejury.de/mary-beard/buecher/spqr/9783596031344", "verlag"),
  q("NobelPrize.org: Literaturnobelpreis 1902 (Mommsen)", "https://www.nobelprize.org/prizes/literature/1902/summary/", "offiziell"),
  q("Projekt Gutenberg-DE: Mommsen, Römische Geschichte, erstes Buch", U_MOMMSEN, "gemeinfrei_text"),
  q("Zenon (DAI): Weeber, Alltag im Alten Rom. Ein Lexikon", "https://zenon.dainst.org/Record/000175510", "katalog"),
  q("Forum Classicum: Rezension (Uni Heidelberg)", "https://journals.ub.uni-heidelberg.de/index.php/fc/article/view/37584/31238", "rezension")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Taschenbuchpreis SPQR; aktuelle Weeber-Ausgabe"
})

# 9 ---------------------------------------------------------------------------
K.append({
 "id": "politik-staat",
 "name": "Politik und Staat",
 "warum_wichtig": "Macht, Demokratie, Gewaltenteilung: Wer die Grundtexte kennt, erkennt alte Muster in neuen Schlagzeilen.",
 "gral": {
  "produkt": "Der Fürst (Il Principe)",
  "hersteller": "Niccolò Machiavelli",
  "jahr": "geschrieben 1513, gedruckt 1532",
  "sprache_original": "Italienisch",
  "deutsche_ausgabe": "Viele Übersetzungen; gemeinfrei z. B. die von August Wilhelm Rehberg (kostenlos bei Project Gutenberg) und von Johann Gottlob Regis (1842). Moderne Taschenbuchausgaben bei mehreren Verlagen.",
  "preis_ca_eur": 5,
  "preis_hinweis": "Taschenbuch ca. 3–8 € (aus Wissen); online 0 €",
  "warum": "Ein entmachteter Florentiner Diplomat schreibt ein Handbuch für Herrscher: wie man Macht gewinnt, hält und verliert – nüchtern und ohne moralischen Schleier. Seine Beobachtung, dass es für einen Fürsten sicherer sei, gefürchtet als geliebt zu werden, wenn er nicht beides haben kann, machte das Buch berühmt und berüchtigt. Bis heute ist es einer der meistzitierten Texte über politische Macht und kurz genug für einen Nachmittag.",
  "einzigartig": {
   "was_nur_er_kann": "Trennt als erster großer Text Politik konsequent von Moral und beschreibt Macht, wie sie ist, nicht wie sie sein soll.",
   "gegenueber": "Hobbes und Rousseau begründen, warum es den Staat gibt; Machiavelli zeigt, wie Herrschaft praktisch funktioniert.",
   "beleg": "Gemeinfreie Rehberg-Übersetzung bei Project Gutenberg (eBook 39816); Wirkungsgeschichte aus_wissen."
  },
  "links": links("Der Fürst", "Machiavelli"),
  "bild": bild("Portrait of Niccolò Machiavelli by Santi di Tito.jpg", "Santi di Tito (1536–1603), Gemälde, 16. Jahrhundert", "Public Domain (gemeinfrei, Maler seit über 400 Jahren tot; laut Spiegelkopien der Commons-Dateiseite)")
 },
 "preis_leistung": {
  "produkt": "Macchiavellis Buch vom Fürsten – kostenlos als E-Book",
  "hersteller": "Project Gutenberg (Übersetzung A. W. Rehberg)",
  "preis_ca_eur": 0,
  "preis_hinweis": "0 € (EPUB, Kindle, PDF, im Browser lesbar)",
  "warum": "Die ältere deutsche Übersetzung ist gemeinfrei und als E-Book kostenlos. Sprachlich etwas altertümlich, inhaltlich vollständig – für den Einstieg reicht sie völlig.",
  "kostenlos_url": U_FUERST,
  "links": [pg_org(39816), amazon("Machiavelli Der Fürst Taschenbuch")]
 },
 "geheimtipp": {
  "produkt": "Über die Demokratie in Amerika",
  "hersteller": "Alexis de Tocqueville",
  "jahr": "1835/1840",
  "sprache_original": "Französisch",
  "deutsche_ausgabe": "Auswahl bei Reclam (Universal-Bibliothek Nr. 8077, herausgegeben von J. P. Mayer); vollständige Ausgabe in der Übersetzung von Hans Zbinden",
  "preis_ca_eur": 10,
  "preis_hinweis": "Reclam-Auswahl ca. 8–12 € (aus Wissen, nicht geprüft)",
  "warum": "Ein junger französischer Adliger reist 1831 durch die USA und fragt, wie eine Demokratie im Alltag funktioniert – und woran sie zugrunde gehen könnte. Er beschreibt die Kraft von Vereinen und Gemeinden, warnt aber auch vor der ‚Tyrannei der Mehrheit‘ und einem fürsorglichen Staat, der seine Bürger bevormundet. Fast 200 Jahre alt und erstaunlich aktuell.",
  "einzigartig": {
   "was_nur_er_kann": "Beschreibt Demokratie als Lebensform und Gefühlslage, nicht nur als Verfassung.",
   "gegenueber": "Levitsky/Ziblatt analysieren heutige Krisen; Tocqueville sah viele dieser Gefahren schon am Anfang der modernen Demokratie voraus.",
   "beleg": "Reclam-Ausgabe UB 8077 (Leseprobe mit Impressum); vollständige Zbinden-Übersetzung laut KIT-Katalog; Inhalt aus_wissen."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: Man liest es und denkt ständig an die Nachrichten von heute. (sinngemäß aus Wissen)",
  "links": [amazon("Tocqueville Über die Demokratie in Amerika Reclam"), booklooker("Über die Demokratie in Amerika")]
 },
 "alternativen": [
  {"produkt": "Leviathan", "hersteller": "Thomas Hobbes", "wofuer": "warum Menschen sich einem Staat unterwerfen – der Gesellschaftsvertrag aus Angst vor dem Chaos (1651)"},
  {"produkt": "Vom Gesellschaftsvertrag", "hersteller": "Jean-Jacques Rousseau", "wofuer": "Volkssouveränität und Gemeinwille (1762)"},
  {"produkt": "Elemente und Ursprünge totaler Herrschaft", "hersteller": "Hannah Arendt", "wofuer": "wie Nationalsozialismus und Stalinismus funktionierten"},
  {"produkt": "Wie Demokratien sterben", "hersteller": "Steven Levitsky, Daniel Ziblatt", "wofuer": "Warnsignale für den schleichenden Abbau von Demokratien (DVA 2018, NDR Kultur Sachbuchpreis)"},
  {"produkt": "Grundgesetz für die Bundesrepublik Deutschland", "hersteller": "Bundeszentrale für politische Bildung", "wofuer": "die eigene Verfassung – gedruckt kostenlos bei der bpb"}
 ],
 "fuer_wen": "Einsteiger (Der Fürst) bis Fortgeschritten (Tocqueville)",
 "lesezeit_ca_h": 4,
 "gemeinfrei": True,
 "gemeinfrei_hinweis": "Machiavellis Text und ältere Übersetzungen (Rehberg, Regis) sind gemeinfrei; neuere Übersetzungen sind geschützt.",
 "kostenlos_lesen_url": U_FUERST,
 "worauf_achten": [
  "Ausgaben mit Einleitung helfen, Machiavelli im Florenz seiner Zeit zu verstehen.",
  "Tocqueville reicht für den Anfang als Auswahl."
 ],
 "vermeiden": [
  "‚Machiavelli für Manager‘-Ratgeber, die das Original nur als Aufhänger nutzen"
 ],
 "quellen": [
  q("Project Gutenberg: Macchiavellis Buch vom Fürsten (eBook 39816)", U_FUERST, "gemeinfrei_text"),
  q("Reclam: Tocqueville, Über die Demokratie in Amerika (UB 8077)", "https://www.reclam.de/data/media/978-3-15-008077-1.pdf", "verlag"),
  q("KIT-Katalog: Tocqueville, vollständige Ausgabe (Übers. Zbinden)", "https://katalog.bibliothek.kit.edu/bib/18216", "katalog"),
  q("Penguin Random House: Levitsky/Ziblatt, Wie Demokratien sterben", "https://www.penguin.de/buecher/steven-levitsky-wie-demokratien-sterben/ebook/9783641222918", "verlag"),
  q("heise: Grundgesetz kostenlos bestellen", "https://www.heise.de/tipps-tricks/Grundgesetz-kostenlos-bestellen-so-geht-s-7114242.html", "presse")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Preis Reclam-Tocqueville; Commons-Lizenz des Machiavelli-Porträts"
})

# 10 --------------------------------------------------------------------------
K.append({
 "id": "soziologie",
 "name": "Soziologie",
 "warum_wichtig": "Soziologie erklärt, warum Menschen in Gruppen so handeln, wie sie handeln – von Arbeit und Klasse bis zu Rollen im Alltag.",
 "gral": {
  "produkt": "Die protestantische Ethik und der ‚Geist‘ des Kapitalismus",
  "hersteller": "Max Weber",
  "jahr": "1904/05, überarbeitet 1920",
  "sprache_original": "Deutsch",
  "deutsche_ausgabe": "Original deutsch; Studienausgabe bei Reclam (herausgegeben von Andrea Maurer) und weitere Taschenbuchausgaben; die Fassung von 1920 steht in den ‚Gesammelten Aufsätzen zur Religionssoziologie‘, Band 1.",
  "preis_ca_eur": 8,
  "preis_hinweis": "Reclam-Ausgabe ca. 7–10 € (aus Wissen); Originalausgabe 1920 kostenlos als Digitalisat",
  "warum": "Weber fragt, warum sich der moderne Kapitalismus gerade im protestantischen Nordwesteuropa entwickelte, und findet eine überraschende Antwort: in der religiös begründeten Pflicht zu rastloser Arbeit und sparsamer Lebensführung, vor allem bei Calvinisten und Puritanern. Daraus wurde ein Lebensstil, der am Ende ohne Religion weiterläuft – Weber spricht vom ‚stahlharten Gehäuse‘. Der Text gehört zu den meistgelesenen und meistbestrittenen der ganzen Soziologie.",
  "einzigartig": {
   "was_nur_er_kann": "Verbindet Religion, Wirtschaft und Alltagsmoral in einer einzigen, bis heute diskutierten These.",
   "gegenueber": "Marx erklärt den Kapitalismus aus Besitzverhältnissen, Weber zusätzlich aus Ideen und Werten; Goffman und Berger/Luckmann schauen auf den Alltag statt auf große Geschichte.",
   "beleg": "Umfrage der International Sociological Association 1997 (455 Mitglieder): Webers ‚Wirtschaft und Gesellschaft‘ auf Platz 1, ‚Die protestantische Ethik‘ ebenfalls unter den wichtigsten Büchern des 20. Jahrhunderts; Digitalisat der Ausgabe 1920 bei SSOAR."
  },
  "links": links("Die protestantische Ethik und der Geist des Kapitalismus", "Max Weber")
 },
 "preis_leistung": {
  "produkt": "Gesammelte Aufsätze zur Religionssoziologie, Band 1 (1920) – kostenlos als PDF",
  "hersteller": "Max Weber (Digitalisat bei SSOAR bzw. Internet Archive)",
  "preis_ca_eur": 0,
  "preis_hinweis": "0 € (PDF-Scan der Originalausgabe J.C.B. Mohr, Tübingen 1920)",
  "warum": "Weber starb 1920, seine Texte sind gemeinfrei. Der erste Band der Originalausgabe enthält die ‚Protestantische Ethik‘ in Webers letzter Fassung und ist kostenlos als Scan abrufbar – in alter Schrift und mit langen Fußnoten, aber vollständig.",
  "kostenlos_url": U_WEBER,
  "links": [frei("SSOAR (kostenloses PDF)", U_WEBER), frei("Internet Archive (Scan)", "https://archive.org/details/gesammelteaufstz00webe_0"), amazon("Max Weber protestantische Ethik Reclam")]
 },
 "geheimtipp": {
  "produkt": "Wir alle spielen Theater. Die Selbstdarstellung im Alltag",
  "hersteller": "Erving Goffman",
  "jahr": 1959,
  "sprache_original": "Englisch (The Presentation of Self in Everyday Life)",
  "deutsche_ausgabe": "Piper, übersetzt von Peter Weber-Schäfer, mit einem Vorwort von Ralf Dahrendorf (Neuausgabe 2019, 272 Seiten)",
  "preis_ca_eur": 14,
  "preis_hinweis": "Taschenbuch ca. 12–15 € (laut Falter 12,40 €, ältere Angabe)",
  "warum": "Goffman betrachtet den Alltag als Bühne: Kellner, Ärztinnen, Gastgeber – alle spielen Rollen, pflegen eine Fassade und haben eine ‚Hinterbühne‘, auf der sie sich entspannen. Mit vielen genau beobachteten Szenen zeigt er, wie wir ständig steuern, welchen Eindruck wir machen. Wer das Buch gelesen hat, sieht jedes Bewerbungsgespräch und jedes Restaurant anders.",
  "einzigartig": {
   "was_nur_er_kann": "Macht Soziologie im eigenen Alltag beobachtbar – ganz ohne Statistik.",
   "gegenueber": "Weber und Bourdieu erklären große Strukturen, Goffman die kleinen Begegnungen.",
   "beleg": "In der ISA-Umfrage 1997 auf Platz 10 der einflussreichsten soziologischen Bücher; Ausgabe laut Händler- und Bibliotheksangaben."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: Danach ertappt man sich selbst ständig beim ‚Theaterspielen‘ – und versteht andere viel besser. (sinngemäß aus Wissen)",
  "links": [amazon("Goffman Wir alle spielen Theater"), booklooker("Wir alle spielen Theater")]
 },
 "alternativen": [
  {"produkt": "Die gesellschaftliche Konstruktion der Wirklichkeit", "hersteller": "Peter L. Berger, Thomas Luckmann", "wofuer": "wie Gesellschaften ihre ‚Selbstverständlichkeiten‘ erschaffen (ISA-Liste Top 10)"},
  {"produkt": "Über den Prozeß der Zivilisation", "hersteller": "Norbert Elias", "wofuer": "wie Tischsitten, Scham und Selbstkontrolle entstanden"},
  {"produkt": "Die feinen Unterschiede", "hersteller": "Pierre Bourdieu", "wofuer": "Geschmack als Zeichen sozialer Klasse"},
  {"produkt": "Die Gesellschaft der Singularitäten", "hersteller": "Andreas Reckwitz", "wofuer": "aktuelle Gegenwartsdiagnose: warum heute alle besonders sein wollen (Suhrkamp 2017)"}
 ],
 "fuer_wen": "Einsteiger (Goffman) bis Fortgeschritten (Weber)",
 "lesezeit_ca_h": 8,
 "gemeinfrei": True,
 "gemeinfrei_hinweis": "Webers Werke sind seit 1991 gemeinfrei (gestorben 1920); Einleitungen und Kommentare neuer Ausgaben sind geschützt.",
 "kostenlos_lesen_url": U_WEBER,
 "worauf_achten": [
  "Für den Einstieg eine kommentierte Studienausgabe wählen – Webers Fußnoten sind länger als der Text.",
  "Die These ist umstritten: Ausgaben mit Einleitung erklären die Kritik."
 ],
 "vermeiden": [
  "Ausgaben ohne Angabe, ob die Fassung 1905 oder 1920 abgedruckt ist"
 ],
 "quellen": [
  q("International Sociological Association: Books of the XX Century", "https://www.isa-sociology.org/en/about-isa/history-of-isa/books-of-the-xx-century", "studie"),
  q("SSOAR: Weber, Gesammelte Aufsätze zur Religionssoziologie, Bd. 1 (1920)", U_WEBER, "gemeinfrei_text"),
  q("Internet Archive: Gesammelte Aufsätze zur Religionssoziologie (1920)", "https://archive.org/details/gesammelteaufstz00webe_0", "gemeinfrei_text"),
  q("Reclam/Lesejury: Weber, Die protestantische Ethik (Leseprobe)", "https://lesejury.de/media/samples/478/9783150194478_leseprobe.pdf", "verlag"),
  q("Wikipedia: The Presentation of Self in Everyday Life", "https://www.wikipedia.com/wiki/The_Presentation_of_Self_in_Everyday_Life", "lexikon")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Reclam-Preis Weber; SSOAR-PDF einmal öffnen"
})

# 11 --------------------------------------------------------------------------
K.append({
 "id": "religionen-vergleichend",
 "name": "Religionen im Vergleich",
 "warum_wichtig": "Rund acht von zehn Menschen weltweit gehören einer Religion an; wer die großen Traditionen kennt, versteht Nachbarn, Kunst und Weltpolitik besser.",
 "gral": {
  "produkt": "The World's Religions (früher: The Religions of Man)",
  "hersteller": "Huston Smith",
  "jahr": "1958, überarbeitet 1991",
  "sprache_original": "Englisch",
  "deutsche_ausgabe": "Deutsch erschienen als ‚Die sieben großen Religionen der Welt. Eine Wahrheit, viele Wege‘ (2004; nur noch antiquarisch, Verlag nicht geprüft). Englisches Taschenbuch im Handel.",
  "preis_ca_eur": 18,
  "preis_hinweis": "englisches Taschenbuch ca. 15–20 € (aus Wissen); deutsche Ausgabe gebraucht",
  "warum": "Der amerikanische Religionswissenschaftler stellt Hinduismus, Buddhismus, Konfuzianismus, Daoismus, Islam, Judentum und Christentum sowie die Stammesreligionen vor – jeweils von innen heraus, so dass man versteht, warum Menschen diesen Weg gehen. Das Buch entstand aus einer Vorlesung und einer Fernsehreihe von 1955 und wurde über zwei Millionen Mal verkauft. Es gilt als eines der meistgenutzten Lehrbücher zum Religionsvergleich.",
  "einzigartig": {
   "was_nur_er_kann": "Beschreibt jede Religion so, dass ihre eigenen Anhänger sich darin wiederfinden – ohne Rangliste und ohne Bekehrungsabsicht.",
   "gegenueber": "Glasenapp ist der ältere deutsche Klassiker mit fünf Religionen; Küng fragt stärker nach gemeinsamer Ethik; Lexika sind genauer, aber trockener.",
   "beleg": "Über 2 Mio. verkaufte Exemplare und Status als Standard-Lehrbuch laut Wikipedia und New World Encyclopedia; deutscher Titel laut Händlerangaben (bookbot)."
  },
  "links": links("The World's Religions", "Huston Smith")
 },
 "preis_leistung": {
  "produkt": "Spurensuche. Die Weltreligionen auf dem Weg – gebraucht",
  "hersteller": "Hans Küng",
  "jahr": 1999,
  "preis_ca_eur": 6,
  "preis_hinweis": "Piper-Ausgabe 1999 gebraucht oft um 3–8 € (aus Wissen); Neuausgabe in Küngs Sämtlichen Werken (Herder) deutlich teurer",
  "warum": "Der Tübinger Theologe stellt Stammesreligionen, Hinduismus, chinesische Religion, Buddhismus, Judentum, Christentum und Islam vor und fragt nach gemeinsamen ethischen Grundwerten. Das Buch begleitete eine siebenteilige Fernsehreihe (SWR und Schweizer Fernsehen, 1999/2000). Auf Deutsch geschrieben, reich bebildert und gebraucht sehr günstig.",
  "links": [booklooker("Spurensuche Küng"), amazon("Hans Küng Spurensuche Weltreligionen")]
 },
 "geheimtipp": {
  "produkt": "Die Vielfalt religiöser Erfahrung. Eine Studie über die menschliche Natur",
  "hersteller": "William James",
  "jahr": 1902,
  "sprache_original": "Englisch (The Varieties of Religious Experience)",
  "deutsche_ausgabe": "Übersetzt und herausgegeben von Eilert Herms (Walter 1979); Taschenbuch bei Insel (2014, mit einem Essay von Peter Sloterdijk)",
  "preis_ca_eur": 16,
  "preis_hinweis": "Insel-Taschenbuch ca. 14–18 € (aus Wissen); englisches Original kostenlos",
  "warum": "Der Psychologe und Philosoph William James sammelt Berichte über Bekehrung, Mystik, Heiligkeit und Verzweiflung und fragt nüchtern, was solche Erfahrungen für Menschen bedeuten – unabhängig davon, ob Gott existiert. Die Vorlesungen von 1901/02 in Edinburgh sind ein Klassiker der Religionspsychologie, der Gläubige wie Skeptiker ernst nimmt.",
  "einzigartig": {
   "was_nur_er_kann": "Schaut nicht auf Lehren und Institutionen, sondern auf das innere Erleben einzelner Menschen.",
   "gegenueber": "Smith und Küng beschreiben Religionen als Traditionen; James fragt, was im Einzelnen geschieht.",
   "beleg": "Herms-Übersetzung laut Rezension (Münchener Theologische Zeitschrift); Insel-Ausgabe laut Händlern; englischer Volltext gemeinfrei bei Project Gutenberg (eBook 621)."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: Das respektvollste Buch über Glauben, das ein Skeptiker schreiben konnte. (sinngemäß aus Wissen)",
  "links": [pg_org(621, "Project Gutenberg (englisch, kostenlos)"), amazon("William James Die Vielfalt religiöser Erfahrung"), booklooker("Die Vielfalt religiöser Erfahrung")]
 },
 "alternativen": [
  {"produkt": "Die fünf Weltreligionen", "hersteller": "Helmuth von Glasenapp", "wofuer": "der deutsche Klassiker (Brahmanismus, Buddhismus, chinesischer Universismus, Christentum, Islam), Diederichs/Heyne, viele Auflagen"},
  {"produkt": "Die Achsenzeit", "hersteller": "Karen Armstrong", "wofuer": "warum zwischen 900 und 200 v. Chr. in mehreren Kulturen zugleich die großen Lehren entstanden"},
  {"produkt": "Geschichte der religiösen Ideen", "hersteller": "Mircea Eliade", "wofuer": "das große mehrbändige Standardwerk der Religionsgeschichte"},
  {"produkt": "Die heiligen Schriften selbst", "hersteller": "Bibel, Koran, Bhagavad Gita, Dhammapada", "wofuer": "ältere Übersetzungen sind gemeinfrei und online lesbar"}
 ],
 "fuer_wen": "Einsteiger bis Fortgeschritten",
 "lesezeit_ca_h": 14,
 "gemeinfrei": False,
 "worauf_achten": [
  "Prüfen, ob ein Buch vergleichen oder werben will – gute Religionsbücher zeigen Innen- und Außensicht.",
  "Ältere Bücher (Glasenapp) verwenden heute unübliche Begriffe wie ‚Brahmanismus‘."
 ],
 "vermeiden": [
  "Bücher, die eine Religion nur über ihre Extremisten erklären"
 ],
 "quellen": [
  q("Wikipedia: The World's Religions", "https://en.wikipedia.org/wiki/The_World%27s_Religions", "lexikon"),
  q("New World Encyclopedia: Huston Smith", "https://www.newworldencyclopedia.org/entry/Huston_Smith", "lexikon"),
  q("Perlentaucher: Küng, Spurensuche", "https://perlentaucher.de/buch/hans-kueng/spurensuche.html", "rezension"),
  q("fernsehserien.de: Spurensuche – Die Weltreligionen auf dem Weg", "https://www.fernsehserien.de/spurensuche-die-weltreligionen-auf-dem-weg", "presse"),
  q("Münchener Theologische Zeitschrift: Rezension zu James, Die Vielfalt religiöser Erfahrung", "https://mthz.ub.lmu.de/MThZ/article/download/1992H1S148-149/4669", "rezension"),
  q("Project Gutenberg: The Varieties of Religious Experience (eBook 621)", U_JAMES, "gemeinfrei_text")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Verlag der deutschen Huston-Smith-Ausgabe 2004; Preis Insel-Taschenbuch James"
})
