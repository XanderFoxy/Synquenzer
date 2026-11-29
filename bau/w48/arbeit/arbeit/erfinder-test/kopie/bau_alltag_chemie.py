#!/usr/bin/env python3
# Baut daten/alltag_chemie.json für „Erfinder-Check – Wer war's wirklich?“
import json, os

W = "https://de.wikipedia.org/wiki/"
E = "https://en.wikipedia.org/wiki/"

def q(sprache, titel):
    basis = W if sprache == "de" else E
    return {"titel": f"Wikipedia ({sprache}): {titel}", "url": basis + titel.replace(" ", "_")}

def p(person, land, jahr, rolle, beitrag, jahr_text=None):
    d = {"person": person, "land": land, "jahr": jahr}
    if jahr_text:
        d["jahr_text"] = jahr_text
    d["rolle"] = rolle
    d["beitrag"] = beitrag
    return d

eintraege = []

# 1 Papier
eintraege.append({
 "id": "papier", "name": "Papier",
 "bekannt_als": {"person": "Cai Lun", "jahr": 105, "jahr_text": "105 n. Chr.",
   "was": "Soll das Papier erfunden haben: Er stellte dem chinesischen Kaiser im Jahr 105 ein Verfahren aus Baumrinde, Hanf, Lumpen und alten Fischernetzen vor."},
 "wirklich_zuerst": "Archäologen haben in China Papierstücke gefunden, die deutlich älter sind als Cai Luns Bericht – aus dem 2. und 1. Jahrhundert v. Chr., zum Beispiel aus einem Grab bei Baqiao nahe Xi’an und aus Fangmatan in der Provinz Gansu, wo auf einem Papierstück sogar eine Landkarte gezeichnet ist. Cai Lun war ein hoher Hofbeamter, der die Herstellung verbesserte, mit billigen Rohstoffen vereinfachte und am Kaiserhof bekannt machte.",
 "beteiligte": [
  p("Unbekannte Papiermacher der Han-Zeit", "China", None, "vorlaeufer",
    "Stellten aus Pflanzenfasern erstes Papier her. Die Funde zeigen, dass es zum Einwickeln und teils schon zum Schreiben und Zeichnen diente.",
    "2. und 1. Jahrhundert v. Chr."),
  p("Cai Lun", "China", 105, "verbesserer",
    "Verbesserte als Hofbeamter das Verfahren, nutzte billige Abfälle wie Lumpen und Netze und stellte es dem Kaiser vor. Dadurch wurde Papier am Hof offiziell anerkannt."),
  p("Papiermacher in Samarkand und Bagdad", "Zentralasien und arabische Welt", None, "verbesserer",
    "Übernahmen die Technik aus China, stellten Papier vor allem aus Leinenlumpen in großen Mengen her und gaben das Wissen nach Nordafrika und Spanien weiter.",
    "8. Jahrhundert"),
 ],
 "konzept_seit": "Beschreibstoffe wie Papyrus gab es in Ägypten schon seit etwa 3000 v. Chr., sie sind aber kein echtes Papier. Echtes Papier aus verfilzten Fasern gibt es in China spätestens seit dem 2. Jahrhundert v. Chr.",
 "verbreitung": "Papier war viel billiger als Seide und leichter als die Bambusstreifen, auf die man in China vorher schrieb. Über die Seidenstraße kam die Technik im 8. Jahrhundert in die arabische Welt und von dort über Spanien und Italien nach Europa. In Deutschland gründete Ulman Stromer 1390 bei Nürnberg die erste bekannte Papiermühle. Ohne billiges Papier hätte sich später der Buchdruck kaum gelohnt.",
 "credits": "Cai Lun ist eher der große Verbesserer und Förderer als der allererste Erfinder. Die eigentliche Erfindung gehört namenlosen Handwerkern der Han-Zeit. Weil Cai Lun das Verfahren am Kaiserhof bekannt machte, schrieben ihm spätere Geschichtsbücher die ganze Erfindung zu.",
 "ampel": "teils",
 "zu_pruefen": ["Genaue Datierung der Papierfunde von Baqiao und Fangmatan"],
 "quellen": [q("de", "Cai Lun"), q("en", "Cai Lun"), q("en", "History of paper"), q("de", "Papier")],
})

# 2 Schießpulver
eintraege.append({
 "id": "schiesspulver", "name": "Schießpulver (Schwarzpulver)",
 "bekannt_als": {"person": "Berthold Schwarz", "jahr": None, "jahr_text": "14. Jahrhundert (Sage)",
   "was": "Ein Mönch aus Freiburg im Breisgau soll laut einer alten Sage das Schwarzpulver erfunden haben."},
 "wirklich_zuerst": "Chinesische Alchemisten stießen schon im 9. Jahrhundert auf das Gemisch aus Salpeter, Schwefel und Holzkohle – eigentlich suchten sie nach Lebenselixieren. Ein Text aus dieser Zeit warnt, dass das Gemisch Bärte versengt und Häuser abbrennt. Genaue Rezepte stehen 1044 im chinesischen Militärbuch „Wujing Zongyao“, und in Europa beschreibt der Engländer Roger Bacon um 1267 ein solches Pulver – lange bevor die Sage Berthold Schwarz auftreten lässt.",
 "beteiligte": [
  p("Chinesische Alchemisten", "China", None, "vorlaeufer",
    "Entdeckten beim Experimentieren mit Salpeter, Schwefel und Kohle, dass das Gemisch heftig abbrennt.",
    "9. Jahrhundert"),
  p("Verfasser des „Wujing Zongyao“", "China", 1044, "durchbruch",
    "Das Militärhandbuch enthält die ältesten bekannten Pulverrezepte, etwa für Brandbomben und Feuerpfeile."),
  p("Roger Bacon", "England", 1267, "vorlaeufer",
    "Der Gelehrte beschrieb Knallkörper mit Salpeter – eine der ersten sicheren Erwähnungen des Pulvers in Europa. Das Wissen kam vermutlich über Handelswege und die Mongolenzüge.",
    "um 1267"),
  p("Europäische Büchsenmacher", "Europa", 1326, "verbesserer",
    "Die älteste europäische Abbildung einer Kanone stammt aus einer englischen Handschrift von 1326. Damit begann in Europa die Zeit der Feuerwaffen."),
 ],
 "konzept_seit": "9. Jahrhundert (China)",
 "verbreitung": "In China nutzte man das Pulver zuerst für Feuerwerk, Brandpfeile und Feuerlanzen, später für Kanonen. Im 13. Jahrhundert gelangte es über Handelswege und Kriegszüge in die islamische Welt und nach Europa. Dort veränderten Kanonen ab dem 14. Jahrhundert Kriege und Burgenbau. Später sprengte man mit Schwarzpulver auch im Bergbau, bis im 19. Jahrhundert das Dynamit kam.",
 "credits": "Die Ehre gehört chinesischen Alchemisten und Militärtechnikern. Ob Berthold Schwarz überhaupt gelebt hat, ist unsicher – vielleicht war er ein früher Geschützgießer, vielleicht nur eine Sagenfigur. Erfunden hat er das Pulver jedenfalls nicht, denn es war Jahrhunderte früher bekannt.",
 "ampel": "mythos",
 "quellen": [q("de", "Schwarzpulver"), q("de", "Berthold Schwarz"), q("en", "Gunpowder"), q("en", "Wujing Zongyao")],
})

