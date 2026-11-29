import json

W = "https://en.wikipedia.org/wiki/"
D = "https://de.wikipedia.org/wiki/"
GP = "https://patents.google.com/patent/"


def q(titel, url):
    return {"titel": titel, "url": url}


def b(person, land, jahr, rolle, beitrag, jahr_text=None):
    e = {"person": person, "land": land, "jahr": jahr, "rolle": rolle, "beitrag": beitrag}
    if jahr_text:
        e["jahr_text"] = jahr_text
    return e


E = []

# 1 Laufmaschine
E.append({
    "id": "laufmaschine",
    "name": "Laufmaschine (Vorläufer des Fahrrads)",
    "bekannt_als": {
        "person": "Karl Drais",
        "jahr": 1817,
        "was": "Erfinder des Zweirads – der „Laufmaschine“ oder „Draisine“, die man mit den Füßen anschiebt",
        "patent": "Großherzoglich badisches Privileg (frühe Form eines Patents), 1818",
    },
    "wirklich_zuerst": "Hier stimmt die Zuschreibung: Ein lenkbares Zweirad, auf dem man sitzt und sich mit den Füßen abstößt, ist vor Drais nicht belegt. Die Geschichte von einem französischen Grafen, der schon um 1790 ein Laufrad („Célérifère“) gebaut haben soll, brachte erst 1891 ein Journalist auf; sie gilt heute als widerlegt. Auch die berühmte Fahrrad-Skizze in einer Leonardo-da-Vinci-Handschrift halten die meisten Fachleute für eine viel spätere Zutat.",
    "beteiligte": [
        b("Karl Drais", "Großherzogtum Baden (heute Deutschland)", 1817, "durchbruch",
          "Fuhr am 12. Juni 1817 mit seiner Laufmaschine von Mannheim zum Schwetzinger Relaishaus und zurück, rund 14 Kilometer in weniger als einer Stunde. Neu waren zwei Räder hintereinander und ein lenkbares Vorderrad."),
        b("Denis Johnson", "England", 1818, "verbesserer",
          "Baute in London eine verbesserte Laufmaschine und ließ sie 1818 patentieren. In England wurde sie als „Hobby Horse“ oder „Dandy Horse“ für kurze Zeit Mode."),
    ],
    "konzept_seit": "Seit 1817. Ältere Berichte über ein Laufrad um 1790 und die Leonardo-Skizze gelten als nicht belegt.",
    "verbreitung": "1818/1819 war die Laufmaschine in Deutschland, Frankreich, England und den USA kurz eine Modeerscheinung. Weil die Fahrer auf Gehwegen Fußgänger gefährdeten, verboten einige Städte das Fahren dort, und die Mode schlief wieder ein. Fachleute vermuten, dass teures Pferdefutter nach dem kalten „Jahr ohne Sommer“ 1816 Drais auf die Idee brachte – das ist aber eine Vermutung, kein Beleg. Erst mit Tretkurbeln in den 1860er-Jahren kam das Zweirad zurück.",
    "credits": "Drais gebührt die Ehre für das Grundprinzip des Fahrrads: zwei Räder hintereinander, ein lenkbares Vorderrad und Gleichgewicht halten beim Fahren. Pedale, Kette und Luftreifen kamen erst Jahrzehnte später von anderen dazu. Reich wurde Drais damit nicht – Nachbauten ließen sich kaum verhindern, und er starb arm.",
    "ampel": "stimmt",
    "quellen": [
        q("Wikipedia: Karl Drais", D + "Karl_Drais"),
        q("Wikipedia (englisch): Karl Drais", W + "Karl_Drais"),
        q("Wikipedia (englisch): Dandy horse", W + "Dandy_horse"),
    ],
})

# 2 Fahrrad mit Tretkurbel
E.append({
    "id": "tretkurbel_fahrrad",
    "name": "Fahrrad mit Tretkurbel",
    "bekannt_als": {
        "person": "Pierre Michaux und sein Sohn Ernest",
        "jahr": 1867,
        "was": "Erfinder des Fahrrads mit Pedalen (Tretkurbeln am Vorderrad), Paris in den 1860er-Jahren",
    },
    "wirklich_zuerst": "Wer zuerst Pedale an ein Zweirad baute, ist bis heute umstritten. Das älteste sichere Dokument ist ein US-Patent von 1866 für Pierre Lallement, einen französischen Mechaniker, der 1865 in die USA ausgewandert war. Die Familie Michaux gab später an, schon 1861 Pedale angebaut zu haben, doch das ist nur aus späteren Erinnerungen bekannt.",
    "beteiligte": [
        b("Kirkpatrick Macmillan", "Schottland", 1839, "vorlaeufer",
          "Soll um 1839 ein Zweirad mit Hebelantrieb am Hinterrad gebaut haben. Die Belege stammen aber erst aus Berichten Jahrzehnte später, deshalb ist die Geschichte umstritten.",
          "um 1839 (umstritten)"),
        b("Pierre Lallement", "Frankreich / USA", 1866, "patent",
          "Erhielt am 20. November 1866 das US-Patent Nr. 59,915 für ein Zweirad mit Tretkurbeln am Vorderrad. Geld verdiente er damit kaum."),
        b("Pierre und Ernest Michaux", "Frankreich", 1867, "durchbruch",
          "Bauten in Paris Fahrräder mit Tretkurbeln in größerer Zahl und machten sie mit der Weltausstellung 1867 bekannt. Damit begann die erste echte Fahrradwelle.",
          "1860er-Jahre"),
        b("James Starley", "England", 1870, "verbesserer",
          "Baute mit einem Partner eines der ersten erfolgreichen Hochräder mit Drahtspeichen. Das riesige Vorderrad machte jede Kurbelumdrehung schneller, Stürze waren aber gefährlich.",
          "um 1870"),
        b("John Kemp Starley", "England", 1885, "verbesserer",
          "Baute 1885 ein „Sicherheitsniederrad“ mit zwei fast gleich großen Rädern und Kettenantrieb aufs Hinterrad. So sehen Fahrräder im Grunde bis heute aus."),
    ],
    "konzept_seit": "Sicher belegt seit den 1860er-Jahren; ein Hebelantrieb um 1839 ist umstritten.",
    "verbreitung": "Ab etwa 1867 kam in Paris eine Fahrrad-Mode auf, die sich schnell nach England und in die USA ausbreitete. Den Massenerfolg brachte aber erst das Niederrad mit Kette ab 1885 zusammen mit dem Luftreifen ab 1888: Fahrräder wurden sicher, bequem und in Fabriken billig hergestellt.",
    "credits": "Die Tretkurbel hat nicht ein Einzelner erfunden. Lallement hat das älteste Patent, die Werkstatt Michaux den ersten großen Verkaufserfolg; Macmillans Geschichte ist nicht sicher belegt. Das heutige Fahrrad verdanken wir vor allem John Kemp Starley und vielen Werkstätten, die Kette, Rahmen und Reifen verbesserten.",
    "ampel": "teils",
    "quellen": [
        q("Wikipedia (englisch): Pierre Lallement", W + "Pierre_Lallement"),
        q("Google Patents: US59915 Improvement in Velocipedes", GP + "US59915"),
        q("Wikipedia (englisch): Pierre Michaux", W + "Pierre_Michaux"),
        q("Wikipedia (englisch): Kirkpatrick Macmillan", W + "Kirkpatrick_Macmillan"),
        q("Wikipedia (englisch): Safety bicycle", W + "Safety_bicycle"),
    ],
})

# 3 Dampfwagen
E.append({
    "id": "dampfwagen",
    "name": "Dampfwagen (erstes selbstfahrendes Fahrzeug)",
    "bekannt_als": {
        "person": "Nicolas-Joseph Cugnot",
        "jahr": 1769,
        "was": "erstes Fahrzeug, das sich aus eigener Kraft bewegte – ein dampfgetriebener Lastwagen für Kanonen",
    },
    "wirklich_zuerst": "Die Zuschreibung stimmt weitgehend: Cugnots Dampfwagen von 1769/1770 ist das älteste belegte große Straßenfahrzeug mit eigenem Antrieb. Schon um 1672 soll der Jesuit Ferdinand Verbiest in China einen kleinen Dampfwagen als Spielzeug für den Kaiser entworfen haben – ob er wirklich gebaut wurde, ist aber unsicher.",
    "beteiligte": [
        b("Ferdinand Verbiest", "Flandern (heute Belgien), tätig in China", 1672, "vorlaeufer",
          "Beschrieb ein kleines Modellfahrzeug, das von Dampf angetrieben werden sollte. Es war höchstens ein Spielzeug, und ob es gebaut wurde, ist unklar.",
          "um 1672"),
        b("Nicolas-Joseph Cugnot", "Frankreich", 1769, "durchbruch",
          "Baute für das französische Heer einen dreirädrigen Dampfwagen, der schwere Kanonen ziehen sollte. Er fuhr kaum schneller als ein Fußgänger und musste oft anhalten, um neuen Dampf zu erzeugen; der Wagen von 1770 steht heute in einem Museum in Paris.",
          "1769/1770"),
        b("Richard Trevithick", "England (Cornwall)", 1801, "verbesserer",
          "Fuhr an Heiligabend 1801 mit seinem Dampfwagen „Puffing Devil“ mit mehreren Mitfahrern einen Hügel in Camborne hinauf. Er zeigte, dass Hochdruckdampf ein Fahrzeug kräftig genug antreiben kann."),
    ],
    "konzept_seit": "Ein Modell um 1672 (Verbiest, unsicher); das erste große Fahrzeug 1769.",
    "verbreitung": "Cugnots Wagen war zu schwer, zu langsam und schwer zu lenken; das Heer gab das Vorhaben auf. In England fuhren in den 1830er-Jahren Dampfbusse, doch Gesetze wie der „Locomotive Act“ von 1865 (in Städten nur etwa 3 km/h, ein Mann musste mit roter Fahne vorausgehen) bremsten sie aus. Durchgesetzt hat sich der Dampf auf Schienen – auf der Straße erst der leichtere Verbrennungsmotor.",
    "credits": "Cugnot gebührt die Ehre für das erste Fahrzeug, das sich aus eigener Kraft fortbewegte. Ein Auto im heutigen Sinn war es aber nicht: Kessel und Gewicht machten es unpraktisch. Die oft erzählte Geschichte, Cugnot sei als erster Autofahrer gegen eine Mauer gefahren, ist eine Anekdote ohne sicheren Beleg.",
    "ampel": "stimmt",
    "quellen": [
        q("Wikipedia (englisch): Nicolas-Joseph Cugnot", W + "Nicolas-Joseph_Cugnot"),
        q("Wikipedia (englisch): Fardier à vapeur", W + "Fardier_%C3%A0_vapeur"),
        q("Wikipedia (englisch): Ferdinand Verbiest", W + "Ferdinand_Verbiest"),
        q("Wikipedia (englisch): Richard Trevithick", W + "Richard_Trevithick"),
        q("Wikipedia (englisch): Locomotive Acts", W + "Locomotive_Acts"),
    ],
})

