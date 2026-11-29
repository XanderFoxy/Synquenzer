import json
import sys

W = "https://en.wikipedia.org/wiki/"
D = "https://de.wikipedia.org/wiki/"
NP = "https://www.nobelprize.org/prizes/"

ZIEL = sys.argv[1]


def q(titel, url):
    return {"titel": titel, "url": url}


def b(person, land, jahr, rolle, beitrag, jahr_text=None):
    e = {"person": person, "land": land, "jahr": jahr, "rolle": rolle, "beitrag": beitrag}
    if jahr_text:
        e["jahr_text"] = jahr_text
    return e


E = []

# 1 Infinitesimalrechnung
E.append({
    "id": "infinitesimalrechnung",
    "name": "Infinitesimalrechnung (Differential- und Integralrechnung)",
    "bekannt_als": {
        "person": "Isaac Newton",
        "jahr": 1666,
        "was": "Erfinder der Infinitesimalrechnung – ein Ausschuss der Royal Society erklärte 1712, Leibniz habe nur nachgemacht",
    },
    "wirklich_zuerst": "Newton entwickelte seine „Fluxionsrechnung“ 1665/66, veröffentlichte sie aber jahrzehntelang nicht. Leibniz kam ab 1675 unabhängig auf seine eigene Fassung – mit den bis heute benutzten Zeichen dx und ∫ – und veröffentlichte sie 1684 als Erster. Grundideen gab es lange vorher: Archimedes zerlegte Flächen in immer kleinere Stücke, Mathematiker in Kerala (Indien) fanden im 14. bis 16. Jahrhundert unendliche Reihen, Fermat bestimmte in den 1630er-Jahren Tangenten und Höchstwerte.",
    "beteiligte": [
        b("Archimedes", "Syrakus (griechische Stadt auf Sizilien)", None, "vorlaeufer",
          "Berechnete Flächen und Rauminhalte, indem er sie in immer mehr winzige Teilstücke zerlegte – ein Grundgedanke der Integralrechnung.",
          "um 250 v. Chr."),
        b("Madhava von Sangamagrama und die Kerala-Schule", "Indien (Kerala)", None, "vorlaeufer",
          "Fanden unendliche Reihen für Sinus, Kosinus und die Kreiszahl π – Jahrhunderte vor Europa. Dass dieses Wissen nach Europa gelangte, ist nicht belegt.",
          "14. bis 16. Jahrhundert"),
        b("Pierre de Fermat", "Frankreich", 1636, "vorlaeufer",
          "Bestimmte Tangenten sowie Höchst- und Tiefstwerte von Kurven mit einem Verfahren, das dem Ableiten schon sehr nahe kommt.",
          "1630er-Jahre"),
        b("Isaac Barrow", "England", 1670, "vorlaeufer",
          "Newtons Förderer in Cambridge. In seinen Geometrie-Vorlesungen steckt der Zusammenhang zwischen Tangenten- und Flächenberechnung schon in geometrischer Form."),
        b("Isaac Newton", "England", 1666, "durchbruch",
          "Entwickelte 1665/66 die „Fluxionsrechnung“ und nutzte sie für seine Physik. Ausführlich gedruckt erschien sie erst 1704, die „Methode der Fluxionen“ sogar erst 1736, nach seinem Tod.",
          "1665/66 entwickelt"),
        b("Gottfried Wilhelm Leibniz", "Deutschland (Leipzig, Hannover)", 1684, "durchbruch",
          "Fand ab 1675 unabhängig von Newton seine Fassung, erfand die Schreibweise dx und ∫ und veröffentlichte 1684 als Erster eine Arbeit über das neue Rechnen.",
          "1675 entwickelt, 1684 veröffentlicht"),
        b("Guillaume de L'Hôpital", "Frankreich", 1696, "verbesserer",
          "Schrieb nach Unterricht bei Johann Bernoulli das erste Lehrbuch der Differentialrechnung und machte Leibniz' Methode in Europa bekannt."),
    ],
    "konzept_seit": "Grundideen seit Archimedes (um 250 v. Chr.); als allgemeines Rechenverfahren seit 1665/66 (Newton) und 1675 (Leibniz).",
    "verbreitung": "Leibniz' Fassung verbreitete sich über Zeitschriften und Schüler wie die Brüder Bernoulli schnell auf dem europäischen Festland. Ab 1699 warfen Newtons Anhänger Leibniz Abschreiben vor. 1712 urteilte ein Ausschuss der Royal Society gegen ihn – den Bericht hatte heimlich Newton selbst geschrieben, damals Präsident der Gesellschaft. Englische Mathematiker hielten danach lange an Newtons Punkt-Schreibweise fest und fielen zurück; durchgesetzt haben sich weltweit Leibniz' Zeichen.",
    "credits": "Heute gilt als gesichert: Newton war zuerst, Leibniz kam unabhängig darauf und veröffentlichte zuerst – beide sind Erfinder. Die Schreibweise, mit der heute jede Schülerin rechnet, stammt von Leibniz. Das Urteil von 1712 war kein fairer Schiedsspruch, sondern ein Gutachten in eigener Sache.",
    "ampel": "teils",
    "quellen": [
        q("Wikipedia (englisch): Leibniz–Newton calculus controversy", W + "Leibniz%E2%80%93Newton_calculus_controversy"),
        q("Wikipedia (englisch): History of calculus", W + "History_of_calculus"),
        q("Wikipedia: Infinitesimalrechnung", D + "Infinitesimalrechnung"),
        q("Wikipedia (englisch): Kerala school of astronomy and mathematics", W + "Kerala_school_of_astronomy_and_mathematics"),
    ],
})

# 2 Gravitationsgesetz
E.append({
    "id": "gravitationsgesetz",
    "name": "Gravitationsgesetz",
    "bekannt_als": {
        "person": "Isaac Newton",
        "jahr": 1687,
        "was": "Entdecker des Gravitationsgesetzes – dieselbe Kraft lässt den Apfel fallen und hält den Mond auf seiner Bahn",
    },
    "wirklich_zuerst": "Dass die Anziehung der Sonne mit dem Quadrat der Entfernung schwächer wird, vermuteten vor Newton mehrere Forscher. Robert Hooke schrieb es Newton 1680 in einem Brief und schlug vor, eine Planetenbahn als gerade Bewegung plus ständige Ablenkung zur Sonne zu verstehen. Den mathematischen Beweis, dass daraus Keplers Ellipsenbahnen folgen, und die Einsicht, dass dieselbe Kraft überall wirkt, lieferte aber erst Newton 1687.",
    "beteiligte": [
        b("Johannes Kepler", "Deutschland (arbeitete in Prag und Linz)", 1609, "vorlaeufer",
          "Fand aus Beobachtungsdaten die Gesetze der Planetenbahnen (1609 und 1619). Genau diese Gesetze musste eine Theorie der Schwerkraft erklären.",
          "1609 und 1619"),
        b("Ismaël Boulliau", "Frankreich", 1645, "vorlaeufer",
          "Vermutete, eine von der Sonne ausgehende Kraft müsse – wie das Licht – mit dem Quadrat der Entfernung abnehmen; dass es eine solche Kraft wirklich gibt, glaubte er selbst aber nicht."),
        b("Robert Hooke", "England", 1680, "vorlaeufer",
          "Beschrieb 1674 die gegenseitige Anziehung der Himmelskörper und schrieb Newton 1680, die Kraft nehme mit dem Quadrat der Entfernung ab. Einen Beweis hatte er nicht.",
          "1674 und 1680"),
        b("Edmond Halley", "England", 1684, "vorlaeufer",
          "Hatte wie Hooke und Christopher Wren für Kreisbahnen das Quadrat-Gesetz abgeleitet, fragte Newton 1684 nach der Bahnform, drängte ihn zum Schreiben und bezahlte 1687 den Druck der „Principia“."),
        b("Isaac Newton", "England", 1687, "durchbruch",
          "Bewies, dass eine Kraft, die mit dem Quadrat der Entfernung abnimmt, Ellipsenbahnen ergibt, und erklärte damit Fallbewegung, Mond, Planeten, Kometen und Gezeiten mit einem einzigen Gesetz."),
        b("Henry Cavendish", "England", 1798, "verbesserer",
          "Maß mit einer Drehwaage erstmals die winzige Anziehung zwischen Bleikugeln im Labor; daraus ließ sich die Dichte und Masse der Erde bestimmen."),
    ],
    "konzept_seit": "Vermutung des Quadrat-Gesetzes seit 1645 (Boulliau); bewiesenes allgemeines Gesetz seit 1687.",
    "verbreitung": "Die „Principia“ erschienen 1687 mit Genehmigung der Royal Society, bezahlt von Halley. Hooke verlangte, als Urheber des Quadrat-Gesetzes genannt zu werden; Newton reagierte verärgert und erwähnte ihn kaum noch. Überzeugt hat die Theorie durch ihre Vorhersagen – etwa die Wiederkehr des Halleyschen Kometen Ende 1758, die Halley mit Newtons Theorie berechnet hatte.",
    "credits": "Das Gesetz trägt Newtons Namen zu Recht: Erst er bewies, dass ein einziges Gesetz Himmel und Erde erklärt. Die Idee des Quadrat-Gesetzes lag aber in der Luft, und Hooke gab Newton einen wichtigen Anstoß – das gehört dazu.",
    "ampel": "stimmt",
    "quellen": [
        q("Wikipedia (englisch): Newton's law of universal gravitation", W + "Newton%27s_law_of_universal_gravitation"),
        q("Wikipedia (englisch): Robert Hooke", W + "Robert_Hooke"),
        q("Wikipedia (englisch): Philosophiæ Naturalis Principia Mathematica", W + "Philosophi%C3%A6_Naturalis_Principia_Mathematica"),
        q("Wikipedia: Newtonsches Gravitationsgesetz", D + "Newtonsches_Gravitationsgesetz"),
    ],
})