# 3 Buchdruck
eintraege.append({
 "id": "buchdruck", "name": "Buchdruck mit beweglichen Lettern",
 "bekannt_als": {"person": "Johannes Gutenberg", "jahr": 1450, "jahr_text": "um 1450 (Bibel um 1454/55)",
   "was": "Gilt als Erfinder des Buchdrucks mit beweglichen Lettern; in Mainz druckte er um 1454/55 seine berühmte Bibel."},
 "wirklich_zuerst": "In China formte Bi Sheng schon in den 1040er-Jahren einzelne Schriftzeichen aus gebranntem Ton und setzte sie zu Seiten zusammen – das beschreibt der Gelehrte Shen Kuo. In Korea druckte man im 13. und 14. Jahrhundert mit Lettern aus Metall; das älteste erhaltene so gedruckte Buch, der „Jikji“, stammt von 1377 – fast 80 Jahre vor Gutenbergs Bibel.",
 "beteiligte": [
  p("Unbekannte Drucker (Diamant-Sutra)", "China", 868, "vorlaeufer",
    "Das älteste erhaltene datierte gedruckte Buch, eine buddhistische Schrift, wurde 868 mit geschnitzten Holztafeln gedruckt – jede Seite eine ganze Platte."),
  p("Bi Sheng", "China", 1045, "vorlaeufer",
    "Erfand bewegliche Lettern aus gebranntem Ton. Jedes Zeichen war ein eigener Stempel, der sich wiederverwenden ließ.",
    "1040er-Jahre"),
  p("Wang Zhen", "China", 1297, "verbesserer",
    "Ließ Zehntausende Lettern aus Holz schnitzen und ordnete sie auf drehbaren Tischen, damit die Setzer sie schneller fanden.",
    "um 1297, beschrieben 1313"),
  p("Mönche des Heungdeok-Tempels in Cheongju", "Korea", 1377, "vorlaeufer",
    "Druckten den „Jikji“, das älteste erhaltene Buch aus Metalllettern. Der erhaltene Band liegt heute in der Französischen Nationalbibliothek in Paris."),
  p("Johannes Gutenberg", "Deutschland", 1450, "durchbruch",
    "Entwickelte ein ganzes System: ein Gießinstrument für gleich große Metalllettern, eine passende Metallmischung, eine ölhaltige Druckfarbe und eine Druckpresse. Damit ließen sich Bücher schnell in großer Zahl drucken.",
    "um 1440–1455"),
 ],
 "konzept_seit": "Stempel und Siegel seit der Antike; Holztafeldruck in Ostasien spätestens seit dem 8. Jahrhundert; bewegliche Lettern seit den 1040er-Jahren",
 "verbreitung": "In China und Korea blieb der Druck mit ganzen Holztafeln lange üblich: Bei Tausenden verschiedenen Schriftzeichen lohnten sich bewegliche Lettern weniger. In Europa reichten wenige Dutzend Buchstaben und Zeichen – dafür passte Gutenbergs System perfekt, und Papier war inzwischen verfügbar. Gutenberg selbst wurde nicht reich: 1455 verlor er einen Rechtsstreit gegen seinen Geldgeber Johann Fust. Trotzdem verbreitete sich die Technik schnell; um 1500 gab es in vielen Städten Europas Druckereien.",
 "credits": "Gutenberg hat den Druck mit beweglichen Lettern nicht als Erster erfunden – China und Korea waren Jahrhunderte früher. Ob er davon wusste, ist nicht belegt; die meisten Fachleute gehen von einer eigenen Erfindung aus. Seine Leistung ist das schnelle, alltagstaugliche Gesamtsystem, das in Europa eine Medienrevolution auslöste.",
 "ampel": "teils",
 "quellen": [q("de", "Johannes Gutenberg"), q("de", "Buchdruck"), q("en", "Movable type"), q("en", "Bi Sheng"), q("en", "Jikji")],
})

# 4 Konserve
eintraege.append({
 "id": "konserve", "name": "Konserve (Einkochen und Konservendose)",
 "bekannt_als": {"person": "Nicolas Appert", "jahr": 1810,
   "was": "Erfand das Haltbarmachen von Lebensmitteln durch Erhitzen in luftdicht verschlossenen Gefäßen und beschrieb es 1810 in einem Buch."},
 "wirklich_zuerst": "Hier stimmt die bekannte Geschichte weitgehend. Appert, ein Pariser Koch und Zuckerbäcker, experimentierte ab etwa 1795 mit verkorkten Glasflaschen, die er in kochendem Wasser erhitzte. Warum das funktioniert, wusste er nicht – erst Louis Pasteur zeigte in den 1860er-Jahren, dass winzige Lebewesen das Essen verderben. Die Blechdose ließ sich 1810 der Engländer Peter Durand patentieren.",
 "beteiligte": [
  p("Lazzaro Spallanzani", "Italien", 1765, "vorlaeufer",
    "Zeigte in Versuchen, dass gekochte Brühe in zugeschmolzenen Glasgefäßen nicht verdirbt. Er erforschte die Entstehung von Leben, nicht die Haltbarkeit von Essen.",
    "1760er-Jahre"),
  p("Nicolas Appert", "Frankreich", 1810, "durchbruch",
    "Entwickelte das Einkochen in verschlossenen Flaschen. Die französische Regierung, die haltbare Nahrung für Armee und Marine suchte, belohnte ihn 1810 mit 12.000 Francs.",
    "Versuche ab etwa 1795, Buch 1810"),
  p("Peter Durand", "England", 1810, "patent",
    "Erhielt ein britisches Patent auf das Haltbarmachen in Gefäßen aus Glas, Ton oder verzinntem Eisen – der Beginn der Blechdose."),
  p("Bryan Donkin und John Hall", "England", 1813, "verbesserer",
    "Kauften Durands Patent und gründeten in London eine der ersten Konservenfabriken. Die britische Marine gehörte zu den ersten Kunden.",
    "1812/1813"),
  p("Louis Pasteur", "Frankreich", 1864, "verbesserer",
    "Erklärte, dass Mikroben das Verderben verursachen und durch Hitze abgetötet werden. Erst damit verstand man, warum Konserven halten.",
    "1860er-Jahre"),
 ],
 "konzept_seit": "Trocknen, Salzen und Räuchern seit der Urzeit; Erhitzen in luftdichten Gefäßen seit etwa 1795",
 "verbreitung": "Den Anstoß gaben Kriege: Armeen und Kriegsflotten brauchten Essen, das monatelang hält. Die Blechdose war leichter und bruchfester als Glas und setzte sich deshalb für Schiffe und Soldaten durch. Anfangs öffnete man Dosen mit Hammer und Meißel – einfache Dosenöffner kamen erst Jahrzehnte später. Im Lauf des 19. Jahrhunderts wurden Konserven zur Massenware.",
 "credits": "Appert gebührt die Ehre für das Verfahren – er veröffentlichte es offen, statt es zu patentieren. Die Blechdose stammt von Durand, die erste Fabrik von Donkin und Hall, die wissenschaftliche Erklärung von Pasteur. Eine Teamgeschichte mit einem klaren Hauptfinder.",
 "ampel": "stimmt",
 "zu_pruefen": ["Beginn von Apperts Versuchen (meist um 1795 angegeben)", "Gründungsjahr der Fabrik von Donkin und Hall (1812 oder 1813)"],
 "quellen": [q("de", "Nicolas Appert"), q("en", "Nicolas Appert"), q("en", "Peter Durand"), q("en", "Canning"), q("de", "Konservendose")],
})