# 4 Viertaktmotor
E.append({
    "id": "viertaktmotor",
    "name": "Viertaktmotor (Ottomotor)",
    "bekannt_als": {
        "person": "Nicolaus August Otto",
        "jahr": 1876,
        "was": "Erfinder des Viertakt-Verbrennungsmotors",
        "patent": "Deutsches Reichspatent Nr. 532 (1877)",
    },
    "wirklich_zuerst": "Das Viertakt-Prinzip – ansaugen, verdichten, zünden, ausstoßen – hatte der Franzose Alphonse Beau de Rochas schon 1862 in einer Patentschrift beschrieben, aber nie einen Motor gebaut. Verbrennungsmotoren ohne Verdichtung liefen bereits vorher, etwa der Gasmotor von Étienne Lenoir ab 1860. Otto baute 1876 als Erster einen funktionierenden Viertaktmotor mit Verdichtung, nach allem, was man weiß, ohne Beau de Rochas' Schrift zu kennen.",
    "beteiligte": [
        b("Eugenio Barsanti und Felice Matteucci", "Italien", 1854, "vorlaeufer",
          "Entwickelten einen frühen Verbrennungsmotor mit freiem Kolben und ließen ihn 1854 in England patentieren. Einen Verkaufserfolg hatten sie nicht."),
        b("Étienne Lenoir", "Frankreich", 1860, "vorlaeufer",
          "Baute den ersten Gasmotor, der in größerer Zahl verkauft wurde. Er verdichtete das Gas nicht und brauchte deshalb viel Brennstoff."),
        b("Alphonse Beau de Rochas", "Frankreich", 1862, "patent",
          "Beschrieb 1862 in einer Patentschrift genau die vier Takte mit Verdichtung. Gebaut hat er keinen Motor."),
        b("Nicolaus August Otto und Eugen Langen", "Deutschland", 1876, "durchbruch",
          "Bauten in ihrer Fabrik in Köln 1876 den ersten laufenden Viertaktmotor mit Verdichtung. Er war leiser und sparsamer als die Motoren davor und verkaufte sich sehr gut."),
        b("Gottlieb Daimler und Wilhelm Maybach", "Deutschland", 1883, "verbesserer",
          "Hatten zuvor in Ottos Firma gearbeitet und bauten ab 1883 kleine, schnell laufende Benzinmotoren. Erst solche leichten Motoren passten in Fahrzeuge.",
          "ab 1883"),
    ],
    "konzept_seit": "Seit 1862 (Beau de Rochas); Verbrennungsmotoren ohne Verdichtung seit den 1850er- und 1860er-Jahren.",
    "verbreitung": "Ottos Motor lief zuerst mit Leuchtgas und trieb Werkstätten und kleine Fabriken an. Sein Patent brachte viel Geld, wurde aber 1886 vor Gericht in wichtigen Teilen für ungültig erklärt, weil Konkurrenten die ältere Schrift von Beau de Rochas vorlegten. Danach durften auch andere Firmen Viertaktmotoren bauen – ein Grund, warum sich die Technik so schnell verbreitete.",
    "credits": "Otto hat das Viertaktprinzip nicht als Erster erdacht, aber als Erster einen zuverlässig laufenden Motor danach gebaut – deshalb heißt der Benzinmotor bis heute „Ottomotor“. Beau de Rochas verdient die Ehre für die Idee, Lenoir für den ersten verkauften Gasmotor.",
    "ampel": "teils",
    "quellen": [
        q("Wikipedia (englisch): Nicolaus Otto", W + "Nicolaus_Otto"),
        q("Wikipedia (englisch): Alphonse Beau de Rochas", W + "Alphonse_Beau_de_Rochas"),
        q("Wikipedia (englisch): Étienne Lenoir", W + "%C3%89tienne_Lenoir"),
        q("Wikipedia (englisch): Eugenio Barsanti", W + "Eugenio_Barsanti"),
        q("Wikipedia (englisch): Four-stroke engine", W + "Four-stroke_engine"),
    ],
    "zu_pruefen": ["Umfang der Nichtigerklärung von Ottos Patent 1886"],
})

# 5 Automobil
E.append({
    "id": "automobil",
    "name": "Auto mit Benzinmotor",
    "bekannt_als": {
        "person": "Carl Benz",
        "jahr": 1886,
        "was": "Erfinder des Autos",
        "patent": "DRP Nr. 37435 „Fahrzeug mit Gasmotorenbetrieb“ (angemeldet 29. Januar 1886)",
    },
    "wirklich_zuerst": "Selbstfahrende Wagen gab es schon vorher: Cugnot fuhr 1769 mit Dampf, Étienne Lenoir um 1863 mit einem Gasmotor, und der Wiener Mechaniker Siegfried Marcus setzte um 1870 einen Benzinmotor auf einen Handwagen. Benz hat aber als Erster ein ganzes Fahrzeug um einen Benzinmotor herum entworfen, es patentieren lassen und verkauft.",
    "beteiligte": [
        b("Étienne Lenoir", "Frankreich", 1863, "vorlaeufer",
          "Baute seinen Gasmotor in einen Wagen und fuhr damit eine kurze Strecke bei Paris. Der Wagen war sehr langsam und blieb ein Einzelstück.",
          "um 1863"),
        b("Siegfried Marcus", "Österreich (geboren in Mecklenburg)", 1870, "vorlaeufer",
          "Setzte um 1870 einen Benzinmotor auf einen Handwagen. Sein zweiter, erhaltener Wagen wurde lange auf 1875 datiert; neuere Untersuchungen halten etwa 1888/89 für wahrscheinlicher – also nach Benz.",
          "um 1870"),
        b("Carl Benz", "Deutschland", 1886, "durchbruch",
          "Baute in Mannheim einen dreirädrigen Wagen mit leichtem Benzinmotor und elektrischer Zündung. Am 29. Januar 1886 meldete er ihn zum Patent an, im Sommer 1886 fuhr er damit öffentlich."),
        b("Gottlieb Daimler und Wilhelm Maybach", "Deutschland", 1886, "parallel",
          "Bauten fast gleichzeitig und unabhängig von Benz ihren schnell laufenden Motor in eine vierrädrige Kutsche. Die Firmen von Benz und Daimler schlossen sich erst 1926 zusammen."),
        b("Bertha Benz", "Deutschland", 1888, "durchbruch",
          "Fuhr im August 1888 mit ihren beiden Söhnen ohne Wissen ihres Mannes rund 106 Kilometer von Mannheim nach Pforzheim; Benzin kaufte sie unterwegs in einer Apotheke. Die Fahrt zeigte, dass das Auto alltagstauglich ist."),
        b("George Selden", "USA", 1895, "patent",
          "Bekam 1895 ein US-Patent auf das Auto (Nr. 549,160), obwohl er zunächst keines gebaut hatte, und kassierte Lizenzgebühren. Henry Ford wehrte sich; 1911 entschied ein Gericht, dass Fords Autos das Patent nicht verletzten."),
        b("Henry Ford", "USA", 1913, "verbesserer",
          "Ließ ab 1913 Autos am Fließband bauen. Dadurch wurden sie so billig, dass sich viele Familien eines leisten konnten."),
    ],
    "konzept_seit": "Selbstfahrende Wagen mit Dampf seit 1769, mit Verbrennungsmotor seit etwa 1863.",
    "verbreitung": "Benz verkaufte seine ersten Wagen nur mühsam, vor allem über einen Händler in Paris; Frankreich war in den 1890er-Jahren das Land der ersten Autorennen und vieler Hersteller. Den Massendurchbruch brachten Fließband und niedrige Preise in den USA ab 1913. Dass Marcus in Deutschland kaum bekannt ist, liegt auch daran, dass die Nationalsozialisten ihn wegen seiner jüdischen Herkunft aus Lexika strichen.",
    "credits": "Benz gilt zu Recht als Vater des praktisch brauchbaren Benzin-Autos, mit Daimler und Maybach als fast gleichzeitigen Erfindern. Das allererste Auto war sein Wagen aber nicht – Cugnot, Lenoir und Marcus waren früher dran. Und ohne Bertha Benz' mutige Fahrt hätte sich die Erfindung wohl langsamer durchgesetzt.",
    "ampel": "teils",
    "quellen": [
        q("Wikipedia (englisch): Benz Patent-Motorwagen", W + "Benz_Patent-Motorwagen"),
        q("Wikipedia (englisch): Bertha Benz", W + "Bertha_Benz"),
        q("Wikipedia (englisch): Siegfried Marcus", W + "Siegfried_Marcus"),
        q("Wikipedia (englisch): George B. Selden", W + "George_B._Selden"),
        q("Google Patents: US549160 Road Engine (Selden)", GP + "US549160"),
    ],
})