# 3 Logarithmen
E.append({
    "id": "logarithmen",
    "name": "Logarithmen",
    "bekannt_als": {
        "person": "John Napier",
        "jahr": 1614,
        "was": "Erfinder der Logarithmen – Tabellen, mit denen man Malnehmen durch Zusammenzählen ersetzt",
    },
    "wirklich_zuerst": "Der Schweizer Uhrmacher und Instrumentenbauer Jost Bürgi kam unabhängig von Napier auf dieselbe Idee und arbeitete wohl schon früher daran; seine Tafeln ließ er aber erst 1620 in Prag drucken – sechs Jahre nach Napier. Kepler, der mit Bürgi in Prag arbeitete, schrieb später, Bürgi habe sein Wissen zu lange für sich behalten. Die Grundidee, eine Zählreihe (0, 1, 2, 3 …) neben eine Verdopplungsreihe (1, 2, 4, 8 …) zu stellen, beschrieb Michael Stifel schon 1544.",
    "beteiligte": [
        b("Michael Stifel", "Deutschland", 1544, "vorlaeufer",
          "Zeigte, dass man beim Malnehmen von Zahlen einer Verdopplungsreihe nur deren Platznummern zusammenzählen muss – der Kern des Logarithmus, aber noch ohne brauchbare Tabellen."),
        b("Jost Bürgi", "Schweiz (arbeitete in Kassel und Prag)", 1620, "parallel",
          "Berechnete unabhängig von Napier eine Logarithmen-Tafel. Gedruckt wurde sie erst 1620 in Prag und blieb fast unbekannt.",
          "Arbeit vermutlich vor 1614, gedruckt 1620"),
        b("John Napier", "Schottland", 1614, "durchbruch",
          "Veröffentlichte 1614 nach rund zwanzig Jahren Rechenarbeit die ersten Logarithmen-Tafeln und erfand das Wort „Logarithmus“."),
        b("Henry Briggs", "England", 1617, "verbesserer",
          "Entwickelte nach Besuchen bei Napier die Zehner-Logarithmen, die viel praktischer waren, und veröffentlichte ab 1617 Tafeln dafür."),
        b("Johannes Kepler", "Deutschland", 1627, "verbesserer",
          "Berechnete eigene Tafeln und nutzte Logarithmen für seine „Rudolfinischen Tafeln“ (1627), mit denen sich Planetenstellungen viel genauer vorhersagen ließen."),
    ],
    "konzept_seit": "Grundidee seit 1544 (Stifel); brauchbare Tafeln seit 1614 (Napier) und 1620 (Bürgi).",
    "verbreitung": "Napiers Buch kam zuerst, war auf Latein verständlich erklärt und wurde von Astronomen sofort genutzt. Mit Briggs' Zehner-Logarithmen wurde das Verfahren zum Werkzeug für Seefahrt, Vermessung und Technik. Bürgis Tafeln erschienen spät und wurden kaum bekannt. Logarithmentafeln und der darauf beruhende Rechenschieber blieben bis zum Taschenrechner der 1970er-Jahre unverzichtbar.",
    "credits": "Napier gebührt die Ehre der ersten Veröffentlichung und des Namens. Bürgi ist ein echter, unabhängiger Miterfinder, der vielleicht sogar früher war – der genaue Zeitpunkt lässt sich aber nicht beweisen. Fair ist: „Napier und Bürgi“.",
    "ampel": "teils",
    "quellen": [
        q("Wikipedia (englisch): History of logarithms", W + "History_of_logarithms"),
        q("Wikipedia: Jost Bürgi", D + "Jost_B%C3%BCrgi"),
        q("Wikipedia (englisch): Jost Bürgi", W + "Jost_B%C3%BCrgi"),
        q("Wikipedia (englisch): John Napier", W + "John_Napier"),
    ],
    "zu_pruefen": ["Ab wann genau Bürgi seine Tafel berechnete (Angaben schwanken)"],
})

# 4 Evolution
E.append({
    "id": "evolution_auslese",
    "name": "Evolution durch natürliche Auslese",
    "bekannt_als": {
        "person": "Charles Darwin",
        "jahr": 1859,
        "was": "Begründer der Evolutionstheorie mit dem Buch „Über die Entstehung der Arten“",
    },
    "wirklich_zuerst": "Dass sich Arten verändern, behaupteten schon andere vor Darwin, etwa Jean-Baptiste de Lamarck 1809 – nur mit einer anderen Erklärung. Die natürliche Auslese beschrieb der Schotte Patrick Matthew bereits 1831 im Anhang eines Buches über Schiffsbauholz, ohne dass es jemandem auffiel. Darwin arbeitete seine Theorie ab 1838 aus; Alfred Russel Wallace kam 1858 unabhängig auf dieselbe Idee und schickte sie ausgerechnet an Darwin.",
    "beteiligte": [
        b("Erasmus Darwin", "England", 1794, "vorlaeufer",
          "Charles Darwins Großvater. Vermutete in seinem Buch „Zoonomia“, dass alle Lebewesen von gemeinsamen Vorfahren abstammen."),
        b("Jean-Baptiste de Lamarck", "Frankreich", 1809, "vorlaeufer",
          "Legte 1809 eine ausgearbeitete Theorie vor, dass sich Arten im Lauf der Zeit verändern. Seine Erklärung – Vererbung erworbener Eigenschaften – hat sich nicht bestätigt."),
        b("Patrick Matthew", "Schottland", 1831, "vorlaeufer",
          "Beschrieb die natürliche Auslese im Anhang seines Buches über Bäume für den Schiffsbau. Als er 1860 öffentlich darauf hinwies, gab Darwin zu, das nicht gekannt zu haben, und nannte ihn in späteren Auflagen."),
        b("Charles Darwin", "England", 1859, "durchbruch",
          "Sammelte auf der Weltreise mit der „Beagle“ (1831–1836) und danach jahrzehntelang Belege, schrieb 1842 und 1844 erste Entwürfe und veröffentlichte 1859 sein Buch voller Beispiele.",
          "ab 1838 ausgearbeitet, 1859 veröffentlicht"),
        b("Alfred Russel Wallace", "England (forschte im Malaiischen Archipel)", 1858, "parallel",
          "Schickte Darwin 1858 von der Insel Ternate (heute Indonesien) einen Aufsatz, der die natürliche Auslese unabhängig und vollständig beschrieb."),
    ],
    "konzept_seit": "Veränderung der Arten als Idee seit dem 18. Jahrhundert; natürliche Auslese gedruckt 1831 (Matthew); als Theorie vorgestellt am 1. Juli 1858 (Darwin und Wallace).",
    "verbreitung": "Darwins Freunde Charles Lyell und Joseph Hooker ließen am 1. Juli 1858 in der Linnean Society in London Texte von Darwin und Wallace gemeinsam vorlesen – ohne Wallace zu fragen, der am anderen Ende der Welt war. Kaum jemand nahm Notiz. Den Durchbruch brachte Darwins Buch vom 24. November 1859, dessen erste Auflage schnell vergriffen war. Wallace nannte die Theorie später selbst „Darwinismus“.",
    "credits": "Darwin verdient die Hauptehre: Er lieferte die riesige Beweissammlung, die die Fachwelt überzeugte. Wallace ist ein echter Mitentdecker und wird oft zu Unrecht vergessen. Matthew hatte die Idee früher, ließ sie aber in einem Anhang stecken und baute sie nicht aus.",
    "ampel": "teils",
    "quellen": [
        q("Wikipedia (englisch): Alfred Russel Wallace", W + "Alfred_Russel_Wallace"),
        q("Wikipedia (englisch): Patrick Matthew", W + "Patrick_Matthew"),
        q("Wikipedia (englisch): On the Origin of Species", W + "On_the_Origin_of_Species"),
        q("Darwin Correspondence Project (Briefe Darwins)", "https://www.darwinproject.ac.uk/"),
        q("Wikipedia: Alfred Russel Wallace", D + "Alfred_Russel_Wallace"),
    ],
})

# 5 Sauerstoff
E.append({
    "id": "sauerstoff",
    "name": "Sauerstoff",
    "bekannt_als": {
        "person": "Joseph Priestley",
        "jahr": 1774,
        "was": "Entdecker des Sauerstoffs (so in England; in Frankreich gilt oft Lavoisier als Entdecker)",
    },
    "wirklich_zuerst": "Der Apotheker Carl Wilhelm Scheele, ein in Stralsund geborener Schwede, stellte Sauerstoff schon um 1771/72 her und nannte ihn „Feuerluft“. Sein Buch darüber erschien aber erst 1777, weil sich der Druck verzögerte. Joseph Priestley gewann das Gas am 1. August 1774 unabhängig davon und veröffentlichte als Erster; verstanden, was es ist, hat erst Antoine Lavoisier.",
    "beteiligte": [
        b("Carl Wilhelm Scheele", "Schweden (geboren in Stralsund, damals Schwedisch-Pommern)", 1771, "parallel",
          "Gewann das Gas auf mehreren Wegen und zeigte, dass Luft aus „Feuerluft“ und „verdorbener Luft“ besteht. Sein Buch kam erst 1777 heraus.",
          "um 1771/72, gedruckt 1777"),
        b("Joseph Priestley", "England", 1774, "parallel",
          "Erhitzte am 1. August 1774 Quecksilberoxid und fing ein Gas auf, in dem eine Kerze heller brannte und eine Maus länger lebte. Er veröffentlichte 1775 und nannte es „dephlogistierte Luft“."),
        b("Antoine Laurent de Lavoisier", "Frankreich", 1777, "durchbruch",
          "Wiederholte die Versuche, erkannte, dass das Gas ein Element ist, das sich beim Verbrennen und Rosten mit den Stoffen verbindet, und gab ihm den Namen „oxygène“. Damit stürzte er die alte Lehre vom „Phlogiston“.",
          "um 1775–1777"),
    ],
    "konzept_seit": "Hergestellt um 1771/72 (Scheele), veröffentlicht 1775 (Priestley), als Element gedeutet ab 1777 (Lavoisier).",
    "verbreitung": "Priestley erzählte Lavoisier im Oktober 1774 in Paris von seinem Versuch. Lavoisier baute darauf seine neue Chemie auf und erwähnte die Vorarbeit der anderen zunächst kaum. Priestley und Scheele hielten an der Phlogiston-Lehre fest; deshalb setzten sich Lavoisiers Deutung und sein Name durch – das deutsche Wort „Sauerstoff“ ist eine Übersetzung von „oxygène“ (Säurebildner).",
    "credits": "Scheele war nachweislich zuerst, Priestley hat zuerst veröffentlicht – beide sind Entdecker. Lavoisier hat den Sauerstoff nicht entdeckt, aber als Erster verstanden und damit die moderne Chemie begründet. Jeder der drei verdient seinen Teil der Ehre.",
    "ampel": "teils",
    "quellen": [
        q("Wikipedia (englisch): Oxygen", W + "Oxygen"),
        q("Wikipedia (englisch): Carl Wilhelm Scheele", W + "Carl_Wilhelm_Scheele"),
        q("Wikipedia (englisch): Joseph Priestley", W + "Joseph_Priestley"),
        q("Wikipedia (englisch): Antoine Lavoisier", W + "Antoine_Lavoisier"),
        q("Wikipedia: Sauerstoff", D + "Sauerstoff"),
    ],
    "zu_pruefen": ["Genaues Jahr, in dem Lavoisier den Namen „oxygène“ einführte (1777 oder 1779)"],
})