# 5 Vulkanisation
eintraege.append({
 "id": "vulkanisation", "name": "Haltbarer Gummi (Vulkanisation)",
 "bekannt_als": {"person": "Charles Goodyear", "jahr": 1839,
   "was": "Entdeckte, dass Kautschuk durch Erhitzen mit Schwefel dauerhaft elastisch und haltbar wird.",
   "patent": "US-Patent 3,633 (1844)"},
 "wirklich_zuerst": "Völker in Mittelamerika wie Olmeken, Maya und Azteken mischten schon vor über 3000 Jahren Kautschuksaft mit dem Saft einer Windenpflanze und machten daraus Bälle und Sohlen. In Europa war Naturkautschuk lange ein Problem: im Sommer klebrig, im Winter hart. Goodyear fand 1839 die Lösung mit Schwefel und Hitze; in England ließ sich Thomas Hancock ein ähnliches Verfahren aber kurz vor Goodyears US-Patent patentieren.",
 "beteiligte": [
  p("Völker Mittelamerikas (Olmeken, Maya, Azteken)", "Mittelamerika", None, "vorlaeufer",
    "Machten Kautschuk durch Mischen mit Pflanzensaft fester oder elastischer – je nach Mischung für Bälle oder Sandalen.",
    "seit über 3000 Jahren"),
  p("Charles Macintosh", "Schottland", 1823, "vorlaeufer",
    "Klebte gelösten Kautschuk zwischen zwei Stoffschichten und schuf so wasserdichte Mäntel. Bei Hitze klebte und roch der Stoff aber."),
  p("Nathaniel Hayward", "USA", 1838, "vorlaeufer",
    "Entdeckte, dass Schwefel Kautschuk weniger klebrig macht. Goodyear kaufte ihm diese Idee ab."),
  p("Charles Goodyear", "USA", 1839, "durchbruch",
    "Fand – der Überlieferung nach durch ein Missgeschick am heißen Ofen – heraus, dass Kautschuk mit Schwefel erhitzt dauerhaft elastisch bleibt. Er verbesserte das Verfahren jahrelang, oft hoch verschuldet."),
  p("Thomas Hancock", "England", 1843, "patent",
    "Entwickelte die Vulkanisation in England, nachdem er Gummiproben aus Amerika untersucht hatte, und ließ sie sich in Großbritannien patentieren. Goodyear verlor dort den Streit.",
    "1843/1844"),
 ],
 "konzept_seit": "Gummiverarbeitung in Mittelamerika seit über 3000 Jahren; Vulkanisation mit Schwefel seit 1839",
 "verbreitung": "Haltbarer Gummi wurde zum Grundstoff der Industrie: Dichtungen, Schläuche, Treibriemen, Schuhe und später Fahrrad- und Autoreifen. Goodyear führte viele Patentprozesse und starb 1860 trotzdem hoch verschuldet. Die riesige Nachfrage nach Kautschuk führte später zu schwerem Unrecht an Menschen in den Anbaugebieten, etwa im Kongo.",
 "credits": "Goodyear gebührt die Ehre für die Entdeckung der Schwefel-Vulkanisation. Hancock arbeitete parallel – wohl angeregt durch Proben aus Amerika – und patentierte in England zuerst. Die Grundidee, Kautschuk mit Zusätzen haltbar zu machen, kannten Völker in Mittelamerika schon seit Jahrtausenden.",
 "ampel": "teils",
 "zu_pruefen": ["Goodyears Patentnummer US 3,633", "Genaue Daten von Hancocks britischem Patent (1843/1844)"],
 "quellen": [q("de", "Charles Goodyear"), q("en", "Charles Goodyear"), q("de", "Vulkanisation"), q("en", "Vulcanization"), q("en", "Thomas Hancock (inventor)")],
})

# 6 Fotografie
eintraege.append({
 "id": "fotografie", "name": "Fotografie",
 "bekannt_als": {"person": "Louis Daguerre", "jahr": 1839,
   "was": "Gilt als Erfinder der Fotografie: Seine Daguerreotypie wurde 1839 in Paris vorgestellt.",
   "patent": "In Frankreich kein Patent – der Staat kaufte die Rechte und gab das Verfahren 1839 frei; in England ließ Daguerre es kurz zuvor patentieren."},
 "wirklich_zuerst": "Joseph Nicéphore Niépce gelang 1826 oder 1827 das älteste erhaltene Foto aus einer Kamera, den Blick aus seinem Fenster in Le Gras – belichtet wurde viele Stunden lang. Daguerre arbeitete ab 1829 mit Niépce zusammen und entwickelte nach dessen Tod 1833 ein viel schnelleres Verfahren. Unabhängig davon erfand der Engländer William Henry Fox Talbot das Negativ-Positiv-Verfahren, mit dem man von einem Bild viele Abzüge machen konnte.",
 "beteiligte": [
  p("Johann Heinrich Schulze", "Deutschland", 1727, "vorlaeufer",
    "Entdeckte, dass Silbersalze durch Licht dunkel werden – nicht durch Wärme. Mit Schablonen schrieb er so Buchstaben auf eine Flüssigkeit in einer Glasflasche.",
    "veröffentlicht 1727"),
  p("Thomas Wedgwood", "England", 1802, "vorlaeufer",
    "Machte Lichtbilder auf Papier und Leder mit Silbersalzen, konnte sie aber nicht haltbar machen – im Licht wurden sie ganz schwarz.",
    "um 1800, veröffentlicht 1802"),
  p("Joseph Nicéphore Niépce", "Frankreich", 1826, "vorlaeufer",
    "Schuf das älteste erhaltene Kamerafoto auf einer mit Asphalt beschichteten Zinnplatte. Er nannte sein Verfahren Heliografie, „Sonnenschrift“.",
    "1826/1827"),
  p("Louis Daguerre", "Frankreich", 1839, "durchbruch",
    "Nutzte versilberte Kupferplatten, die mit Joddampf lichtempfindlich gemacht und mit Quecksilberdampf entwickelt wurden. Die Belichtung dauerte nur noch Minuten; jedes Bild war ein Einzelstück."),
  p("William Henry Fox Talbot", "England", 1835, "parallel",
    "Erfand Papiernegative, von denen man beliebig viele Positive abziehen konnte. Dieses Prinzip prägte die Fotografie bis ins Digitalzeitalter.",
    "erstes Negativ 1835, Kalotypie 1841"),
  p("Hippolyte Bayard", "Frankreich", 1839, "parallel",
    "Entwickelte ein eigenes Verfahren direkt auf Papier und zeigte die erste öffentliche Fotoausstellung. Weil man ihn überging, inszenierte er 1840 aus Protest ein Foto von sich als Ertrunkener."),
  p("John Herschel", "England", 1839, "verbesserer",
    "Schlug Natriumthiosulfat als Fixiermittel vor, das Bilder dauerhaft haltbar macht. Er machte auch die Wörter „Fotografie“, „Negativ“ und „Positiv“ bekannt."),
 ],
 "konzept_seit": "Die Lochkamera (Camera obscura) kennt man seit der Antike; die Lichtempfindlichkeit von Silbersalzen seit dem 18. Jahrhundert",
 "verbreitung": "Der französische Staat kaufte Daguerres Verfahren, zahlte ihm und Niépces Sohn eine lebenslange Rente und gab es am 19. August 1839 für alle frei. Dadurch verbreitete es sich rasend schnell, überall öffneten Porträtstudios. Talbot dagegen schützte sein Verfahren mit Patenten, was die Verbreitung in England bremste. Ab den 1850er-Jahren lösten Verfahren mit Glasplatten beide ab.",
 "credits": "Daguerre war nicht der Erste, aber sein Verfahren war das erste, das praktisch funktionierte und weltweit genutzt wurde. Das älteste erhaltene Foto stammt von Niépce, und Talbots Negativ-Positiv-Prinzip war auf lange Sicht wichtiger als die Daguerreotypie. Ehre verdienen alle drei.",
 "ampel": "teils",
 "zu_pruefen": ["Jahr von Niépces Aufnahme (1826 oder 1827) und Belichtungsdauer"],
 "quellen": [q("de", "Geschichte der Fotografie"), q("en", "Nicéphore Niépce"), q("en", "Louis Daguerre"), q("en", "Henry Fox Talbot"), q("en", "View from the Window at Le Gras")],
})

# 7 Sicherheitsnadel
eintraege.append({
 "id": "sicherheitsnadel", "name": "Sicherheitsnadel",
 "bekannt_als": {"person": "Walter Hunt", "jahr": 1849,
   "was": "Erfand die Sicherheitsnadel aus einem einzigen gebogenen Draht mit Federschleife und Schutzkappe.",
   "patent": "US-Patent 6,281 (1849)"},
 "wirklich_zuerst": "Schon in der Bronzezeit trugen Menschen Gewandnadeln, sogenannte Fibeln, mit Federspirale und einem Halter, der die Spitze festhält – im Prinzip Sicherheitsnadeln. Aus dem mykenischen Griechenland sind solche Fibeln aus dem 14. Jahrhundert v. Chr. bekannt, und die Römer trugen sie massenhaft. Hunt erfand die Sache 1849 neu und günstig: ein einziger Draht mit Spirale und einer Kappe für die Spitze.",
 "beteiligte": [
  p("Bronzezeitliche Handwerker", "Mittelmeerraum und Europa", None, "vorlaeufer",
    "Fertigten Fibeln aus Bronze mit Federspirale und Nadelhalter, um Kleidung zusammenzuhalten.",
    "ab etwa dem 14. Jahrhundert v. Chr."),
  p("Walter Hunt", "USA", 1849, "durchbruch",
    "Bog einen Draht zur Sicherheitsnadel mit Federspirale und Schutzkappe. Der Überlieferung nach erfand er sie in wenigen Stunden, um eine kleine Schuld zu begleichen, und verkaufte das Patent für wenige hundert Dollar."),
 ],
 "konzept_seit": "Bronzezeit (Fibeln, ab etwa dem 14. Jahrhundert v. Chr.)",
 "verbreitung": "Aus einem Stück Draht ließ sich die Nadel billig in Massen herstellen. Sie wurde unentbehrlich für Kleidung und Windeln. Hunt selbst verdiente kaum daran – wie bei vielen seiner Erfindungen, zu denen auch eine frühe Nähmaschine gehörte.",
 "credits": "Hunt gebührt die Ehre für die moderne, billige Form aus einem Draht. Das Grundprinzip – Feder plus geschützte Spitze – kannten aber schon Menschen in der Bronzezeit. Eine echte Neuerfindung eines sehr alten Gedankens.",
 "ampel": "teils",
 "zu_pruefen": ["Patentnummer US 6,281", "Anekdote mit der Schuld und dem Verkaufspreis"],
 "quellen": [q("de", "Sicherheitsnadel"), q("en", "Safety pin"), q("en", "Walter Hunt (inventor)"), q("en", "Fibula (brooch)")],
})