# 6 Motorrad
E.append({
    "id": "motorrad",
    "name": "Motorrad",
    "bekannt_als": {
        "person": "Gottlieb Daimler und Wilhelm Maybach",
        "jahr": 1885,
        "was": "erstes Motorrad (der „Reitwagen“)",
        "patent": "Deutsches Reichspatent von 1885",
    },
    "wirklich_zuerst": "Zweiräder mit Motor gab es schon früher – allerdings mit Dampf: Um 1868 bauten Louis-Guillaume Perreaux in Frankreich und Sylvester Roper in den USA kleine Dampfmaschinen in Fahrräder ein. Daimlers „Reitwagen“ von 1885 war das erste Zweirad mit Benzinmotor; eigentlich war er ein Versuchsfahrzeug für den Motor und hatte zwei Stützräder.",
    "beteiligte": [
        b("Louis-Guillaume Perreaux", "Frankreich", 1868, "vorlaeufer",
          "Setzte eine kleine Dampfmaschine in ein Tretkurbel-Fahrrad der Werkstatt Michaux. Das Fahrzeug fuhr, blieb aber ein Einzelstück.",
          "um 1868–1871"),
        b("Sylvester Roper", "USA", 1868, "parallel",
          "Baute in Boston etwa zur gleichen Zeit ein Zweirad mit Dampfantrieb.",
          "um 1867–1869"),
        b("Gottlieb Daimler und Wilhelm Maybach", "Deutschland", 1885, "durchbruch",
          "Bauten ihren kleinen Benzinmotor in ein hölzernes Zweirad, um ihn zu erproben. Daimlers Sohn Paul fuhr damit im November 1885 von Cannstatt nach Untertürkheim; das Original verbrannte 1903."),
        b("Heinrich und Wilhelm Hildebrand mit Alois Wolfmüller", "Deutschland", 1894, "verbesserer",
          "Bauten in München das erste Motorrad, das in Serie hergestellt und verkauft wurde. Ihr Fahrzeug gilt auch als Ursprung des Wortes „Motorrad“."),
    ],
    "konzept_seit": "Seit etwa 1868 mit Dampf, seit 1885 mit Benzinmotor.",
    "verbreitung": "Nach 1894 bauten viele Firmen Motorräder, oft zuerst als Fahrräder mit Hilfsmotor. Weil Motorräder viel billiger waren als Autos, wurden sie für viele Menschen das erste eigene Kraftfahrzeug.",
    "credits": "Daimler und Maybach haben das erste Zweirad mit Benzinmotor gebaut – das stimmt. Dampf-Zweiräder gab es aber schon rund 17 Jahre früher, und das erste wirklich verkaufte Motorrad kam 1894 von Hildebrand und Wolfmüller. Daimler ging es eigentlich um den Motor, nicht ums Motorrad.",
    "ampel": "teils",
    "quellen": [
        q("Wikipedia (englisch): Daimler Reitwagen", W + "Daimler_Reitwagen"),
        q("Wikipedia (englisch): Michaux-Perreaux steam velocipede", W + "Michaux-Perreaux_steam_velocipede"),
        q("Wikipedia (englisch): Roper steam velocipede", W + "Roper_steam_velocipede"),
        q("Wikipedia (englisch): Hildebrand & Wolfmüller", W + "Hildebrand_%26_Wolfm%C3%BCller"),
    ],
    "zu_pruefen": ["Datum der ersten Fahrt Paul Daimlers (10. November 1885?)", "Herkunft des Wortes „Motorrad“"],
})

# 7 Dieselmotor
E.append({
    "id": "dieselmotor",
    "name": "Dieselmotor",
    "bekannt_als": {
        "person": "Rudolf Diesel",
        "jahr": 1893,
        "was": "Erfinder des Dieselmotors (Selbstzündung durch stark verdichtete Luft)",
        "patent": "Deutsches Reichspatent Nr. 67207 (angemeldet 1892, erteilt 1893)",
    },
    "wirklich_zuerst": "Die Zuschreibung stimmt im Kern: Die Idee, Luft so stark zu verdichten, dass der eingespritzte Brennstoff sich von selbst entzündet, stammt von Diesel. Etwas früher, 1890, ließ sich der Engländer Herbert Akroyd Stuart einen Ölmotor patentieren, der den Brennstoff an einem heißen Glühkopf entzündete – ein verwandter, aber anderer Weg mit viel weniger Verdichtung.",
    "beteiligte": [
        b("Herbert Akroyd Stuart", "England", 1890, "parallel",
          "Ließ 1890 einen Glühkopfmotor patentieren, der ab 1891/92 gebaut wurde. Er lief mit Schweröl, zum Starten musste man den Glühkopf aber mit einer Lampe vorheizen."),
        b("Rudolf Diesel", "Deutschland", 1893, "patent",
          "Meldete 1892 sein Verfahren zum Patent an und beschrieb es 1893 in einer Schrift über einen „rationellen Wärmemotor“. Sein ursprünglicher Plan – extrem hoher Druck, Kohlenstaub als Brennstoff – ließ sich so nicht umsetzen."),
        b("Rudolf Diesel und die Maschinenfabrik Augsburg", "Deutschland", 1897, "durchbruch",
          "Nach rund vier Jahren Versuchen lief 1897 in Augsburg der erste brauchbare Motor. Er nutzte etwa ein Viertel der Energie im Brennstoff – deutlich mehr als die Dampfmaschinen seiner Zeit."),
        b("Prosper L'Orange", "Deutschland", 1909, "verbesserer",
          "Entwickelte die Vorkammer, mit der Dieselmotoren kleiner und schneller laufen konnten – wichtig für Lastwagen und später Autos.",
          "um 1909"),
    ],
    "konzept_seit": "Seit 1892/1893 (Diesels Patent und Schrift); Glühkopf-Ölmotoren seit 1890.",
    "verbreitung": "Dieselmotoren waren sparsam und konnten billigere Brennstoffe nutzen; auf der Weltausstellung 1900 in Paris lief einer sogar mit Erdnussöl. Zuerst trieben sie Fabriken, Schiffe und U-Boote an, in den 1920er-Jahren auch Lastwagen und ab 1936 die ersten Serien-Pkw. Diesel verkaufte Lizenzen in viele Länder, musste aber auch lange Patentstreitigkeiten führen.",
    "credits": "Diesel verdient die Ehre: Der Motor trägt zu Recht seinen Namen, auch wenn die Maschine, die schließlich lief, anders arbeitete als in seiner ersten Theorie. Akroyd Stuart verdient Anerkennung für einen eigenen, früheren Weg zur Selbstzündung, und viele Ingenieure in Augsburg haben den Motor erst zum Laufen gebracht.",
    "ampel": "stimmt",
    "quellen": [
        q("Wikipedia (englisch): Rudolf Diesel", W + "Rudolf_Diesel"),
        q("Wikipedia (englisch): Diesel engine", W + "Diesel_engine"),
        q("Wikipedia (englisch): Herbert Akroyd Stuart", W + "Herbert_Akroyd_Stuart"),
        q("Wikipedia (englisch): Hot-bulb engine", W + "Hot-bulb_engine"),
    ],
    "zu_pruefen": ["Jahr der Vorkammer von Prosper L'Orange (um 1909)", "Erdnussöl-Vorführung 1900"],
})

# 8 Luftreifen
E.append({
    "id": "luftreifen",
    "name": "Luftreifen",
    "bekannt_als": {
        "person": "John Boyd Dunlop",
        "jahr": 1888,
        "was": "Erfinder des Luftreifens",
        "patent": "Britisches Patent von 1888 – später für ungültig erklärt",
    },
    "wirklich_zuerst": "Der Schotte Robert William Thomson ließ sich schon 1845 einen luftgefüllten Reifen patentieren – 43 Jahre vor Dunlop. Er testete ihn erfolgreich an Kutschen in London, doch Gummi war damals teuer, und die Erfindung geriet in Vergessenheit.",
    "beteiligte": [
        b("Robert William Thomson", "Schottland", 1845, "patent",
          "Erhielt 1845 ein britisches Patent auf „Luftreifen“ aus einem aufblasbaren Schlauch in einer Lederhülle; Patente in Frankreich und den USA folgten. Kutschen fuhren damit leiser und ruhiger, durchgesetzt hat sich der Reifen aber nicht."),
        b("John Boyd Dunlop", "Schottland / Irland (Belfast)", 1888, "durchbruch",
          "Baute 1887 als Tierarzt in Belfast für das Dreirad seines Sohnes einen Reifen aus Gummischlauch und ließ ihn 1888 patentieren. Thomsons Patent kannte er offenbar nicht.",
          "1887/1888"),
        b("André und Édouard Michelin", "Frankreich", 1891, "verbesserer",
          "Entwickelten einen Luftreifen, den man abnehmen und schnell flicken konnte. 1891 gewann ein Radrennfahrer damit das lange Rennen Paris–Brest–Paris."),
    ],
    "konzept_seit": "Seit 1845 (Thomsons Patent).",
    "verbreitung": "1889 gewann ein Radrennfahrer in Belfast mit Dunlops Reifen mehrere Rennen, und plötzlich wollten alle Luftreifen haben. Dunlop gründete mit Geldgebern eine Firma; als sein Patent wegen Thomsons älterem Patent für ungültig erklärt wurde, lief das Geschäft schon. Das Fahrrad-Fieber der 1890er-Jahre und danach das Auto machten den Luftreifen zum Massenprodukt.",
    "credits": "Die Ehre der Erfindung gehört Robert William Thomson, der den Luftreifen zuerst erdachte, patentierte und erprobte. Dunlop hat ihn unabhängig neu erfunden und, anders als Thomson, zur richtigen Zeit – im Fahrrad-Boom – zum Erfolg geführt. Die Brüder Michelin machten ihn reparierbar und alltagstauglich.",
    "ampel": "teils",
    "quellen": [
        q("Wikipedia (englisch): Robert William Thomson", W + "Robert_William_Thomson"),
        q("Wikipedia (englisch): John Boyd Dunlop", W + "John_Boyd_Dunlop"),
        q("Wikipedia (englisch): Tire", W + "Tire"),
    ],
})