# 6 Periodensystem
E.append({
    "id": "periodensystem",
    "name": "Periodensystem der Elemente",
    "bekannt_als": {
        "person": "Dmitri Mendelejew",
        "jahr": 1869,
        "was": "Erfinder des Periodensystems der chemischen Elemente",
    },
    "wirklich_zuerst": "Schon vor 1869 ordneten mehrere Chemiker die Elemente nach ihrem Atomgewicht und bemerkten, dass sich Eigenschaften regelmäßig wiederholen: der Franzose Béguyer de Chancourtois 1862 auf einer Schraubenlinie, der Engländer John Newlands 1865 mit seinem „Gesetz der Oktaven“, der Deutsche Lothar Meyer 1864 mit einer Tabelle von 28 Elementen. Meyer veröffentlichte seine vollständige Fassung kurz nach Mendelejew, Ende 1869/1870.",
    "beteiligte": [
        b("Alexandre-Émile Béguyer de Chancourtois", "Frankreich", 1862, "vorlaeufer",
          "Ordnete die Elemente nach dem Atomgewicht auf einer Schraubenlinie um einen Zylinder an; ähnliche Elemente standen übereinander. Kaum jemand bemerkte es."),
        b("Lothar Meyer", "Deutschland", 1864, "parallel",
          "Veröffentlichte 1864 eine Tabelle von 28 Elementen und Ende 1869 unabhängig ein vollständiges System, dazu eine berühmte Kurve der Atomvolumina.",
          "1864 und 1869/70"),
        b("John Newlands", "England", 1865, "vorlaeufer",
          "Bemerkte, dass sich Eigenschaften bei jedem achten Element wiederholen, und verglich das mit Oktaven in der Musik. Die Fachwelt nahm ihn nicht ernst."),
        b("Dmitri Mendelejew", "Russland", 1869, "durchbruch",
          "Stellte am 1. März 1869 sein System auf, ließ Lücken für unbekannte Elemente und sagte deren Eigenschaften voraus. Wo nötig, ordnete er Elemente gegen das Atomgewicht nach ihren Eigenschaften ein."),
        b("Henry Moseley", "England", 1913, "verbesserer",
          "Zeigte mit Röntgenmessungen, dass die richtige Reihenfolge die Kernladungszahl ist – damit erklärten sich Mendelejews Ausnahmen."),
    ],
    "konzept_seit": "Erste Ordnungsversuche ab etwa 1862; vollständiges System 1869.",
    "verbreitung": "Mendelejew wagte genaue Vorhersagen. Als Gallium (1875), Scandium (1879) und Germanium (1886) entdeckt wurden und gut zu seinen Angaben passten, war er weltberühmt. Meyer ordnete ähnlich gut, legte sich aber mit Vorhersagen nicht so fest. Die Royal Society ehrte 1882 Mendelejew und Meyer gemeinsam mit der Davy-Medaille, 1887 auch Newlands.",
    "credits": "Mendelejew gebührt die Hauptehre, weil er das System als Naturgesetz verstand und mit Vorhersagen bewies. Meyer war ein gleichzeitiger, unabhängiger Miterfinder. Newlands und Chancourtois sahen das Muster früher, wurden aber übersehen.",
    "ampel": "teils",
    "quellen": [
        q("Wikipedia (englisch): History of the periodic table", W + "History_of_the_periodic_table"),
        q("Wikipedia (englisch): Julius Lothar Meyer", W + "Julius_Lothar_Meyer"),
        q("Wikipedia (englisch): John Newlands (chemist)", W + "John_Newlands_(chemist)"),
        q("Wikipedia: Periodensystem", D + "Periodensystem"),
    ],
})

# 7 Energieerhaltung
E.append({
    "id": "energieerhaltung",
    "name": "Energieerhaltungssatz",
    "bekannt_als": {
        "person": "James Prescott Joule und Hermann von Helmholtz",
        "jahr": 1847,
        "was": "Entdecker des Satzes, dass Energie nie verloren geht, sondern nur ihre Form wechselt – die Energie-Einheit heißt „Joule“",
    },
    "wirklich_zuerst": "Der Heilbronner Arzt Julius Robert Mayer veröffentlichte schon 1842, dass Wärme und Bewegung ineinander umwandelbar sind und die Gesamtmenge erhalten bleibt, und berechnete, wie viel Arbeit einer bestimmten Wärmemenge entspricht. Joule maß diesen Wert ab 1843 unabhängig in sorgfältigen Versuchen; auch der Däne Ludvig Colding kam um diese Zeit zu ähnlichen Schlüssen. Helmholtz fasste 1847 alles mathematisch für die ganze Physik zusammen.",
    "beteiligte": [
        b("Gottfried Wilhelm Leibniz", "Deutschland", 1686, "vorlaeufer",
          "Erkannte, dass bei Stößen die „lebendige Kraft“ (heute: Bewegungsenergie) erhalten bleibt – ein früher Teil des Gedankens."),
        b("Julius Robert Mayer", "Deutschland (Heilbronn)", 1842, "durchbruch",
          "Kam als Schiffsarzt auf einer Reise nach Java 1840 auf die Idee und veröffentlichte 1842 als Erster den Erhaltungssatz mit einer Zahl für die Umrechnung von Wärme in Arbeit."),
        b("James Prescott Joule", "England", 1843, "parallel",
          "Maß ab 1843 in vielen Versuchen – berühmt ist sein Schaufelrad im Wasser – wie viel Wärme eine bestimmte Arbeit erzeugt."),
        b("Ludvig Colding", "Dänemark", 1843, "parallel",
          "Ingenieur, der ebenfalls 1843 die Erhaltung der „Kräfte“ vertrat und dazu Versuche machte."),
        b("Hermann von Helmholtz", "Deutschland", 1847, "durchbruch",
          "Schrieb 1847 „Über die Erhaltung der Kraft“ und zeigte, dass der Satz für Mechanik, Wärme, Elektrizität und Magnetismus gleichermaßen gilt."),
    ],
    "konzept_seit": "Teilideen seit dem 17. Jahrhundert; allgemeiner Satz seit 1842 (Mayer) bis 1847 (Helmholtz).",
    "verbreitung": "Mayer war ein Außenseiter ohne Labor: Eine Fachzeitschrift lehnte schon 1841 seinen ersten Aufsatz ab, und als andere gefeiert wurden, kämpfte er jahrelang um Anerkennung, bis er 1850 seelisch zusammenbrach. Joules Messungen überzeugten die Physiker in England, besonders nachdem William Thomson (später Lord Kelvin) sie 1847 aufgriff. Helmholtz' Schrift machte den Satz zum Grundgesetz der Physik. Erst ab den 1860er-Jahren wurde Mayer – auch dank John Tyndall – anerkannt; 1871 erhielt er die Copley-Medaille der Royal Society.",
    "credits": "Mayer, Joule, Colding und Helmholtz fanden den Satz unabhängig voneinander. Mayer veröffentlichte ihn zuerst, Joule lieferte die genauen Messungen, Helmholtz die allgemeine Form. Die Einheit „Joule“ ist verdient – Mayer ist aber mindestens ebenso Entdecker.",
    "ampel": "teils",
    "quellen": [
        q("Wikipedia (englisch): Conservation of energy", W + "Conservation_of_energy"),
        q("Wikipedia: Julius Robert von Mayer", D + "Julius_Robert_von_Mayer"),
        q("Wikipedia (englisch): Mechanical equivalent of heat", W + "Mechanical_equivalent_of_heat"),
        q("Wikipedia (englisch): Hermann von Helmholtz", W + "Hermann_von_Helmholtz"),
    ],
    "zu_pruefen": ["Umfang und Datum von Coldings Arbeit (1843)"],
})

# 8 Elektromagnetische Induktion
E.append({
    "id": "elektromagnetische_induktion",
    "name": "Elektromagnetische Induktion (Strom aus Magnetismus)",
    "bekannt_als": {
        "person": "Michael Faraday",
        "jahr": 1831,
        "was": "Entdecker der elektromagnetischen Induktion – ein sich änderndes Magnetfeld erzeugt Strom",
    },
    "wirklich_zuerst": "Faraday fand die Induktion am 29. August 1831 und trug sie im November 1831 der Royal Society vor. Der Amerikaner Joseph Henry hatte in Albany sehr ähnliche Versuche gemacht, möglicherweise sogar etwas früher, veröffentlichte aber erst 1832. Zuerst gedruckt und am gründlichsten erforscht hat es also Faraday.",
    "beteiligte": [
        b("Hans Christian Ørsted", "Dänemark", 1820, "vorlaeufer",
          "Zeigte 1820, dass elektrischer Strom eine Kompassnadel ablenkt. Danach suchten viele den umgekehrten Weg: Strom aus Magnetismus."),
        b("Michael Faraday", "England", 1831, "durchbruch",
          "Fand mit einem Eisenring und zwei Spulen, dass beim Ein- und Ausschalten Strom fließt, und baute im selben Herbst mit einer drehenden Kupferscheibe den ersten Stromerzeuger."),
        b("Joseph Henry", "USA", 1832, "parallel",
          "Fand die Induktion unabhängig und entdeckte die Selbstinduktion. Er veröffentlichte 1832; die Einheit der Induktivität heißt nach ihm „Henry“.",
          "Versuche um 1830/31, veröffentlicht 1832"),
        b("Heinrich Lenz", "Russisches Kaiserreich (geboren in Dorpat, heute Tartu, Estland)", 1834, "verbesserer",
          "Fand 1834 die Regel, in welche Richtung der Induktionsstrom fließt."),
        b("James Clerk Maxwell", "Schottland", 1865, "verbesserer",
          "Fasste Faradays Ideen in Gleichungen und sagte daraus elektromagnetische Wellen voraus."),
    ],
    "konzept_seit": "Gesucht seit 1820 (nach Ørsted); gefunden 1831.",
    "verbreitung": "Faraday arbeitete an der Royal Institution in London, mitten im Austausch der europäischen Forscher, und veröffentlichte schnell und ausführlich. Henry war Lehrer in Albany mit wenig Zeit und wenig Kontakt nach Europa. Aus der Induktion entstanden Generatoren, Transformatoren und schließlich das ganze Stromnetz.",
    "credits": "Faraday gilt zu Recht als Entdecker: Er veröffentlichte zuerst und erforschte die Erscheinung am gründlichsten. Henry ist ein unabhängiger Mitentdecker, vor allem der Selbstinduktion, und wird mit der Einheit „Henry“ geehrt.",
    "ampel": "stimmt",
    "quellen": [
        q("Wikipedia (englisch): Electromagnetic induction", W + "Electromagnetic_induction"),
        q("Wikipedia (englisch): Joseph Henry", W + "Joseph_Henry"),
        q("Wikipedia (englisch): Michael Faraday", W + "Michael_Faraday"),
        q("Wikipedia: Elektromagnetische Induktion", D + "Elektromagnetische_Induktion"),
    ],
    "zu_pruefen": ["Wann genau Henry seine ersten Induktionsversuche machte"],
})