# 8 Nähmaschine
eintraege.append({
 "id": "naehmaschine", "name": "Nähmaschine",
 "bekannt_als": {"person": "Isaac Merritt Singer", "jahr": 1851,
   "was": "Gilt oft als Erfinder der Nähmaschine.",
   "patent": "US-Patent 8,294 (1851)"},
 "wirklich_zuerst": "Der Engländer Thomas Saint ließ sich schon 1790 eine Nähmaschine für Leder patentieren. Der aus Tirol stammende Schneider Josef Madersperger baute ab 1814 in Wien Nähmaschinen. Der Franzose Barthélemy Thimonnier erhielt 1830 ein Patent und nähte mit seinen Maschinen Uniformen – bis aufgebrachte Schneider seine Werkstatt zerstörten. In den USA erfand Walter Hunt um 1833 den Doppelsteppstich, und Elias Howe ließ sich 1846 eine solche Maschine patentieren.",
 "beteiligte": [
  p("Thomas Saint", "England", 1790, "vorlaeufer",
    "Erhielt das erste bekannte Patent auf eine Nähmaschine, gedacht für Leder und Schuhe. Ob sie je gebaut wurde, ist unklar."),
  p("Josef Madersperger", "Österreich", 1814, "vorlaeufer",
    "Baute in Wien mehrere Nähmaschinen mit einer Nadel, deren Öhr an der Spitze saß. Er fand keine Käufer und starb arm.",
    "ab 1814"),
  p("Barthélemy Thimonnier", "Frankreich", 1830, "patent",
    "Erhielt ein französisches Patent auf eine Kettenstich-Maschine und fertigte damit Uniformen. 1831 stürmten Schneider, die um ihre Arbeit fürchteten, seine Werkstatt in Paris."),
  p("Walter Hunt", "USA", 1833, "vorlaeufer",
    "Baute eine Maschine mit Doppelsteppstich aus zwei Fäden, ließ sie aber nicht patentieren.",
    "um 1833/34"),
  p("Elias Howe", "USA", 1846, "patent",
    "Erhielt das Patent auf eine Maschine mit Doppelsteppstich, Öhr-Nadel und Schiffchen. Er verklagte Singer und gewann; danach musste Singer ihm Lizenzgebühren zahlen."),
  p("Isaac Merritt Singer", "USA", 1851, "durchbruch",
    "Baute eine praktische Maschine mit senkrecht auf und ab gehender Nadel, Stoffdrückerfuß und Fußantrieb. Mit Ratenzahlung und Verkaufsvertretern brachte er sie in Millionen Haushalte."),
 ],
 "konzept_seit": "1790 (erstes Patent)",
 "verbreitung": "In den USA verklagten sich die Hersteller gegenseitig wegen Patenten. 1856 legten die wichtigsten Firmen ihre Patente zusammen und teilten die Gebühren – Howe verdiente an fast jeder verkauften Maschine mit. Singers Firma setzte auf Ratenkauf und Werbung und machte die Nähmaschine zu einem der ersten Haushaltsgeräte weltweit.",
 "credits": "Singer hat die Nähmaschine nicht erfunden, aber als Erster massentauglich und erfolgreich verkauft. Das Schlüsselpatent gehörte Howe, die Idee des Doppelsteppstichs hatte Hunt zuerst. Madersperger und Thimonnier bauten Jahrzehnte früher funktionierende Maschinen, wurden aber nicht reich.",
 "ampel": "teils",
 "zu_pruefen": ["Singers Patentnummer US 8,294", "Maderspergers Jahre (ab 1814)"],
 "quellen": [q("de", "Nähmaschine"), q("en", "Sewing machine"), q("de", "Josef Madersperger"), q("en", "Barthélemy Thimonnier"), q("en", "Elias Howe"), q("en", "Isaac Merritt Singer")],
})

# 9 Streichholz
eintraege.append({
 "id": "streichholz", "name": "Sicherheitszündholz (Streichholz)",
 "bekannt_als": {"person": "Johan Edvard Lundström", "jahr": 1855,
   "was": "Gilt als Erfinder des Sicherheitszündholzes, der „Schwedenhölzer“, die nur an der Reibfläche der Schachtel zünden."},
 "wirklich_zuerst": "Das Prinzip – roter Phosphor auf der Reibfläche statt am Hölzchen – hatte der schwedische Chemiker Gustaf Erik Pasch schon 1844 patentiert. Auch der Frankfurter Chemiker Rudolf Christian Böttger entwickelte um 1848 ein solches Zündholz. Lundström machte daraus ab den 1850er-Jahren eine Massenware. Das erste Reibzündholz überhaupt hatte schon 1826 der Engländer John Walker erfunden.",
 "beteiligte": [
  p("Jean Chancel", "Frankreich", 1805, "vorlaeufer",
    "Erfand Tunkzündhölzer, deren Kopf beim Eintauchen in Schwefelsäure aufflammte – umständlich und gefährlich.",
    "um 1805"),
  p("John Walker", "England", 1826, "vorlaeufer",
    "Der Apotheker erfand das erste Streichholz, das durch Reiben zündete. Er ließ es nicht patentieren; andere verkauften es nach."),
  p("Charles Sauria", "Frankreich", 1830, "parallel",
    "Verwendete weißen Phosphor, sodass die Hölzchen an jeder rauen Fläche zündeten. Weißer Phosphor ist aber giftig: Viele Menschen in Zündholzfabriken erkrankten schwer am Kiefer.",
    "um 1830"),
  p("Gustaf Erik Pasch", "Schweden", 1844, "patent",
    "Patentierte die Idee, den ungefährlicheren roten Phosphor auf eine eigene Reibfläche zu bringen. Ein Markterfolg wurde daraus zunächst nicht."),
  p("Rudolf Christian Böttger", "Deutschland", 1848, "parallel",
    "Entwickelte in Frankfurt am Main ebenfalls ein Zündholz, das nur an einer besonderen Reibfläche zündet.",
    "um 1848"),
  p("Johan Edvard Lundström", "Schweden", 1855, "durchbruch",
    "Verbesserte das Sicherheitszündholz und stellte es mit seinem Bruder in Jönköping in großen Mengen her. Die Schwedenhölzer wurden ein Exportschlager."),
 ],
 "konzept_seit": "Chemische Zündhölzer seit Anfang des 19. Jahrhunderts; Sicherheitszündholz seit den 1840er-Jahren",
 "verbreitung": "Phosphorzündhölzer waren billig, aber gefährlich: Sie entzündeten sich leicht von selbst und vergifteten die Arbeiter. Sicherheitszündhölzer trennen die Zündstoffe – ein Teil sitzt am Kopf, der rote Phosphor an der Schachtel. Schwedische Fabriken lieferten sie in die ganze Welt. 1906 vereinbarten mehrere Staaten ein Verbot von weißem Phosphor in Zündhölzern.",
 "credits": "Lundström gebührt die Ehre, das Sicherheitszündholz alltagstauglich gemacht und weltweit verbreitet zu haben. Das Grundprinzip stammt aber von Pasch, und Böttger kam unabhängig auf eine ähnliche Lösung. Das erste Streichholz überhaupt erfand John Walker.",
 "ampel": "teils",
 "zu_pruefen": ["Jahr von Paschs Patent (1844)", "Jahr von Böttgers Erfindung (um 1848)", "Jahr von Lundströms Patent (1855)", "Chancels Tunkzündholz (um 1805)", "Saurias Jahr (um 1830)"],
 "quellen": [q("de", "Streichholz"), q("en", "Match"), q("en", "Johan Edvard Lundström"), q("de", "Rudolf Christian Böttger"), q("en", "John Walker (inventor)")],
})