# 9 Dampflokomotive
E.append({
    "id": "dampflokomotive",
    "name": "Dampflokomotive",
    "bekannt_als": {
        "person": "George Stephenson",
        "jahr": 1825,
        "was": "Erfinder der Dampflokomotive",
    },
    "wirklich_zuerst": "Die erste Dampflokomotive, die auf Schienen eine Last zog, baute Richard Trevithick: Am 21. Februar 1804 zog sie in Wales 10 Tonnen Eisen und rund 70 Menschen. Auch die ersten Loks im Dauerbetrieb – 1812 die „Salamanca“ bei Leeds und ab 1813/14 die „Puffing Billy“ – stammten nicht von Stephenson.",
    "beteiligte": [
        b("Richard Trevithick", "England (Cornwall)", 1804, "vorlaeufer",
          "Seine Lokomotive fuhr bei Pen-y-darren (Wales) rund 16 Kilometer weit, zerbrach aber die damals schwachen Schienen. 1808 ließ er in London Fahrgäste gegen Eintritt im Kreis fahren."),
        b("Matthew Murray und John Blenkinsop", "England", 1812, "vorlaeufer",
          "Bauten die „Salamanca“ für eine Kohlenbahn bei Leeds – die erste Dampflok, die im regelmäßigen Betrieb Geld einbrachte. Sie lief mit einem Zahnrad auf einer Zahnstange."),
        b("William Hedley", "England", 1813, "parallel",
          "Baute für eine Kohlengrube in Wylam die „Puffing Billy“ und zeigte, dass glatte Räder auf glatten Schienen genug Halt haben. Sie ist die älteste erhaltene Dampflok der Welt.",
          "1813/1814"),
        b("George Stephenson", "England", 1825, "durchbruch",
          "Baute ab 1814 Loks für Kohlengruben und 1825 die „Locomotion“ für die Bahn Stockton–Darlington, die erste öffentliche Eisenbahn mit Dampflok. Seine Spurweite von 1435 Millimetern ist bis heute in vielen Ländern Standard."),
        b("Robert Stephenson", "England", 1829, "verbesserer",
          "George Stephensons Sohn konstruierte maßgeblich die „Rocket“, die 1829 das Lok-Wettrennen von Rainhill gewann. Ihr Kessel mit vielen Rohren wurde zum Vorbild für fast alle späteren Dampfloks."),
    ],
    "konzept_seit": "Schienenwege mit Pferden gab es in Bergwerken schon seit dem 16. Jahrhundert; die Dampflok seit 1804.",
    "verbreitung": "Die Bahn Liverpool–Manchester (1830) fuhr als erste ganz mit Dampf, nach Fahrplan und für Personen und Güter – danach baute die ganze Welt Eisenbahnen. In Deutschland fuhr 1835 der „Adler“ von Nürnberg nach Fürth; die Lok kam aus der Fabrik der Stephensons in England, mitsamt englischem Lokführer. Kohle, Eisen und das Geld der Industrie trieben den Bahnbau voran.",
    "credits": "Stephenson hat die Dampflok nicht erfunden – das war Trevithick, 21 Jahre früher. Stephenson und sein Sohn Robert haben aber aus vielen Einzelideen ein zuverlässiges Eisenbahnsystem gemacht, mit Strecken, Spurweite und guten Loks. Dafür nennt man George Stephenson zu Recht den „Vater der Eisenbahn“.",
    "ampel": "mythos",
    "quellen": [
        q("Wikipedia (englisch): Richard Trevithick", W + "Richard_Trevithick"),
        q("Wikipedia (englisch): Penydarren locomotive", W + "Penydarren_locomotive"),
        q("Wikipedia (englisch): Salamanca (locomotive)", W + "Salamanca_(locomotive)"),
        q("Wikipedia (englisch): Puffing Billy (locomotive)", W + "Puffing_Billy_(locomotive)"),
        q("Wikipedia (englisch): George Stephenson", W + "George_Stephenson"),
        q("Wikipedia (englisch): Rainhill trials", W + "Rainhill_trials"),
        q("Wikipedia: Bayerische Ludwigsbahn", D + "Bayerische_Ludwigsbahn"),
    ],
})

# 10 Elektrische Bahn
E.append({
    "id": "elektrische_bahn",
    "name": "Elektrische Eisenbahn und Straßenbahn",
    "bekannt_als": {
        "person": "Werner von Siemens",
        "jahr": 1879,
        "was": "erste elektrische Eisenbahn der Welt (Berliner Gewerbeausstellung)",
    },
    "wirklich_zuerst": "Elektrische Lokomotiven gab es schon vorher, allerdings mit Batterien: 1842 testete der Schotte Robert Davidson seine Lok „Galvani“ zwischen Edinburgh und Glasgow, und um 1835 zeigte Thomas Davenport in den USA ein kleines Modell. Neu war 1879 bei Siemens, dass der Strom über eine Schiene von außen kam und echte Fahrgäste mitfuhren.",
    "beteiligte": [
        b("Thomas Davenport", "USA", 1835, "vorlaeufer",
          "Baute einen der ersten brauchbaren Elektromotoren und ließ damit ein kleines Bahnmodell im Kreis fahren.",
          "um 1835"),
        b("Robert Davidson", "Schottland", 1842, "vorlaeufer",
          "Seine batteriebetriebene Lok „Galvani“ fuhr kaum schneller als ein Fußgänger, und die Batterien waren schnell leer. Berichten zufolge wurde sie von Bahnarbeitern zerstört, die um ihre Arbeit fürchteten."),
        b("Werner von Siemens", "Deutschland", 1879, "durchbruch",
          "Ließ auf der Berliner Gewerbeausstellung eine kleine E-Lok mit drei offenen Wagen auf einem Rundkurs fahren; der Strom kam über eine Mittelschiene. Während der Ausstellung fuhren Zehntausende Besucher mit."),
        b("Frank J. Sprague", "USA", 1888, "verbesserer",
          "Baute 1888 in Richmond (Virginia) das erste große elektrische Straßenbahnnetz, das zuverlässig lief. Danach wurden Pferdebahnen in vielen Städten schnell ersetzt."),
    ],
    "konzept_seit": "Seit den 1830er-Jahren (Modelle und Versuche mit Batterie).",
    "verbreitung": "1881 fuhr in Groß-Lichterfelde bei Berlin die erste elektrische Straßenbahn im Linienbetrieb, 1890 in London die erste elektrische U-Bahn tief unter der Erde. Strom aus Kraftwerken statt aus Batterien machte die Bahnen billig und sauber; Elektrofirmen verdienten an Bahnen, Motoren und Kraftwerken zugleich.",
    "credits": "Siemens gebührt die Ehre für die erste praktisch brauchbare elektrische Bahn mit Strom von außen – das Prinzip aller heutigen E-Loks und Straßenbahnen. Die allererste Elektro-Lok war es aber nicht; Davenport und Davidson waren früher, ihnen fehlte nur eine gute Stromquelle.",
    "ampel": "teils",
    "quellen": [
        q("Wikipedia (englisch): Robert Davidson (inventor)", W + "Robert_Davidson_(inventor)"),
        q("Wikipedia (englisch): Thomas Davenport (inventor)", W + "Thomas_Davenport_(inventor)"),
        q("Wikipedia (englisch): Werner von Siemens", W + "Werner_von_Siemens"),
        q("Wikipedia (englisch): Gross-Lichterfelde Tramway", W + "Gross-Lichterfelde_Tramway"),
        q("Wikipedia (englisch): Frank J. Sprague", W + "Frank_J._Sprague"),
    ],
    "zu_pruefen": ["Davenports Bahnmodell: Jahr 1835"],
})

# 11 Dampfschiff
E.append({
    "id": "dampfschiff",
    "name": "Dampfschiff",
    "bekannt_als": {
        "person": "Robert Fulton",
        "jahr": 1807,
        "was": "Erfinder des Dampfschiffs",
    },
    "wirklich_zuerst": "Der Franzose Claude de Jouffroy d'Abbans fuhr schon am 15. Juli 1783 mit seinem Dampfschiff „Pyroscaphe“ auf der Saône bei Lyon flussaufwärts. In den USA betrieb John Fitch ab 1790 sogar einen regelmäßigen Dampfschiff-Dienst auf dem Delaware – 17 Jahre vor Fulton, aber mit Verlust.",
    "beteiligte": [
        b("Denis Papin", "Frankreich (tätig in Deutschland)", 1707, "vorlaeufer",
          "Beschrieb schon um 1690, wie Dampf ein Schiff antreiben könnte. Sein Boot, mit dem er 1707 auf der Fulda fuhr, wurde aber wohl mit Muskelkraft über Schaufelräder bewegt, nicht mit Dampf."),
        b("Claude de Jouffroy d'Abbans", "Frankreich", 1783, "vorlaeufer",
          "Sein Raddampfer fuhr 1783 etwa eine Viertelstunde lang gegen die Strömung. Ein Privileg bekam er nicht, und die Französische Revolution beendete seine Pläne."),
        b("John Fitch", "USA", 1787, "parallel",
          "Zeigte 1787 auf dem Delaware ein Dampfboot und fuhr ab 1790 mit Fahrgästen zwischen Philadelphia und Burlington. Er bekam 1791 ein US-Patent, ging aber pleite.",
          "1787–1790"),
        b("William Symington", "Schottland", 1803, "parallel",
          "Sein Schleppdampfer „Charlotte Dundas“ zog 1803 auf einem schottischen Kanal zwei beladene Kähne. Die Kanalbesitzer fürchteten aber, die Wellen würden die Ufer beschädigen."),
        b("Robert Fulton", "USA", 1807, "durchbruch",
          "Sein Dampfschiff (später „Clermont“ genannt) fuhr im August 1807 in 32 Stunden von New York nach Albany, rund 240 Kilometer. Mit einer Dampfmaschine aus England und einem reichen Partner, der ein Fahrrecht ohne Konkurrenz in New York besaß, wurde es das erste dauerhaft erfolgreiche Dampfschiff."),
        b("Henry Bell", "Schottland", 1812, "verbesserer",
          "Seine „Comet“ fuhr ab 1812 auf dem Fluss Clyde – der erste regelmäßige Dampfschiff-Dienst für Fahrgäste in Europa."),
    ],
    "konzept_seit": "Seit etwa 1690 (Papins Idee); das erste fahrende Dampfschiff 1783.",
    "verbreitung": "Fulton hatte, was den anderen fehlte: Geld, eine gute Dampfmaschine und eine Strecke ohne Konkurrenz. Danach verbreiteten sich Raddampfer schnell auf Flüssen in den USA und Europa; über den Atlantik fuhren Dampfschiffe ab 1838 regelmäßig.",
    "credits": "Fulton hat das Dampfschiff nicht erfunden, aber als Erster dauerhaft wirtschaftlich betrieben. Die Ehre der ersten Fahrt gebührt Jouffroy d'Abbans, die des ersten Liniendienstes John Fitch; Symington zeigte früh, dass Dampf auch schwere Lasten ziehen kann.",
    "ampel": "mythos",
    "quellen": [
        q("Wikipedia (englisch): Robert Fulton", W + "Robert_Fulton"),
        q("Wikipedia (englisch): North River Steamboat", W + "North_River_Steamboat"),
        q("Wikipedia (englisch): Claude de Jouffroy", W + "Claude_de_Jouffroy"),
        q("Wikipedia (englisch): John Fitch (inventor)", W + "John_Fitch_(inventor)"),
        q("Wikipedia (englisch): Charlotte Dundas", W + "Charlotte_Dundas"),
        q("Wikipedia (englisch): Denis Papin", W + "Denis_Papin"),
        q("Wikipedia (englisch): PS Comet", W + "PS_Comet"),
    ],
    "zu_pruefen": ["Fitchs US-Patent 1791"],
})