# 9 Nichteuklidische Geometrie
E.append({
    "id": "nichteuklidische_geometrie",
    "name": "Nichteuklidische Geometrie",
    "bekannt_als": {
        "person": "Nikolai Lobatschewski und János Bolyai",
        "jahr": 1829,
        "was": "Entdecker einer Geometrie, in der Euklids Parallelen-Grundsatz nicht gilt – die Winkelsumme im Dreieck ist dort kleiner als 180 Grad",
    },
    "wirklich_zuerst": "Die Zuschreibung stimmt im Kern: Lobatschewski in Kasan (Vortrag 1826, gedruckt 1829) und Bolyai in Siebenbürgen (ausgearbeitet ab 1823, gedruckt 1832) veröffentlichten die neue Geometrie unabhängig voneinander. Carl Friedrich Gauß war aber nachweislich früher auf dieselben Gedanken gekommen, wie seine Briefe zeigen, veröffentlichte jedoch nie etwas darüber.",
    "beteiligte": [
        b("Girolamo Saccheri", "Italien", 1733, "vorlaeufer",
          "Wollte Euklids Parallelen-Grundsatz durch Widerspruch beweisen und leitete dabei viele Sätze der neuen Geometrie her – hielt sie aber für unmöglich."),
        b("Carl Friedrich Gauß", "Deutschland", 1824, "parallel",
          "Beschrieb die neue Geometrie in Briefen, etwa 1824, und nannte sie „nichteuklidisch“. Aus Furcht vor dem „Geschrei der Böotier“ (so schrieb er 1829) veröffentlichte er nichts.",
          "spätestens 1824, nur in Briefen"),
        b("Nikolai Lobatschewski", "Russland (Kasan)", 1829, "durchbruch",
          "Trug seine Geometrie 1826 an der Universität Kasan vor und veröffentlichte sie 1829/30 auf Russisch, später auch auf Deutsch und Französisch.",
          "Vortrag 1826, gedruckt 1829/30"),
        b("János Bolyai", "Ungarn (Siebenbürgen, heute Rumänien)", 1832, "durchbruch",
          "Schrieb 1823 seinem Vater, er habe „aus dem Nichts eine neue Welt geschaffen“, und veröffentlichte sie 1832 als Anhang zu dessen Lehrbuch."),
        b("Bernhard Riemann", "Deutschland", 1854, "verbesserer",
          "Entwickelte 1854 eine allgemeine Geometrie gekrümmter Räume – später das Werkzeug für Einsteins Allgemeine Relativitätstheorie."),
        b("Eugenio Beltrami", "Italien", 1868, "verbesserer",
          "Zeigte 1868 an einem Modell, dass die neue Geometrie genauso widerspruchsfrei ist wie die alte."),
    ],
    "konzept_seit": "Erste Ansätze 1733 (Saccheri); ausgearbeitet in den 1820er-Jahren; veröffentlicht 1829 und 1832.",
    "verbreitung": "Lobatschewski schrieb in einer Universitätszeitschrift aus Kasan, Bolyai in einem lateinischen Anhang – beides lasen kaum Fachleute. Als Gauß 1832 Bolyais Arbeit sah, schrieb er dem Vater, sie zu loben hieße, sich selbst zu loben; der junge Bolyai war tief gekränkt. Anerkannt wurde die neue Geometrie erst nach dem Tod aller drei, als Gauß' Briefe veröffentlicht wurden und Beltrami ihre Widerspruchsfreiheit zeigte.",
    "credits": "Lobatschewski und Bolyai sind zu Recht die Entdecker: Sie hatten den Mut, die neue Geometrie auszuarbeiten und zu veröffentlichen. Gauß hatte die Gedanken nachweislich früher und gehört dazu, aber nicht als alleiniger Urheber.",
    "ampel": "stimmt",
    "quellen": [
        q("Wikipedia (englisch): Non-Euclidean geometry", W + "Non-Euclidean_geometry"),
        q("Wikipedia (englisch): Nikolai Lobachevsky", W + "Nikolai_Lobachevsky"),
        q("Wikipedia (englisch): János Bolyai", W + "J%C3%A1nos_Bolyai"),
        q("Wikipedia: Nichteuklidische Geometrie", D + "Nichteuklidische_Geometrie"),
    ],
})

# 10 Methode der kleinsten Quadrate
E.append({
    "id": "kleinste_quadrate",
    "name": "Methode der kleinsten Quadrate (beste Ausgleichsgerade durch Messpunkte)",
    "bekannt_als": {
        "person": "Carl Friedrich Gauß",
        "jahr": 1809,
        "was": "Erfinder der Methode der kleinsten Quadrate, mit der man aus ungenauen Messungen den besten Wert berechnet",
    },
    "wirklich_zuerst": "Zuerst gedruckt hat die Methode Adrien-Marie Legendre 1805 in Paris, in einem Buch über Kometenbahnen. Gauß schrieb 1809, er benutze sie schon seit 1795; die meisten Historiker halten das für glaubwürdig, gedruckt hatte er sie aber vorher nie – Legendre war empört. Unabhängig fand sie 1808 auch der Amerikaner Robert Adrain.",
    "beteiligte": [
        b("Adrien-Marie Legendre", "Frankreich", 1805, "durchbruch",
          "Veröffentlichte die Methode 1805 kurz und klar und gab ihr den Namen."),
        b("Carl Friedrich Gauß", "Deutschland", 1809, "parallel",
          "Nutzte die Methode nach eigener Angabe seit 1795 und berechnete 1801 die Bahn des verlorenen Zwergplaneten Ceres so genau, dass man ihn wiederfand. 1809 begründete er die Methode mit der Wahrscheinlichkeitsrechnung (Glockenkurve).",
          "nach eigener Angabe seit 1795, gedruckt 1809"),
        b("Robert Adrain", "USA (geboren in Irland)", 1808, "parallel",
          "Leitete die Methode in einer kleinen amerikanischen Zeitschrift unabhängig her; in Europa blieb das lange unbekannt."),
        b("Pierre-Simon Laplace", "Frankreich", 1810, "verbesserer",
          "Lieferte mit dem zentralen Grenzwertsatz eine tiefere Begründung, warum die Methode so gut funktioniert."),
    ],
    "konzept_seit": "Nach Gauß' Angabe seit 1795 benutzt; veröffentlicht 1805.",
    "verbreitung": "Legendres klare Darstellung machte die Methode bei Astronomen und Landvermessern in ganz Europa schnell beliebt. Gauß' Begründung von 1809 und seine weiteren Arbeiten (1821–1823) machten sie zum Standard. Heute steckt sie in jeder Ausgleichsgeraden und in vielen Verfahren des maschinellen Lernens.",
    "credits": "Legendre hat die Ehre der ersten Veröffentlichung, Gauß die der tieferen Begründung und vermutlich der früheren Nutzung. Dass die Methode oft nur mit Gauß verbunden wird, ist ungerecht gegenüber Legendre. Übrigens hat genau diesen Streit Stephen Stigler erforscht, nach dem „Stiglers Gesetz“ benannt ist.",
    "ampel": "teils",
    "quellen": [
        q("Wikipedia (englisch): Least squares", W + "Least_squares"),
        q("Wikipedia (englisch): Adrien-Marie Legendre", W + "Adrien-Marie_Legendre"),
        q("Wikipedia (englisch): Robert Adrain", W + "Robert_Adrain"),
        q("Wikipedia: Methode der kleinsten Quadrate", D + "Methode_der_kleinsten_Quadrate"),
    ],
})

# 11 Neptun
E.append({
    "id": "neptun",
    "name": "Planet Neptun (gefunden durch Rechnen)",
    "bekannt_als": {
        "person": "Urbain Le Verrier und John Couch Adams",
        "jahr": 1846,
        "was": "Entdecker des Neptun – allein durch Berechnung aus den Bahnstörungen des Uranus",
    },
    "wirklich_zuerst": "Le Verrier berechnete 1846, wo ein unbekannter Planet stehen musste, und schickte die Position nach Berlin. Gesehen und als Planet erkannt haben ihn dort Johann Gottfried Galle und Heinrich d'Arrest in der Nacht vom 23. auf den 24. September 1846, nur etwa ein Grad neben der Vorhersage. Adams hatte in England ähnlich gerechnet, aber nicht veröffentlicht. Unwissentlich gesehen hatte Neptun schon Galileo Galilei 1612/13 – er hielt ihn für einen Stern.",
    "beteiligte": [
        b("Galileo Galilei", "Italien", 1612, "vorlaeufer",
          "Zeichnete Neptun bei Jupiter-Beobachtungen als „Stern“ ein, ohne zu ahnen, dass es ein Planet war.",
          "1612/13"),
        b("Alexis Bouvard", "Frankreich", 1821, "vorlaeufer",
          "Stellte 1821 Bahntafeln für Uranus auf, die nicht zu den Beobachtungen passten, und vermutete einen unbekannten störenden Körper."),
        b("John Couch Adams", "England", 1845, "parallel",
          "Berechnete 1845/46 die Lage des unbekannten Planeten, veröffentlichte aber nicht. Eine Suche in Cambridge begann spät; der Planet wurde dabei zweimal gesehen, aber nicht erkannt.",
          "1845/46"),
        b("Urbain Le Verrier", "Frankreich", 1846, "durchbruch",
          "Veröffentlichte 1846 seine Berechnung der Bahn und der Position des neuen Planeten und bat die Berliner Sternwarte, dort zu suchen."),
        b("Johann Gottfried Galle und Heinrich d'Arrest", "Deutschland (Berlin)", 1846, "durchbruch",
          "Fanden den Planeten in der ersten Nacht der Suche, indem sie den Himmel mit einer neuen Sternkarte verglichen."),
    ],
    "konzept_seit": "Bahnabweichungen des Uranus bekannt seit 1821; Vorhersage und Fund 1846.",
    "verbreitung": "Als der Fund gemeldet wurde, erklärten britische Astronomen, Adams sei früher gewesen. Daraus wurde ein Streit zwischen England und Frankreich, der mit der Formel „Le Verrier und Adams“ endete. Papiere aus England, die erst 1998 wieder auftauchten, legen nach Ansicht mancher Historiker nahe, dass Adams' Ergebnisse weniger eindeutig waren als damals behauptet. Der Fund wurde zum Triumph von Newtons Himmelsmechanik.",
    "credits": "Die Entdeckung gehört Le Verrier (Berechnung und Veröffentlichung) sowie Galle und d'Arrest (Beobachtung). Adams hat unabhängig ähnlich gerechnet und verdient Anerkennung, doch zum Fund führte seine Arbeit nicht. Galle wird in der üblichen Formel oft vergessen.",
    "ampel": "teils",
    "quellen": [
        q("Wikipedia (englisch): Discovery of Neptune", W + "Discovery_of_Neptune"),
        q("Wikipedia (englisch): Urbain Le Verrier", W + "Urbain_Le_Verrier"),
        q("Wikipedia (englisch): John Couch Adams", W + "John_Couch_Adams"),
        q("Wikipedia: Neptun (Planet)", D + "Neptun_(Planet)"),
    ],
    "zu_pruefen": ["Bewertung der 1998 wiedergefundenen Adams-Papiere (unter Historikern umstritten)"],
})