# 10 Dynamit
eintraege.append({
 "id": "dynamit", "name": "Dynamit",
 "bekannt_als": {"person": "Alfred Nobel", "jahr": 1867,
   "was": "Erfand das Dynamit: Nitroglycerin, aufgesaugt in Kieselgur – ein Sprengstoff, den man viel sicherer transportieren kann.",
   "patent": "Patente 1867 in Großbritannien und Schweden, 1868 in den USA"},
 "wirklich_zuerst": "Hier stimmt die bekannte Geschichte. Den Sprengstoff Nitroglycerin entdeckte allerdings schon 1847 der italienische Chemiker Ascanio Sobrero – er hielt ihn für viel zu gefährlich und warnte davor. Nobels Idee war, die gefährliche Flüssigkeit in einer porösen Erde (Kieselgur) aufzusaugen und mit einer Sprengkapsel gezielt zu zünden.",
 "beteiligte": [
  p("Ascanio Sobrero", "Italien", 1847, "vorlaeufer",
    "Stellte in Turin erstmals Nitroglycerin her. Wegen der Unfallgefahr lehnte er die Nutzung ab."),
  p("Alfred Nobel", "Schweden", 1867, "durchbruch",
    "Entwickelte zuerst eine Sprengkapsel zum gezielten Zünden und 1867 das Dynamit. 1864 war sein jüngerer Bruder Emil bei einer Explosion in der Familienwerkstatt ums Leben gekommen. In seiner Fabrik in Krümmel bei Hamburg ließ Nobel Dynamit in großen Mengen herstellen."),
 ],
 "konzept_seit": "Sprengen mit Schwarzpulver seit dem 17. Jahrhundert; Nitroglycerin seit 1847",
 "verbreitung": "Dynamit kam genau zur rechten Zeit: Überall wurden Eisenbahnen, Tunnel, Kanäle und Bergwerke gebaut, etwa der Gotthard-Eisenbahntunnel. Nobel sicherte sich Patente in vielen Ländern und gründete Fabriken in vielen Staaten. Später erfand er weitere Sprengstoffe. Aus seinem Vermögen stiftete er in seinem Testament die Nobelpreise, die seit 1901 verliehen werden.",
 "credits": "Nobel gebührt die Ehre für das Dynamit. Sobrero hat den eigentlichen Sprengstoff entdeckt, Nobel hat ihn erst handhabbar gemacht. Dass Dynamit auch im Krieg eingesetzt wurde, gehört ehrlich zur Geschichte dazu.",
 "ampel": "stimmt",
 "zu_pruefen": ["Patentjahre (1867 Großbritannien und Schweden, 1868 USA)"],
 "quellen": [q("de", "Alfred Nobel"), q("de", "Dynamit"), q("en", "Dynamite"), q("en", "Ascanio Sobrero")],
})

# 11 Margarine
eintraege.append({
 "id": "margarine", "name": "Margarine",
 "bekannt_als": {"person": "Hippolyte Mège-Mouriès", "jahr": 1869,
   "was": "Erfand die Margarine als billigen Butterersatz.",
   "patent": "Patente in Frankreich und England, 1869"},
 "wirklich_zuerst": "Hier stimmt die bekannte Geschichte. Frankreichs Kaiser Napoleon III. suchte einen billigen, haltbaren Butterersatz für Armee und ärmere Leute und lobte einen Preis aus. Der Chemiker Mège-Mouriès gewann ihn 1869 mit einem Fett aus Rindertalg und Milch. Den Namen lieferte eine ältere Entdeckung: Michel Eugène Chevreul hatte 1813 eine Fettsäure nach dem griechischen Wort für Perle benannt, weil sie perlmuttartig glänzte.",
 "beteiligte": [
  p("Michel Eugène Chevreul", "Frankreich", 1813, "vorlaeufer",
    "Erforschte, woraus Fette bestehen, und benannte die „Margarinsäure“ – daher stammt der Name Margarine."),
  p("Hippolyte Mège-Mouriès", "Frankreich", 1869, "durchbruch",
    "Stellte aus Rindertalg und Milch einen streichfähigen Butterersatz her und ließ ihn patentieren."),
  p("Niederländische Butterhändler", "Niederlande", 1871, "verbesserer",
    "Kauften die Rechte und begannen mit der Massenherstellung. Die Niederlande wurden zu einem Zentrum der Margarine-Herstellung.",
    "ab 1871"),
  p("Wilhelm Normann", "Deutschland", 1902, "verbesserer",
    "Erfand die Fetthärtung: Flüssige Pflanzenöle werden mit Wasserstoff fest. So konnte Margarine aus Pflanzenöl statt aus Talg entstehen. Die dabei möglichen Transfette gelten heute als ungesund und werden vermieden."),
 ],
 "konzept_seit": "1869",
 "verbreitung": "Die Städte wuchsen, Butter war teuer – ein billiger Ersatz fand viele Käufer. Mit Normanns Fetthärtung wurde Margarine im 20. Jahrhundert vor allem aus Pflanzenölen hergestellt. Die Milchwirtschaft wehrte sich: In manchen US-Bundesstaaten durfte Margarine lange nicht gelb gefärbt verkauft werden.",
 "credits": "Mège-Mouriès gebührt die Ehre zu Recht. Chevreul lieferte das chemische Wissen und den Namen, Normann die Technik für die heutige Margarine aus Pflanzenöl.",
 "ampel": "stimmt",
 "zu_pruefen": ["Beginn der niederländischen Massenherstellung (1871)", "Patente 1869 in Frankreich und England"],
 "quellen": [q("de", "Margarine"), q("en", "Margarine"), q("en", "Hippolyte Mège-Mouriès"), q("de", "Wilhelm Normann")],
})

