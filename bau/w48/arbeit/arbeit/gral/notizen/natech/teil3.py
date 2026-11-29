# Kategorien 9-11: Klima & Umwelt, Wissenschaftsgeschichte, Gehirn & Denken
from hilfe import amazon, booklooker, frei, links, q

K = []

U_IPCC = "https://www.ipcc.ch/report/ar6/syr/"
U_DEIPCC = "https://www.de-ipcc.de/"
U_MACKAY = "http://www.withouthotair.com/"

# 9 Klima & Umwelt ------------------------------------------------------------------
K.append({
 "id": "klima-umwelt",
 "name": "Klima & Umwelt",
 "warum_wichtig": "Klimawandel und Artensterben sind die großen Themen unserer Zeit – wer die Fakten kennt, kann mitreden und vernünftig entscheiden.",
 "gral": {
  "art": "bestes populäres Buch",
  "produkt": "Der stumme Frühling",
  "hersteller": "Rachel Carson",
  "jahr": 1962,
  "sprache_original": "Englisch (Silent Spring)",
  "deutsche_ausgabe": "Übersetzt von Margaret Auer; Biederstein 1963, dtv 1968; heute bei C.H. Beck (Paperback, mit Vorwort von Joachim Radkau bzw. in neuerer Ausgabe von Jill Lepore).",
  "preis_ca_eur": 16,
  "preis_hinweis": "Schätzung, Beck-Paperback; Preis nicht geprüft; gebraucht ab ca. 5 €",
  "warum": "Die Meeresbiologin Rachel Carson zeigte 1962, wie Pestizide wie DDT sich in der Nahrungskette anreichern und Vögel, Fische und am Ende Menschen gefährden. Das Buch löste einen Sturm aus, verkaufte sich bis zu Carsons Tod 1964 rund eine Million Mal und gilt als Initialzündung der modernen Umweltbewegung. Es ist bis heute ein Musterbeispiel dafür, wie ein Sachbuch Politik verändern kann.",
  "einzigartig": {
   "was_nur_er_kann": "Verbindet genaue Wissenschaft mit literarischer Kraft so, dass es Gesetze und eine ganze Bewegung angestoßen hat.",
   "gegenueber": "Neuere Klimabücher sind aktueller; keines hatte eine vergleichbare historische Wirkung.",
   "beleg": "Christof Mauch, Zeithistorische Forschungen 2012 (deutsche Ausgaben 1963/1968); der Freitag / The Guardian (rund 1 Mio. Exemplare bis 1964)."
  },
  "links": links("Der stumme Frühling", "Rachel Carson")
 },
 "fach_standardwerk": {
  "art": "Fach-Standardwerk",
  "produkt": "IPCC Sechster Sachstandsbericht – Synthesebericht (AR6 SYR)",
  "hersteller": "Weltklimarat IPCC (Hunderte Autorinnen und Autoren aus aller Welt)",
  "jahr": 2023,
  "sprache_original": "Englisch",
  "deutsche_ausgabe": "Hauptaussagen und Zusammenfassung für politische Entscheidungsträger auf Deutsch über die Deutsche IPCC-Koordinierungsstelle.",
  "preis_ca_eur": 0,
  "preis_hinweis": "kostenlos als PDF",
  "warum": "Der Synthesebericht fasst den gesamten sechsten Sachstandsbericht zusammen – den weltweiten Forschungsstand zu Ursachen, Folgen und Gegenmaßnahmen des Klimawandels. Er wurde im März 2023 in Interlaken von allen Regierungen Zeile für Zeile abgestimmt und diente als Grundlage der ersten globalen Bestandsaufnahme unter dem Pariser Abkommen.",
  "einzigartig": {
   "was_nur_er_kann": "Keine andere Quelle bündelt so viele Studien mit so strenger Begutachtung und Angabe, wie sicher jede Aussage ist.",
   "gegenueber": "Sachbücher wählen aus und erzählen; der IPCC wägt ab und kennzeichnet Unsicherheiten.",
   "beleg": "Umweltbundesamt und Germanwatch zum Synthesebericht (58. IPCC-Sitzung, Interlaken, März 2023)."
  },
  "kostenlos_legal_url": U_IPCC,
  "kostenlos_hinweis": "Frei abrufbar, aber kein gemeinfreier Text im rechtlichen Sinn.",
  "links": [frei("IPCC (Synthesebericht, kostenlos)", U_IPCC), frei("Deutsche IPCC-Koordinierungsstelle", U_DEIPCC)]
 },
 "preis_leistung": {
  "produkt": "Der Klimawandel. Diagnose, Prognose, Therapie",
  "hersteller": "Stefan Rahmstorf, Hans Joachim Schellnhuber",
  "preis_ca_eur": 12,
  "preis_hinweis": "ca., Reihe C.H. Beck Wissen; Preis nicht einzeln geprüft",
  "warum": "Zwei der bekanntesten deutschen Klimaforscher vom Potsdam-Institut für Klimafolgenforschung fassen auf rund 140 Seiten zusammen, was man über Ursachen, Folgen und Lösungen wissen muss. Seit 2006 immer wieder überarbeitet (8. Auflage 2018) – der kompakteste seriöse Einstieg auf Deutsch zum Taschenbuchpreis.",
  "einzigartig": {
   "was_nur_er_kann": "Der ganze Stand der Klimaforschung an einem Nachmittag, von Forschern, die selbst am IPCC mitgearbeitet haben (aus Wissen).",
   "gegenueber": "Der IPCC-Bericht ist umfassender, aber schwer lesbar; Meinungsbücher sind lebendiger, aber einseitiger.",
   "beleg": "C.H. Beck-Leseprobe (8., vollständig überarbeitete Auflage 2018, 144 Seiten); PIK-Publikationsseite."
  },
  "links": links("Der Klimawandel Diagnose Prognose Therapie", "Rahmstorf Schellnhuber", "Der Klimawandel Rahmstorf")
 },
 "geheimtipp": {
  "produkt": "Sustainable Energy – without the hot air",
  "hersteller": "David J. C. MacKay",
  "jahr": "2008",
  "deutsche_ausgabe": "Englisch; freie Übersetzungen in andere Sprachen, laut Quellen auch Deutsch (Titel nicht geprüft).",
  "preis_ca_eur": 0,
  "preis_hinweis": "kostenlos als PDF vom Autor; gedruckt ca. 20–30 € (Schätzung)",
  "warum": "Ein Physikprofessor aus Cambridge rechnet mit einfachen Zahlen nach, wie viel Energie wir verbrauchen und wie viel Wind, Sonne, Kernkraft und Sparen realistisch liefern können. Ohne Ideologie, mit vielen Grafiken – danach kann man jede Energiedebatte selbst überschlagen. MacKay wurde später wissenschaftlicher Chefberater des britischen Energieministeriums.",
  "einzigartig": {
   "was_nur_er_kann": "Bringt alles auf eine Einheit (Kilowattstunden pro Person und Tag) und macht Energiefragen damit nachrechenbar.",
   "gegenueber": "Die meisten Klima- und Energiebücher argumentieren; MacKay rechnet und lässt die Leser entscheiden.",
   "beleg": "University of Cambridge Impact Map (über 75.000 gedruckte Exemplare, über 557.000 Downloads, 22 Sprachen); Physics World."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: das ehrlichste Energiebuch überhaupt; auch wer andere Schlüsse zieht, übernimmt seine Rechenweise. (sinngemäß aus Wissen)",
  "kostenlos_legal_url": U_MACKAY,
  "links": [frei("withouthotair.com (kostenlos)", U_MACKAY), amazon("Sustainable Energy without the hot air MacKay")]
 },
 "alternativen": [
  {"produkt": "Die Grenzen des Wachstums", "hersteller": "Donella und Dennis Meadows u. a. (Club of Rome)", "wofuer": "der Bericht von 1972, der die Umweltdebatte weltweit prägte (aus Wissen)"},
  {"produkt": "Der stumme Frühling", "hersteller": "Rachel Carson", "wofuer": "als Hörbuch oder Schullektüre zur Geschichte der Umweltbewegung"},
  {"produkt": "IPCC – Zusammenfassung für die politische Entscheidungsfindung", "hersteller": "IPCC / Deutsche IPCC-Koordinierungsstelle", "wofuer": "die kurze, offizielle Fassung auf Deutsch"}
 ],
 "fuer_wen": "Einsteiger (Carson, Rahmstorf/Schellnhuber) bis Fortgeschritten (MacKay, IPCC)",
 "lesezeit_ca_h": 9,
 "gemeinfrei": False,
 "worauf_achten": [
  "Bei Klimabüchern auf das Erscheinungsjahr achten – Zahlen zu Emissionen und Temperaturen ändern sich schnell.",
  "Carsons Buch ist ein historisches Dokument; Details zu einzelnen Stoffen sind heute anders geregelt."
 ],
 "vermeiden": [
  "Bücher, die den menschengemachten Klimawandel bestreiten – sie widersprechen dem Forschungsstand",
  "Weltuntergangs-Bücher ohne Quellenangaben"
 ],
 "quellen": [
  q("Zeithistorische Forschungen: Christof Mauch über Silent Spring (2012)", "https://doks.zeitgeschichte-digital.de/doks/files/1603/ZF_1_2012_156_160_Mauch.pdf", "studie"),
  q("der Freitag: Ein stilles Vermächtnis (Rachel Carson)", "https://www.freitag.de/autoren/the-guardian/ein-stilles-vermachtnis", "presse"),
  q("Schweitzer: Carson, Der stumme Frühling (C.H. Beck)", "https://www.schweitzer-online.de/en/buch/Carson/stumme-Fruehling/9783406731778/B409303/", "katalog"),
  q("Umweltbundesamt: IPCC-Synthesebericht", "https://www.umweltbundesamt.de/node/103683", "institution"),
  q("Germanwatch: Kernbotschaften des Syntheseberichts", "https://www.germanwatch.org/de/blog/ipcc-treffen-interlaken-das-sind-die-wichtigsten-kernbotschaften-des-syntheseberichts", "presse"),
  q("IPCC: AR6 Synthesis Report", U_IPCC, "institution"),
  q("Perlentaucher: Rahmstorf/Schellnhuber, Der Klimawandel", "https://perlentaucher.de/buch/stefan-rahmstorf-hans-j-schellnhuber/der-klimawandel.html", "rezension"),
  q("University of Cambridge: Sustainable energy – without the hot air (Impact)", "https://impactmap.cam.ac.uk/sustainable-energy-without-the-hot-air-and-a-global-calculator-for-energy-policy/", "institution"),
  q("Physics World: Sustainability made simple", "https://physicsworld.com/a/sustainability-made-simple/", "rezension")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Preise Beck-Ausgaben; deutsche MacKay-Übersetzung (Titel, Link); Links ipcc.ch/de-ipcc.de einmal anklicken"
})

# 10 Wissenschaftsgeschichte -------------------------------------------------------
K.append({
 "id": "wissenschaftsgeschichte",
 "name": "Wissenschaftsgeschichte",
 "warum_wichtig": "Wer weiß, wie Wissen entstanden ist, erkennt auch, warum man ihm trauen kann – und wann Vorsicht angebracht ist.",
 "gral": {
  "art": "bestes populäres Buch",
  "produkt": "Eine kurze Geschichte von fast allem",
  "hersteller": "Bill Bryson",
  "jahr": 2003,
  "sprache_original": "Englisch (A Short History of Nearly Everything)",
  "deutsche_ausgabe": "Übersetzt von Sebastian Vogel, Goldmann (Taschenbuch seit 2005); auch eine Ausgabe für junge Leser.",
  "preis_ca_eur": 14,
  "preis_hinweis": "ca., Goldmann-Taschenbuch; Preis nicht einzeln geprüft; gebraucht ab ca. 3 €",
  "warum": "Bryson wollte als Erwachsener endlich verstehen, wie man weiß, was man weiß – wie alt die Erde ist, wie schwer ein Atom, woher das Leben kommt. Er erzählt die Geschichte der Naturwissenschaften als Geschichte der oft schrulligen Menschen, die sie entdeckt haben. Das Buch gewann 2004 den Aventis-Preis für Wissenschaftsbücher und 2005 den EU-Descartes-Preis für Wissenschaftskommunikation.",
  "einzigartig": {
   "was_nur_er_kann": "Ein einziger Band vom Urknall bis zum Menschen, der Physik, Geologie, Chemie und Biologie verbindet – und dabei Spaß macht.",
   "gegenueber": "Fachgeschichten sind genauer, aber auf ein Fach beschränkt; Bryson liefert den großen Zusammenhang.",
   "beleg": "Physics World (Aventis-Preis 2004); Wikipedia (Descartes-Preis 2005); Royal-Society-Umfrage 2017 Platz 2."
  },
  "links": links("Eine kurze Geschichte von fast allem", "Bryson")
 },
 "fach_standardwerk": {
  "art": "Fach-Standardwerk",
  "produkt": "Die Struktur wissenschaftlicher Revolutionen",
  "hersteller": "Thomas S. Kuhn",
  "jahr": 1962,
  "sprache_original": "Englisch (The Structure of Scientific Revolutions)",
  "deutsche_ausgabe": "Suhrkamp, Reihe suhrkamp taschenbuch wissenschaft Band 25 (seit 1973; 2. Auflage 1976 mit Postskriptum von 1969).",
  "preis_ca_eur": 16,
  "preis_hinweis": "ca., stw-Taschenbuch; Preis nicht einzeln geprüft",
  "warum": "Kuhn zeigte, dass Wissenschaft nicht gleichmäßig voranschreitet, sondern in Phasen ‚normaler Wissenschaft‘ und plötzlicher Umbrüche, in denen ein ganzes Weltbild ersetzt wird. Von ihm stammt der Begriff ‚Paradigmenwechsel‘. Das Buch ist Pflichtlektüre in Wissenschaftsgeschichte und -philosophie und wird bis heute diskutiert.",
  "einzigartig": {
   "was_nur_er_kann": "Liefert das Denkmodell, mit dem man Umbrüche wie Kopernikus, Darwin oder Einstein überhaupt beschreiben kann.",
   "gegenueber": "Popper fragt, wie Wissenschaft sein soll; Kuhn beschreibt, wie sie tatsächlich abläuft.",
   "beleg": "Bibliothekskataloge (ÖAW, Open Library) zu Reihe und Auflagen; Begriff ‚Paradigmenwechsel‘: aus Wissen."
  },
  "links": links("Die Struktur wissenschaftlicher Revolutionen", "Kuhn")
 },
 "preis_leistung": {
  "produkt": "Bryson als Taschenbuch gebraucht oder aus der Bibliothek",
  "hersteller": "Goldmann / öffentliche Bibliotheken",
  "preis_ca_eur": 4,
  "preis_hinweis": "gebraucht ca. 3–6 € (Schätzung nach Marktplatz-Angeboten); in Bibliotheken fast immer vorhanden",
  "warum": "Kaum ein Sachbuch wurde so oft verkauft – entsprechend viele gut erhaltene Exemplare gibt es gebraucht für wenige Euro. Der Inhalt ist zeitlos genug, dass ältere Auflagen völlig reichen.",
  "links": [booklooker("Eine kurze Geschichte von fast allem")]
 },
 "geheimtipp": {
  "produkt": "Längengrad",
  "hersteller": "Dava Sobel",
  "jahr": "1995 (deutsch 1996)",
  "deutsche_ausgabe": "Berlin Verlag 1996; Taschenbuch BvT 2003; Piper (übersetzt von Matthias Fienbork), Neuausgabe 2025.",
  "preis_ca_eur": 12,
  "preis_hinweis": "ca., Piper-Taschenbuch; Preis nicht geprüft; gebraucht ab ca. 3 €",
  "warum": "Im 18. Jahrhundert konnten Schiffe ihre Position in Ost-West-Richtung nicht bestimmen – Tausende Seeleute starben. Der Uhrmacher John Harrison löste das Problem mit einer Uhr, die auch auf schwankender See genau ging, und musste dafür jahrzehntelang gegen das Establishment kämpfen. Nur rund 240 Seiten, spannend wie ein Roman.",
  "einzigartig": {
   "was_nur_er_kann": "Zeigt an einer einzigen Erfindung, wie Technik, Wissenschaft und Politik zusammenhängen.",
   "gegenueber": "Bryson bietet den großen Überblick; Sobel die perfekt erzählte Einzelgeschichte.",
   "beleg": "Lesejury/Piper (Neuausgabe 31.10.2025); Rezension wissenschaft.de; Open Library."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: an einem Wochenende gelesen, danach schaut man Uhren anders an. (sinngemäß aus Wissen)",
  "links": links("Längengrad", "Dava Sobel")
 },
 "alternativen": [
  {"produkt": "Die Atombombe oder Die Geschichte des 8. Schöpfungstages", "hersteller": "Richard Rhodes", "wofuer": "die Entstehung der Kernphysik bis zur Bombe – Pulitzerpreis 1988 (aus Wissen)"},
  {"produkt": "Galileos Tochter", "hersteller": "Dava Sobel", "wofuer": "Galilei und sein Prozess, erzählt über Briefe seiner Tochter"},
  {"produkt": "Logik der Forschung", "hersteller": "Karl Popper", "wofuer": "das Gegenstück zu Kuhn: was eine wissenschaftliche Aussage ausmacht (aus Wissen)"}
 ],
 "fuer_wen": "Einsteiger (Bryson, Sobel) bis Fortgeschritten (Kuhn)",
 "lesezeit_ca_h": 18,
 "gemeinfrei": False,
 "worauf_achten": [
  "Bryson ist ein Erzähler, kein Historiker – für Zitate und Jahreszahlen in Arbeiten lieber Fachliteratur nutzen.",
  "Kuhn ist dicht geschrieben; das Postskriptum am Ende beantwortet viele Missverständnisse."
 ],
 "vermeiden": [
  "Bücher über ‚unterdrückte Genies‘ ohne Belege"
 ],
 "quellen": [
  q("Physics World: Bill Bryson bags book prize (Aventis 2004)", "https://physicsworld.com/a/bill-bryson-bags-book-prize/", "presse"),
  q("Wikipedia: A Short History of Nearly Everything", "https://en.wikipedia.org/wiki/A_Short_History_of_Nearly_Everything", "lexikon"),
  q("Goldmann-Leseprobe: Eine kurze Geschichte von fast allem", "https://lesejury.de/media/samples/717/9783442460717_leseprobe.pdf", "verlag"),
  q("Open Library: Kuhn, Die Struktur wissenschaftlicher Revolutionen (stw 25)", "https://openlibrary.org/books/OL9050459M", "katalog"),
  q("ÖAW-Bibliothek: Kuhn, Ausgaben", "https://oeaw.ac.at/resources/Record/990001684760504498/Versions", "katalog"),
  q("Lesejury/Piper: Dava Sobel, Längengrad (2025)", "https://www.lesejury.de/dava-sobel/buecher/laengengrad/9783492407229", "verlag"),
  q("wissenschaft.de: Längengrad (Rezension)", "https://wissenschaft.de/artikel/laengengrad-von-dava-sobel-2", "rezension")
 ],
 "sicherheit": "belegt",
 "neu_pruefen": "Taschenbuchpreise Goldmann, Suhrkamp, Piper"
})

# 11 Gehirn & Denken (Zusatz) -------------------------------------------------------
K.append({
 "id": "gehirn-denken",
 "name": "Gehirn & Denken",
 "warum_wichtig": "Das Gehirn steuert alles, was wir wahrnehmen und entscheiden – und es täuscht uns öfter, als wir glauben.",
 "gral": {
  "art": "bestes populäres Buch",
  "produkt": "Der Mann, der seine Frau mit einem Hut verwechselte",
  "hersteller": "Oliver Sacks",
  "jahr": 1985,
  "sprache_original": "Englisch (The Man Who Mistook His Wife for a Hat)",
  "deutsche_ausgabe": "Übersetzt von Dirk van Gunsteren, Rowohlt (rororo-Taschenbuch seit 1990, Neuausgabe 2023 mit 352 Seiten).",
  "preis_ca_eur": 14,
  "preis_hinweis": "ca., rororo-Taschenbuch; Preis nicht einzeln geprüft; gebraucht ab ca. 3 €",
  "warum": "Der Neurologe Oliver Sacks erzählt Fallgeschichten seiner Patienten: einen Musiker, der Gesichter nicht mehr erkennt, einen Mann ohne Gedächtnis, Zwillinge, die mit Primzahlen spielen. Jede Geschichte zeigt, was im Gehirn passiert, wenn ein Teil ausfällt – und wie Menschen trotzdem ihren Weg finden. Das Buch hat die Gattung der neurologischen Fallgeschichte für ein breites Publikum geöffnet.",
  "einzigartig": {
   "was_nur_er_kann": "Verbindet Hirnforschung mit tiefem Respekt für den einzelnen Menschen – Medizin als Erzählung.",
   "gegenueber": "Lehrbücher erklären Hirnregionen; Sacks zeigt, wie sich ihr Ausfall von innen anfühlt.",
   "beleg": "jpc und Open Library (Rowohlt-Ausgaben, Übersetzung Dirk van Gunsteren); Wirkung auf die Gattung: aus Wissen."
  },
  "links": links("Der Mann der seine Frau mit einem Hut verwechselte", "Oliver Sacks")
 },
 "fach_standardwerk": {
  "art": "Fach-Standardwerk",
  "produkt": "Neurowissenschaften. Ein grundlegendes Lehrbuch für Biologie, Medizin und Psychologie",
  "hersteller": "Mark F. Bear, Barry W. Connors, Michael A. Paradiso (deutsch hg. von Andreas K. Engel)",
  "jahr": "4. deutsche Auflage 2018",
  "sprache_original": "Englisch (Neuroscience: Exploring the Brain)",
  "deutsche_ausgabe": "Springer Spektrum 2018, übersetzt von Andreas Held und Monika Niehaus (rund 1.000 Seiten).",
  "preis_ca_eur": 80,
  "preis_hinweis": "Schätzung, Preis nicht geprüft; über Hochschulbibliotheken oft als E-Book",
  "warum": "Das ‚Bear‘-Lehrbuch erklärt das Nervensystem vom einzelnen Neuron über Sinne und Bewegung bis zu Gedächtnis, Sprache und psychischen Erkrankungen – verständlich und hervorragend bebildert. Die 4. Auflage enthält neuere Methoden wie Optogenetik und Konnektomik. Es ist im Studium von Biologie, Medizin und Psychologie weit verbreitet.",
  "einzigartig": {
   "was_nur_er_kann": "Führt ohne Vorkenntnisse in die gesamte Hirnforschung ein und bleibt dabei auf Hochschulniveau.",
   "gegenueber": "Kandels ‚Principles of Neural Science‘ ist das umfassendere Referenzwerk, aber deutlich schwerer.",
   "beleg": "TUM-Katalog (4. Auflage 2018); Rezension Spektrum der Wissenschaft (3. Auflage)."
  },
  "links": links("Neurowissenschaften Bear Connors Paradiso", "Springer")
 },
 "preis_leistung": {
  "produkt": "Sacks als rororo-Taschenbuch gebraucht",
  "hersteller": "Rowohlt",
  "preis_ca_eur": 4,
  "preis_hinweis": "gebraucht ca. 3–6 € (Schätzung nach Marktplatz-Angeboten); in Bibliotheken fast immer vorhanden",
  "warum": "Die Fallgeschichten veralten nicht – eine ältere Taschenbuchausgabe ist inhaltlich gleichwertig und kostet gebraucht oft weniger als ein Kaffee.",
  "links": [booklooker("Der Mann der seine Frau mit einem Hut verwechselte")]
 },
 "geheimtipp": {
  "produkt": "Die blinde Frau, die sehen kann. Rätselhafte Phänomene unseres Bewußtseins",
  "hersteller": "Vilayanur S. Ramachandran, Sandra Blakeslee",
  "jahr": "1998 (deutsch 2001)",
  "deutsche_ausgabe": "Rowohlt 2001 (rund 510 Seiten); oft nur noch gebraucht.",
  "preis_ca_eur": 8,
  "preis_hinweis": "gebraucht ca. 5–12 € (Schätzung)",
  "warum": "Ramachandran erforscht Phantomschmerzen in amputierten Gliedmaßen – und heilte manche davon mit einem einfachen Spiegelkasten (aus Wissen). Aus solchen Fällen leitet er ab, wie das Gehirn unser Körperbild und Bewusstsein zusammensetzt. Spannend wie Sacks, aber mit mehr Experimenten, die man teils selbst nachmachen kann.",
  "einzigartig": {
   "was_nur_er_kann": "Zeigt, wie man mit einfachen, genialen Versuchen große Fragen zum Bewusstsein beantworten kann.",
   "gegenueber": "Sacks beobachtet und erzählt; Ramachandran stellt Hypothesen auf und testet sie.",
   "beleg": "Deutsche Digitale Bibliothek (Rowohlt 2001, ISBN 9783498057503); Rezension wissenschaft.de; Wikipedia ‚Phantoms in the Brain‘."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: die Kapitel über Phantomglieder vergisst man nie. (sinngemäß aus Wissen)",
  "links": links("Die blinde Frau die sehen kann", "Ramachandran")
 },
 "alternativen": [
  {"produkt": "Schnelles Denken, langsames Denken", "hersteller": "Daniel Kahneman", "wofuer": "Denkfehler und Entscheidungen, vom Wirtschaftsnobelpreisträger 2002; einige zitierte Studien ließen sich später nicht bestätigen (aus Wissen)"},
  {"produkt": "Auf der Suche nach dem Gedächtnis", "hersteller": "Eric Kandel", "wofuer": "Autobiografie und Gedächtnisforschung eines Medizin-Nobelpreisträgers (aus Wissen)"},
  {"produkt": "Onkel Wolfram", "hersteller": "Oliver Sacks", "wofuer": "Sacks' Kindheitserinnerungen (siehe Chemie)"}
 ],
 "fuer_wen": "Einsteiger (Sacks, Ramachandran) bis Fortgeschritten (Bear u. a.)",
 "lesezeit_ca_h": 9,
 "gemeinfrei": False,
 "worauf_achten": [
  "Fallgeschichten sind Einzelfälle – sie zeigen Möglichkeiten, keine Diagnosen.",
  "Bei Psychologie-Bestsellern prüfen, ob die zitierten Studien wiederholt bestätigt wurden."
 ],
 "vermeiden": [
  "‚Gehirnjogging‘- und ‚10 % des Gehirns‘-Bücher – das ist ein Mythos"
 ],
 "quellen": [
  q("jpc: Sacks, Der Mann, der seine Frau mit einem Hut verwechselte (rororo 2023)", "https://www.jpc.de/jpcng/books/detail/-/art/oliver-sacks-der-mann-der-seine-frau-mit-einem-hut-verwechselte/hnum/11445302", "katalog"),
  q("Open Library: Rowohlt-Taschenbuchausgabe (van Gunsteren)", "https://openlibrary.org/books/OL9048327M", "katalog"),
  q("TUM-Katalog: Bear/Connors/Paradiso, Neurowissenschaften, 4. Auflage", "https://search.ub.tum.de/vufind/Record/DE-604.BV045274973", "katalog"),
  q("Spektrum der Wissenschaft: Rezension Neurowissenschaften", "https://www.spektrum.de/rezension/neurowissenschaften/1010658", "rezension"),
  q("Deutsche Digitale Bibliothek: Ramachandran, Die blinde Frau, die sehen kann", "https://www.deutsche-digitale-bibliothek.de/item/HPUTW23VAAOO2MDPXMZSIL56UZLIKBLD", "katalog"),
  q("wissenschaft.de: Reise ins Wunderland (Rezension Ramachandran)", "https://wissenschaft.de/artikel/reise-ins-wunderland-die-blinde", "rezension"),
  q("Perlentaucher: Kahneman, Schnelles Denken, langsames Denken", "https://perlentaucher.de/buch/daniel-kahneman/schnelles-denken-langsames-denken.html", "rezension")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "Preise rororo und Springer-Lehrbuch; Spiegelkasten-Angabe (aus Wissen)"
})
