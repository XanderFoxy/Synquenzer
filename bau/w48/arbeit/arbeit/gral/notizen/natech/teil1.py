# Kategorien 1-4: Physik, Kosmos, Chemie, Biologie/Evolution
from hilfe import amazon, booklooker, frei, links, q

K = []

# 1 Physik ---------------------------------------------------------------
K.append({
 "id": "physik",
 "name": "Physik",
 "warum_wichtig": "Physik erklärt, warum die Welt so funktioniert, wie sie funktioniert – von der Uhr im Handy bis zu Schwarzen Löchern.",
 "gral": {
  "art": "bestes populäres Buch",
  "produkt": "Eine kurze Geschichte der Zeit",
  "hersteller": "Stephen Hawking",
  "jahr": 1988,
  "sprache_original": "Englisch (A Brief History of Time)",
  "deutsche_ausgabe": "Übersetzt von Hainer Kober, Rowohlt; als rororo-Taschenbuch (Neuausgabe 2011) lieferbar, daneben eine illustrierte Ausgabe.",
  "preis_ca_eur": 12,
  "preis_hinweis": "ca., Taschenbuch; aktueller Ladenpreis nicht geprüft (Buchpreisbindung); gebraucht oft ab ca. 4–5 €",
  "warum": "Hawking erklärt ohne eine einzige Formel außer E = mc², wie Raum, Zeit, Urknall und Schwarze Löcher zusammenhängen. Das Buch hat gezeigt, dass schwere Physik ein Massenpublikum finden kann, und gilt als das bekannteste Physik-Sachbuch überhaupt. Es stand in Großbritannien rekordverdächtig lange auf der Bestsellerliste und wurde in über 30 Sprachen übersetzt.",
  "einzigartig": {
   "was_nur_er_kann": "Ein Forscher, der selbst an der Front der Kosmologie arbeitete, führt in knapp 250 Seiten von Newton bis zur Frage, ob die Zeit einen Anfang hat.",
   "gegenueber": "Neuere Kurzbücher (etwa Rovellis ‚Sieben kurze Lektionen über Physik‘) sind leichter, aber weniger tief; Lehrbücher sind genauer, setzen aber Mathematik voraus.",
   "beleg": "The Bookseller: Sunday Times kürte das Buch zum Spitzentitel der letzten 50 Jahre; laut Sunday Times 237 (nach späterer Zählung 264) Wochen auf der Bestsellerliste."
  },
  "links": links("Eine kurze Geschichte der Zeit", "Hawking")
 },
 "fach_standardwerk": {
  "art": "Fach-Standardwerk",
  "produkt": "Gerthsen Physik",
  "hersteller": "begründet von Christian Gerthsen, herausgegeben von Dieter Meschede (mit Lutz Feld u. a.)",
  "jahr": "1948 (erste Fassung als Vorlesungsskript); 26. Auflage 2026",
  "sprache_original": "Deutsch",
  "deutsche_ausgabe": "Springer, 26. Auflage 2026 (rund 1.050 Seiten); 25. Auflage 2015 bei Springer Spektrum.",
  "preis_ca_eur": 80,
  "preis_hinweis": "Schätzung, Preis der 26. Auflage nicht geprüft; ältere Auflagen gebraucht deutlich günstiger; über Hochschulbibliotheken oft als E-Book zugänglich",
  "warum": "Der ‚Gerthsen‘ begleitet seit über 75 Jahren Generationen von Studierenden im deutschsprachigen Raum durch die Experimentalphysik: Mechanik, Wärme, Elektrizität, Optik, Atome, Kerne und Festkörper in einem Band. Er ist zugleich Lehrbuch und Nachschlagewerk – auch für Ingenieure und andere Naturwissenschaften.",
  "einzigartig": {
   "was_nur_er_kann": "Die ganze Experimentalphysik in einem einzigen deutschsprachigen Band, laufend von Fachleuten aktualisiert.",
   "gegenueber": "Die Feynman-Vorlesungen sind brillanter und eigenwilliger, aber älter und eher zum Verstehen als zum Nachschlagen; Halliday oder Tipler sind amerikanische Gegenstücke.",
   "beleg": "Verlags- und Händlerangaben (jpc, wissenschaft.de) zur 26. Auflage und zur Entstehung 1948."
  },
  "links": links("Gerthsen Physik", "Meschede")
 },
 "preis_leistung": {
  "produkt": "The Feynman Lectures on Physics – kostenlos online lesen",
  "hersteller": "Richard P. Feynman, Robert B. Leighton, Matthew Sands",
  "preis_ca_eur": 0,
  "preis_hinweis": "online 0 € (englisch, nur zum Lesen im Browser); deutsche Ausgabe ‚Feynman-Vorlesungen über Physik‘ bei De Gruyter ca. 80 € pro Band",
  "warum": "Die legendären Anfängervorlesungen des Nobelpreisträgers aus den 1960er-Jahren sind seit 2013/2014 vollständig und offiziell kostenlos im Netz – mit allen Formeln und Abbildungen. Kein anderes Physik-Lehrwerk dieser Klasse gibt es so umsonst. Wer Englisch liest, bekommt hier die eleganteste Einführung, die es gibt.",
  "einzigartig": {
   "was_nur_er_kann": "Feynman erklärt jedes Gebiet so, als würde er es selbst gerade entdecken – mit Fragen statt Rezepten.",
   "gegenueber": "Freie Lehrbücher wie OpenStax ‚University Physics‘ (CC BY 4.0) sind systematischer und mit Übungen, aber weniger inspirierend.",
   "beleg": "APS News 10/2014: Caltech hat die vollständigen Vorlesungen frei online gestellt."
  },
  "kostenlos_legal_url": "https://www.feynmanlectures.caltech.edu",
  "kostenlos_hinweis": "Frei lesbar, aber urheberrechtlich geschützt (nicht gemeinfrei); Herunterladen ist nicht gestattet.",
  "links": [frei("Caltech (kostenlos online lesen)", "https://www.feynmanlectures.caltech.edu"),
            amazon("Feynman Vorlesungen über Physik Mechanik"),
            booklooker("Feynman Vorlesungen über Physik")]
 },
 "geheimtipp": {
  "produkt": "QED – Die seltsame Theorie des Lichts und der Materie",
  "hersteller": "Richard P. Feynman",
  "jahr": "1985 (deutsch 1992)",
  "deutsche_ausgabe": "Piper, 1992 (175 Seiten); spätere Piper-Ausgabe 2018. Oft nur noch gebraucht.",
  "preis_ca_eur": 10,
  "preis_hinweis": "ca., meist gebraucht; Lieferbarkeit neu nicht geprüft",
  "warum": "Vier Vorträge, in denen Feynman die Quantenelektrodynamik – die Theorie, für die er den Nobelpreis bekam – mit kleinen Pfeilen statt Formeln erklärt. Danach versteht man, warum Licht sich spiegelt und bricht, auf eine Weise, die selbst viele Physikstudenten erst spät lernen. Dünn, witzig und ehrlich: Feynman sagt offen, dass niemand die Natur auf dieser Ebene wirklich ‚versteht‘.",
  "einzigartig": {
   "was_nur_er_kann": "Die genaueste Theorie der Physik, erklärt vom Mitbegründer selbst, ganz ohne Mathematik.",
   "gegenueber": "Hawking bleibt beim großen Überblick; QED zeigt an einem einzigen Thema, wie Physiker wirklich denken.",
   "beleg": "Deutsche Digitale Bibliothek (Piper 1992, ISBN 9783492115629); Wikipedia ‚QED (book)‘."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: das kürzeste Buch, nach dem man Quantenphysik zum ersten Mal ‚sieht‘; man sollte es langsam lesen und die Pfeil-Bilder mitzeichnen. (sinngemäß aus Wissen)",
  "links": links("QED Die seltsame Theorie des Lichts und der Materie", "Feynman", "QED Feynman")
 },
 "alternativen": [
  {"produkt": "Feynman-Vorlesungen über Physik", "hersteller": "Richard P. Feynman u. a. (De Gruyter)", "wofuer": "die Vorlesungen gedruckt auf Deutsch – zum Verstehen statt Nachschlagen"},
  {"produkt": "University Physics (OpenStax)", "hersteller": "OpenStax / Rice University", "wofuer": "vollständiges, freies Lehrbuch auf Englisch mit Übungen (CC BY 4.0)"},
  {"produkt": "Sieben kurze Lektionen über Physik", "hersteller": "Carlo Rovelli", "wofuer": "der schnellste Einstieg: moderne Physik an einem Abend (aus Wissen)"}
 ],
 "fuer_wen": "Einsteiger (Hawking, QED) bis Fortgeschritten (Gerthsen, Feynman-Vorlesungen)",
 "lesezeit_ca_h": 7,
 "gemeinfrei": False,
 "worauf_achten": [
  "Bei Hawking reicht das Taschenbuch; die illustrierte Ausgabe hilft bei Raum-Zeit-Bildern.",
  "Für ein Lehrbuch ist eine ältere Auflage des Gerthsen gebraucht fast genauso gut – die klassische Physik ändert sich nicht."
 ],
 "vermeiden": [
  "‚Quanten‘-Ratgeber, die Physik mit Esoterik vermischen"
 ],
 "quellen": [
  q("The Bookseller: Sunday Times nennt A Brief History of Time Spitzentitel der letzten 50 Jahre", "https://thebookseller.com/news/the-sunday-times-names-stephen-hawkings-a-brief-history-of-time-its-top-ranked-book-of-last-50-years", "presse"),
  q("Rowohlt-Leseprobe ‚Eine kurze Geschichte der Zeit‘ (Übersetzung Hainer Kober)", "https://www.lesejury.de/media/samples/005/9783499626005_leseprobe.pdf", "verlag"),
  q("APS News: Feynman Lectures now freely available online", "https://www.aps.org/apsnews/2014/10/feynman-lectures-now-freely-available-online", "presse"),
  q("jpc: Gerthsen Physik, 26. Auflage 2026", "https://www.jpc.de/jpcng/books/detail/-/art/lutz-feld-gerthsen-physik/hnum/12171814", "katalog"),
  q("wissenschaft.de: Gerthsen Physik (Rezension)", "https://wissenschaft.de/artikel/gerthsen-physik", "rezension"),
  q("OpenStax University Physics, Vorwort (Lizenz CC BY 4.0)", "https://openstax.org/books/university-physics-volume-1/pages/preface", "verlag"),
  q("Deutsche Digitale Bibliothek: Feynman, QED (Piper 1992)", "https://www.deutsche-digitale-bibliothek.de/item/3552QAMVYQLEEL6C2SKM2GKA2SJ36QM5", "katalog")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Ladenpreise Hawking-Taschenbuch und Gerthsen 26. Auflage; Lieferbarkeit QED"
})

# 2 Kosmos / Astronomie ------------------------------------------------------
K.append({
 "id": "kosmos-astronomie",
 "name": "Kosmos & Astronomie",
 "warum_wichtig": "Der Blick ins All beantwortet die ältesten Fragen der Menschheit – woher wir kommen und wie klein und besonders unsere Erde ist.",
 "gral": {
  "art": "bestes populäres Buch",
  "produkt": "Unser Kosmos. Eine Reise durch das Weltall",
  "hersteller": "Carl Sagan",
  "jahr": 1980,
  "sprache_original": "Englisch (Cosmos)",
  "deutsche_ausgabe": "Droemer Knaur, gebunden 1982, Taschenbuch 1989; derzeit vor allem gebraucht erhältlich.",
  "preis_ca_eur": 10,
  "preis_hinweis": "gebraucht ca. 5–15 € (Lieferbarkeit neu nicht geprüft); englische Neuausgaben lieferbar",
  "warum": "Das Buch zur legendären Fernsehserie: Sagan erzählt in 13 Kapiteln die Geschichte des Universums und zugleich die Geschichte, wie Menschen es entdeckt haben – von Eratosthenes bis zu den Voyager-Sonden. Es verbindet Astronomie, Geschichte und Staunen wie kaum ein anderes Werk und hat eine ganze Generation von Forschenden geprägt.",
  "einzigartig": {
   "was_nur_er_kann": "Wissenschaft als große Erzählung über die Menschheit – nicht nur Fakten über Sterne, sondern warum es uns angeht.",
   "gegenueber": "Hawking geht tiefer in die Physik; moderne Astronomie-Bücher sind aktueller, erreichen aber selten diese erzählerische Kraft.",
   "beleg": "Wikipedia ‚Cosmos (Sagan book)‘ (13 Kapitel zu den 13 Folgen der Serie); Open Library (deutsche Droemer-Knaur-Ausgabe 1982)."
  },
  "links": links("Unser Kosmos", "Carl Sagan", "Unser Kosmos Sagan")
 },
 "fach_standardwerk": {
  "art": "Fach-Standardwerk",
  "produkt": "Der neue Kosmos. Einführung in die Astronomie und Astrophysik",
  "hersteller": "Albrecht Unsöld, Bodo Baschek",
  "jahr": "1967 (erste Auflage, aus Wissen); 7. Auflage 2002",
  "sprache_original": "Deutsch",
  "deutsche_ausgabe": "Springer; 7. Auflage 2002; englisch als ‚The New Cosmos‘.",
  "preis_ca_eur": 60,
  "preis_hinweis": "Schätzung; neue Auflage nicht bestätigt; gebraucht deutlich günstiger, in Hochschulbibliotheken Standard",
  "warum": "Der ‚Unsöld/Baschek‘ ist seit Jahrzehnten das deutschsprachige Grundlagenwerk der Astrophysik: Sterne, Sonnensystem, Milchstraße, Galaxien und Kosmologie mit der nötigen Physik. Unsöld war einer der Begründer der modernen Sternatmosphären-Forschung, das Buch ist entsprechend gründlich.",
  "einzigartig": {
   "was_nur_er_kann": "Bringt die ganze Astronomie auf Hochschulniveau in einem Band, mit Herleitungen statt nur Bildern.",
   "gegenueber": "‚Astronomie – Die kosmische Perspektive‘ (Bennett u. a., deutsch mit Harald Lesch) ist bunter und einsteigerfreundlicher, aber weniger mathematisch.",
   "beleg": "Springer-Verlagsseite und Katalog UB Heidelberg (Auflagengeschichte, Baschek ab 3. Auflage 1985)."
  },
  "links": links("Der neue Kosmos", "Unsöld Baschek")
 },
 "preis_leistung": {
  "produkt": "Astronomy (OpenStax) – kostenloses Lehrbuch",
  "hersteller": "OpenStax / Rice University",
  "preis_ca_eur": 0,
  "preis_hinweis": "online 0 € (englisch, Web und PDF)",
  "warum": "Ein vollständiges, von Fachleuten begutachtetes Einführungs-Lehrbuch der Astronomie, frei im Netz und unter offener Lizenz. Für Einsteiger mit etwas Englisch ist es der günstigste Weg vom Staunen zum echten Verständnis.",
  "kostenlos_legal_url": "https://openstax.org/subjects/science",
  "kostenlos_hinweis": "Offene Lizenz (Creative Commons), nicht gemeinfrei im rechtlichen Sinn; Titel auf der Fächerseite auswählen.",
  "links": [frei("OpenStax (kostenlos)", "https://openstax.org/subjects/science")]
 },
 "geheimtipp": {
  "produkt": "Die ersten drei Minuten. Der Ursprung des Universums",
  "hersteller": "Steven Weinberg",
  "jahr": "1977 (2. Fassung 1993 mit Nachwort)",
  "deutsche_ausgabe": "Piper-Taschenbuch, 1997 (rund 200 Seiten); heute meist gebraucht.",
  "preis_ca_eur": 6,
  "preis_hinweis": "gebraucht ca. 3–10 € (aus Händlerlisten geschätzt)",
  "warum": "Ein späterer Physik-Nobelpreisträger rechnet nach, was in den ersten Minuten nach dem Urknall passiert ist – und zeigt, woher wir das überhaupt wissen. Kurz, klar und ein moderner Klassiker der Kosmologie. Einige Teilchen-Kapitel sind anspruchsvoll, die Geschichte der Entdeckung der Hintergrundstrahlung liest sich wie ein Krimi.",
  "einzigartig": {
   "was_nur_er_kann": "Erklärt den Urknall nicht als Bild, sondern als nachprüfbare Physik – Schritt für Schritt.",
   "gegenueber": "Sagan erzählt breiter, Hawking spekulativer; Weinberg bleibt streng bei dem, was gemessen ist.",
   "beleg": "Wikipedia ‚The First Three Minutes‘; Goodreads (Piper 1997, ISBN 9783492224789)."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: historische Passagen großartig, die Teilchen-Kapitel trocken – lohnt sich trotzdem, weil man danach Kosmologie-Nachrichten einordnen kann. (sinngemäß nach Leserrezension bei buecher.de)",
  "links": links("Die ersten drei Minuten", "Weinberg")
 },
 "alternativen": [
  {"produkt": "Astronomie – Die kosmische Perspektive", "hersteller": "Jeffrey Bennett u. a., deutsch hg. von Harald Lesch (Pearson)", "wofuer": "großes, farbiges Einführungslehrbuch für Schule und erstes Studium"},
  {"produkt": "Eine kurze Geschichte der Zeit", "hersteller": "Stephen Hawking", "wofuer": "Schwarze Löcher und Urknall aus Sicht der Physik (siehe Physik)"},
  {"produkt": "Unser Kosmos: Andere Welten", "hersteller": "Ann Druyan", "wofuer": "die Fortsetzung von Sagans Werk durch seine Mitautorin (2020)"}
 ],
 "fuer_wen": "Einsteiger (Sagan) bis Fortgeschritten (Unsöld/Baschek)",
 "lesezeit_ca_h": 12,
 "gemeinfrei": False,
 "worauf_achten": [
  "Sagans Zahlen sind von 1980 – Exoplaneten, Dunkle Energie und neue Teleskope fehlen. Als Erzählung zeitlos, als Faktenstand veraltet.",
  "Wer selbst beobachten will, braucht zusätzlich eine Sternkarte oder ein Himmelsjahrbuch."
 ],
 "vermeiden": [
  "Astrologie-Bücher im Astronomie-Regal"
 ],
 "quellen": [
  q("Open Library: Unser Kosmos (Droemer Knaur 1982)", "https://openlibrary.org/books/OL39468205M/Unser_Kosmos", "katalog"),
  q("Wikipedia: Cosmos (Sagan book)", "https://en.wikipedia.org/wiki/Cosmos_(Sagan_book)", "lexikon"),
  q("Springer: Der neue Kosmos", "https://www.springer.com/978-3-662-06533-4", "verlag"),
  q("UB Heidelberg: Der neue Kosmos (Katalog)", "https://heibib.ub.uni-heidelberg.de/search/Record/26769654X", "katalog"),
  q("Wikipedia: The First Three Minutes", "https://en.wikipedia.org/wiki/The_First_Three_Minutes", "lexikon"),
  q("Astroshop: Astronomie – Die kosmische Perspektive (Pearson)", "https://www.astroshop.eu/non-fiction-books/pearson-astronomie-die-kosmische-perspektive/p,69255", "katalog")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Ob Sagans ‚Unser Kosmos‘ neu lieferbar ist; aktuelle Auflage und Preis Unsöld/Baschek; Erstauflagejahr 1967 (aus Wissen)"
})

# 3 Chemie ------------------------------------------------------------------
K.append({
 "id": "chemie",
 "name": "Chemie",
 "warum_wichtig": "Chemie steckt in allem, was wir essen, anziehen und benutzen – wer sie versteht, durchschaut Werbeversprechen und Alltagsgefahren.",
 "gral": {
  "art": "bestes populäres Buch",
  "produkt": "Das periodische System",
  "hersteller": "Primo Levi",
  "jahr": 1975,
  "sprache_original": "Italienisch (Il sistema periodico)",
  "deutsche_ausgabe": "Übersetzt von Edith Plackmeyer (Hanser 1987); als dtv-Taschenbuch seit 1991 (272 Seiten).",
  "preis_ca_eur": 13,
  "preis_hinweis": "ca., dtv-Taschenbuch; Preis nicht einzeln geprüft; gebraucht ab ca. 4 €",
  "warum": "Der Chemiker und Auschwitz-Überlebende Primo Levi erzählt sein Leben in 21 Kapiteln, jedes nach einem chemischen Element benannt. Daraus entsteht ein Buch über die Arbeit im Labor, über Freundschaft, Verfolgung und Überleben – und darüber, wie ein Chemiker die Welt sieht. Die Royal Institution kürte es 2006 zum ‚besten Wissenschaftsbuch aller Zeiten‘.",
  "einzigartig": {
   "was_nur_er_kann": "Verbindet echte Laborchemie mit Literatur von Weltrang; das Schlusskapitel verfolgt den Weg eines einzigen Kohlenstoffatoms durch die Natur.",
   "gegenueber": "Unterhaltsame Chemie-Sachbücher (etwa von Mai Thi Nguyen-Kim) erklären mehr Stoff, berühren aber nicht so tief.",
   "beleg": "Royal Institution, Abstimmung Oktober 2006 (Wikipedia ‚Best science book ever‘); Einwand von Kritikern: kein reines Sachbuch, zwei Kapitel sind erfunden."
  },
  "links": links("Das periodische System", "Primo Levi")
 },
 "fach_standardwerk": {
  "art": "Fach-Standardwerk",
  "produkt": "Chemie – Das Basiswissen der Chemie",
  "hersteller": "Charles E. Mortimer, Ulrich Müller (bearbeitet von Johannes Beck)",
  "jahr": "13. Auflage 2019/2020",
  "sprache_original": "Englisch (ursprünglich), seit Jahrzehnten eigenständig deutsch weitergeführt",
  "deutsche_ausgabe": "Georg Thieme Verlag, 13. Auflage (rund 720 Seiten).",
  "preis_ca_eur": 70,
  "preis_hinweis": "Schätzung, Preis nicht geprüft; Vorauflagen gebraucht ca. 10–25 €",
  "warum": "Der ‚Mortimer‘ ist an deutschen Hochschulen das Standardbuch für alle, die Chemie als Grundlage brauchen – in Medizin, Biologie, Pharmazie und Technik. Er erklärt Atombau, Bindung, Reaktionen, Säuren und Basen und die Grundlagen der organischen Chemie in einem Band und wird regelmäßig überarbeitet.",
  "einzigartig": {
   "was_nur_er_kann": "Die gesamte allgemeine Chemie verständlich in einem Band, auf die Bedürfnisse von Nicht-Chemikern zugeschnitten.",
   "gegenueber": "Riedel oder Holleman-Wiberg gehen in der anorganischen Chemie viel tiefer, sind aber für Chemiker gedacht.",
   "beleg": "Rezensionen BOKU Wien (2020) und Uni Würzburg; Bibliothekskataloge zur 13. Auflage."
  },
  "links": links("Mortimer Chemie Basiswissen", "Thieme")
 },
 "preis_leistung": {
  "produkt": "Mortimer – Vorauflage gebraucht",
  "hersteller": "Charles E. Mortimer, Ulrich Müller",
  "preis_ca_eur": 15,
  "preis_hinweis": "gebraucht ca. 10–25 € (Schätzung nach Marktplatz-Angeboten, nicht einzeln geprüft)",
  "warum": "Die Grundlagen der Chemie ändern sich kaum: Eine 11. oder 12. Auflage gebraucht leistet für Schule, Ausbildung oder Nebenfach fast dasselbe wie die neue für einen Bruchteil des Preises. Wer Englisch liest, findet mit OpenStax ‚Chemistry‘ zusätzlich ein vollständiges freies Lehrbuch.",
  "links": [booklooker("Mortimer Chemie"), frei("OpenStax (freie Lehrbücher, englisch)", "https://openstax.org/subjects/science")]
 },
 "geheimtipp": {
  "produkt": "Onkel Wolfram. Erinnerungen",
  "hersteller": "Oliver Sacks",
  "jahr": "2001 (deutsch 2002)",
  "deutsche_ausgabe": "Übersetzt von Hainer Kober, Rowohlt 2002 (384 Seiten), Taschenbuch 2003.",
  "preis_ca_eur": 8,
  "preis_hinweis": "meist gebraucht ca. 4–12 € (Lieferbarkeit neu nicht geprüft)",
  "warum": "Der berühmte Neurologe erzählt, wie er als Junge im London der 1940er-Jahre der Chemie verfiel – mit einem Onkel, der Glühlampen herstellte, einem Heimlabor und viel Leidenschaft für die Elemente. Nebenbei lernt man die Geschichte der Chemie von Lavoisier bis Mendelejew. Ein Rezensent nannte es eine ‚Liebeserklärung an die Chemie‘.",
  "einzigartig": {
   "was_nur_er_kann": "Zeigt, wie Neugier auf Stoffe entsteht – und erzählt die Geschichte des Periodensystems aus Kinderaugen.",
   "gegenueber": "Levi schreibt als erwachsener Chemiker über Leben und Tod; Sacks über das Staunen beim Entdecken.",
   "beleg": "Perlentaucher (Rowohlt 2002, ISBN 9783498063528); Rezension bild der wissenschaft."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: das Buch, das einem Lust macht, sofort Experimente zu machen; der Mittelteil zur Chemiegeschichte ist dichter, aber lohnend. (sinngemäß aus Wissen)",
  "links": links("Onkel Wolfram", "Oliver Sacks")
 },
 "alternativen": [
  {"produkt": "Komisch, alles chemisch!", "hersteller": "Mai Thi Nguyen-Kim", "wofuer": "Alltagschemie locker erklärt – vom Morgenkaffee bis zum Putzmittel (aus Wissen)"},
  {"produkt": "Die Löffelrätsel", "hersteller": "Sam Kean", "wofuer": "Anekdoten zu jedem Element des Periodensystems (deutscher Titel aus Wissen, bitte prüfen)"},
  {"produkt": "Chemistry (OpenStax)", "hersteller": "OpenStax / Rice University", "wofuer": "kostenloses Einführungs-Lehrbuch auf Englisch"}
 ],
 "fuer_wen": "Einsteiger (Levi, Sacks) bis Fortgeschritten (Mortimer)",
 "lesezeit_ca_h": 8,
 "gemeinfrei": False,
 "worauf_achten": [
  "Levi ist Literatur, kein Lehrbuch – wer Chemie lernen will, nimmt zusätzlich den Mortimer.",
  "Beim Lehrbuch auf die Auflage achten, wenn Prüfungen nach einer bestimmten Auflage gestellt werden."
 ],
 "vermeiden": [
  "‚Chemiefrei‘-Ratgeber – alles besteht aus Chemie"
 ],
 "quellen": [
  q("Wikipedia: Best science book ever (Royal Institution 2006)", "https://en.wikipedia.org/wiki/Best_science_book_ever", "kanonliste"),
  q("BBVA OpenMind: Primo Levi and the Best Science Book ever Written", "https://www.bbvaopenmind.com/en/primo-levi-and-the-best-science-book-ever-written/", "presse"),
  q("dtv: Das periodische System (Leseprobe)", "https://www.dtv.de/product/d126cbc929244d34ace415f79c4963e9/pdf-download", "verlag"),
  q("BOKU-Rezensionsblog: Mortimer/Müller, Chemie", "https://bibwiki-neu.boku.ac.at/rezensionenblog/2020/01/08/mortimer-charles-e-mu%cc%88ller-ulrich-chemie", "rezension"),
  q("Perlentaucher: Oliver Sacks, Onkel Wolfram", "https://www.perlentaucher.de/buch/oliver-sacks/onkel-wolfram.html", "rezension"),
  q("wissenschaft.de: Onkel Wolfram (Rezension)", "https://wissenschaft.de/artikel/onkel-wolfram", "rezension")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Preise dtv-Taschenbuch und Mortimer 13. Auflage; deutscher Titel von Sam Kean"
})

# 4 Biologie & Evolution ------------------------------------------------------
U_DARWIN_DE = "https://projekt-gutenberg.org/authors/charles-darwin/books/die-entstehung-der-arten-durch-naturauslese/"
U_DARWIN_BRONN = "https://www.gutenberg.org/ebooks/69172"
U_DARWIN_EN = "https://www.gutenberg.org/ebooks/1228"
K.append({
 "id": "biologie-evolution",
 "name": "Biologie & Evolution",
 "warum_wichtig": "Die Evolution ist der rote Faden der ganzen Biologie – ohne sie ergibt nichts im Leben einen Sinn.",
 "gral": {
  "art": "bestes populäres Buch (zugleich das Gründungswerk des Fachs)",
  "produkt": "Über die Entstehung der Arten",
  "hersteller": "Charles Darwin",
  "jahr": 1859,
  "sprache_original": "Englisch (On the Origin of Species)",
  "deutsche_ausgabe": "Erste Übersetzung von H. G. Bronn (1860, sehr frei); maßgeblich wurde die Übersetzung von J. Victor Carus (ab 1876); frei online auch eine Fassung von Richard Böhme. Heute mehrere günstige Taschenbuchausgaben.",
  "preis_ca_eur": 0,
  "preis_hinweis": "online 0 € (gemeinfrei); gedruckt mehrere Ausgaben ca. 10–20 € (nicht einzeln geprüft)",
  "warum": "Darwin zeigt mit einer Fülle eigener Beobachtungen – von Tauben bis zu Inselvögeln –, dass Arten sich durch natürliche Auslese verändern und alle Lebewesen verwandt sind. Er schrieb für gebildete Laien, nicht für Spezialisten, und das Buch gilt bis heute als eines der folgenreichsten Werke der Wissenschaft. In der Royal-Society-Umfrage 2017 landete es auf Platz 3 der inspirierendsten Wissenschaftsbücher.",
  "einzigartig": {
   "was_nur_er_kann": "Die Originalbegründung der Evolutionstheorie – ein einziges langes Argument, das man selbst nachvollziehen kann.",
   "gegenueber": "Moderne Bücher (Dawkins, Shubin) kennen Gene und Fossilfunde, die Darwin fehlten; dafür erklärt niemand die Grundidee so gründlich aus Beobachtungen.",
   "beleg": "Royal Society, Umfrage Juli 2017 (1.309 Teilnehmende: 1. Dawkins, 2. Bryson, 3. Darwin), berichtet von The Bookseller."
  },
  "links": [frei("Projekt Gutenberg-DE (kostenlos lesen)", U_DARWIN_DE)] + links("Die Entstehung der Arten", "Darwin")
 },
 "fach_standardwerk": {
  "art": "Fach-Standardwerk",
  "produkt": "Campbell Biologie",
  "hersteller": "Lisa A. Urry, Michael L. Cain, Steven A. Wasserman, Peter V. Minorsky, Jane B. Reece (deutsch hg. von Jürgen J. Heinisch und Achim Paululat)",
  "jahr": "11. deutsche Auflage 2019 (nach Campbell Biology, 11th edition 2016)",
  "sprache_original": "Englisch",
  "deutsche_ausgabe": "Pearson Deutschland, 11., aktualisierte Auflage 2019.",
  "preis_ca_eur": 100,
  "preis_hinweis": "Schätzung, Preis nicht geprüft; Vorauflagen gebraucht deutlich günstiger",
  "warum": "Der ‚Campbell‘ ist weltweit das meistbenutzte Einführungs-Lehrbuch der Biologie und auch in Deutschland Standard im ersten Studienjahr. Von Molekülen und Zellen über Genetik und Evolution bis zu Ökologie deckt er alles ab, mit sehr guten Abbildungen.",
  "einzigartig": {
   "was_nur_er_kann": "Die ganze Biologie in einem Band, didaktisch aufgebaut und reich bebildert.",
   "gegenueber": "Spezialwerke (z. B. Genetik, Zoologie) gehen tiefer; als Gesamtüberblick ist der Campbell unerreicht.",
   "beleg": "Rezension BOKU Wien (11. Auflage 2019, Pearson Hallbergmoos); Verbreitung als Standard: aus Wissen."
  },
  "links": links("Campbell Biologie", "Pearson")
 },
 "preis_leistung": {
  "produkt": "Darwin – kostenlos und vollständig online",
  "hersteller": "Projekt Gutenberg-DE / Project Gutenberg",
  "preis_ca_eur": 0,
  "preis_hinweis": "0 €; deutsche Fassungen und englisches Original frei",
  "warum": "Das Gründungswerk der Biologie kostet nichts: Projekt Gutenberg-DE hat eine lesbare deutsche Fassung, Project Gutenberg die erste deutsche Übersetzung von 1860 und das englische Original in mehreren Auflagen. Wer Englisch kann, liest am besten die 1. Auflage von 1859 – kürzer und frischer als spätere Fassungen.",
  "kostenlos_url": U_DARWIN_DE,
  "links": [frei("Projekt Gutenberg-DE (deutsch)", U_DARWIN_DE),
            frei("Project Gutenberg (Übersetzung Bronn 1860)", U_DARWIN_BRONN),
            frei("Project Gutenberg (englisch, 1. Auflage 1859)", U_DARWIN_EN)]
 },
 "geheimtipp": {
  "produkt": "Der Fisch in uns. Eine Reise durch die 3,5 Milliarden Jahre alte Geschichte unseres Körpers",
  "hersteller": "Neil Shubin",
  "jahr": "2008",
  "deutsche_ausgabe": "Übersetzt von Sebastian Vogel, S. Fischer 2008.",
  "preis_ca_eur": 12,
  "preis_hinweis": "ca., Taschenbuch/gebraucht; nicht einzeln geprüft",
  "warum": "Der Paläontologe, der 2004 in der kanadischen Arktis den ‚Fisch mit Armen‘ Tiktaalik fand, zeigt an unserem eigenen Körper, wie viel Fisch, Reptil und Ur-Säugetier in uns steckt – von den Handknochen bis zum Schluckauf. Evolution wird damit nicht abstrakt, sondern fühlbar.",
  "einzigartig": {
   "was_nur_er_kann": "Erklärt Evolution vom eigenen Körper aus, erzählt von dem Forscher, der eines der wichtigsten Übergangsfossilien selbst gefunden hat.",
   "gegenueber": "Dawkins argumentiert mit Genen und Logik; Shubin mit Knochen, Embryonen und Feldarbeit.",
   "beleg": "Perlentaucher (S. Fischer 2008); wissenschaft.de nennt es einen preisgekrönten Bestseller."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: nach dem Buch schaut man auf die eigene Hand anders; ideal als erstes Evolutionsbuch. (sinngemäß aus Wissen)",
  "links": links("Der Fisch in uns", "Shubin")
 },
 "alternativen": [
  {"produkt": "Das egoistische Gen", "hersteller": "Richard Dawkins", "wofuer": "Evolution aus Sicht der Gene – Platz 1 der Royal-Society-Umfrage 2017, in der Fachwelt teils umstritten"},
  {"produkt": "Die Abstammung des Menschen", "hersteller": "Charles Darwin", "wofuer": "Darwins Anwendung auf den Menschen, ebenfalls frei bei Projekt Gutenberg-DE"},
  {"produkt": "Campbell Biologie Gymnasiale Oberstufe", "hersteller": "Pearson", "wofuer": "die Schulfassung des Standardwerks"}
 ],
 "fuer_wen": "Einsteiger (Shubin) bis Fortgeschritten (Darwin im Original, Campbell)",
 "lesezeit_ca_h": 16,
 "gemeinfrei": True,
 "gemeinfrei_hinweis": "Darwins Text und die alten Übersetzungen (Bronn 1860, Carus) sind gemeinfrei. Bei der Böhme-Fassung auf Projekt Gutenberg-DE wurden die Lebensdaten des Übersetzers nicht geprüft; Neuübersetzungen sind geschützt.",
 "kostenlos_lesen_url": U_DARWIN_DE,
 "worauf_achten": [
  "Darwin überarbeitete das Buch sechsmal; die 1. Auflage ist am kürzesten, die 6. am vollständigsten.",
  "Die Bronn-Übersetzung von 1860 weicht stellenweise vom Original ab – zum Lesen lieber eine Carus-basierte oder neuere Fassung."
 ],
 "vermeiden": [
  "Gekürzte ‚Zusammenfassungen in 15 Minuten‘, wenn man das Argument wirklich verstehen will"
 ],
 "quellen": [
  q("Royal Society: The Selfish Gene tops poll of most inspiring science books (2017)", "https://royalsociety.org/news/2017/07/science-book-prize-poll-results/", "kanonliste"),
  q("The Bookseller: Dawkins tops inspiring science books list", "https://thebookseller.com/news/dawkins-tops-inspiring-science-books-list-595246", "presse"),
  q("Projekt Gutenberg-DE: Die Entstehung der Arten durch Naturauslese", U_DARWIN_DE, "gemeinfrei_text"),
  q("Project Gutenberg: Über die Entstehung der Arten (Bronn 1860)", U_DARWIN_BRONN, "gemeinfrei_text"),
  q("Project Gutenberg: On the Origin of Species (1. Auflage 1859)", U_DARWIN_EN, "gemeinfrei_text"),
  q("BOKU-Rezensionsblog: Campbell Biologie, 11. Auflage", "https://bibwiki-neu.boku.ac.at/rezensionenblog/2019/11/22/urry-lisa-a-u-a-campbell-biologie", "rezension"),
  q("Perlentaucher: Neil Shubin, Der Fisch in uns", "https://perlentaucher.de/buch/neil-shubin/der-fisch-in-uns.html", "rezension")
 ],
 "sicherheit": "belegt",
 "neu_pruefen": "Preis Campbell 11. Auflage; Lieferbarkeit Shubin als Taschenbuch; Links zu Projekt Gutenberg-DE einmal anklicken"
})