# 12 Kühlschrank
eintraege.append({
 "id": "kuehlschrank", "name": "Kühlschrank (Kältemaschine)",
 "bekannt_als": {"person": "Carl von Linde", "jahr": 1876,
   "was": "Gilt in Deutschland als Erfinder der Kältemaschine – seine Ammoniak-Kältemaschine machte künstliche Kälte zuverlässig und sparsam.",
   "patent": "Deutsches Patent, 1877"},
 "wirklich_zuerst": "Schon um 1750 zeigte der schottische Arzt und Chemiker William Cullen, dass verdunstende Flüssigkeit Kälte erzeugt – er brachte so sogar etwas Wasser zum Gefrieren. 1834 ließ sich Jacob Perkins in London eine Kältemaschine mit Kompressor patentieren, die tatsächlich gebaut wurde. Auch John Gorrie in den USA und Ferdinand Carré in Frankreich bauten vor Linde funktionierende Kältemaschinen.",
 "beteiligte": [
  p("William Cullen", "Schottland", 1755, "vorlaeufer",
    "Erzeugte an der Universität Glasgow künstliche Kälte, indem er eine Flüssigkeit im luftleeren Raum verdampfen ließ.",
    "um 1750 (Quellen nennen 1748 bis 1756)"),
  p("Oliver Evans", "USA", 1805, "vorlaeufer",
    "Beschrieb eine Kältemaschine mit geschlossenem Kreislauf aus Verdampfen und Verdichten – das Grundprinzip heutiger Kühlschränke. Gebaut hat er sie nicht."),
  p("Jacob Perkins", "USA / England", 1834, "patent",
    "Erhielt in London ein Patent auf eine Kältemaschine mit Kompressor und ließ sie bauen. Ein Geschäft wurde daraus nicht."),
  p("John Gorrie", "USA", 1851, "parallel",
    "Der Arzt baute in Florida eine Eismaschine, um Krankenzimmer zu kühlen, und erhielt 1851 ein US-Patent. Geldgeber fand er kaum."),
  p("Ferdinand Carré", "Frankreich", 1859, "parallel",
    "Entwickelte eine Kältemaschine, die mit Ammoniak und Wärme statt mit einem Kompressor arbeitet (Absorptionsprinzip).",
    "um 1859"),
  p("Carl von Linde", "Deutschland", 1876, "durchbruch",
    "Der Münchner Professor berechnete Kältemaschinen nach den Gesetzen der Wärmelehre und baute eine sparsame Ammoniak-Kompressionsmaschine. Brauereien kauften sie in großer Zahl."),
  p("Thomas Midgley", "USA", 1928, "verbesserer",
    "Entwickelte ungiftige, nicht brennbare Kältemittel (FCKW) für Haushaltskühlschränke. Später zeigte sich, dass sie die Ozonschicht schädigen; ab 1987 wurden sie weltweit schrittweise verboten."),
 ],
 "konzept_seit": "Eis- und Schneekeller seit der Antike; künstliche Kälte seit etwa 1750",
 "verbreitung": "Die ersten großen Kunden waren Brauereien, denn untergäriges Bier braucht das ganze Jahr über Kälte – Linde arbeitete eng mit Münchner Brauereien zusammen. Dazu kamen Schlachthöfe, Kühlhäuser und Kühlschiffe für Fleisch. Elektrische Kühlschränke für zu Hause gab es ab den 1910er- und 1920er-Jahren in den USA; in deutschen Haushalten wurden sie erst in den 1950er- und 1960er-Jahren üblich.",
 "credits": "Linde hat künstliche Kälte nicht erfunden, aber er hat sie wissenschaftlich berechnet, sparsam und alltagstauglich gemacht – dafür gebührt ihm große Ehre. Die Grundidee stammt von Cullen und Evans, die ersten Maschinen und Patente von Perkins, Gorrie und Carré.",
 "ampel": "teils",
 "zu_pruefen": ["Jahr von Cullens Vorführung (1748 oder 1755)", "Jahr und Nummer von Lindes Patent (1877)"],
 "quellen": [q("de", "Carl von Linde"), q("de", "Kühlschrank"), q("en", "Refrigeration"), q("en", "Jacob Perkins"), q("en", "John Gorrie")],
})

# 13 Tonaufnahme
eintraege.append({
 "id": "tonaufnahme", "name": "Tonaufnahme",
 "bekannt_als": {"person": "Thomas Alva Edison", "jahr": 1877,
   "was": "Gilt als Erfinder der Tonaufnahme: Sein Phonograph ritzte Schall in Zinnfolie und spielte ihn wieder ab.",
   "patent": "US-Patent 200,521 (erteilt 1878)"},
 "wirklich_zuerst": "Schon 1857 ließ sich der Franzose Édouard-Léon Scott de Martinville den Phonautographen patentieren: Er zeichnete Schallwellen als Linien auf berußtes Papier. Abspielen konnte man sie nicht – erst 2008 machten Forscher eine seiner Aufnahmen von 1860 mit dem Computer hörbar. Im April 1877 beschrieb der Dichter Charles Cros in einem versiegelten Brief an die Pariser Akademie der Wissenschaften ein Gerät zum Aufnehmen und Abspielen, baute es aber nicht. Edison war Ende 1877 der Erste, dessen Gerät beides konnte.",
 "beteiligte": [
  p("Édouard-Léon Scott de Martinville", "Frankreich", 1857, "vorlaeufer",
    "Erfand ein Gerät, das Schall als Wellenlinie sichtbar machte – zum Studieren, nicht zum Anhören. Seine Aufnahme eines französischen Volkslieds von 1860 zählt zu den ältesten hörbar gemachten Aufnahmen einer menschlichen Stimme."),
  p("Charles Cros", "Frankreich", 1877, "parallel",
    "Beschrieb in einem versiegelten Brief, wie man Schallspuren in eine feste Oberfläche bringt und wieder abspielt. Der Brief wurde erst im Dezember 1877 geöffnet – fast gleichzeitig wurde Edisons Gerät bekannt."),
  p("Thomas Alva Edison", "USA", 1877, "durchbruch",
    "Baute eine Walze mit Zinnfolie, in die eine Nadel den Schall ritzte und die ihn wieder abspielte. Die ersten Worte sollen der Kinderreim „Mary had a little lamb“ gewesen sein."),
  p("Chichester Bell und Charles Sumner Tainter", "USA", 1886, "verbesserer",
    "Ersetzten die Zinnfolie durch Wachs. Der Klang wurde besser, und die Walzen hielten länger."),
  p("Emil Berliner", "Deutschland / USA", 1887, "verbesserer",
    "Der aus Hannover stammende Erfinder entwickelte das Grammophon mit flacher Schallplatte. Platten ließen sich leicht in großer Zahl pressen."),
 ],
 "konzept_seit": "Aufzeichnen von Schall seit 1857; Aufnehmen und Abspielen seit 1877",
 "verbreitung": "Edisons Zinnfolien-Phonograph war eine Sensation, klang aber dünn und hielt nicht lange; Edison wandte sich erst einmal der Glühlampe zu. Die Verbesserungen kamen in den 1880er-Jahren: Wachswalzen und Berliners Schallplatte. Weil Platten sich billig pressen ließen, entstand daraus die Musikindustrie, und die Platte verdrängte die Walze.",
 "credits": "Edison verdient die Ehre für das erste Gerät, das Ton aufnehmen und wiedergeben konnte. Aufgezeichnet hat den Schall aber zuerst Scott de Martinville, und Cros hatte fast gleichzeitig dieselbe Idee auf Papier. Für die Musik im Alltag war Berliners Schallplatte wichtiger als Edisons Walze.",
 "ampel": "teils",
 "zu_pruefen": ["Patentnummer US 200,521"],
 "quellen": [q("de", "Phonograph"), q("en", "Phonautograph"), q("en", "Édouard-Léon Scott de Martinville"), q("en", "Charles Cros"), q("en", "Emile Berliner")],
})

# 14 Reißverschluss
eintraege.append({
 "id": "reissverschluss", "name": "Reißverschluss",
 "bekannt_als": {"person": "Whitcomb L. Judson", "jahr": 1893,
   "was": "Gilt als Erfinder des Reißverschlusses; sein Hakenverschluss sollte das Schnüren von Schuhen ersetzen.",
   "patent": "US-Patent 504,038 (1893)"},
 "wirklich_zuerst": "Schon 1851 ließ sich Elias Howe – der mit der Nähmaschine – einen „automatischen, durchgehenden Kleiderverschluss“ patentieren, stellte ihn aber nie her. Judsons Verschluss von 1893 bestand aus Haken und Ösen, klemmte oft und sprang auf. Den heutigen Reißverschluss mit kleinen ineinandergreifenden Zähnchen entwickelte der aus Schweden stammende Ingenieur Gideon Sundback 1913 in der Firma, die Judson mitgegründet hatte.",
 "beteiligte": [
  p("Elias Howe", "USA", 1851, "vorlaeufer",
    "Patentierte einen Kleiderverschluss mit Klammern auf einer Schnur. Auf den Markt brachte er ihn nie."),
  p("Whitcomb L. Judson", "USA", 1893, "patent",
    "Erhielt Patente auf einen Haken-Verschluss für Schuhe, den ein Schieber schloss. Im Alltag bewährte er sich kaum."),
  p("Gideon Sundback", "Schweden / USA", 1913, "durchbruch",
    "Entwickelte den Verschluss mit vielen kleinen, gleichen Zähnchen, die ein Schieber verhakt – den modernen Reißverschluss. Er baute auch die Maschine, die ihn in Massen herstellte; das Patent folgte 1917."),
 ],
 "konzept_seit": "1851 (erste Patentidee)",
 "verbreitung": "Zuerst steckte der Reißverschluss in Stiefeln und Tabaksbeuteln. Ab den 1930er-Jahren setzte er sich auch an Hosen und Jacken durch, weil er schneller ging als Knöpfe.",
 "credits": "Judson hatte die Idee eines Schiebe-Verschlusses und das Patent, aber sein Verschluss taugte im Alltag kaum. Die eigentliche Ehre für den Reißverschluss, wie wir ihn kennen, gebührt Gideon Sundback. Howes Patent zeigt: Die Idee lag schon 40 Jahre früher in der Luft.",
 "ampel": "teils",
 "zu_pruefen": ["Judsons Patentnummer US 504,038 (am selben Tag wurde auch 504,037 erteilt)", "Sundbacks Patentjahr 1917"],
 "quellen": [q("de", "Reißverschluss"), q("en", "Zipper"), q("en", "Whitcomb L. Judson"), q("en", "Gideon Sundback")],
})

