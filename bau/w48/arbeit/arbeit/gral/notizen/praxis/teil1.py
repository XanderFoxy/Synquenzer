# Teil 1: Kochen (DE, international, Wissenschaft), Backen
from hilfe import amazon, booklooker, frei, links, q, wp, bild

K = []

# ---------------------------------------------------------------- Grundkochbuch DE
K.append({
 "id": "kochen-grundkochbuch",
 "name": "Kochen lernen – das deutsche Grundkochbuch",
 "warum_wichtig": "Wer ein einziges Kochbuch besitzt, sollte eines haben, das Grundtechniken, Mengen und Garzeiten zuverlässig erklärt – von der Mehlschwitze bis zum Sonntagsbraten.",
 "gral": {
  "art": "meistverkauftes Grundkochbuch",
  "produkt": "Dr. Oetker Schulkochbuch – Das Original",
  "hersteller": "Dr. Oetker Verlag (Grundfassung 1910 von der Bielefelder Hauswirtschaftslehrerin Emilie Henneking)",
  "jahr": "1911 (seitdem laufend überarbeitet; Jubiläumsausgabe 2011)",
  "sprache_original": "Deutsch",
  "deutsche_ausgabe": "Dr. Oetker Verlag, Bielefeld; aktuelle Auflage gebunden.",
  "preis_ca_eur": 20,
  "preis_hinweis": "Schätzung, aktueller Ladenpreis nicht geprüft (Buchpreisbindung); ältere Auflagen gebraucht oft für wenige Euro",
  "warum": "Das Buch entstand als Lehrbuch für Kochschulen und ist bis heute so aufgebaut: erst die Technik, dann das Rezept. Es deckt die deutsche Alltagsküche vollständig ab und wurde über ein Jahrhundert immer wieder an neue Küchen und Essgewohnheiten angepasst. Mit über 19 Millionen verkauften Exemplaren gehört es zu den meistverkauften Kochbüchern der Welt.",
  "einzigartig": {
   "was_nur_er_kann": "Ein über 100 Jahre in Schulen erprobtes Lehrbuch, mit dem ganze Generationen das Kochen gelernt haben – entsprechend narrensicher sind die Anleitungen.",
   "gegenueber": "‚Ich helf dir kochen‘ ist umfangreicher (rund 2.000 Rezepte) und süddeutscher geprägt; moderne Bloggerbücher sind schöner bebildert, erklären aber selten die Grundlagen so systematisch.",
   "beleg": "Wikipedia ‚Dr. Oetker Schulkochbuch‘: Erstausgabe 1911, Standardwerk in Millionen Haushalten und Hauswirtschaftsschulen, über 19 Millionen verkaufte Exemplare."
  },
  "links": links("Dr. Oetker Schulkochbuch", "", "Dr. Oetker Schulkochbuch"),
  "bild": bild("https://upload.wikimedia.org/wikipedia/commons/9/99/Cover_Schulkochbuch_1911.jpg",
               "https://commons.wikimedia.org/wiki/File:Cover_Schulkochbuch_1911.jpg",
               "E. Henneking (Buchdeckel der Ausgabe 1911)", "Copyrighted free use (laut Wikimedia Commons)")
 },
 "preis_leistung": {
  "produkt": "Ich helf dir kochen",
  "hersteller": "Hedwig Maria Stuber (Pseudonym von Maria Pauli und Hermine Birnbeck; heute fortgeführt von Angela Ingianni)",
  "jahr": "1955 (51. Auflage 2021)",
  "deutsche_ausgabe": "BLV (aus Wissen), rund 2.000 Rezepte ab der 51. Auflage.",
  "preis_ca_eur": 35,
  "preis_hinweis": "Schätzung, nicht geprüft; bei rund 2.000 Rezepten pro Rezept sehr günstig; ältere Auflagen gebraucht ab wenigen Euro",
  "warum": "Das dicke Standardwerk für die Grundlagen und die Klassiker der deutschen Küche: Wer es hat, braucht für den Alltag kaum ein zweites Kochbuch. Es wird seit 1955 von Hauswirtschaftslehrerinnen gepflegt und hat sich rund 3,5 Millionen Mal verkauft. Gerade ältere Auflagen sind gebraucht sehr billig und inhaltlich fast genauso gut.",
  "einzigartig": {
   "was_nur_er_kann": "Ein einziger Band, der vom Grundteig bis zum Festtagsmenü praktisch jede Frage der bürgerlichen Küche beantwortet.",
   "gegenueber": "Mehr Rezepte als das Schulkochbuch, dafür weniger kompakt.",
   "beleg": "Wikipedia ‚Hedwig Maria Stuber‘: gilt als Standardwerk für die Grundlagen des Kochens; bis zur 43. Auflage rund 3,5 Mio. verkauft; 51. Auflage 2021 mit etwa 2.000 Rezepten."
  },
  "links": links("Ich helf dir kochen", "Stuber")
 },
 "geheimtipp": {
  "produkt": "Praktisches Kochbuch für die gewöhnliche und feinere Küche",
  "hersteller": "Henriette Davidis",
  "jahr": "1845 (21. Auflage schon 1876)",
  "deutsche_ausgabe": "Original Deutsch; zahllose Auflagen, heute Nachdrucke und freie Digitalisate.",
  "preis_ca_eur": 0,
  "preis_hinweis": "gemeinfrei (Davidis starb 1876); Nachdrucke gebraucht ab ca. 10 € (nicht geprüft)",
  "warum": "Das berühmteste deutsche Kochbuch des 19. Jahrhunderts stand in unzähligen Haushalten und ist ein Fenster in die Küche der Urgroßeltern: Einmachen, Vorratshaltung, Resteküche, Gerichte, die heute fast vergessen sind. Für den Alltag sind Maße und Herde veraltet – als Ideenquelle für traditionelle Rezepte ist es unschlagbar.",
  "einzigartig": {
   "was_nur_er_kann": "Original-Rezepte der deutschen Küche vor der Industrialisierung, kostenlos und legal lesbar.",
   "gegenueber": "Moderne Grundkochbücher haben die Rezepte vereinfacht; hier stehen sie so, wie sie damals gekocht wurden.",
   "beleg": "Wikipedia ‚Henriette Davidis‘: eines der bedeutendsten Kochbücher des späten 19. und frühen 20. Jahrhunderts, Grundausstattung vieler Haushalte."
  },
  "gemeinfrei": True,
  "kostenlos_lesen_url": "https://de.wikisource.org/wiki/Henriette_Davidis",
  "kostenlos_hinweis": "Wikisource-Autorenseite mit Hinweisen auf Digitalisate (Link aus Wikipedia übernommen, bei der Recherche nicht direkt abrufbar).",
  "worauf_die_leute_schwoeren": "Sinngemäß: das Kochbuch, aus dem schon die Großmutter gekocht hat – wer ein altes Familienrezept sucht, findet es oft hier. (sinngemäß aus Wissen)",
  "links": [frei("Wikisource (Autorenseite, frei)", "https://de.wikisource.org/wiki/Henriette_Davidis")] + links("Praktisches Kochbuch Henriette Davidis", "", "Davidis Praktisches Kochbuch"),
  "bild": bild("https://upload.wikimedia.org/wikipedia/commons/4/43/Davidis.jpg",
               "https://commons.wikimedia.org/wiki/File:Davidis.jpg", "unbekannt (Porträt um 1860)", "Public domain")
 },
 "alternativen": [
  {"produkt": "Ich helf dir backen", "hersteller": "Hedwig Maria Stuber", "wofuer": "das Gegenstück für Kuchen, Torten und Gebäck (aus Wissen)"},
  {"produkt": "Allgemeines deutsches Kochbuch für bürgerliche Haushaltungen", "hersteller": "Sophie Wilhelmine Scheibler", "wofuer": "noch älterer Klassiker (frühes 19. Jahrhundert), historisch interessant"}
 ],
 "fuer_wen": "Einsteiger (Schulkochbuch) bis ambitionierte Hausköche (Ich helf dir kochen)",
 "lesezeit_ca_h": 3,
 "gemeinfrei": False,
 "gemeinfrei_hinweis": "Gemeinfrei ist hier nur der Geheimtipp (Henriette Davidis, 1845).",
 "worauf_achten": [
  "Eine aktuelle Auflage hat moderne Garzeiten, Umluft-Angaben und Allergen-Hinweise; für die Klassiker reicht eine ältere gebrauchte Auflage.",
  "Ältere Auflagen des Schulkochbuchs (vor allem 1930er/40er) spiegeln ihre Zeit wider – die Ausgabe von 1937 übernahm sogar NS-Sprache."
 ],
 "vermeiden": ["Reine Rezeptsammlungen ohne Grundlagenteil, wenn man erst kochen lernen will"],
 "quellen": [
  wp("de", "Dr._Oetker_Schulkochbuch"),
  wp("de", "Hedwig_Maria_Stuber"),
  wp("de", "Henriette_Davidis")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Ladenpreise beider Bücher; Verlag und aktuelle Auflage von ‚Ich helf dir kochen‘; Erreichbarkeit der Wikisource-Seite"
})

# ---------------------------------------------------------------- international
K.append({
 "id": "kochen-international",
 "name": "Kochen international – kochen können statt Rezepte abarbeiten",
 "warum_wichtig": "Wer versteht, warum ein Gericht schmeckt, kann jede Küche der Welt nachkochen und ohne Rezept improvisieren.",
 "gral": {
  "art": "bestes modernes Lehrbuch",
  "produkt": "Salt Fat Acid Heat – Mastering the Elements of Good Cooking",
  "hersteller": "Samin Nosrat (Illustrationen: Wendy MacNaughton)",
  "jahr": 2017,
  "sprache_original": "Englisch",
  "deutsche_ausgabe": "Deutsche Ausgabe unter dem Titel ‚Salz. Fett. Säure. Hitze.‘ (aus Wissen; Verlag und Übersetzer nicht geprüft).",
  "preis_ca_eur": 30,
  "preis_hinweis": "Schätzung, nicht geprüft",
  "warum": "Statt hunderter Rezepte erklärt Nosrat vier Grundkräfte, die über Geschmack und Textur entscheiden: Salz, Fett, Säure und Hitze. Wer sie versteht, kann Gerichte aus jeder Küche richtig würzen und retten. Die gezeichneten Schaubilder ersetzen Fotos und machen die Prinzipien sofort sichtbar; die Rezepte am Ende dienen als Übungsstücke.",
  "einzigartig": {
   "was_nur_er_kann": "Bringt das Kochen ohne Rezept bei – mit einem Denkmodell, das in jeder Landesküche funktioniert.",
   "gegenueber": "Klassiker wie ‚Joy of Cooking‘ oder Julia Childs ‚Mastering the Art of French Cooking‘ sind Rezeptsammlungen; Nosrat lehrt das Prinzip dahinter.",
   "beleg": "Wikipedia ‚Salt Fat Acid Heat (book)‘: James Beard Award 2018 (Best General Cookbook), IACP Cookbook of the Year, ‚Food Book of the Year‘ der Times, jahrelang auf der NYT-Bestsellerliste; daraus entstand 2018 eine Netflix-Serie."
  },
  "links": links("Salz Fett Säure Hitze", "Samin Nosrat", "Salz Fett Säure Hitze")
 },
 "fach_standardwerk": {
  "art": "Nachschlagewerk der Profiküche",
  "produkt": "Larousse Gastronomique",
  "hersteller": "begründet von Prosper Montagné (Vorworte von Auguste Escoffier und Philéas Gilbert); heute ein Redaktionskomitee",
  "jahr": "1938 (laufend neu bearbeitet)",
  "sprache_original": "Französisch",
  "deutsche_ausgabe": "‚Der große Larousse Gastronomique‘, Christian Verlag, München 2009; übersetzt von einem Team um Jürgen Dollase; rund 4.000 Einträge, 1.700 Fotos, 2.500 Rezepte (ISBN 978-3-88472-900-7).",
  "preis_ca_eur": 100,
  "preis_hinweis": "Schätzung; die deutsche Ausgabe ist möglicherweise nur noch gebraucht erhältlich (nicht geprüft)",
  "warum": "Die Enzyklopädie der (vor allem französischen) Küche: Zutaten, Techniken, Gerichte und Küchengeschichte von A bis Z. Profiköche schlagen hier nach, wie ein Klassiker ‚richtig‘ geht. Spätere Ausgaben haben deutlich mehr internationale Küche aufgenommen.",
  "einzigartig": {
   "was_nur_er_kann": "Ein einziges Werk, das fast jeden Begriff der klassischen Kochkunst erklärt.",
   "gegenueber": "Escoffiers ‚Le Guide Culinaire‘ ist das Rezeptbuch der Profiküche, der Larousse das Lexikon dazu.",
   "beleg": "Wikipedia ‚Larousse Gastronomique‘ (de/en): Erstausgabe 1938, deutsche Übersetzung 2009 im Christian Verlag."
  },
  "links": links("Der große Larousse Gastronomique", "", "Larousse Gastronomique")
 },
 "preis_leistung": {
  "produkt": "Joy of Cooking",
  "hersteller": "Irma S. Rombauer (fortgeführt von ihrer Familie)",
  "jahr": "1931 (9. große Neuausgabe 2019)",
  "deutsche_ausgabe": "keine deutsche Ausgabe belegt; englisch",
  "preis_ca_eur": 35,
  "preis_hinweis": "Schätzung; ältere Ausgaben gebraucht oft unter 10 € (nicht geprüft)",
  "warum": "Das meistverbreitete Kochbuch der USA ist seit 1936 ununterbrochen lieferbar und hat sich über 20 Millionen Mal verkauft. Es ist zugleich Rezeptsammlung und Nachschlagewerk für fast jede Zutat und Technik – entsprechend viel Inhalt pro Euro. Gebraucht bekommt man frühere Ausgaben sehr günstig.",
  "einzigartig": {
   "was_nur_er_kann": "Tausende erprobte Alltagsrezepte und Grundtechniken in einem Band – das ‚Schulkochbuch‘ der englischsprachigen Welt.",
   "gegenueber": "Salt Fat Acid Heat lehrt Prinzipien, Joy of Cooking liefert die Rezepte dazu.",
   "beleg": "Wikipedia ‚Joy of Cooking‘: seit 1936 durchgehend im Druck, über 20 Mio. verkauft, neun große Ausgaben, zuletzt 2019."
  },
  "links": links("Joy of Cooking", "Rombauer")
 },
 "geheimtipp": {
  "produkt": "The Flavour Thesaurus",
  "hersteller": "Niki Segnit",
  "jahr": 2010,
  "deutsche_ausgabe": "in 14 Sprachen übersetzt; ob und wie die deutsche Ausgabe heißt, wurde nicht geprüft (aus Wissen: ‚Der Geschmacksthesaurus‘).",
  "preis_ca_eur": 25,
  "preis_hinweis": "Schätzung, nicht geprüft",
  "warum": "Ein Nachschlagewerk für Geschmackskombinationen: 99 Aromen in 16 Familien und daraus 4.851 Paarungen, jeweils mit kurzen, witzigen Texten und Rezeptideen. Man schlägt eine Zutat auf, die gerade im Kühlschrank liegt, und findet, womit sie harmoniert. Ideal für alle, die gerne frei kochen.",
  "einzigartig": {
   "was_nur_er_kann": "Beantwortet die Frage ‚Was passt zu …?‘ für fast jede Zutat – kein klassisches Rezeptbuch tut das.",
   "gegenueber": "Rezeptbücher geben feste Kombinationen vor; der Thesaurus hilft, eigene zu finden.",
   "beleg": "Wikipedia ‚The Flavour Thesaurus‘: 99 Aromen, 4.851 Paarungen, in 14 Sprachen übersetzt, Jeremy Round Award 2011."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: liegt neben dem Herd statt im Regal – man blättert darin, bis man eine Idee fürs Abendessen hat. (sinngemäß aus Wissen)",
  "links": links("Flavour Thesaurus", "Niki Segnit", "Flavour Thesaurus")
 },
 "alternativen": [
  {"produkt": "Mastering the Art of French Cooking", "hersteller": "Simone Beck, Louisette Bertholle, Julia Child", "wofuer": "die französische Küche Schritt für Schritt; gilt als Standard-Leitfaden der Kochwelt"},
  {"produkt": "Le Guide Culinaire", "hersteller": "Auguste Escoffier", "wofuer": "das Rezeptbuch der klassischen Profiküche (1903, über 5.000 Rezepte); gemeinfrei, da Escoffier 1935 starb"},
  {"produkt": "Mrs Beeton's Book of Household Management", "hersteller": "Isabella Beeton", "wofuer": "viktorianischer Bestseller (1861), kostenlos bei Project Gutenberg – historisch, nicht für den Alltag"}
 ],
 "fuer_wen": "Einsteiger mit Lust aufs Verstehen (Nosrat) bis Profis (Larousse)",
 "lesezeit_ca_h": 8,
 "gemeinfrei": False,
 "gemeinfrei_hinweis": "Gemeinfrei sind nur die Alternativen Escoffier (1903) und Mrs Beeton (1861; Project Gutenberg Nr. 10136).",
 "worauf_achten": [
  "Bei Nosrat lohnt die gedruckte Ausgabe wegen der Schaubilder; als E-Book auf kleinem Bildschirm verliert sie viel.",
  "Amerikanische Bücher rechnen in Cups und Fahrenheit – eine Umrechnungstabelle bereitlegen."
 ],
 "vermeiden": ["Reine Fotobände ‚Länderküche‘, wenn man eigentlich Technik lernen will"],
 "quellen": [
  wp("en", "Salt_Fat_Acid_Heat_(book)"),
  wp("de", "Larousse_Gastronomique"),
  wp("en", "Joy_of_Cooking"),
  wp("en", "The_Flavour_Thesaurus"),
  wp("en", "Mastering_the_Art_of_French_Cooking"),
  wp("en", "Le_guide_culinaire"),
  q("Project Gutenberg: Mrs Beeton, The Book of Household Management (Nr. 10136)", "https://www.gutenberg.org/ebooks/10136", "volltext")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Deutsche Ausgaben und Preise von Salt Fat Acid Heat und Flavour Thesaurus; Lieferbarkeit des deutschen Larousse"
})

# ---------------------------------------------------------------- Kochwissenschaft
K.append({
 "id": "kochwissenschaft",
 "name": "Kochwissenschaft – warum Kochen funktioniert",
 "warum_wichtig": "Wer weiß, was beim Braten, Backen und Garen chemisch passiert, macht weniger Fehler und kann Rezepte gezielt verbessern.",
 "gral": {
  "art": "Standardwerk",
  "produkt": "On Food and Cooking – The Science and Lore of the Kitchen",
  "hersteller": "Harold McGee",
  "jahr": "1984 (stark erweiterte 2. Auflage 2004)",
  "sprache_original": "Englisch (in Großbritannien als ‚McGee on Food and Cooking‘)",
  "deutsche_ausgabe": "keine deutsche Übersetzung belegt (nicht geprüft); englisch",
  "preis_ca_eur": 35,
  "preis_hinweis": "Schätzung, Taschenbuch; nicht geprüft",
  "warum": "McGee erklärt auf rund 900 Seiten, woraus Lebensmittel bestehen, was beim Erhitzen mit ihnen geschieht und woher Küchengewohnheiten kommen – von Eiern und Milch über Fleisch bis zu Zucker und Wein. Das Buch hat der Molekularküche den Weg bereitet und steht in vielen Profiküchen als Nachschlagewerk. Es braucht keine Vorkenntnisse in Chemie.",
  "einzigartig": {
   "was_nur_er_kann": "Die Wissenschaft hinter praktisch jeder Zutat in einem Band – fundiert, aber für Laien lesbar.",
   "gegenueber": "‚The Food Lab‘ ist praktischer (mit Rezepten), ‚Modernist Cuisine‘ technischer und viel teurer.",
   "beleg": "Wikipedia ‚On Food and Cooking‘ (Alton Brown nennt es den ‚Rosetta-Stein der Kochwelt‘) und ‚Harold McGee‘ (de: half der Molekularküche den Weg zu bereiten)."
  },
  "links": links("On Food and Cooking", "Harold McGee")
 },
 "fach_standardwerk": {
  "art": "Enzyklopädie der modernen Küchentechnik",
  "produkt": "Modernist Cuisine – The Art and Science of Cooking",
  "hersteller": "Nathan Myhrvold, Chris Young, Maxime Bilet",
  "jahr": 2011,
  "sprache_original": "Englisch",
  "deutsche_ausgabe": "Deutsche Ausgabe des Hauptwerks nicht belegt (nicht geprüft)",
  "preis_ca_eur": 500,
  "preis_hinweis": "Schätzung für das mehrbändige Werk; sehr teuer, eher Bibliothek oder gebraucht",
  "warum": "Ein mehrbändiges Werk über die Wissenschaft und Technik der zeitgenössischen Küche, mit berühmten Schnittbildern von Töpfen und Öfen ‚mitten im Kochen‘. Mehr als 50 Mitarbeitende und 14 externe Fachleute haben daran gearbeitet. Es ist das Referenzwerk für Sous-vide und andere Profitechniken.",
  "einzigartig": {
   "was_nur_er_kann": "Zeigt in aufwendigen Schnittfotos, was im Inneren von Lebensmitteln beim Garen passiert.",
   "gegenueber": "McGee erklärt die Grundlagen für alle; Modernist Cuisine ist das Labor-Handbuch für Profis.",
   "beleg": "Wikipedia ‚Modernist Cuisine‘: James Beard ‚Cookbook of the Year‘ 2012 und mehrere IACP-Preise."
  },
  "links": links("Modernist Cuisine", "Myhrvold")
 },
 "preis_leistung": {
  "produkt": "The Food Lab – Better Home Cooking Through Science",
  "hersteller": "J. Kenji López-Alt",
  "preis_ca_eur": 0,
  "preis_hinweis": "Die gleichnamige Kolumne, aus der das Buch entstand, ist online kostenlos lesbar (englisch); das Buch selbst ca. 40 € (Schätzung)",
  "warum": "López-Alt testet amerikanische Alltagsgerichte wie ein Wissenschaftler: Er variiert einen Faktor nach dem anderen, bis klar ist, warum ein Steak saftig oder Pommes knusprig werden. Das Buch mit rund 300 Rezepten wuchs aus seiner Kolumne auf der Website Serious Eats, deren Artikel frei zugänglich sind. Für Leser mit Englischkenntnissen der günstigste Einstieg in die Küchenwissenschaft.",
  "einzigartig": {
   "was_nur_er_kann": "Verbindet Experiment und Rezept: Man sieht die Versuchsreihen und bekommt gleich das verbesserte Rezept.",
   "gegenueber": "McGee erklärt, López-Alt probiert aus.",
   "beleg": "Wikipedia ‚The Food Lab‘: NYT-Bestseller, James Beard Award 2016 (General Cooking), IACP Cookbook of the Year 2016; entstanden aus der Kolumne auf Serious Eats."
  },
  "kostenlos_legal_url": "https://www.seriouseats.com/",
  "kostenlos_hinweis": "Kostenlos lesbar, aber urheberrechtlich geschützt (nicht gemeinfrei).",
  "links": [frei("Serious Eats (Kolumne, kostenlos online)", "https://www.seriouseats.com/")] + links("The Food Lab", "Kenji Lopez-Alt")
 },
 "geheimtipp": {
  "produkt": "Aroma – Die Kunst des Würzens",
  "hersteller": "Thomas A. Vierich und Thomas A. Vilgis (Herausgeber: Stiftung Warentest)",
  "jahr": "vor 2013 (Goldene Feder 2013; inzwischen 4. Auflage)",
  "deutsche_ausgabe": "Original Deutsch, Stiftung Warentest.",
  "preis_ca_eur": 40,
  "preis_hinweis": "Schätzung, nicht geprüft",
  "warum": "Ein deutsches Gewürz- und Aromenbuch, das über 400 Kräuter und Gewürze beschreibt und erklärt, wie Aromen chemisch wirken und sich verbinden. Mitautor Vilgis ist Physiker am Max-Planck-Institut für Polymerforschung und einer der bekanntesten Lebensmittelforscher im deutschsprachigen Raum. Wissenschaft und Praxis sind hier ungewöhnlich gut verbunden.",
  "einzigartig": {
   "was_nur_er_kann": "Würzen wissenschaftlich begründet – auf Deutsch und mit Rezepten aus der Praxis.",
   "gegenueber": "McGee behandelt Gewürze nur als ein Kapitel unter vielen.",
   "beleg": "Wikipedia ‚Aroma (Buch)‘: Goldene Feder der Gastronomischen Akademie Deutschlands 2013 (höchste Preisstufe); Wikipedia ‚Thomas A. Vilgis‘."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: danach würzt man mutiger und weiß, warum ein Gewürz erst im Fett oder erst am Ende in den Topf gehört. (sinngemäß aus Wissen)",
  "links": links("Aroma Die Kunst des Würzens", "Vilgis Vierich", "Aroma Die Kunst des Würzens")
 },
 "alternativen": [
  {"produkt": "Die Molekül-Küche. Physik und Chemie des feinen Geschmacks", "hersteller": "Thomas A. Vilgis (Hirzel 2005)", "wofuer": "kompakter deutscher Einstieg in die Küchenphysik"},
  {"produkt": "Wissenschaft al dente", "hersteller": "Thomas A. Vilgis (Herder 2007)", "wofuer": "Naturwissenschaft in der Küche, locker erzählt"}
 ],
 "fuer_wen": "Neugierige Hausköche (Food Lab, Aroma) bis Profis (McGee, Modernist Cuisine)",
 "lesezeit_ca_h": 25,
 "gemeinfrei": False,
 "worauf_achten": ["Bei McGee unbedingt die 2. Auflage (2004) nehmen – sie ist fast neu geschrieben."],
 "vermeiden": ["‚Superfood‘-Ratgeber, die Wissenschaft nur behaupten"],
 "quellen": [
  wp("en", "On_Food_and_Cooking"),
  wp("de", "Harold_McGee"),
  wp("en", "Modernist_Cuisine"),
  wp("en", "The_Food_Lab"),
  wp("de", "Aroma_(Buch)"),
  wp("de", "Thomas_A._Vilgis")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Deutsche Ausgabe McGee (gibt es eine?); Preise; Erscheinungsjahr der 1. Auflage von ‚Aroma‘"
})

# ---------------------------------------------------------------- Backen
K.append({
 "id": "backen",
 "name": "Backen – Brot und Kuchen",
 "warum_wichtig": "Backen ist Chemie mit wenig Spielraum: Ein gutes Lehrbuch erspart Jahre mit flachen Broten und sitzengebliebenen Kuchen.",
 "gral": {
  "art": "meistverkauftes Brotbackbuch im deutschsprachigen Raum",
  "produkt": "Brotbackbuch Nr. 1 – Grundlagen & Rezepte für ursprüngliches Brot",
  "hersteller": "Lutz Geißler",
  "jahr": "2016 (aus Wissen; 5. erweiterte Auflage 2022)",
  "sprache_original": "Deutsch",
  "deutsche_ausgabe": "Verlag Eugen Ulmer, Stuttgart, 5. erweiterte Auflage 2022, 297 Seiten (ISBN 978-3-8186-1636-6).",
  "preis_ca_eur": 30,
  "preis_hinweis": "Schätzung, nicht geprüft",
  "warum": "Geißler, eigentlich Geologe, betreibt seit 2008 den Plötzblog und ist heute der bekannteste Brotbackexperte im deutschsprachigen Raum. Das Buch erklärt Mehle, Teigführung, lange Gare und Sauerteig so, dass auch Anfänger bäckerreifes Brot schaffen, und liefert erprobte Rezepte dazu. Er setzt bewusst auf wenig Hefe und viel Zeit statt auf Backmischungen.",
  "einzigartig": {
   "was_nur_er_kann": "Bringt traditionelles deutsches Brotbacken – Roggen, Sauerteig, Vorteige – verständlich in die Heimküche.",
   "gegenueber": "Amerikanische Klassiker (Reinhart, Forkish, Hamelman) kennen deutsches Roggenbrot kaum; Geißler ist darauf spezialisiert.",
   "beleg": "Wikipedia ‚Lutz Geißler‘: mit über 105.000 verkauften Exemplaren das meistverkaufte Brotbackbuch im deutschsprachigen Raum; übersetzt ins Tschechische, Chinesische und Koreanische."
  },
  "links": links("Brotbackbuch Nr. 1", "Lutz Geißler")
 },
 "fach_standardwerk": {
  "art": "Lehrbuch für Bäcker",
  "produkt": "Bread – A Baker's Book of Techniques and Recipes",
  "hersteller": "Jeffrey Hamelman",
  "jahr": 2004,
  "sprache_original": "Englisch",
  "deutsche_ausgabe": "keine deutsche Ausgabe belegt (nicht geprüft)",
  "preis_ca_eur": 50,
  "preis_hinweis": "Schätzung, nicht geprüft",
  "warum": "Hamelman leitete die Bäckerei des Mehlherstellers King Arthur und schrieb das Buch für Profis und ernsthafte Hobbybäcker: mit Bäckerprozenten, Teigtemperaturen und großen wie kleinen Rezeptmengen. Es behandelt auch Roggen- und Sauerteigbrote ausführlich. Geißler hat ihn als Gesprächspartner in seinem Podcast gehabt.",
  "einzigartig": {
   "was_nur_er_kann": "Rechnet wie in der Backstube – wer größere Mengen backen oder Rezepte selbst entwickeln will, findet hier das Werkzeug.",
   "gegenueber": "Reinhart erklärt freundlicher für Einsteiger, Hamelman genauer für Fortgeschrittene.",
   "beleg": "Wikipedia ‚Jeffrey Hamelman‘: Leiter der King-Arthur-Bäckerei, Golden Baguette Award (heute Raymond Calvel Award) der Bread Bakers Guild of America."
  },
  "links": links("Bread Hamelman", "", "Hamelman Bread")
 },
 "preis_leistung": {
  "produkt": "Plötzblog – Rezepte und Anleitungen von Lutz Geißler",
  "hersteller": "Lutz Geißler",
  "preis_ca_eur": 0,
  "preis_hinweis": "online 0 €; ergänzend das dünne Heft ‚Brot in Not‘ (80 Seiten, Selbstverlag 2022, Preis nicht geprüft)",
  "warum": "Viele Rezepte und Grundlagenartikel, aus denen später die Bücher entstanden, stehen frei im Netz. Wer erst einmal ausprobieren möchte, ob Brotbacken etwas für ihn ist, braucht also gar kein Buch zu kaufen.",
  "einzigartig": {
   "was_nur_er_kann": "Der Autor des meistverkauften Brotbackbuchs, kostenlos und mit Lesern im Austausch.",
   "gegenueber": "Andere Backblogs sind oft weniger gründlich getestet.",
   "beleg": "Wikipedia ‚Lutz Geißler‘: bloggt seit 2008 im Plötzblog."
  },
  "kostenlos_legal_url": "https://www.ploetzblog.de/",
  "kostenlos_hinweis": "Kostenlos lesbar, aber urheberrechtlich geschützt (nicht gemeinfrei).",
  "links": [frei("Plötzblog (kostenlos)", "https://www.ploetzblog.de/")]
 },
 "geheimtipp": {
  "produkt": "The Bread Baker's Apprentice",
  "hersteller": "Peter Reinhart",
  "jahr": "2001 (aus Wissen; ausgezeichnet 2002)",
  "deutsche_ausgabe": "keine deutsche Ausgabe belegt (nicht geprüft)",
  "preis_ca_eur": 30,
  "preis_hinweis": "Schätzung, nicht geprüft",
  "warum": "Reinhart führt durch die zwölf Schritte vom Mehl zum fertigen Brot und erklärt, warum lange, kühle Teigführung mehr Geschmack bringt. Im deutschsprachigen Raum kaum bekannt, in den USA eines der meistempfohlenen Lehrbücher für Hobbybäcker – besonders stark bei Weißbrot, Baguette, Ciabatta und Bagels.",
  "einzigartig": {
   "was_nur_er_kann": "Das freundlichste Lehrbuch für helle, luftige Brote nach französischer und italienischer Art.",
   "gegenueber": "Geißler ist die erste Wahl für Roggen und Sauerteig, Reinhart für Weizenbrote.",
   "beleg": "Wikipedia ‚Peter Reinhart‘: 2002 James Beard Award (Buch des Jahres), IACP Cookbook of the Year und Gourmand-Preis für das beste Backbuch der Welt."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: das Buch, mit dem das erste wirklich gute Baguette gelingt. (sinngemäß aus Wissen)",
  "links": links("The Bread Baker's Apprentice", "Reinhart", "Bread Baker's Apprentice")
 },
 "alternativen": [
  {"produkt": "Brot backen in Perfektion mit Hefe", "hersteller": "Lutz Geißler", "wofuer": "Hefebrote ohne Sauerteig (über 100.000 verkauft)"},
  {"produkt": "Ich helf dir backen", "hersteller": "Hedwig Maria Stuber", "wofuer": "Kuchen, Torten, Plätzchen – der Backklassiker zum Grundkochbuch (aus Wissen)"},
  {"produkt": "The Cake Bible", "hersteller": "Rose Levy Beranbaum (1988)", "wofuer": "Kuchen und Torten wissenschaftlich genau; bekannt für die ‚umgekehrte‘ Rührmethode (Fett zuerst ans Mehl)"},
  {"produkt": "Flour Water Salt Yeast", "hersteller": "Ken Forkish (2012)", "wofuer": "Krustenbrot und Pizza aus dem gusseisernen Topf"}
 ],
 "fuer_wen": "Einsteiger bis Fortgeschrittene (Geißler, Reinhart); Profis (Hamelman)",
 "lesezeit_ca_h": 6,
 "gemeinfrei": False,
 "worauf_achten": [
  "Eine Küchenwaage auf das Gramm ist beim Brotbacken Pflicht – Tassenmaße reichen nicht.",
  "Englische Rezepte nutzen andere Mehle: deutsche Type 550 entspricht grob ‚bread flour‘, Roggenmehle sind dort selten."
 ],
 "vermeiden": ["Backmischungen und Bücher, die nur mit Fertigmischungen arbeiten, wenn man Brot verstehen will"],
 "quellen": [
  wp("de", "Lutz_Geißler"),
  q("Verlag Eugen Ulmer: Lutz Geißler (Verlagsseite, im Wikipedia-Artikel zitiert)", "https://www.ulmer.de/usd-6550133/brot-backen-mit-wilden-hefen-.html", "verlag"),
  wp("en", "Jeffrey_Hamelman"),
  wp("en", "Peter_Reinhart"),
  wp("en", "Rose_Levy_Beranbaum"),
  wp("en", "Ken_Forkish")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Erstes Erscheinungsjahr Brotbackbuch Nr. 1; alle Preise; Erreichbarkeit Plötzblog"
})