# 12 Schiffsschraube
E.append({
    "id": "schiffsschraube",
    "name": "Schiffsschraube",
    "bekannt_als": {
        "person": "Josef Ressel",
        "jahr": 1827,
        "was": "Erfinder der Schiffsschraube",
        "patent": "Österreichisches Privileg (Patent), 1827",
    },
    "wirklich_zuerst": "Die Idee, ein Boot mit einer Schraube anzutreiben, ist älter: Das Ein-Mann-U-Boot „Turtle“ von David Bushnell hatte 1775 eine handgekurbelte Schraube, und John Stevens fuhr in den USA um 1804 mit einem kleinen Dampfboot mit zwei Schrauben. Ressel ließ sich 1827 in Österreich eine Schiffsschraube schützen und erprobte sie 1829 an einem Dampfschiff.",
    "beteiligte": [
        b("David Bushnell", "USA", 1775, "vorlaeufer",
          "Sein Ein-Mann-U-Boot „Turtle“ wurde mit einer Schraube angetrieben, die der Fahrer per Hand kurbelte."),
        b("John Stevens", "USA", 1804, "vorlaeufer",
          "Baute ein kleines Dampfboot mit zwei Schiffsschrauben und fuhr damit auf dem Hudson. Durchgesetzt hat er die Schraube nicht.",
          "um 1804"),
        b("Josef Ressel", "Österreich (geboren in Böhmen)", 1827, "patent",
          "Ließ sich 1827 eine Schiffsschraube patentieren und erprobte sie 1829 in Triest am Dampfschiff „Civetta“. Ein Rohr der Dampfmaschine platzte, und die Behörden verboten weitere Versuche."),
        b("Francis Pettit Smith", "England", 1836, "parallel",
          "Meldete 1836 ein Patent auf eine Schiffsschraube an und baute 1839 die „Archimedes“, das erste seegehende Dampfschiff mit Schraube."),
        b("John Ericsson", "Schweden / USA", 1836, "parallel",
          "Ließ im selben Jahr in England eine eigene Schraube patentieren und baute später in den USA das erste Kriegsschiff mit Dampf und Schraubenantrieb."),
    ],
    "konzept_seit": "Schrauben-Antrieb seit dem 18. Jahrhundert (Bushnell 1775); für Dampfschiffe ab etwa 1804.",
    "verbreitung": "Die britische Marine ließ 1845 zwei ähnlich starke Schiffe – eins mit Schaufelrädern, eins mit Schraube – gegeneinander ziehen; das Schraubenschiff gewann. Weil die Schraube geschützt unter Wasser liegt und mehr Platz für Ladung lässt, verdrängte sie die Schaufelräder auf See innerhalb weniger Jahrzehnte.",
    "credits": "Die Schiffsschraube hat nicht einer allein erfunden: Ressel, Smith und Ericsson kamen fast gleichzeitig darauf, und Stevens war noch früher. In Österreich und Tschechien gilt Ressel als Erfinder, in England Smith, in Schweden und den USA Ericsson – fair ist, alle zu nennen.",
    "ampel": "teils",
    "quellen": [
        q("Wikipedia (englisch): Josef Ressel", W + "Josef_Ressel"),
        q("Wikipedia (englisch): Francis Pettit Smith", W + "Francis_Pettit_Smith"),
        q("Wikipedia (englisch): John Ericsson", W + "John_Ericsson"),
        q("Wikipedia (englisch): SS Archimedes", W + "SS_Archimedes"),
        q("Wikipedia (englisch): Turtle (submersible)", W + "Turtle_(submersible)"),
        q("Wikipedia (englisch): HMS Rattler (1843)", W + "HMS_Rattler_(1843)"),
    ],
    "zu_pruefen": ["Stevens' Schraubenboot: Jahr um 1804"],
})

# 13 Heißluftballon
E.append({
    "id": "heissluftballon",
    "name": "Heißluftballon",
    "bekannt_als": {
        "person": "Joseph-Michel und Jacques-Étienne Montgolfier",
        "jahr": 1783,
        "was": "Erfinder des Heißluftballons",
    },
    "wirklich_zuerst": "Kleine Heißluft-Laternen kannte man in China schon viele Jahrhunderte früher, und 1709 ließ der Priester Bartolomeu de Gusmão in Lissabon vor dem portugiesischen König einen kleinen Heißluftballon in einem Saal aufsteigen. Den ersten großen Ballon, der Tiere und dann Menschen trug, bauten aber die Brüder Montgolfier 1783.",
    "beteiligte": [
        b("Bartolomeu de Gusmão", "Portugal (geboren in Brasilien)", 1709, "vorlaeufer",
          "Ließ am 8. August 1709 vor dem König einen kleinen Papierballon mit Feuer aufsteigen. Größere Versuche folgten nicht."),
        b("Joseph-Michel und Jacques-Étienne Montgolfier", "Frankreich", 1783, "durchbruch",
          "Ließen am 4. Juni 1783 in Annonay einen großen Ballon aus Stoff und Papier öffentlich aufsteigen. Im September flogen in Versailles vor dem König ein Schaf, eine Ente und ein Hahn mit."),
        b("Jean-François Pilâtre de Rozier und François Laurent d'Arlandes", "Frankreich", 1783, "durchbruch",
          "Machten am 21. November 1783 in Paris in einem Montgolfier-Ballon die erste freie Ballonfahrt von Menschen, etwa 25 Minuten lang."),
        b("Jacques Charles", "Frankreich", 1783, "parallel",
          "Ließ im August 1783 einen Ballon mit Wasserstoff steigen und fuhr am 1. Dezember 1783 selbst mit – nur zehn Tage nach dem ersten Heißluftflug. Gasballone flogen länger und höher."),
        b("Ed Yost", "USA", 1960, "verbesserer",
          "Baute 1960 den ersten modernen Heißluftballon mit Propangasbrenner und Hülle aus Kunstfaser. Darauf beruhen fast alle heutigen Heißluftballone."),
    ],
    "konzept_seit": "Himmelslaternen in China seit vielen Jahrhunderten; Gusmãos Modell 1709.",
    "verbreitung": "Die Ballonfahrten von 1783 lösten in Europa eine riesige Begeisterung aus, Tausende Zuschauer kamen. Zum Reisen taugten Ballone kaum, weil man sie nicht lenken kann – sie wurden für Wetterbeobachtung, im Militär zum Ausspähen und als Sport genutzt.",
    "credits": "Die Brüder Montgolfier verdienen die Ehre zu Recht: Sie bauten den ersten Ballon, der Menschen in die Luft trug. Gusmão war ein früher Vorläufer, und Jacques Charles erfand fast gleichzeitig den Gasballon.",
    "ampel": "stimmt",
    "quellen": [
        q("Wikipedia (englisch): Montgolfier brothers", W + "Montgolfier_brothers"),
        q("Wikipedia (englisch): Bartolomeu de Gusmão", W + "Bartolomeu_de_Gusm%C3%A3o"),
        q("Wikipedia (englisch): Jacques Charles", W + "Jacques_Charles"),
        q("Wikipedia (englisch): Hot air balloon", W + "Hot_air_balloon"),
    ],
})