# 15 Film
eintraege.append({
 "id": "film", "name": "Film und Kino",
 "bekannt_als": {"person": "Auguste und Louis Lumière", "jahr": 1895,
   "was": "Gelten als Erfinder des Kinos: Am 28. Dezember 1895 zeigten sie in Paris Filme vor zahlendem Publikum auf einer Leinwand.",
   "patent": "Französisches Patent auf den Kinematographen, Februar 1895"},
 "wirklich_zuerst": "Der Franzose Louis Le Prince filmte schon im Oktober 1888 im englischen Leeds kurze Szenen, etwa eine Szene in einem Garten in Roundhay – die ältesten erhaltenen Filmaufnahmen. 1890 verschwand er spurlos auf einer Zugreise. In den USA bauten Thomas Edison und vor allem sein Mitarbeiter William Dickson ab 1891 eine Filmkamera und einen Guckkasten. Und in Berlin zeigten die Brüder Skladanowsky schon am 1. November 1895 Filme vor zahlendem Publikum – fast zwei Monate vor den Lumières.",
 "beteiligte": [
  p("Eadweard Muybridge", "England / USA", 1878, "vorlaeufer",
    "Fotografierte ein galoppierendes Pferd mit einer Reihe von Kameras und zeigte so Bewegung in Einzelbildern."),
  p("Louis Le Prince", "Frankreich / England", 1888, "vorlaeufer",
    "Baute eine Kamera mit nur einem Objektiv und nahm in Leeds die ältesten erhaltenen Filmszenen auf. Eine öffentliche Vorführung erlebte er nicht mehr."),
  p("Émile Reynaud", "Frankreich", 1892, "vorlaeufer",
    "Zeigte ab 1892 in Paris gemalte, bewegte Bildergeschichten auf einer Leinwand – vor zahlendem Publikum, aber ohne Fotos."),
  p("Thomas Edison und William K. L. Dickson", "USA", 1891, "patent",
    "Entwickelten eine Filmkamera und das Kinetoskop, einen Guckkasten für eine Person. Sie nutzten 35-Millimeter-Film mit Lochrand – bis heute das klassische Kinoformat. Edison ließ sich die Technik patentieren.",
    "1891–1894"),
  p("Max und Emil Skladanowsky", "Deutschland", 1895, "parallel",
    "Zeigten am 1. November 1895 im Berliner Wintergarten mit ihrem Bioskop kurze Filme vor zahlendem Publikum. Ihr Gerät war aber umständlich und setzte sich nicht durch."),
  p("Auguste und Louis Lumière", "Frankreich", 1895, "durchbruch",
    "Ihr Kinematograph war Kamera, Kopiergerät und Projektor in einem, leicht und zuverlässig. Sie schickten Kameraleute in die ganze Welt."),
 ],
 "konzept_seit": "Laterna magica seit dem 17. Jahrhundert; Bewegungs-Illusion mit drehenden Bilderscheiben seit den 1830er-Jahren",
 "verbreitung": "Die Lumières machten Kino zum Gemeinschaftserlebnis auf großer Leinwand und schickten Geräte und Kameraleute auf alle Kontinente. Edison setzte zuerst auf Guckkästen für Einzelne und verkaufte dann einen Projektor anderer Erfinder unter seinem Namen. In den USA versuchte er mit Patentklagen, den Filmmarkt zu beherrschen.",
 "credits": "Die Lumières haben den Film nicht erfunden, aber das Kino populär gemacht – das ist ihre echte Leistung. Die ältesten Filmaufnahmen stammen von Le Prince, das Filmformat aus Edisons Labor (vor allem von Dickson), und die Skladanowskys waren in Berlin knapp früher dran. Film war eine Erfindung vieler Köpfe zur gleichen Zeit.",
 "ampel": "teils",
 "zu_pruefen": ["Datum des Lumière-Patents (13. Februar 1895?)"],
 "quellen": [q("en", "Auguste and Louis Lumière"), q("en", "Louis Le Prince"), q("en", "Roundhay Garden Scene"), q("de", "Max Skladanowsky"), q("en", "Kinetoscope")],
})

# 16 Kunststoff
eintraege.append({
 "id": "kunststoff", "name": "Kunststoff",
 "bekannt_als": {"person": "Leo Hendrik Baekeland", "jahr": 1907,
   "was": "Gilt als Erfinder des ersten Kunststoffs: Bakelit, ein Harz aus Phenol und Formaldehyd.",
   "patent": "US-Patent 942,699 (angemeldet 1907, erteilt 1909)"},
 "wirklich_zuerst": "Schon 1862 zeigte der Engländer Alexander Parkes auf der Weltausstellung in London einen formbaren Stoff aus Pflanzenfasern (Zellulose), das Parkesin. Daraus entwickelten die Brüder Hyatt in den USA ab 1870 das Zelluloid. Das waren halbsynthetische Kunststoffe aus Naturstoffen. Baekelands Bakelit von 1907 war der erste vollsynthetische Kunststoff, also ganz aus chemischen Grundstoffen.",
 "beteiligte": [
  p("Alexander Parkes", "England", 1862, "vorlaeufer",
    "Stellte aus Cellulosenitrat und Zusätzen einen formbaren Stoff her. Seine Firma scheiterte, weil das Material schwierig herzustellen war.",
    "Versuche in den 1850er-Jahren, vorgestellt 1862"),
  p("John Wesley Hyatt", "USA", 1870, "verbesserer",
    "Entwickelte mit seinem Bruder das Zelluloid, unter anderem als Ersatz für teures Elfenbein. Es wurde später auch für Fotofilme verwendet."),
  p("Adolf von Baeyer", "Deutschland", 1872, "vorlaeufer",
    "Beobachtete, dass Phenol und Aldehyde ein harziges Produkt bilden – den Ausgangsstoff des späteren Bakelits. Er verfolgte es aber nicht weiter."),
  p("Wilhelm Krische und Adolf Spitteler", "Deutschland", 1897, "parallel",
    "Entwickelten aus Milcheiweiß (Kasein) ein Kunsthorn, einen halbsynthetischen Kunststoff, etwa für Knöpfe."),
  p("Leo Hendrik Baekeland", "Belgien / USA", 1907, "durchbruch",
    "Fand heraus, wie man das Harz unter Hitze und Druck gezielt härtet. Bakelit isolierte Strom, hielt Hitze aus und ließ sich in Formen pressen."),
  p("Hermann Staudinger", "Deutschland", 1920, "verbesserer",
    "Erklärte, dass Kunststoffe aus riesigen Kettenmolekülen (Makromolekülen) bestehen. Das wurde die Grundlage für viele neue Kunststoffe; 1953 erhielt er dafür den Nobelpreis für Chemie."),
 ],
 "konzept_seit": "Natürliche formbare Stoffe wie Horn, Schellack und Naturkautschuk seit Jahrtausenden; halbsynthetische Kunststoffe seit den 1850er/1860er-Jahren; vollsynthetische seit 1907",
 "verbreitung": "Bakelit kam mit der Elektrifizierung: Stecker, Schalter, Telefone und Radiogehäuse brauchten ein Material, das isoliert und nicht schmilzt. Baekeland hatte vorher ein Fotopapier erfunden und gut verkauft – mit dem Geld konnte er unabhängig forschen. Nach Staudingers Theorie und mit Erdöl als billigem Rohstoff folgten ab den 1930er-Jahren viele neue Kunststoffe.",
 "credits": "„Erster Kunststoff“ stimmt nur mit dem Zusatz „vollsynthetisch“. Parkes und Hyatt waren mit halbsynthetischen Kunststoffen Jahrzehnte früher. Baekeland gebührt die Ehre für den ersten vollsynthetischen und industriell erfolgreichen Kunststoff.",
 "ampel": "teils",
 "zu_pruefen": ["Bakelit-Patentnummer US 942,699", "Parkes' erstes Patent (meist 1856 genannt)"],
 "quellen": [q("de", "Bakelit"), q("de", "Leo Hendrik Baekeland"), q("en", "Parkesine"), q("en", "Celluloid"), q("en", "Bakelite")],
})