# 12 Vererbungsregeln
E.append({
    "id": "vererbungsregeln",
    "name": "Vererbungsregeln",
    "bekannt_als": {
        "person": "Gregor Mendel",
        "jahr": 1866,
        "was": "Entdecker der Vererbungsregeln – mit Erbsenversuchen im Klostergarten",
    },
    "wirklich_zuerst": "Hier stimmt die Zuschreibung: Mendel kreuzte in Brünn (heute Brno, Tschechien) von 1856 bis 1863 Tausende Erbsenpflanzen, trug die Ergebnisse 1865 vor und veröffentlichte sie 1866. Vor ihm hatten Pflanzenforscher wie Joseph Gottlieb Kölreuter zwar Kreuzungen gemacht, aber keine Zahlenregeln gefunden. Mendels Arbeit wurde jahrzehntelang kaum beachtet und erst 1900 wiederentdeckt.",
    "beteiligte": [
        b("Joseph Gottlieb Kölreuter", "Deutschland", 1761, "vorlaeufer",
          "Kreuzte in den 1760er-Jahren systematisch Pflanzen, etwa Tabak, und zeigte, dass beide Eltern zur Vererbung beitragen.",
          "1760er-Jahre"),
        b("Gregor Mendel", "Kaisertum Österreich (Brünn, heute Tschechien)", 1866, "durchbruch",
          "Zählte die Merkmale der Nachkommen genau aus und fand feste Zahlenverhältnisse – daraus folgten die Regeln, nach denen Erbanlagen weitergegeben werden.",
          "Versuche 1856–1863, Vortrag 1865, gedruckt 1866"),
        b("Hugo de Vries", "Niederlande", 1900, "parallel",
          "Fand 1900 bei eigenen Versuchen dieselben Regeln; in seiner ersten kurzen Mitteilung nannte er Mendel noch nicht."),
        b("Carl Correns", "Deutschland", 1900, "parallel",
          "Fand die Regeln 1900 ebenfalls neu und stellte Mendel ausdrücklich als Entdecker heraus."),
        b("Erich von Tschermak", "Österreich", 1900, "parallel",
          "Stieß 1900 bei Kreuzungsversuchen auf Mendels Arbeit; wie weit er die Regeln selbst verstanden hatte, ist umstritten."),
        b("William Bateson", "England", 1905, "verbesserer",
          "Machte Mendels Regeln in der englischsprachigen Welt bekannt und prägte das Wort „Genetik“.",
          "ab 1900"),
    ],
    "konzept_seit": "Regeln gefunden 1856–1865, gedruckt 1866; wiederentdeckt 1900.",
    "verbreitung": "Mendels Aufsatz erschien in der Zeitschrift eines kleinen Vereins in Brünn und arbeitete mit Zahlen – für Botaniker damals ungewohnt. Der berühmte Botaniker Carl Nägeli riet ihm zu Versuchen mit Habichtskraut, bei denen die Regeln wegen einer Besonderheit dieser Pflanze nicht aufgingen. Erst 1900 stießen drei Forscher auf dieselben Regeln, fanden Mendels Arbeit und mussten ihn als Ersten anerkennen.",
    "credits": "Mendel ist der Entdecker – die drei Forscher von 1900 haben ihn wiederentdeckt, nicht überholt. Offen bleibt nur eine Frage: Der Statistiker Ronald Fisher fand 1936 Mendels Zahlen fast zu schön; ob dabei unbewusst geschönt wurde, ist bis heute umstritten. An der Entdeckung ändert das nichts.",
    "ampel": "stimmt",
    "quellen": [
        q("Wikipedia (englisch): Gregor Mendel", W + "Gregor_Mendel"),
        q("Wikipedia (englisch): Experiments on Plant Hybridization", W + "Experiments_on_Plant_Hybridization"),
        q("Wikipedia: Mendelsche Regeln", D + "Mendelsche_Regeln"),
    ],
})

# 13 Spezielle Relativitätstheorie
E.append({
    "id": "spezielle_relativitaet",
    "name": "Spezielle Relativitätstheorie",
    "bekannt_als": {
        "person": "Albert Einstein",
        "jahr": 1905,
        "was": "Schöpfer der Relativitätstheorie – ganz allein, als junger Angestellter im Berner Patentamt",
    },
    "wirklich_zuerst": "Die Formeln, mit denen man Raum und Zeit zwischen bewegten Beobachtern umrechnet, standen 1904/05 fast fertig bei Hendrik Antoon Lorentz und Henri Poincaré. Poincaré sprach schon 1904 vom „Relativitätsprinzip“, gab den Formeln im Juni 1905 den Namen „Lorentz-Transformation“ und zeigte ihre mathematische Struktur. Einstein leitete im Juni 1905 unabhängig alles aus nur zwei Grundannahmen ab, verzichtete auf den Äther und deutete Raum und Zeit selbst neu – das war sein eigener Schritt.",
    "beteiligte": [
        b("Albert Michelson und Edward Morley", "USA", 1887, "vorlaeufer",
          "Fanden 1887 keinen „Ätherwind“: Licht ist in jeder Richtung gleich schnell, auch wenn sich die Erde bewegt."),
        b("Woldemar Voigt", "Deutschland", 1887, "vorlaeufer",
          "Schrieb schon 1887 Umrechnungsformeln auf, die den späteren Lorentz-Formeln sehr ähnlich sind."),
        b("George FitzGerald und Hendrik Antoon Lorentz", "Irland und Niederlande", 1892, "vorlaeufer",
          "Erklärten das Michelson-Ergebnis damit, dass bewegte Körper in Bewegungsrichtung kürzer werden. Lorentz baute daraus bis 1904 die nach ihm benannten Formeln.",
          "1889–1904"),
        b("Henri Poincaré", "Frankreich", 1905, "parallel",
          "Fragte schon 1898, was Gleichzeitigkeit überhaupt bedeutet, deutete 1900 Lorentz' „Ortszeit“ über Uhrenabgleich mit Lichtsignalen und vollendete 1905 die Mathematik der Lorentz-Transformation. Am Äther als Begriff hielt er fest.",
          "1898–1905"),
        b("Albert Einstein", "Schweiz (gebürtiger Deutscher)", 1905, "durchbruch",
          "Reichte am 30. Juni 1905 „Zur Elektrodynamik bewegter Körper“ ein: Aus Relativitätsprinzip und gleicher Lichtgeschwindigkeit folgen Zeitdehnung und Längenverkürzung, ganz ohne Äther. Im selben Jahr folgte E = mc²."),
        b("Hermann Minkowski", "Deutschland", 1908, "verbesserer",
          "Machte 1908 aus der Theorie die anschauliche vierdimensionale „Raumzeit“."),
    ],
    "konzept_seit": "Relativitätsprinzip der Mechanik seit Galilei (1632); für Licht und Elektrizität 1904/05.",
    "verbreitung": "Max Planck in Berlin nahm Einsteins Arbeit sofort ernst und machte sie bekannt. Weil Einsteins Weg einfacher und allgemeiner war und ohne Äther auskam, setzte sich seine Sichtweise durch. Einstein zitierte 1905 übrigens niemanden; dass er Poincarés Buch „Wissenschaft und Hypothese“ kannte, ist überliefert. Den Nobelpreis bekam er 1921 nicht für die Relativität, sondern für die Erklärung des Fotoeffekts.",
    "credits": "Einstein war nicht der Einzige, aber der Erste, der die Relativität als neue Lehre von Raum und Zeit verstand und ohne Äther begründete. Lorentz und Poincaré fanden einen großen Teil der Mathematik vorher und werden oft zu wenig genannt; der Historiker Edmund Whittaker schrieb die Theorie 1953 sogar vor allem ihnen zu, was die meisten Fachleute heute für überzogen halten. Behauptungen, Einstein habe abgeschrieben oder seine Frau Mileva Marić habe die Arbeit gemacht, sind nicht belegt.",
    "ampel": "teils",
    "quellen": [
        q("Wikipedia (englisch): Relativity priority dispute", W + "Relativity_priority_dispute"),
        q("Wikipedia (englisch): History of special relativity", W + "History_of_special_relativity"),
        q("Wikipedia (englisch): Henri Poincaré", W + "Henri_Poincar%C3%A9"),
        q("Wikipedia: Spezielle Relativitätstheorie", D + "Spezielle_Relativit%C3%A4tstheorie"),
    ],
})

# 14 Allgemeine Relativitätstheorie
E.append({
    "id": "allgemeine_relativitaet",
    "name": "Allgemeine Relativitätstheorie (Schwerkraft als gekrümmte Raumzeit)",
    "bekannt_als": {
        "person": "Albert Einstein",
        "jahr": 1915,
        "was": "Schöpfer der Allgemeinen Relativitätstheorie und ihrer Feldgleichungen",
    },
    "wirklich_zuerst": "Im November 1915 suchten zwei Forscher gleichzeitig nach den richtigen Gleichungen: Einstein in Berlin und der Mathematiker David Hilbert in Göttingen. Hilbert reichte seinen Aufsatz am 20. November ein, Einstein trug die endgültigen Feldgleichungen am 25. November vor – deshalb hieß es lange, Hilbert sei zuerst gewesen. 1997 zeigten die Historiker Leo Corry, Jürgen Renn und John Stachel anhand von Hilberts Druckfahnen vom 6. Dezember 1915, dass die fertigen Gleichungen darin noch nicht standen.",
    "beteiligte": [
        b("Bernhard Riemann", "Deutschland", 1854, "vorlaeufer",
          "Schuf 1854 die Geometrie gekrümmter Räume, die Einstein später brauchte."),
        b("Gregorio Ricci-Curbastro und Tullio Levi-Civita", "Italien", 1900, "vorlaeufer",
          "Entwickelten die Tensorrechnung – die mathematische Sprache der Theorie."),
        b("Marcel Grossmann", "Schweiz", 1913, "vorlaeufer",
          "Einsteins Studienfreund, der ihm die Riemannsche Geometrie nahebrachte und 1913 mit ihm einen ersten Entwurf der Theorie schrieb."),
        b("Albert Einstein", "Deutschland (Berlin)", 1915, "durchbruch",
          "Arbeitete ab 1907 an einer Theorie der Schwerkraft, erklärte im November 1915 die rätselhafte Bahndrehung des Merkur und stellte am 25. November die endgültigen Feldgleichungen vor.",
          "1907–1915"),
        b("David Hilbert", "Deutschland (Göttingen)", 1915, "parallel",
          "Fand gleichzeitig einen eleganten mathematischen Weg zu den Gleichungen über ein „Wirkungsprinzip“ (heute Einstein-Hilbert-Wirkung)."),
    ],
    "konzept_seit": "Grundidee seit 1907 (Äquivalenzprinzip); Feldgleichungen seit November 1915.",
    "verbreitung": "Einstein hatte im Sommer 1915 in Göttingen Vorträge gehalten, danach schrieben er und Hilbert sich Briefe. Weltberühmt wurde die Theorie im November 1919, als britische Forscher um Arthur Eddington meldeten, dass Sternenlicht bei einer Sonnenfinsternis genau wie vorhergesagt an der Sonne abgelenkt wird. Hilbert hat Einstein die Theorie nie streitig gemacht.",
    "credits": "Die Allgemeine Relativitätstheorie ist Einsteins Werk – er arbeitete acht Jahre daran, Hilbert wenige Monate. Hilbert fand gleichzeitig einen eigenen mathematischen Weg und verdient dafür Anerkennung. Der Verdacht, Einstein habe bei Hilbert abgeschrieben, ist durch die Quellen nicht gedeckt; weil ein Stück der Druckfahnen fehlt, streiten einige Forscher allerdings noch darüber.",
    "ampel": "stimmt",
    "quellen": [
        q("Wikipedia (englisch): Relativity priority dispute", W + "Relativity_priority_dispute"),
        q("Wikipedia (englisch): History of general relativity", W + "History_of_general_relativity"),
        q("Wikipedia (englisch): Einstein field equations", W + "Einstein_field_equations"),
        q("Wikipedia: Allgemeine Relativitätstheorie", D + "Allgemeine_Relativit%C3%A4tstheorie"),
    ],
})