# 14 Luftschiff
E.append({
    "id": "luftschiff",
    "name": "Luftschiff",
    "bekannt_als": {
        "person": "Ferdinand Graf von Zeppelin",
        "jahr": 1900,
        "was": "Erfinder des Luftschiffs",
    },
    "wirklich_zuerst": "Das erste lenkbare Luftschiff mit Motor flog schon 1852: Henri Giffard fuhr mit einer kleinen Dampfmaschine rund 27 Kilometer von Paris aus. 1884 gelang Charles Renard und Arthur Krebs mit der elektrisch angetriebenen „La France“ der erste Rundflug zurück zum Startplatz. Zeppelins Leistung war das große, starre Luftschiff mit einem Gerüst aus Leichtmetall (erster Flug 1900).",
    "beteiligte": [
        b("Henri Giffard", "Frankreich", 1852, "vorlaeufer",
          "Flog am 24. September 1852 mit einem zigarrenförmigen, dampfgetriebenen Ballon. Gegen den Wind kam er nicht an und konnte nicht zurückfliegen."),
        b("Charles Renard und Arthur Krebs", "Frankreich", 1884, "vorlaeufer",
          "Flogen am 9. August 1884 mit ihrem Luftschiff „La France“ einen Rundkurs von rund 8 Kilometern und landeten wieder am Start – das erste wirklich steuerbare Luftschiff."),
        b("David Schwarz", "Österreich-Ungarn", 1897, "vorlaeufer",
          "Entwarf ein starres Luftschiff mit Hülle aus Aluminium. Er starb Anfang 1897; im November stieg es in Berlin-Tempelhof auf und wurde bei der Landung zerstört. Ob Zeppelin Ideen von ihm übernahm, ist umstritten."),
        b("Ferdinand Graf von Zeppelin", "Deutschland", 1900, "durchbruch",
          "Ließ am 2. Juli 1900 über dem Bodensee sein erstes Starrluftschiff aufsteigen. Nach einem Unglück 1908 brachte eine Spendenaktion im ganzen Land das Geld, um weiterzumachen."),
        b("Alberto Santos-Dumont", "Brasilien (lebte in Paris)", 1901, "parallel",
          "Umrundete 1901 mit einem kleinen Luftschiff ohne Gerüst den Eiffelturm und gewann damit einen hohen Preis. Seine Luftschiffe waren klein und wendig, ganz anders als Zeppelins Riesen."),
    ],
    "konzept_seit": "Seit 1783 träumte man vom lenkbaren Ballon; der erste Flug mit Motor gelang 1852.",
    "verbreitung": "Ab 1910 beförderte eine deutsche Luftschiff-Gesellschaft – die erste Fluggesellschaft der Welt – Fahrgäste mit Zeppelinen. Im Ersten Weltkrieg wurden Luftschiffe auch für Bombenangriffe eingesetzt. Nach dem Brand der mit Wasserstoff gefüllten „Hindenburg“ 1937 in Lakehurst (USA) endete die Zeit der großen Passagier-Luftschiffe; Flugzeuge waren inzwischen schneller und sicherer.",
    "credits": "Zeppelin hat das Luftschiff nicht erfunden, aber das große Starrluftschiff zum Erfolg gebracht – so sehr, dass sein Name fast ein anderes Wort für Luftschiff wurde. Die ersten lenkbaren Luftschiffe stammen von Giffard sowie von Renard und Krebs in Frankreich.",
    "ampel": "teils",
    "quellen": [
        q("Wikipedia (englisch): Ferdinand von Zeppelin", W + "Ferdinand_von_Zeppelin"),
        q("Wikipedia (englisch): Henri Giffard", W + "Henri_Giffard"),
        q("Wikipedia (englisch): La France (airship)", W + "La_France_(airship)"),
        q("Wikipedia (englisch): David Schwarz (aviation inventor)", W + "David_Schwarz_(aviation_inventor)"),
        q("Wikipedia (englisch): DELAG", W + "DELAG"),
        q("Wikipedia (englisch): Hindenburg disaster", W + "Hindenburg_disaster"),
    ],
})

# 15 Gleitflug
E.append({
    "id": "gleitflug",
    "name": "Gleitflugzeug (Fliegen mit Tragflächen)",
    "bekannt_als": {
        "person": "Otto Lilienthal",
        "jahr": 1891,
        "was": "erster Mensch, der mit Flügeln fliegen konnte",
    },
    "wirklich_zuerst": "Der Engländer George Cayley beschrieb schon 1799 das Grundprinzip des Flugzeugs mit festen Flügeln, Leitwerk und eigenem Antrieb. Um 1849 und 1853 ließ er einen Jungen und seinen Kutscher mit Gleitern kurze Strecken fliegen – die ältesten bekannten Gleitflüge von Menschen mit festen Tragflächen, auch wenn der Bericht über den Kutscher erst aus späteren Erinnerungen stammt. Lilienthal war der Erste, der ab 1891 immer wieder, planmäßig und mit Fotos belegt flog.",
    "beteiligte": [
        b("Albrecht Berblinger", "Deutschland (Ulm)", 1811, "vorlaeufer",
          "Der „Schneider von Ulm“ wollte 1811 mit einem selbst gebauten Gleiter über die Donau fliegen und stürzte ins Wasser. Er wurde verspottet, gilt heute aber als mutiger Pionier."),
        b("George Cayley", "England", 1799, "vorlaeufer",
          "Zeichnete 1799 ein Flugzeug mit festen Flügeln, Leitwerk und Antrieb und erforschte, wie Auftrieb entsteht. 1853 flog sein Kutscher mit einem Gleiter über ein kleines Tal.",
          "1799–1853"),
        b("Otto Lilienthal", "Deutschland", 1891, "durchbruch",
          "Machte ab 1891 rund 2000 Gleitflüge und schaffte Strecken bis etwa 250 Meter. Er baute einen Gleiter auch in kleiner Serie zum Verkauf; 1896 stürzte er ab und starb."),
        b("Octave Chanute", "USA (geboren in Frankreich)", 1896, "verbesserer",
          "Baute 1896 einen stabilen Doppeldecker-Gleiter und sammelte das Wissen der Flugpioniere. Die Brüder Wright tauschten sich viel mit ihm aus."),
    ],
    "konzept_seit": "Legenden von Turmspringern mit Flügeln gibt es seit dem Mittelalter (z. B. Mönch Eilmer in England um 1010); das wissenschaftliche Konzept seit 1799 (Cayley).",
    "verbreitung": "Lilienthals Fotos gingen um die Welt und zeigten: Ein Mensch kann mit Flügeln fliegen. Seine Messungen und sein Buch „Der Vogelflug als Grundlage der Fliegekunst“ (1889) nutzten die Brüder Wright für ihre eigenen Versuche.",
    "credits": "Lilienthal war nicht der erste Mensch in der Luft – Ballonfahrer flogen seit 1783, und Cayleys Gleiter flogen rund 40 Jahre vor ihm. Aber er war der Erste, der das Fliegen mit Flügeln planmäßig übte, maß und aufschrieb; ohne ihn hätten die Wrights wohl länger gebraucht. Cayley gebührt die Ehre für die Grundidee des Flugzeugs.",
    "ampel": "teils",
    "quellen": [
        q("Wikipedia (englisch): Otto Lilienthal", W + "Otto_Lilienthal"),
        q("Wikipedia (englisch): George Cayley", W + "George_Cayley"),
        q("Wikipedia (englisch): Octave Chanute", W + "Octave_Chanute"),
        q("Wikipedia (englisch): Albrecht Berblinger", W + "Albrecht_Berblinger"),
    ],
})

# 16 Motorflugzeug
E.append({
    "id": "motorflugzeug",
    "name": "Motorflugzeug",
    "bekannt_als": {
        "person": "Orville und Wilbur Wright",
        "jahr": 1903,
        "was": "erster gesteuerter Motorflug mit einem Flugzeug",
        "patent": "US 821,393 „Flying-Machine“ (angemeldet 23. März 1903, erteilt 22. Mai 1906)",
    },
    "wirklich_zuerst": "Die Zuschreibung hält der Prüfung weitgehend stand. Frühere Versuche – etwa Clément Aders Hüpfer 1890 in Frankreich – waren ungesteuert und kamen kaum vom Boden weg. Gustav Weißkopf (Gustave Whitehead) soll schon 1901 in den USA geflogen sein, doch dafür gibt es kein Foto, nur Zeitungsberichte und spätere Aussagen; die meisten Fachleute halten das für nicht bewiesen.",
    "beteiligte": [
        b("Clément Ader", "Frankreich", 1890, "vorlaeufer",
          "Sein dampfgetriebenes Flugzeug „Éole“ hob am 9. Oktober 1890 etwa 50 Meter weit knapp vom Boden ab, ließ sich aber nicht steuern. Von ihm stammt das französische Wort „avion“ für Flugzeug."),
        b("Gustav Weißkopf (Gustave Whitehead)", "Deutschland / USA", 1901, "vorlaeufer",
          "Der aus Leutershausen in Bayern stammende Mechaniker soll am 14. August 1901 in Connecticut einen Motorflug gemacht haben. Ein Foto fehlt; ob er wirklich flog, ist bis heute umstritten.",
          "1901 (umstritten)"),
        b("Samuel Langley", "USA", 1903, "parallel",
          "Sein großes Motorflugzeug stürzte im Oktober und Dezember 1903 beim Start in den Fluss Potomac. Er hatte viel Geld vom Staat bekommen, die Wrights bezahlten alles selbst aus ihrer Fahrradwerkstatt."),
        b("Orville und Wilbur Wright", "USA", 1903, "durchbruch",
          "Am 17. Dezember 1903 flog Orville bei Kitty Hawk 12 Sekunden und 37 Meter weit; der vierte Flug des Tages mit Wilbur dauerte 59 Sekunden über 260 Meter. Entscheidend war ihre Steuerung um alle drei Achsen, die sie mit Windkanal und Gleitern entwickelt hatten."),
        b("Alberto Santos-Dumont", "Brasilien (lebte in Paris)", 1906, "parallel",
          "Flog am 12. November 1906 in Paris vor Zeugen und Messrichtern 220 Meter weit – ohne Startschiene, auf eigenen Rädern. In Europa und Brasilien galt er deshalb lange als erster Flieger, weil die Wrights bis 1908 kaum öffentlich flogen."),
    ],
    "konzept_seit": "Seit 1799 (Cayleys Entwurf); Versuche mit Motor seit den 1890er-Jahren.",
    "verbreitung": "Die Wrights hielten ihre Flüge geheim, bis ihr Patent erteilt war und sie Käufer suchten; erst 1908 flogen sie öffentlich in Frankreich und den USA – und überzeugten die Zweifler. Danach stritten sie jahrelang vor Gericht um ihr Patent. Der Erste Weltkrieg machte das Flugzeug dann in wenigen Jahren zur Massenmaschine.",
    "credits": "Den Wrights gebührt die Ehre für den ersten gesteuerten, wiederholbaren Motorflug – das ist mit Foto, Zeugen und Tagebüchern gut belegt. Santos-Dumont verdient Anerkennung für den ersten öffentlich gemessenen Motorflug in Europa. Weißkopfs Flug ist möglich, aber nicht bewiesen; dass sich das große Luftfahrtmuseum in Washington 1948 vertraglich verpflichtete, den Wright-Flieger als erstes Flugzeug zu nennen, hält den Streit bis heute am Leben.",
    "ampel": "stimmt",
    "quellen": [
        q("Wikipedia (englisch): Wright brothers", W + "Wright_brothers"),
        q("Wikipedia (englisch): Wright Flyer", W + "Wright_Flyer"),
        q("Google Patents: US821393 Flying-Machine", GP + "US821393"),
        q("Wikipedia (englisch): Gustave Whitehead", W + "Gustave_Whitehead"),
        q("Wikipedia (englisch): Santos-Dumont 14-bis", W + "Santos-Dumont_14-bis"),
        q("Wikipedia (englisch): Clément Ader", W + "Cl%C3%A9ment_Ader"),
        q("Wikipedia (englisch): Langley Aerodrome", W + "Langley_Aerodrome"),
        q("Wikipedia (englisch): Claims to the first powered flight", W + "Claims_to_the_first_powered_flight"),
    ],
})