# 17 Nylon
eintraege.append({
 "id": "nylon", "name": "Nylon (vollsynthetische Faser)",
 "bekannt_als": {"person": "Wallace Hume Carothers", "jahr": 1935,
   "was": "Erfand im Labor eines US-Chemiekonzerns das Nylon, die erste vollsynthetische Faser."},
 "wirklich_zuerst": "Hier stimmt die bekannte Geschichte weitgehend: Carothers’ Team stellte 1935 das erste Nylon her (Polyamid 6.6). Kunstseide aus Zellulose gab es schon seit den 1880er-Jahren, etwa von Hilaire de Chardonnet – sie stammt aber aus Pflanzenstoff und ist nur halbsynthetisch. Unabhängig davon entwickelte Paul Schlack 1938 in Berlin ein sehr ähnliches Polyamid, das das amerikanische Patent umging.",
 "beteiligte": [
  p("Hilaire de Chardonnet", "Frankreich", 1884, "vorlaeufer",
    "Erfand eine Kunstseide aus Zellulose. Sie war anfangs leicht entflammbar, wurde aber verbessert und vielfach genutzt.",
    "Patent 1884, vorgestellt 1889"),
  p("Hermann Staudinger", "Deutschland", 1920, "vorlaeufer",
    "Begründete die Lehre von den Makromolekülen – ohne sie wäre die gezielte Suche nach Kunstfasern kaum möglich gewesen."),
  p("Wallace Hume Carothers", "USA", 1935, "durchbruch",
    "Leitete ein Forschungsteam, das lange Kettenmoleküle gezielt aufbaute und 1935 Nylon herstellte. Den Erfolg erlebte er nicht mehr – er starb 1937."),
  p("Paul Schlack", "Deutschland", 1938, "parallel",
    "Stellte aus einem anderen Ausgangsstoff ein sehr ähnliches Polyamid her (Polyamid 6), das in Deutschland unter eigenem Namen bekannt wurde."),
 ],
 "konzept_seit": "Kunstseide aus Zellulose seit den 1880er-Jahren; vollsynthetische Faser seit 1935",
 "verbreitung": "Das erste Nylonprodukt war 1938 eine Zahnbürste mit Nylonborsten. 1939/40 kamen Nylonstrümpfe in den USA auf den Markt, und die Nachfrage war riesig. Im Zweiten Weltkrieg brauchte man Nylon für Fallschirme und Seile. Danach eroberte es Kleidung, Seile und Maschinenteile.",
 "credits": "Carothers und seinem Team gebührt die Ehre für die erste vollsynthetische Faser. Schlack fand fast gleichzeitig einen eigenen Weg. Die Grundlagen lieferten Chemiker wie Staudinger, und Kunstseide gab es schon vorher – aber nicht vollsynthetisch.",
 "ampel": "stimmt",
 "quellen": [q("de", "Nylon"), q("en", "Nylon"), q("en", "Wallace Carothers"), q("de", "Paul Schlack"), q("en", "Hilaire de Chardonnet")],
})

# 18 Kugelschreiber
eintraege.append({
 "id": "kugelschreiber", "name": "Kugelschreiber",
 "bekannt_als": {"person": "László József Bíró", "jahr": 1938,
   "was": "Gilt als Erfinder des Kugelschreibers.",
   "patent": "Patent in Argentinien 1943 (frühere Anmeldungen in Europa ab 1938)"},
 "wirklich_zuerst": "Schon 1888 erhielt der Amerikaner John J. Loud ein Patent auf einen Stift mit kleiner rollender Kugel – gedacht zum Beschriften von Leder. Für Papier war er zu grob, deshalb wurde nichts daraus. Der ungarische Journalist László Bíró entwickelte mit seinem Bruder György, einem Chemiker, in den 1930er-Jahren eine zähflüssige, schnell trocknende Tinte und eine passende Kugelspitze – den ersten wirklich brauchbaren Kugelschreiber.",
 "beteiligte": [
  p("John J. Loud", "USA", 1888, "vorlaeufer",
    "Patentierte einen Schreiber mit drehbarer Kugel in einer Fassung, mit dem man auf rauen Flächen wie Leder schreiben konnte."),
  p("László und György Bíró", "Ungarn / Argentinien", 1938, "durchbruch",
    "Entwickelten Tinte und Kugelspitze, die gleichmäßig schreiben, ohne zu klecksen. Auf der Flucht vor der Judenverfolgung gingen sie nach Argentinien und stellten den Stift dort her."),
  p("Marcel Bich", "Frankreich", 1950, "verbesserer",
    "Erwarb Rechte an Bírós Erfindung und stellte ab 1950 einfache Kugelschreiber in riesigen Mengen und sehr billig her – so wurde der Kugelschreiber zum Alltagsgegenstand."),
 ],
 "konzept_seit": "1888 (erstes Patent)",
 "verbreitung": "Füller mussten nachgefüllt werden, kleckerten und liefen in großer Höhe aus. Die britische Luftwaffe kaufte im Zweiten Weltkrieg Kugelschreiber nach Bírós Patent für ihre Besatzungen. Nach 1945 kam der Kugelschreiber in den USA und Europa groß heraus, ab den 1950er-Jahren als billiger Massenartikel.",
 "credits": "Das Prinzip mit der Kugel hatte Loud 50 Jahre früher, aber erst die Brüder Bíró machten daraus einen Stift, mit dem man wirklich schreiben kann. Ihnen gebührt die Hauptehre; den Siegeszug als billiger Massenartikel verdankt der Kugelschreiber vor allem Fabrikanten wie Marcel Bich.",
 "ampel": "stimmt",
 "zu_pruefen": ["Jahr und Land von Bírós erstem Patent (meist 1938 genannt)", "Kauf durch die britische Luftwaffe im Krieg", "Lizenzkauf durch Marcel Bich (um 1950)"],
 "quellen": [q("de", "Kugelschreiber"), q("en", "Ballpoint pen"), q("en", "László Bíró")],
})

for e in eintraege:
    e["pruefung"] = "fachwissen"

daten = {
 "bereich": "Alltag und Chemie",
 "stand": "2026-11-28",
 "hinweis": "pruefung=fachwissen bei allen Einträgen: In diesem Lauf war das Websuche-Kontingent erschöpft, und Wikipedia (de/en) war im Netz dieser Sitzung gesperrt. Alle Angaben stammen aus gut gesichertem Standardwissen; Unsicheres wurde weggelassen oder in jahr_text als ungefähr markiert. jahr ist bei unsicheren Angaben ein Richtwert, der genaue Zeitraum steht dann in jahr_text; bei Angaben vor Christus ist jahr null. Patentnummern stehen nur dort, wo sie sehr sicher sind (Goodyear, Hunt, Singer, Edison, Judson, Baekeland) – bitte vor der Veröffentlichung anhand der Links und der Punkte unter zu_pruefen kurz nachprüfen. Die Links folgen den üblichen Wikipedia-Artikelnamen, wurden aber nicht live geöffnet. Firmen- und Produktnamen sind umschrieben; historische Geräte- und Stoffnamen (Daguerreotypie, Kinetoskop, Phonograph, Bakelit, Parkesin, Zelluloid) bleiben.",
 "eintraege": eintraege,
}

ziel = os.path.join(os.path.dirname(os.path.abspath(__file__)), "daten", "alltag_chemie.json")
with open(ziel, "w", encoding="utf-8") as f:
    json.dump(daten, f, ensure_ascii=False, indent=1)
    f.write("\n")
print(ziel, len(eintraege))