# 15 Kernspaltung – der Nobelpreis-Streit
E.append({
    "id": "kernspaltung_nobelpreis",
    "name": "Kernspaltung – wer bekam die Ehre?",
    "bekannt_als": {
        "person": "Otto Hahn",
        "jahr": 1938,
        "was": "Entdecker der Kernspaltung – Chemie-Nobelpreis 1944, allein",
    },
    "wirklich_zuerst": "Die Kernspaltung entdeckte ein Team: Lise Meitner, Otto Hahn und Fritz Straßmann untersuchten ab 1934 in Berlin, was mit Uran unter Neutronenbeschuss passiert. Meitner musste im Juli 1938 wegen ihrer jüdischen Herkunft aus Deutschland fliehen. Im Dezember fanden Hahn und Straßmann Barium und baten Meitner brieflich um eine Erklärung; Meitner und ihr Neffe Otto Robert Frisch erkannten über Weihnachten 1938, dass der Urankern geplatzt war, und berechneten die frei werdende Energie.",
    "beteiligte": [
        b("Enrico Fermi", "Italien", 1934, "vorlaeufer",
          "Beschoss 1934 Uran mit Neutronen und glaubte, neue, schwerere Elemente erzeugt zu haben – dafür bekam er 1938 den Physik-Nobelpreis. Tatsächlich hatte er wohl schon Spaltungen ausgelöst."),
        b("Ida Noddack", "Deutschland", 1934, "vorlaeufer",
          "Vermutete 1934, der Kern könne in größere Bruchstücke zerfallen. Fast niemand nahm das ernst."),
        b("Lise Meitner", "Österreich (1938 nach Schweden geflohen)", 1938, "durchbruch",
          "Leitete jahrzehntelang mit Hahn die gemeinsame Forschung, regte die Uran-Versuche an und lieferte mit Frisch die physikalische Erklärung."),
        b("Otto Hahn", "Deutschland", 1938, "durchbruch",
          "Wies mit Straßmann im Dezember 1938 chemisch nach, dass aus Uran das viel leichtere Barium entsteht."),
        b("Fritz Straßmann", "Deutschland", 1938, "durchbruch",
          "Gleichberechtigter Partner bei den entscheidenden chemischen Versuchen."),
        b("Otto Robert Frisch", "Österreich (im Exil)", 1939, "durchbruch",
          "Bestätigte die Spaltung im Januar 1939 im Experiment und prägte den Begriff „fission“."),
    ],
    "konzept_seit": "Vermutung 1934 (Noddack); Nachweis Dezember 1938; Deutung Januar/Februar 1939.",
    "verbreitung": "Hahn und Straßmann veröffentlichten im Januar 1939 die chemischen Ergebnisse, Meitner und Frisch im Februar 1939 ihre Deutung – getrennt, aus dem Exil. Nach außen wirkte die Entdeckung dadurch wie reine Chemie. Meitner wurde viele Male für den Nobelpreis vorgeschlagen, in Chemie und in Physik, bekam ihn aber nie; der Chemie-Preis für 1944 ging im November 1945 allein an Hahn. 1966 erhielten Hahn, Meitner und Straßmann gemeinsam den amerikanischen Enrico-Fermi-Preis.",
    "credits": "Hahn und Straßmann haben den entscheidenden chemischen Nachweis erbracht, Meitner und Frisch die Erklärung – ohne Meitners Mitarbeit und Deutung wäre die Entdeckung nicht vollständig gewesen. Dass der Nobelpreis nur an Hahn ging, gilt heute weithin als Fehlentscheidung; Historiker haben das in den 1990er-Jahren anhand der Akten des Nobelkomitees gezeigt. Das chemische Element 109 heißt heute zu Ehren Meitners „Meitnerium“.",
    "ampel": "teils",
    "quellen": [
        q("Nobelpreis: Otto Hahn – Facts", NP + "chemistry/1944/hahn/facts/"),
        q("Science History Institute: Otto Hahn, Lise Meitner and Fritz Strassmann", "https://sciencehistory.org/education/scientific-biographies/otto-hahn-lise-meitner-and-fritz-strassmann/"),
        q("APS News: December 1938 – Discovery of Nuclear Fission", "https://www.aps.org/apsnews/2007/12/december-1938-discovery-nuclear-fission"),
        q("Wikipedia: Lise Meitner", D + "Lise_Meitner"),
        q("Wikipedia (englisch): Meitnerium", W + "Meitnerium"),
    ],
})

# 16 Hubble-Lemaître-Gesetz
E.append({
    "id": "hubble_lemaitre_gesetz",
    "name": "Ausdehnung des Weltalls (Hubble-Lemaître-Gesetz)",
    "bekannt_als": {
        "person": "Edwin Hubble",
        "jahr": 1929,
        "was": "Entdecker, dass sich das Weltall ausdehnt – je weiter eine Galaxie entfernt ist, desto schneller entfernt sie sich",
    },
    "wirklich_zuerst": "Der belgische Priester und Physiker Georges Lemaître veröffentlichte schon 1927, auf Französisch in einer belgischen Zeitschrift, dass sich das Weltall ausdehnt. Er leitete das Gesetz her und schätzte aus vorhandenen Messdaten sogar die Ausdehnungsrate. Die Geschwindigkeiten der Galaxien hatte vor allem Vesto Slipher ab 1912 gemessen; Hubble lieferte 1929 bessere Entfernungen und machte das Gesetz bekannt.",
    "beteiligte": [
        b("Vesto Slipher", "USA", 1912, "vorlaeufer",
          "Maß ab 1912 als Erster die Geschwindigkeiten von „Spiralnebeln“ (Galaxien) und fand bis 1917, dass sich die meisten schnell von uns entfernen.",
          "1912–1917"),
        b("Alexander Friedmann", "Russland", 1922, "vorlaeufer",
          "Zeigte 1922 mit Einsteins Gleichungen, dass ein sich ausdehnendes Weltall möglich ist – rein theoretisch."),
        b("Georges Lemaître", "Belgien", 1927, "durchbruch",
          "Verband 1927 Theorie und Messdaten: Das Weltall dehnt sich aus, die Fluchtgeschwindigkeit wächst mit der Entfernung. Später entwickelte er die Idee eines „Uratoms“, aus der das Urknall-Modell wurde."),
        b("Edwin Hubble", "USA", 1929, "durchbruch",
          "Bestimmte Entfernungen von Galaxien genauer und zeigte 1929 den Zusammenhang mit ihren Geschwindigkeiten in einem Diagramm, das jeder verstand."),
        b("Milton Humason", "USA", 1931, "verbesserer",
          "Maß mit Hubble Geschwindigkeiten viel weiter entfernter Galaxien und bestätigte das Gesetz eindrucksvoll."),
    ],
    "konzept_seit": "Theorie 1922 (Friedmann), Gesetz mit Daten 1927 (Lemaître), bekannt seit 1929 (Hubble).",
    "verbreitung": "Lemaîtres Aufsatz stand in einer wenig gelesenen Zeitschrift; Einstein soll ihm 1927 gesagt haben, seine Rechnungen seien richtig, seine Physik aber „abscheulich“. Erst nach Hubbles Arbeit machte der Astronom Arthur Eddington Lemaître bekannt, und 1931 erschien eine englische Übersetzung – Lemaître ließ darin seine eigene Schätzung weg, weil Hubbles Daten inzwischen besser waren. 2018 empfahl die Internationale Astronomische Union, vom „Hubble-Lemaître-Gesetz“ zu sprechen.",
    "credits": "Lemaître war mit Theorie und erster Schätzung zuerst, Hubble mit den überzeugenden Messungen – und Slipher hatte die Geschwindigkeiten gemessen, ohne die keiner der beiden ausgekommen wäre. Der neue Name „Hubble-Lemaître-Gesetz“ ist eine faire Korrektur. Hubble selbst blieb lange vorsichtig, ob sich das Weltall wirklich ausdehnt.",
    "ampel": "teils",
    "quellen": [
        q("Wikipedia (englisch): Hubble's law", W + "Hubble%27s_law"),
        q("Wikipedia (englisch): Georges Lemaître", W + "Georges_Lema%C3%AEtre"),
        q("Wikipedia (englisch): Vesto Slipher", W + "Vesto_Slipher"),
        q("Wikipedia: Georges Lemaître", D + "Georges_Lema%C3%AEtre"),
    ],
})