# 17 Hubschrauber
E.append({
    "id": "hubschrauber",
    "name": "Hubschrauber",
    "bekannt_als": {
        "person": "Igor Sikorsky",
        "jahr": 1939,
        "was": "Erfinder des Hubschraubers",
    },
    "wirklich_zuerst": "Die Idee ist alt: Leonardo da Vinci zeichnete um 1490 eine „Luftschraube“, und in China gibt es seit langer Zeit einen kleinen Propeller als Spielzeug. Den ersten freien Flug mit einem Menschen an Bord meldete Paul Cornu 1907, und den ersten wirklich brauchbaren Hubschrauber flog Henrich Focke 1936 in Deutschland – drei Jahre vor Sikorsky.",
    "beteiligte": [
        b("Leonardo da Vinci", "Italien", 1490, "vorlaeufer",
          "Zeichnete eine schraubenförmige „Luftschraube“, die sich in die Luft drehen sollte. Gebaut wurde sie nie, und mit Muskelkraft hätte sie nicht fliegen können.",
          "um 1490"),
        b("Paul Cornu", "Frankreich", 1907, "vorlaeufer",
          "Hob am 13. November 1907 mit seinem Gerät mit zwei Rotoren für etwa 20 Sekunden knapp vom Boden ab. Steuern ließ es sich kaum, und manche Fachleute bezweifeln, dass es wirklich aus eigener Kraft flog."),
        b("Juan de la Cierva", "Spanien", 1923, "verbesserer",
          "Erfand den Tragschrauber, dessen Rotor sich im Fahrtwind von selbst dreht. Seine beweglich gelagerten Rotorblätter wurden später in Hubschraubern übernommen."),
        b("Henrich Focke", "Deutschland", 1936, "durchbruch",
          "Sein Hubschrauber mit zwei seitlichen Rotoren flog am 26. Juni 1936 zum ersten Mal und stellte bald Rekorde auf. 1938 flog die Pilotin Hanna Reitsch damit sogar in einer Halle in Berlin."),
        b("Igor Sikorsky", "Russland / USA", 1939, "durchbruch",
          "Flog 1939 einen Hubschrauber mit einem großen Hauptrotor und einem kleinen Heckrotor – die Bauweise fast aller heutigen Hubschrauber. Ab 1942 wurde sein Modell als erster Hubschrauber in Serie gebaut."),
    ],
    "konzept_seit": "Spielzeug-Propeller in China seit vielen Jahrhunderten; Leonardos Skizze um 1490.",
    "verbreitung": "Im Zweiten Weltkrieg bestellte das US-Militär Sikorskys Hubschrauber in Serie, danach wurden Hubschrauber für Rettung, Krankentransport und Polizei unverzichtbar. Die Bauweise mit Heckrotor setzte sich durch, weil sie einfach und gut steuerbar ist.",
    "credits": "Sikorsky hat den Hubschrauber nicht als Erster gebaut, aber die Form gefunden, die sich weltweit durchsetzte, und ihn als Erster in Serie gebracht. Der erste wirklich brauchbare Hubschrauber stammt von Henrich Focke; Cornu und andere Pioniere schafften davor nur kurze Hüpfer.",
    "ampel": "teils",
    "quellen": [
        q("Wikipedia (englisch): Igor Sikorsky", W + "Igor_Sikorsky"),
        q("Wikipedia (englisch): Sikorsky VS-300", W + "Sikorsky_VS-300"),
        q("Wikipedia (englisch): Focke-Wulf Fw 61", W + "Focke-Wulf_Fw_61"),
        q("Wikipedia (englisch): Paul Cornu", W + "Paul_Cornu"),
        q("Wikipedia (englisch): Juan de la Cierva", W + "Juan_de_la_Cierva"),
        q("Wikipedia (englisch): Helicopter", W + "Helicopter"),
    ],
})

# 18 Strahltriebwerk
E.append({
    "id": "strahltriebwerk",
    "name": "Düsentriebwerk (Strahltriebwerk)",
    "bekannt_als": {
        "person": "Frank Whittle",
        "jahr": 1930,
        "was": "Erfinder des Düsentriebwerks",
        "patent": "Britisches Patent, angemeldet am 16. Januar 1930",
    },
    "wirklich_zuerst": "Whittle meldete die Idee als Erster in brauchbarer Form zum Patent an, das erste Flugzeug mit Strahltriebwerk flog aber in Deutschland: Am 27. August 1939 startete ein Versuchsflugzeug von Ernst Heinkel mit dem Triebwerk von Hans von Ohain, der unabhängig von Whittle gearbeitet hatte. Ein französisches Patent von Maxime Guillaume beschrieb ein ähnliches Triebwerk schon 1921, gebaut wurde es aber nicht.",
    "beteiligte": [
        b("Maxime Guillaume", "Frankreich", 1921, "patent",
          "Ließ 1921 ein Strahltriebwerk mit Verdichter und Turbine patentieren. Mit den Werkstoffen seiner Zeit ließ es sich nicht bauen."),
        b("Frank Whittle", "England", 1930, "patent",
          "Meldete 1930 als junger Pilot der britischen Luftwaffe sein Triebwerk zum Patent an; 1935 ließ er das Patent aus Geldmangel verfallen. Sein erstes Triebwerk lief 1937 auf dem Prüfstand, am 15. Mai 1941 flog das erste britische Düsenflugzeug damit."),
        b("Hans von Ohain", "Deutschland", 1939, "durchbruch",
          "Entwickelte unabhängig von Whittle ein Strahltriebwerk und baute es zusammen mit dem Flugzeugbauer Ernst Heinkel. Am 27. August 1939 flog damit das erste Düsenflugzeug der Welt."),
    ],
    "konzept_seit": "Das Rückstoßprinzip zeigte schon Heron von Alexandria im 1. Jahrhundert mit einer Dampfkugel; Patente für Turbinen-Strahltriebwerke gibt es seit 1921 und 1930.",
    "verbreitung": "Im Zweiten Weltkrieg kamen ab 1944 die ersten Düsenjäger zum Einsatz. Ab 1952 flog das erste Düsen-Passagierflugzeug im Liniendienst, und ab den späten 1950er-Jahren machten Düsenflugzeuge Fernreisen schnell und für viele bezahlbar. Später lernten sich Whittle und von Ohain kennen und wurden Freunde.",
    "credits": "Die Ehre teilen sich Whittle und von Ohain: Whittle hatte die Idee früher und meldete sie zuerst an, von Ohain brachte als Erster ein Düsenflugzeug in die Luft. Beide wussten lange nichts voneinander – ein klassischer Fall von paralleler Erfindung.",
    "ampel": "teils",
    "quellen": [
        q("Wikipedia (englisch): Frank Whittle", W + "Frank_Whittle"),
        q("Wikipedia (englisch): Hans von Ohain", W + "Hans_von_Ohain"),
        q("Wikipedia (englisch): Heinkel He 178", W + "Heinkel_He_178"),
        q("Wikipedia (englisch): Gloster E.28/39", W + "Gloster_E.28/39"),
    ],
    "zu_pruefen": ["Guillaume-Patent 1921", "Freundschaft Whittle/von Ohain"],
})