# 17 Pulsar
E.append({
    "id": "pulsar",
    "name": "Pulsare (blinkende Neutronensterne)",
    "bekannt_als": {
        "person": "Antony Hewish",
        "jahr": 1967,
        "was": "Entdecker der Pulsare – Physik-Nobelpreis 1974",
    },
    "wirklich_zuerst": "Die Doktorandin Jocelyn Bell (heute Bell Burnell) bemerkte im Sommer 1967 auf den langen Papierstreifen ihres Radioteleskops in Cambridge ein merkwürdiges „Gekritzel“, das man leicht für eine Störung hätte halten können. Sie verfolgte es hartnäckig, bis im November 1967 klar war: ein Signal, das sehr regelmäßig etwa alle 1,34 Sekunden pulsiert. Das Teleskop hatte sie mit anderen selbst aufgebaut; geplant und geleitet hatte das Projekt ihr Betreuer Antony Hewish.",
    "beteiligte": [
        b("Walter Baade und Fritz Zwicky", "USA (aus Deutschland und der Schweiz)", 1934, "vorlaeufer",
          "Sagten 1934 voraus, dass bei Sternexplosionen winzige, extrem dichte Neutronensterne entstehen."),
        b("Jocelyn Bell Burnell", "Nordirland (Vereinigtes Königreich)", 1967, "durchbruch",
          "Entdeckte das Signal in den Messdaten, erkannte, dass es kein Störsignal war, und fand bald weitere Pulsare."),
        b("Antony Hewish", "England", 1967, "durchbruch",
          "Hatte das Teleskop für einen anderen Zweck entworfen, leitete die Forschung und die Auswertung und war Erstautor der Veröffentlichung."),
        b("Thomas Gold", "USA (geboren in Österreich)", 1968, "verbesserer",
          "Erklärte 1968, dass Pulsare sich schnell drehende Neutronensterne sind, die wie ein Leuchtturm Strahlung aussenden."),
    ],
    "konzept_seit": "Neutronensterne vorhergesagt 1934; erster Pulsar entdeckt 1967.",
    "verbreitung": "Die Entdeckung erschien im Februar 1968 in der Zeitschrift „Nature“, Bell als zweite von fünf Personen auf der Autorenliste. Bei Zeitungsinterviews wurde Hewish nach der Wissenschaft gefragt, Bell eher nach Aussehen und Privatleben. Als der Nobelpreis 1974 an Hewish und Martin Ryle ging, kritisierte das unter anderem der Astronom Fred Hoyle öffentlich.",
    "credits": "Hewishs Anteil ist groß: Idee für das Teleskop, Leitung, Auswertung. Ohne Bells Aufmerksamkeit wäre das Signal aber womöglich übersehen worden – sie hat den ersten Pulsar bemerkt. Sie selbst hat sich nie über den Nobelpreis beklagt; 2018 erhielt sie einen hoch dotierten Sonderpreis für Grundlagenphysik (3 Millionen US-Dollar) und spendete das Geld für Stipendien für Studierende aus benachteiligten Gruppen.",
    "ampel": "teils",
    "quellen": [
        q("Wikipedia (englisch): Jocelyn Bell Burnell", W + "Jocelyn_Bell_Burnell"),
        q("Wikipedia (englisch): PSR B1919+21", W + "PSR_B1919%2B21"),
        q("Nobelpreis: Physik 1974 – Summary", NP + "physics/1974/summary/"),
        q("Wikipedia: Jocelyn Bell Burnell", D + "Jocelyn_Bell_Burnell"),
    ],
})

# 18 Higgs-Mechanismus
E.append({
    "id": "higgs_mechanismus",
    "name": "Higgs-Mechanismus und Higgs-Teilchen",
    "bekannt_als": {
        "person": "Peter Higgs",
        "jahr": 1964,
        "was": "Vorhersage des Teilchens, das anderen Teilchen ihre Masse verleiht – Nobelpreis 2013, Nachweis am Forschungszentrum CERN 2012",
    },
    "wirklich_zuerst": "Den Mechanismus veröffentlichten 1964 innerhalb weniger Monate drei Gruppen unabhängig voneinander: zuerst François Englert und Robert Brout in Brüssel (August), dann Peter Higgs in Edinburgh (Oktober), dann Gerald Guralnik, Carl Richard Hagen und Tom Kibble in London (November). Eine verwandte Idee aus der Physik der Supraleitung hatte Philip Anderson schon 1962. Higgs wies ausdrücklich auf ein neues Teilchen hin, nach dem man suchen könnte – vor allem deshalb trägt es seinen Namen.",
    "beteiligte": [
        b("Philip Anderson", "USA", 1962, "vorlaeufer",
          "Zeigte 1962 am Beispiel der Supraleitung, wie ein solcher Mechanismus Masse erzeugen kann – noch nicht für die Teilchenphysik ausgearbeitet."),
        b("François Englert und Robert Brout", "Belgien", 1964, "durchbruch",
          "Veröffentlichten im August 1964 als Erste den Mechanismus für die Teilchenphysik."),
        b("Peter Higgs", "Großbritannien (Edinburgh)", 1964, "durchbruch",
          "Veröffentlichte im Oktober 1964 seine Fassung und betonte das neue, nachweisbare Teilchen."),
        b("Gerald Guralnik, Carl Richard Hagen und Tom Kibble", "USA und Großbritannien (London)", 1964, "parallel",
          "Veröffentlichten im November 1964 unabhängig eine besonders gründliche Fassung."),
        b("Forschungsteams der Experimente ATLAS und CMS", "CERN bei Genf (international)", 2012, "durchbruch",
          "Tausende Forschende wiesen das Teilchen nach fast 50 Jahren Suche nach; am 4. Juli 2012 wurde der Fund verkündet."),
    ],
    "konzept_seit": "Verwandte Idee 1962 (Anderson); drei Veröffentlichungen 1964; Nachweis 2012.",
    "verbreitung": "Zuerst blieb die Idee Theorie. Wichtig wurde sie, als Steven Weinberg und Abdus Salam sie 1967/68 in die Theorie der schwachen Kernkraft einbauten; damit wurde sie ein Grundpfeiler des Standardmodells der Teilchenphysik. Für den Nachweis brauchte es den größten Teilchenbeschleuniger der Welt.",
    "credits": "Der Mechanismus gehört sechs Physikern in drei Gruppen, das Teilchen trägt aber nur einen Namen. Der Nobelpreis 2013 ging an Englert und Higgs; Brout war 2011 gestorben, und Guralnik, Hagen und Kibble gingen leer aus, weil ein Nobelpreis an höchstens drei Personen gehen darf. Higgs selbst nannte das scherzhaft den „ABEGHHK'tH-Mechanismus“ – nach den Anfangsbuchstaben aller Beteiligten.",
    "ampel": "teils",
    "quellen": [
        q("Wikipedia (englisch): 1964 PRL symmetry breaking papers", W + "1964_PRL_symmetry_breaking_papers"),
        q("Wikipedia (englisch): Higgs mechanism", W + "Higgs_mechanism"),
        q("Nobelpreis: Physik 2013 – Summary", NP + "physics/2013/summary/"),
        q("CERN: The Higgs boson", "https://home.cern/science/physics/higgs-boson"),
    ],
})

# 19 Kosmische Hintergrundstrahlung
E.append({
    "id": "hintergrundstrahlung",
    "name": "Kosmische Hintergrundstrahlung (Nachglühen des Urknalls)",
    "bekannt_als": {
        "person": "Arno Penzias und Robert Wilson",
        "jahr": 1965,
        "was": "Entdecker der kosmischen Hintergrundstrahlung – Physik-Nobelpreis 1978",
    },
    "wirklich_zuerst": "Hier stimmt die Zuschreibung im Kern: Penzias und Wilson haben die Strahlung 1964/65 als Erste sicher gemessen – zufällig, beim Versuch, ein lästiges Rauschen in ihrer Antenne loszuwerden. Vorhergesagt hatten eine solche Reststrahlung des Urknalls aber schon 1948 Ralph Alpher und Robert Herman, mit einer Temperatur von etwa 5 Grad über dem absoluten Nullpunkt. Und 1941 hatte Andrew McKellar aus Molekülen im All eine Temperatur von wenigen Grad abgeleitet, ohne zu ahnen, was sie bedeutete.",
    "beteiligte": [
        b("Andrew McKellar", "Kanada", 1941, "vorlaeufer",
          "Schloss aus dem Licht von Molekülen zwischen den Sternen, dass der Weltraum eine Temperatur von wenigen Grad über dem absoluten Nullpunkt hat. Die Bedeutung erkannte damals niemand."),
        b("Ralph Alpher und Robert Herman", "USA", 1948, "vorlaeufer",
          "Sagten im Rahmen der Urknall-Forschung mit George Gamow eine Reststrahlung von etwa 5 Kelvin voraus. Danach suchte lange niemand gezielt."),
        b("Arno Penzias und Robert Wilson", "USA (Penzias geboren in München)", 1965, "durchbruch",
          "Fanden mit einer großen Hornantenne in New Jersey ein Rauschen von etwa 3 Kelvin aus allen Richtungen, das nicht verschwand – sogar nachdem sie Taubendreck aus der Antenne entfernt hatten."),
        b("Robert Dicke und Jim Peebles", "USA (Princeton)", 1965, "parallel",
          "Bauten gerade ein Messgerät, um genau diese Strahlung zu suchen, und lieferten die Deutung als Überrest des Urknalls."),
        b("John Mather und George Smoot", "USA", 1992, "verbesserer",
          "Zeigten mit einem Satelliten, dass die Strahlung exakt die Form einer Wärmestrahlung hat und winzige Schwankungen enthält; Nobelpreis 2006.",
          "1990–1992"),
    ],
    "konzept_seit": "Vorhergesagt 1948; Hinweise schon 1941; gemessen 1964/65.",
    "verbreitung": "Penzias und Wilson erfuhren von der Gruppe um Robert Dicke in Princeton, die das gleiche Signal suchte. 1965 erschienen zwei Aufsätze nebeneinander: die Messung und die Deutung. Damit setzte sich das Urknall-Modell gegen die Vorstellung eines ewig gleichbleibenden Weltalls durch.",
    "credits": "Penzias und Wilson haben die Strahlung entdeckt – das ist fair. Die Idee dahinter stammt aber von Alpher, Herman und Gamow, die sich lange übergangen fühlten, und die Deutung von Dicke und Peebles; Peebles erhielt 2019 selbst einen Physik-Nobelpreis.",
    "ampel": "stimmt",
    "quellen": [
        q("Wikipedia (englisch): Cosmic microwave background", W + "Cosmic_microwave_background"),
        q("Wikipedia (englisch): Ralph Alpher", W + "Ralph_Alpher"),
        q("Nobelpreis: Physik 1978 – Summary", NP + "physics/1978/summary/"),
        q("Wikipedia: Kosmische Hintergrundstrahlung", D + "Kosmische_Hintergrundstrahlung"),
    ],
    "zu_pruefen": ["Genaue Temperatur in McKellars Arbeit von 1941"],
})