# 19 Rakete
E.append({
    "id": "rakete",
    "name": "Rakete",
    "bekannt_als": {
        "person": "Robert Goddard",
        "jahr": 1926,
        "was": "Erfinder der modernen Rakete (erste Rakete mit flüssigem Treibstoff)",
    },
    "wirklich_zuerst": "Raketen mit Schwarzpulver gab es in China wohl schon im 13. Jahrhundert; bei der Belagerung von Kaifeng 1232 werden „Feuerpfeile“ erwähnt, die viele Forscher für Raketen halten. Die Theorie der Weltraumrakete veröffentlichte der Russe Konstantin Ziolkowski schon 1903. Goddards Leistung war 1926 die erste Rakete mit flüssigem Treibstoff.",
    "beteiligte": [
        b("unbekannte Handwerker in China", "China", 1232, "vorlaeufer",
          "Nach der Erfindung des Schwarzpulvers entstanden Feuerpfeile mit eigenem Antrieb. Wer sie zuerst baute, ist nicht bekannt.",
          "spätestens 13. Jahrhundert"),
        b("Hyder Ali und Tipu Sultan", "Indien (Mysore)", 1780, "vorlaeufer",
          "Ließen Kriegsraketen mit Eisenrohr bauen, die weiter flogen als andere ihrer Zeit. Die Briten brachten erbeutete Raketen nach England.",
          "1780er/1790er-Jahre"),
        b("William Congreve", "England", 1804, "verbesserer",
          "Entwickelte ab 1804 nach dem Vorbild aus Mysore Raketen für das britische Militär."),
        b("Konstantin Ziolkowski", "Russland", 1903, "vorlaeufer",
          "Berechnete 1903, wie schnell eine Rakete werden kann, und schlug flüssigen Wasserstoff und Sauerstoff als Treibstoff vor; später beschrieb er auch mehrstufige Raketen. Gebaut hat er keine."),
        b("Hermann Oberth", "Siebenbürgen (heute Rumänien) / Deutschland", 1923, "parallel",
          "Veröffentlichte 1923 das Buch „Die Rakete zu den Planetenräumen“ und begeisterte damit viele junge Raketenbauer in Deutschland."),
        b("Robert Goddard", "USA", 1926, "durchbruch",
          "Erhielt 1914 Patente, unter anderem für eine mehrstufige Rakete, und startete am 16. März 1926 in Auburn (Massachusetts) die erste Flüssigkeitsrakete. Sie flog nur 2,5 Sekunden und 12,5 Meter hoch – aber das Prinzip funktionierte."),
        b("Wernher von Braun", "Deutschland / USA", 1942, "verbesserer",
          "Leitete den Bau der großen Rakete A4 („V2“), die 1942 zum ersten Mal erfolgreich flog. Sie war eine Kriegswaffe und wurde von KZ-Häftlingen unter grausamen Bedingungen gebaut; nach dem Krieg baute von Braun in den USA die Mondrakete."),
    ],
    "konzept_seit": "Pulverraketen seit spätestens dem 13. Jahrhundert; Theorie der Weltraumrakete seit 1903.",
    "verbreitung": "Lange waren Raketen nur Feuerwerk und Waffen. Goddard wurde 1920 von einer großen New Yorker Zeitung verspottet, weil eine Rakete im luftleeren Raum angeblich nicht fliegen könne – 1969, während des Flugs zum Mond, nahm die Zeitung das zurück. Erst der Wettlauf zwischen den USA und der Sowjetunion brachte ab 1957 (erster Satellit) riesige Geldmittel.",
    "credits": "Die Rakete selbst hat kein Einzelner erfunden – sie stammt aus China. Goddard gebührt die Ehre für die erste Flüssigkeitsrakete, Ziolkowski und Oberth für die Theorie der Raumfahrt. Von Brauns Raketen brachten Menschen zum Mond, aber seine erste große Rakete war eine Waffe, bei deren Bau Tausende Häftlinge starben – beides gehört zur ehrlichen Geschichte.",
    "ampel": "teils",
    "quellen": [
        q("Wikipedia (englisch): Robert H. Goddard", W + "Robert_H._Goddard"),
        q("Wikipedia (englisch): Konstantin Tsiolkovsky", W + "Konstantin_Tsiolkovsky"),
        q("Wikipedia (englisch): Hermann Oberth", W + "Hermann_Oberth"),
        q("Wikipedia (englisch): Mysorean rockets", W + "Mysorean_rockets"),
        q("Wikipedia (englisch): Congreve rocket", W + "Congreve_rocket"),
        q("Wikipedia (englisch): V-2 rocket", W + "V-2_rocket"),
        q("Wikipedia (englisch): History of rockets", W + "History_of_rockets"),
    ],
})

# 20 Verkehrsampel
E.append({
    "id": "verkehrsampel",
    "name": "Verkehrsampel",
    "bekannt_als": {
        "person": "Garrett Morgan",
        "jahr": 1923,
        "was": "Erfinder der Verkehrsampel",
        "patent": "US 1,475,024 (erteilt 20. November 1923)",
    },
    "wirklich_zuerst": "Die erste Verkehrsampel stand schon 1868 in London: Der Eisenbahningenieur John Peake Knight stellte vor dem Parlament ein Signal mit Armen und farbigen Gaslampen auf, das ein Polizist bediente. Elektrische Ampeln mit Rot und Grün gab es in den USA ab 1912 (Salt Lake City) und 1914 (Cleveland) – also vor Morgans Patent.",
    "beteiligte": [
        b("John Peake Knight", "England", 1868, "vorlaeufer",
          "Sein Signal nach dem Vorbild von Eisenbahnsignalen zeigte tagsüber Arme und nachts rotes oder grünes Gaslicht. Wenige Wochen später explodierte die Gaslampe und verletzte den Polizisten; das Signal wurde abgebaut."),
        b("Lester Wire", "USA", 1912, "vorlaeufer",
          "Der Polizist aus Salt Lake City baute 1912 eine elektrische Ampel mit roter und grüner Lampe. Ein Patent meldete er nicht an."),
        b("James Hoge", "USA", 1914, "patent",
          "Seine elektrische Ampel wurde 1914 in Cleveland an einer Kreuzung aufgestellt; später erhielt er dafür ein Patent."),
        b("William Potts", "USA", 1920, "verbesserer",
          "Der Polizist aus Detroit stellte 1920 eine der ersten Ampeln mit drei Farben – Rot, Gelb und Grün – auf."),
        b("Garrett Morgan", "USA", 1923, "patent",
          "Ließ sich 1923 ein Signal patentieren, das zusätzlich eine Stellung hatte, bei der alle Richtungen anhalten mussten – eine Art Vorläufer der Gelbphase. Die Rechte verkaufte er an eine große Elektrofirma."),
    ],
    "konzept_seit": "Seit 1868 (Knights Gaslicht-Signal in London); elektrisch seit 1912.",
    "verbreitung": "Mit immer mehr Autos in den 1910er- und 1920er-Jahren brauchten Großstädte Ampeln, zuerst von Polizisten bedient, später automatisch mit Zeitschaltung. In Berlin stand ab 1924 am Potsdamer Platz ein berühmter Ampelturm. Weil viele Städte eigene Lösungen bauten, gibt es keinen einzelnen Erfinder.",
    "credits": "Garrett Morgan war ein bemerkenswerter afroamerikanischer Erfinder, und sein Signal war eine echte Verbesserung – aber die Ampel hat er nicht erfunden. Die erste stand 1868 in London, die ersten elektrischen bauten Wire, Hoge und Potts in den USA. Die Ampel ist das Werk vieler, die alle auf dasselbe Problem reagierten.",
    "ampel": "mythos",
    "quellen": [
        q("Wikipedia (englisch): Traffic light", W + "Traffic_light"),
        q("Wikipedia (englisch): John Peake Knight", W + "John_Peake_Knight"),
        q("Wikipedia (englisch): Garrett Morgan", W + "Garrett_Morgan"),
        q("Google Patents: US1475024 Traffic Signal", GP + "US1475024"),
    ],
})

# 21 Sicherheitsgurt
E.append({
    "id": "sicherheitsgurt",
    "name": "Sicherheitsgurt (Dreipunktgurt)",
    "bekannt_als": {
        "person": "Nils Bohlin",
        "jahr": 1959,
        "was": "Erfinder des Sicherheitsgurts (Dreipunktgurt)",
        "patent": "US 3,043,625 (erteilt 1962)",
    },
    "wirklich_zuerst": "Einfache Gurte gab es schon lange: 1885 ließ sich der Amerikaner Edward Claghorn einen Sicherheitsgurt patentieren, und in Flugzeugen und Rennwagen trug man Beckengurte. Einen Dreipunktgurt ließen sich in den USA Roger Griswold und Hugh DeHaven schon 1955 patentieren. Bohlins Gurt von 1959 war aber so einfach und sicher, dass er zum Vorbild für alle Autos wurde.",
    "beteiligte": [
        b("Edward J. Claghorn", "USA", 1885, "patent",
          "Erhielt 1885 ein Patent auf einen Gurt, mit dem sich Reisende an etwas festschnallen konnten. Für Autos war er nicht gedacht – die gab es noch kaum."),
        b("Roger Griswold und Hugh DeHaven", "USA", 1955, "patent",
          "Ließen sich 1955 einen Dreipunktgurt patentieren. DeHaven war ein Pionier der Unfallforschung und untersuchte, wie Menschen Stürze und Abstürze überleben."),
        b("Nils Bohlin", "Schweden", 1959, "durchbruch",
          "Entwickelte als Ingenieur eines schwedischen Autoherstellers einen Gurt aus Becken- und Schulterteil, den man mit einer Hand seitlich schließt. Ab 1959 wurde er dort serienmäßig eingebaut."),
    ],
    "konzept_seit": "Gurte für Reisende seit 1885; Beckengurte in Flugzeugen seit den frühen Jahren der Luftfahrt.",
    "verbreitung": "Der Hersteller verlangte nach eigenen Angaben keine Lizenzgebühren von anderen Firmen, damit möglichst viele Leben gerettet würden – so verbreitete sich der Dreipunktgurt weltweit. In Deutschland ist das Anschnallen vorne seit 1976 Pflicht, seit 1984 kostet es ein Bußgeld, wenn man es nicht tut.",
    "credits": "Bohlin hat weder den ersten Sicherheitsgurt noch den ersten Dreipunktgurt erfunden. Aber seine einfache Form steckt heute in fast jedem Auto und hat unzählige Leben gerettet – dafür verdient er die Ehre. Griswold und DeHaven waren mit der Grundidee früher dran.",
    "ampel": "teils",
    "quellen": [
        q("Wikipedia (englisch): Seat belt", W + "Seat_belt"),
        q("Wikipedia (englisch): Nils Bohlin", W + "Nils_Bohlin"),
        q("Google Patents: US3043625 Three-point safety belt", GP + "US3043625"),
        q("Wikipedia: Sicherheitsgurt", D + "Sicherheitsgurt"),
    ],
    "zu_pruefen": ["Claghorn-Patent 1885", "Griswold/DeHaven-Patent 1955"],
})

daten = {
    "bereich": "Verkehr",
    "stand": "2026-11-28",
    "hinweis": "jahr ist bei unsicheren Angaben ein Richtwert; dann steht der genaue Zeitraum in jahr_text. "
               "Prüfstand: In dieser Recherche-Sitzung waren die Websuche (Kontingent aufgebraucht) sowie Wikipedia und Google Patents (Netz gesperrt) nicht erreichbar. "
               "Alle Angaben stammen aus gut gesichertem Standardwissen; aufgenommen wurden nur Jahre, Daten und Patentnummern mit hoher Sicherheit, Unsicheres ist im Text als umstritten markiert. "
               "Die Links folgen den üblichen Artikelnamen, wurden aber nicht live geöffnet. Punkte unter zu_pruefen vor dem Veröffentlichen kurz gegenprüfen.",
    "eintraege": E,
}

if __name__ == "__main__":
    import sys
    out = sys.argv[1]
    with open(out, "w", encoding="utf-8") as f:
        json.dump(daten, f, ensure_ascii=False, indent=1)
        f.write("\n")
    print(len(E), "Einträge ->", out)