# 20 Satz des Pythagoras
E.append({
    "id": "satz_des_pythagoras",
    "name": "Satz des Pythagoras (a² + b² = c²)",
    "bekannt_als": {
        "person": "Pythagoras von Samos",
        "jahr": None,
        "jahr_text": "um 530 v. Chr.",
        "was": "Entdecker des Satzes, dass im rechtwinkligen Dreieck a² + b² = c² gilt",
    },
    "wirklich_zuerst": "Babylonische Schreiber kannten die Beziehung über tausend Jahre früher: Die Keilschrifttafel YBC 7289 (etwa 1800–1600 v. Chr.) zeigt die Diagonale eines Quadrats sehr genau berechnet, und die Tafel Plimpton 322 listet Zahlentripel, die genau zu rechtwinkligen Dreiecken passen. Auch in Indien (Sulbasutras, Regeln für den Altarbau) und in China (Rechenbuch Zhoubi Suanjing) war der Satz bekannt. Von Pythagoras selbst ist keine einzige Zeile überliefert.",
    "beteiligte": [
        b("Babylonische Schreiber", "Mesopotamien (heute Irak)", None, "vorlaeufer",
          "Rechneten mit der Beziehung und hielten passende Zahlentripel auf Tontafeln fest.",
          "um 1800–1600 v. Chr."),
        b("Verfasser der Sulbasutras (z. B. Baudhayana)", "Indien", None, "parallel",
          "Beschrieben die Regel ausdrücklich für die Konstruktion von Altären.",
          "vermutlich 8.–5. Jahrhundert v. Chr. (Datierung unsicher)"),
        b("Chinesische Mathematiker (Zhoubi Suanjing)", "China", None, "parallel",
          "Kannten die Regel als „Gougu-Satz“ und zeigten sie an einer berühmten Figur.",
          "Datierung unsicher"),
        b("Pythagoras und seine Schüler", "Griechenland (Samos, Kroton in Süditalien)", None, "parallel",
          "Ob Pythagoras oder seine Schule den Satz als Erste allgemein bewiesen haben, ist nicht belegt. Die Zuschreibung stammt von Autoren, die Jahrhunderte später lebten.",
          "um 530 v. Chr."),
        b("Euklid", "Alexandria (Ägypten, griechisch geprägt)", None, "durchbruch",
          "Schrieb in den „Elementen“ den ältesten erhaltenen allgemeinen Beweis auf.",
          "um 300 v. Chr."),
    ],
    "konzept_seit": "spätestens um 1800 v. Chr. (Babylonien)",
    "verbreitung": "Durch Euklids „Elemente“, eines der erfolgreichsten Lehrbücher aller Zeiten, wurde der Satz in Europa und der arabischen Welt zum Grundwissen. Der Name des berühmten Philosophen blieb daran hängen, weil spätere griechische Autoren ihm die Entdeckung zuschrieben.",
    "credits": "Pythagoras hat den Satz nicht entdeckt, und ob er ihn bewiesen hat, weiß niemand. Die Ehre gehört babylonischen, indischen und chinesischen Rechnern, die ihn lange kannten, und griechischen Mathematikern wie Euklid, die ihn streng bewiesen. Ein Paradebeispiel für Stiglers Gesetz.",
    "ampel": "mythos",
    "quellen": [
        q("Wikipedia (englisch): Pythagorean theorem", W + "Pythagorean_theorem"),
        q("Wikipedia (englisch): Plimpton 322", W + "Plimpton_322"),
        q("Wikipedia (englisch): YBC 7289", W + "YBC_7289"),
        q("Wikipedia: Satz des Pythagoras", D + "Satz_des_Pythagoras"),
    ],
    "zu_pruefen": ["Datierung der Sulbasutras und des Zhoubi Suanjing"],
})

# 21 Pascalsches Dreieck
E.append({
    "id": "pascalsches_dreieck",
    "name": "Pascalsches Dreieck",
    "bekannt_als": {
        "person": "Blaise Pascal",
        "jahr": 1654,
        "was": "Erfinder des Zahlendreiecks, in dem jede Zahl die Summe der beiden darüber ist",
    },
    "wirklich_zuerst": "Das Dreieck war Jahrhunderte vor Pascal bekannt: in Persien bei al-Karadschi um das Jahr 1000 und bei Omar Chayyam, in China bei Jia Xian im 11. Jahrhundert, überliefert durch Yang Hui 1261 – dort heißt es bis heute „Yang-Hui-Dreieck“. In Europa druckte es Petrus Apianus 1527 auf das Titelblatt eines Rechenbuchs, in Italien heißt es nach Tartaglia.",
    "beteiligte": [
        b("Halayudha", "Indien", None, "vorlaeufer",
          "Beschrieb in einer Erklärung zu viel älteren Versregeln eine Anordnung, die dem Dreieck entspricht (die „Meru-Prastara“).",
          "10. Jahrhundert"),
        b("al-Karadschi", "Persien", 1000, "vorlaeufer",
          "Beschrieb die Zahlen des Dreiecks für das Ausmultiplizieren von Klammern; sein Werk ist nur über spätere Autoren überliefert.",
          "um 1000"),
        b("Jia Xian", "China", None, "vorlaeufer",
          "Nutzte das Dreieck zum Wurzelziehen; seine Schrift ist verloren, aber bei Yang Hui überliefert.",
          "11. Jahrhundert"),
        b("Yang Hui", "China", 1261, "vorlaeufer",
          "Druckte das Dreieck 1261 und nannte Jia Xian als Quelle."),
        b("Petrus Apianus", "Deutschland (Ingolstadt)", 1527, "vorlaeufer",
          "Zeigte das Dreieck 1527 auf dem Titelblatt eines Rechenbuchs – über hundert Jahre vor Pascal."),
        b("Niccolò Tartaglia", "Italien", 1556, "vorlaeufer",
          "Beschrieb das Dreieck; in Italien heißt es deshalb „Tartaglia-Dreieck“."),
        b("Blaise Pascal", "Frankreich", 1654, "verbesserer",
          "Untersuchte das Dreieck 1654 so gründlich wie niemand zuvor, bewies viele Eigenschaften und nutzte es für die Wahrscheinlichkeitsrechnung, die er mit Fermat begründete.",
          "geschrieben 1654, gedruckt 1665"),
    ],
    "konzept_seit": "spätestens um das Jahr 1000 (Persien, Indien), im 11. Jahrhundert in China",
    "verbreitung": "Pascals gründliche Abhandlung erschien 1665, nach seinem Tod, und verband das Dreieck mit der neuen Wahrscheinlichkeitsrechnung. Weil europäische Mathematiker sich auf ihn beriefen, setzte sich im Westen sein Name durch; die älteren asiatischen Quellen wurden in Europa erst viel später bekannt.",
    "credits": "Pascal hat das Dreieck nicht erfunden, aber so gründlich erforscht und bewiesen wie niemand vor ihm. Entdeckt haben es Mathematiker in Persien, Indien und China Jahrhunderte früher. Fair wären Namen wie „Yang-Hui-Dreieck“ oder „Chayyam-Dreieck“, die in China und im Iran tatsächlich benutzt werden.",
    "ampel": "mythos",
    "quellen": [
        q("Wikipedia (englisch): Pascal's triangle", W + "Pascal%27s_triangle"),
        q("Wikipedia: Pascalsches Dreieck", D + "Pascalsches_Dreieck"),
        q("Wikipedia (englisch): Yang Hui", W + "Yang_Hui"),
        q("Wikipedia (englisch): Jia Xian", W + "Jia_Xian"),
    ],
    "zu_pruefen": ["Datierung und Deutung von Halayudhas „Meru-Prastara“"],
})

# 22 Stiglers Gesetz
E.append({
    "id": "stiglers_gesetz",
    "name": "Stiglers Gesetz: Keine Entdeckung heißt nach ihrem ersten Entdecker",
    "bekannt_als": {
        "person": "Stephen Stigler",
        "jahr": 1980,
        "was": "Urheber der Regel, dass wissenschaftliche Entdeckungen fast nie nach der Person benannt sind, die sie zuerst gemacht hat",
    },
    "wirklich_zuerst": "Der Statistiker Stephen Stigler aus Chicago schrieb das Gesetz 1980 auf – und sagte gleich selbst, dass er es nicht erfunden habe: Er schrieb es dem Soziologen Robert K. Merton zu, der Prioritätsstreits schon seit den 1950er-Jahren erforscht hatte. Damit bestätigt das Gesetz sich selbst, und genau das war Stiglers Witz. Eine ähnliche Regel für die Mathematik hatte Hubert Kennedy schon 1972 „Boyers Gesetz“ genannt.",
    "beteiligte": [
        b("Robert K. Merton", "USA", 1957, "vorlaeufer",
          "Untersuchte ab 1957, warum Forschende so heftig um den Vorrang streiten, und beschrieb 1968 den „Matthäus-Effekt“: Wer schon berühmt ist, bekommt auch die Ehre für die Arbeit anderer.",
          "1957 und 1968"),
        b("Hubert Kennedy", "USA", 1972, "vorlaeufer",
          "Formulierte für mathematische Sätze, dass sie meist nicht nach ihren ersten Entdeckern heißen, und benannte das nach dem Mathematikhistoriker Carl Boyer."),
        b("Stephen Stigler", "USA", 1980, "durchbruch",
          "Gab dem Prinzip 1980 seinen einprägsamen Namen – ausdrücklich mit dem Hinweis, dass es nicht von ihm stammt."),
    ],
    "konzept_seit": "Beobachtet seit den 1950er-Jahren (Merton); als „Gesetz“ formuliert 1980.",
    "verbreitung": "Das Gesetz wurde zum geflügelten Wort, weil es so viele Beispiele gibt – in dieser App etwa der Satz des Pythagoras, das Pascalsche Dreieck oder das Hubble-Gesetz. Die Gründe sind meist dieselben: Ruhm zieht Ruhm an, wer laut und verständlich veröffentlicht, gewinnt, und Namen werden oft erst Jahrzehnte später von anderen vergeben.",
    "credits": "Stigler hat das Prinzip nicht entdeckt, sondern ihm nur einen Namen gegeben – und genau das hat er absichtlich gesagt. Die eigentliche Forschungsarbeit stammt von Robert K. Merton. Ein Naturgesetz ist es nicht, eher eine augenzwinkernde Faustregel: Es gibt auch Gegenbeispiele, etwa Mendels Regeln oder Faradays Induktion.",
    "ampel": "mythos",
    "quellen": [
        q("Wikipedia (englisch): Stigler's law of eponymy", W + "Stigler%27s_law_of_eponymy"),
        q("Wikipedia (englisch): Matthew effect", W + "Matthew_effect"),
        q("Wikipedia (englisch): Robert K. Merton", W + "Robert_K._Merton"),
    ],
    "zu_pruefen": ["Herkunft und Jahr von „Boyers Gesetz“ (Hubert Kennedy, 1972)"],
})

for e in E:
    e["pruefung"] = "fachwissen"

daten = {"bereich": "Prioritätsstreits der Wissenschaft", "eintraege": E}

with open(ZIEL, "w", encoding="utf-8") as f:
    json.dump(daten, f, ensure_ascii=False, indent=1)
    f.write("\n")

print(len(E), "Einträge geschrieben")
