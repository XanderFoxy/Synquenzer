import json
WP="https://de.wikipedia.org/wiki/"
EN="https://en.wikipedia.org/wiki/"
def Z(s):
    out=[]
    for line in s.strip().split("\n"):
        m,e,z=[x.strip() for x in line.split("|")]
        out.append({"menge":m,"einheit":e,"zutat":z})
    return out
R=[]
def add(**k): R.append(k)

add(id="r-gluehwein", name="Glühwein", land="Deutschland / Mitteleuropa", kategorie="getraenk", nur_erwachsene=True,
 kurz="Heißer, gewürzter Rotwein – der Duft des Weihnachtsmarkts.", portionen="ca. 6 Becher",
 zutaten=Z("""1|l|trockener Rotwein
1||Bio-Orange (Saft und 3 Scheiben)
2||Zimtstangen
4||Gewürznelken
2||Sternanis
2||Kardamomkapseln, angedrückt
3–4|EL|Zucker oder Honig (nach Geschmack)"""),
 schritte=["Wein, Orangensaft, Orangenscheiben und alle Gewürze in einen Topf geben.",
  "Langsam erhitzen, aber nicht kochen lassen – sonst verfliegt der Alkohol und die Gewürze werden bitter.",
  "Mit Zucker oder Honig abschmecken und 20–30 Minuten knapp unter dem Siedepunkt ziehen lassen.",
  "Durch ein Sieb in vorgewärmte Becher gießen."],
 zeit_min=40, schwierigkeit="leicht",
 herkunft="Gewürzwein kannten schon die Römer (Conditum paradoxum), im Mittelalter trank man Würzweine wie den Hypocras. Ein frühes überliefertes Glühwein-Rezept aus Sachsen stammt von 1834. Heute gehört Glühwein in Mitteleuropa fest zur Adventszeit und zu den Weihnachtsmärkten.",
 quellen=[WP+"Glühwein"])

add(id="r-kinderpunsch", name="Kinderpunsch", land="Deutschland / Österreich", kategorie="getraenk",
 kurz="Alkoholfreier Punsch aus Früchtetee und Säften – für alle am Weihnachtsmarkt-Tisch.", portionen="ca. 8 Becher",
 zutaten=Z("""1|l|kräftiger Früchtetee (z. B. Hagebutte-Hibiskus)
500|ml|roter Traubensaft oder Apfelsaft
250|ml|Orangensaft
1||Zimtstange
3||Gewürznelken
1||Sternanis
1–2|EL|Honig
1||Bio-Orange in Scheiben"""),
 schritte=["Den Tee kochen und fünf Minuten ziehen lassen, dann die Beutel herausnehmen.",
  "Säfte, Gewürze und Orangenscheiben dazugeben und alles langsam erhitzen, nicht kochen.",
  "Zehn Minuten ziehen lassen, mit Honig abschmecken, Gewürze herausnehmen und heiß servieren."],
 zeit_min=20, schwierigkeit="leicht",
 herkunft="Kinderpunsch ist die alkoholfreie Schwester von Glühwein und Punsch. Er wird meist aus Früchtetee mit Säften und denselben Gewürzen gemacht und ist auf jedem Weihnachtsmarkt zu finden.",
 quellen=[WP+"Punsch"])

add(id="r-feuerzangenbowle", name="Feuerzangenbowle", land="Deutschland", kategorie="getraenk", nur_erwachsene=True,
 kurz="Ein brennender Zuckerhut tropft in heißen Rotwein-Punsch – Schauspiel für einen langen Winterabend.", portionen="ca. 10 Gläser",
 hinweis="Mit offenem Feuer und hochprozentigem Alkohol: Rum nie direkt aus der Flasche ins Feuer gießen, sondern mit einer Schöpfkelle; Flasche weit weg stellen; eine Löschdecke oder einen großen Deckel bereithalten. Nur für Erwachsene.",
 zutaten=Z("""2|l|trockener Rotwein
2||Bio-Orangen in Scheiben
1||Bio-Zitrone in Scheiben
2||Zimtstangen
5||Gewürznelken
2||Sternanis
1||Zuckerhut (ca. 250 g)
200|ml|Rum mit mindestens 54 % vol."""),
 schritte=["Wein mit Fruchtscheiben und Gewürzen im Feuerzangenbowle-Topf (oder einem feuerfesten Topf) erhitzen, nicht kochen, und auf das Rechaud stellen.",
  "Die Feuerzange quer über den Topf legen und den Zuckerhut daraufsetzen.",
  "Den Zuckerhut mit einer Kelle Rum tränken und vorsichtig mit einem langen Streichholz anzünden. Licht dimmen.",
  "Immer wieder mit der Kelle etwas Rum nachgießen, bis der Zucker ganz in den Wein getropft ist.",
  "Umrühren, Gewürze herausfischen und heiß in Gläser schöpfen."],
 zeit_min=45, schwierigkeit="mittel",
 herkunft="Der Name kommt von der Feuerzange aus dem Kaminbesteck, mit der man früher Zucker über den Punsch hielt. Berühmt wurde das Getränk durch Heinrich Spoerls Roman „Die Feuerzangenbowle“ (1933) und den Film von 1944 mit Heinz Rühmann. Viele Studierendengruppen schauen den Film bis heute gemeinsam in der Adventszeit.",
 quellen=[WP+"Feuerzangenbowle"])

add(id="r-gaensebraten", name="Weihnachtsgans", land="Deutschland", kategorie="hauptgericht",
 kurz="Knusprige Gans mit Apfel-Zwiebel-Füllung und Beifuß, dazu Rotkohl und Klöße.", portionen="6 Personen",
 zutaten=Z("""1||küchenfertige Gans (4–5 kg)
||Salz, Pfeffer
1|EL|getrockneter Beifuß
3||säuerliche Äpfel
2||Zwiebeln
1||Bio-Orange (nach Wunsch)
500|ml|Wasser oder Geflügelfond
1|EL|Speisestärke"""),
 schritte=["Gans innen und außen waschen, trocken tupfen und Fettpolster an der Öffnung entfernen. Innen kräftig mit Salz, Pfeffer und Beifuß würzen.",
  "Äpfel, Zwiebeln und nach Wunsch Orange grob schneiden und in den Bauch füllen, die Öffnung mit Holzspießen verschließen.",
  "Die Haut an Keulen und unter den Flügeln mehrmals einstechen (nicht ins Fleisch), damit das Fett austreten kann. Außen salzen.",
  "Mit der Brust nach unten in einen Bräter mit dem Wasser legen und bei 160 °C Ober-/Unterhitze etwa 3,5–4 Stunden garen. Nach der Hälfte wenden und immer wieder mit dem Bratensaft begießen.",
  "Für die letzten 15 Minuten auf 220 °C stellen und die Haut mit Salzwasser bepinseln – so wird sie knusprig. Gar ist die Gans, wenn in der Keule 85–90 °C erreicht sind.",
  "Bratensaft entfetten, mit Fond aufkochen, mit angerührter Stärke binden und abschmecken."],
 zeit_min=270, schwierigkeit="schwer",
 herkunft="Die Weihnachtsgans geht auf die Martinsgans zurück. Der Advent war früher eine Fastenzeit; mit der Christmette endete sie, und es gab einen Festbraten. Heute gehört die Gans neben Würstchen mit Kartoffelsalat und Entenbraten zu den beliebtesten Weihnachtsessen im deutschsprachigen Raum.",
 quellen=[WP+"Weihnachtsgans"])

add(id="r-kartoffelsalat", name="Kartoffelsalat mit Würstchen", land="Deutschland", kategorie="hauptgericht",
 kurz="Das schlichte Heiligabend-Essen vieler Familien: lauwarmer Kartoffelsalat mit Wiener Würstchen.", portionen="4 Personen",
 zutaten=Z("""1|kg|festkochende Kartoffeln
1||Zwiebel, fein gewürfelt
250|ml|heiße Gemüse- oder Fleischbrühe
4|EL|Weißweinessig
1|TL|mittelscharfer Senf
1|Prise|Zucker
||Salz, Pfeffer
5|EL|Sonnenblumenöl
3||Gewürzgurken (nach Wunsch)
1|Bund|Schnittlauch
8||Wiener oder Frankfurter Würstchen"""),
 schritte=["Kartoffeln in der Schale gar kochen, pellen und noch warm in dünne Scheiben schneiden.",
  "Zwiebel in der Brühe kurz aufkochen, Essig, Senf, Zucker, Salz und Pfeffer einrühren.",
  "Die heiße Marinade über die Kartoffeln gießen, vorsichtig mischen und mindestens 30 Minuten durchziehen lassen.",
  "Erst dann das Öl, die gewürfelten Gurken und den Schnittlauch unterheben und abschmecken.",
  "Die Würstchen in heißem, nicht kochendem Wasser etwa zehn Minuten ziehen lassen – so platzen sie nicht."],
 zeit_min=60, schwierigkeit="leicht",
 hinweis="Im Norden mischt man den Salat oft mit Mayonnaise, im Süden mit Brühe wie hier – beides ist „richtig“.",
 herkunft="Viele Familien essen an Heiligabend bewusst etwas Einfaches: Früher war der 24. Dezember noch Fastentag, und heute bleibt so mehr Zeit für Bescherung und Kirche. Würstchen mit Kartoffelsalat zählt in Umfragen zu den beliebtesten Weihnachtsessen in Deutschland.",
 quellen=[WP+"Kartoffelsalat", WP+"Weihnachtsgans"])

add(id="r-karpfen", name="Karpfen blau", land="Deutschland (Franken, Oberpfalz), Österreich, Tschechien, Polen", kategorie="hauptgericht",
 kurz="Der klassische Weihnachts- und Silvesterfisch, im Essigsud blau gegart.", portionen="4 Personen",
 zutaten=Z("""1||Karpfen (1,5–2 kg), frisch, ausgenommen, nicht geschuppt
250|ml|Weißweinessig
2|l|Wasser
1||Zwiebel
1||Möhre
1||Lorbeerblatt
5||Pfefferkörner
2||Wacholderbeeren
1|EL|Salz
80|g|Butter (zerlassen)
||frisch geriebener Meerrettich, Salzkartoffeln"""),
 schritte=["Den Fisch möglichst wenig anfassen: Die Schleimschicht auf der Haut muss heil bleiben, nur sie färbt sich blau.",
  "Wasser mit Zwiebel, Möhre, Lorbeer, Pfeffer, Wacholder, Salz und einem Teil des Essigs aufkochen.",
  "Den restlichen Essig erhitzen und über den Karpfen gießen – die Haut färbt sich sofort bläulich.",
  "Den Fisch in den nur noch leise siedenden Sud legen und etwa 20–25 Minuten gar ziehen lassen. Er ist fertig, wenn sich die Rückenflosse leicht herausziehen lässt.",
  "Mit zerlassener Butter, Meerrettich und Salzkartoffeln servieren."],
 zeit_min=60, schwierigkeit="mittel",
 herkunft="Fisch war das traditionelle Fastenessen vor dem Fest, deshalb kommt in Franken, Böhmen, Polen und Österreich an Heiligabend oder Silvester oft Karpfen auf den Tisch. Ein beliebter Brauch: Eine Karpfenschuppe im Geldbeutel soll im neuen Jahr Geld bringen. „Blau“ wird der Fisch durch die unversehrte Schleimschicht der Haut.",
 quellen=[WP+"Blaukochen"])

add(id="r-panettone", name="Panettone (vereinfachte Hausversion)", land="Italien (Mailand)", kategorie="kuchen",
 kurz="Hoher, luftiger Hefekuchen mit Rosinen und kandierten Zitrusfrüchten.", portionen="1 Panettone (ca. 16 cm Ø)",
 hinweis="Ehrlich gesagt: Ein echter Mailänder Panettone wird mit Sauerteig (lievito madre) über mehrere Tage gebacken und ist auch für Profis schwierig. Das hier ist eine einfachere Variante mit Hefe – lecker, aber nicht das Original.",
 zutaten=Z("""500|g|Weizenmehl (Type 550 oder kräftiges Brotmehl)
21|g|frische Hefe (1/2 Würfel)
120|ml|lauwarme Milch
100|g|Zucker
4||Eigelb
1||Ei
150|g|weiche Butter
1|Prise|Salz
1||Bio-Orange und 1 Bio-Zitrone (abgeriebene Schale)
1||Vanilleschote (Mark)
150|g|Rosinen
100|g|Orangeat und Zitronat
1||Panettone-Papierform (ca. 16 cm Ø)"""),
 schritte=["Hefe in der Milch mit einem Löffel Zucker auflösen, mit 100 g Mehl verrühren und 30 Minuten gehen lassen.",
  "Restliches Mehl, Zucker, Eigelbe, Ei, Salz, Schalen und Vanille dazugeben und 10–15 Minuten kneten, bis der Teig elastisch ist. Die Butter stückweise einkneten.",
  "Zugedeckt zwei Stunden gehen lassen (oder über Nacht im Kühlschrank – das gibt mehr Aroma).",
  "Rosinen und kandierte Früchte unterkneten, den Teig zur Kugel formen und in die Papierform setzen. Gehen lassen, bis er fast den Rand erreicht.",
  "Oben kreuzweise einschneiden, ein Butterflöckchen in die Mitte setzen und bei 180 °C etwa 45 Minuten backen (Stäbchenprobe).",
  "Sofort zwei lange Spieße unten durch den Kuchen stechen und ihn kopfüber hängend auskühlen lassen – so fällt er nicht zusammen."],
 zeit_min=300, schwierigkeit="schwer",
 herkunft="Panettone ist ein traditionelles Mailänder Weihnachtsgebäck. Für den handwerklichen „Panettone tipico della tradizione artigiana milanese“ legt eine offizielle Beschreibung genau fest, welche Zutaten erlaubt sind. Seinen Siegeszug als Industrieprodukt erlebte er vor allem nach dem Zweiten Weltkrieg.",
 quellen=[WP+"Panettone"])

add(id="r-christmaspudding", name="Christmas Pudding", land="Großbritannien / Irland", kategorie="dessert",
 kurz="Dunkler, gedämpfter Früchtepudding, der Wochen reift und am 25. Dezember flambiert wird.", portionen="1 Pudding (ca. 1,2 l Form), 8 Personen",
 zutaten=Z("""100|g|Rosinen
100|g|Sultaninen
100|g|Korinthen
50|g|Orangeat und Zitronat
75|ml|Brandy oder dunkles Bier (alkoholfrei: Apfelsaft)
100|g|Rindernierenfett (Suet) oder gefrorene Butter, gerieben
100|g|dunkler brauner Zucker
50|g|Weizenmehl
100|g|Semmelbrösel
1|TL|Lebkuchengewürz
2||Eier
1||kleiner Apfel, gerieben
1/2||Bio-Orange (abgeriebene Schale)"""),
 schritte=["Am Vortag alle Trockenfrüchte im Brandy (oder Saft) einweichen.",
  "Alle Zutaten in einer großen Schüssel gründlich vermischen. In vielen Familien rührt jeder einmal um und wünscht sich dabei still etwas.",
  "Eine Puddingform fetten, die Masse einfüllen, mit gefettetem Backpapier und Alufolie fest verschließen und zubinden.",
  "In einem großen Topf im Wasserbad (Wasser bis zur halben Höhe der Form) etwa sechs Stunden leise köcheln lassen; verdampftes Wasser immer wieder nachfüllen.",
  "Abgekühlt kühl und dunkel lagern – er kann mehrere Wochen reifen.",
  "Am Festtag noch einmal zwei Stunden dämpfen, auf eine Platte stürzen und nach Wunsch mit erwärmtem Brandy übergießen und anzünden. Dazu Vanillesoße oder Brandybutter."],
 zeit_min=420, schwierigkeit="schwer",
 herkunft="Der Christmas Pudding (auch „plum pudding“) wird in Großbritannien und Irland am ersten Weihnachtstag gegessen. Erst in spätviktorianischer Zeit wurde es üblich, ihn am „Stir-up Sunday“ vor dem Advent zuzubereiten; die oft erzählte Regel von 13 Zutaten für Jesus und die Apostel ist eher ein moderner Mythos. Früher rührte man eine kleine Silbermünze hinein, die Glück bringen sollte.",
 quellen=[WP+"Christmas_Pudding", EN+"Christmas_pudding"])

add(id="r-eggnog", name="Eggnog (gekochte Variante)", land="USA / Kanada / Großbritannien", kategorie="getraenk",
 kurz="Cremiger Eierpunsch mit Muskat – in Nordamerika das Weihnachtsgetränk schlechthin.", portionen="ca. 6 Gläser",
 hinweis="Klassisch wird Eggnog mit rohen Eiern gemacht. Wegen der Salmonellengefahr wird hier die Eiercreme vorsichtig erhitzt. Mit Rum oder Bourbon nur für Erwachsene, ohne Alkohol für alle.",
 zutaten=Z("""6||Eigelb
100|g|Zucker
500|ml|Vollmilch
1||Zimtstange
1/2||Vanilleschote (Mark)
1|Prise|Salz
200|ml|Sahne
1/2|TL|frisch geriebene Muskatnuss
100|ml|Rum, Bourbon oder Brandy (nach Wunsch)"""),
 schritte=["Eigelbe mit Zucker hell und cremig aufschlagen.",
  "Milch mit Zimt, Vanille und Salz erhitzen, bis sie dampft, und langsam unter ständigem Rühren in die Eiermasse gießen.",
  "Alles zurück in den Topf geben und bei kleiner Hitze rühren, bis die Creme leicht andickt und einen Löffelrücken überzieht (etwa 70–75 °C, nicht kochen).",
  "Durch ein Sieb gießen, abkühlen lassen, dann Sahne und nach Wunsch Alkohol einrühren. Einige Stunden kalt stellen.",
  "In Gläsern mit frisch geriebener Muskatnuss servieren."],
 zeit_min=30, schwierigkeit="leicht",
 herkunft="Eggnog stammt vermutlich vom mittelalterlichen „Posset“ ab, einem heißen Milchgetränk mit Wein oder Bier. Das Wort ist seit 1775 belegt; in den amerikanischen Kolonien machte billiger Rum aus der Karibik das Getränk populär. Im 19. Jahrhundert wurde es in den USA und Kanada zum Getränk für Weihnachten und Neujahr.",
 quellen=[WP+"Eggnog", EN+"Eggnog"])

add(id="r-gingerbread", name="Gingerbread Cookies (Lebkuchenmänner)", land="Großbritannien / USA", kategorie="plaetzchen",
 kurz="Würzige Ingwer-Kekse in Männchenform, mit weißem Zuckerguss bemalt.", portionen="ca. 24 Figuren",
 zutaten=Z("""375|g|Weizenmehl
1|TL|Natron
1|EL|gemahlener Ingwer
2|TL|gemahlener Zimt
1/2|TL|gemahlene Nelken
1/2|TL|Salz
115|g|weiche Butter
100|g|brauner Zucker
1||Ei
120|ml|Melasse (ersatzweise Zuckerrübensirup)
1||Eiweiß
200|g|Puderzucker"""),
 schritte=["Mehl, Natron, Gewürze und Salz mischen.",
  "Butter mit braunem Zucker cremig rühren, Ei und Melasse unterrühren, dann die Mehlmischung einarbeiten.",
  "Den Teig in zwei flache Scheiben teilen, einwickeln und mindestens zwei Stunden kühlen.",
  "Auf wenig Mehl 5 mm dick ausrollen, Männchen (oder Sterne, Häuser) ausstechen und bei 175 °C 8–10 Minuten backen. Sie sollen noch etwas weich sein, sie werden beim Abkühlen fest.",
  "Eiweiß mit Puderzucker zu einem dicken Guss (Royal Icing) schlagen, in eine kleine Spritztüte füllen und Gesichter, Knöpfe und Ränder aufmalen."],
 zeit_min=150, schwierigkeit="mittel",
 herkunft="Lebkuchen mit Ingwer gibt es in England seit dem Mittelalter. Die ersten Lebkuchen in Menschenform werden dem Hof von Königin Elisabeth I. zugeschrieben, die Figuren nach dem Vorbild ihrer Gäste backen ließ. In den USA gehören die Gingerbread-Männchen und Lebkuchenhäuser fest zur Weihnachtszeit.",
 quellen=[EN+"Gingerbread_man", EN+"Gingerbread"])

add(id="r-buche", name="Bûche de Noël", land="Frankreich (auch Belgien, Schweiz, Québec)", kategorie="dessert",
 kurz="Schokoladen-Biskuitrolle, die wie ein verschneiter Holzscheit aussieht.", portionen="8–10 Stücke",
 zutaten=Z("""4||Eier
100|g|Zucker
1|Prise|Salz
70|g|Weizenmehl
20|g|Kakaopulver
200|g|Zartbitterschokolade
250|ml|Sahne
||Puderzucker, nach Wunsch Baiser- oder Marzipanpilze"""),
 schritte=["Für die Ganache die Sahne aufkochen, über die gehackte Schokolade gießen, glatt rühren und einige Stunden kalt stellen.",
  "Eier, Zucker und Salz etwa acht Minuten sehr dick und hell aufschlagen. Mehl und Kakao darübersieben und vorsichtig unterheben.",
  "Auf ein Blech mit Backpapier (ca. 30 × 40 cm) streichen und bei 200 °C 8–10 Minuten backen.",
  "Sofort auf ein mit Zucker bestreutes Küchentuch stürzen, Papier abziehen und mit dem Tuch aufrollen. Abkühlen lassen.",
  "Die kalte Ganache kurz aufschlagen. Die Rolle vorsichtig öffnen, mit einem Drittel bestreichen und wieder aufrollen.",
  "Ein Ende schräg abschneiden und seitlich als Ast ansetzen. Alles mit Ganache überziehen, mit einer Gabel Rindenrillen ziehen, mit Puderzucker-„Schnee“ bestäuben und verzieren."],
 zeit_min=90, schwierigkeit="mittel",
 herkunft="In Frankreich verbrannte man früher zu Weihnachten einen großen Holzscheit im Kamin. Als die offenen Feuerstellen verschwanden, wurde daraus ein süßer Scheit aus Biskuit; 1879 wird die „bûche de Noël“ zum ersten Mal erwähnt. Heute ist sie das typische Dessert des französischen Weihnachtsessens.",
 quellen=[WP+"Bûche_de_Noël"])

add(id="r-lussekatter", name="Lussekatter (Safranschnecken)", land="Schweden / Norwegen", kategorie="gebaeck",
 kurz="Leuchtend gelbe Safran-Hefeschnecken in S-Form mit Rosinenaugen – zum Luciafest.", portionen="ca. 20 Stück",
 zutaten=Z("""0,5|g|Safranfäden
1|EL|Zucker zum Mörsern
250|ml|Milch
100|g|Butter
25|g|frische Hefe
100|g|Zucker
1|Prise|Salz
150|g|Quark
500–550|g|Weizenmehl
40||Rosinen
1||Ei zum Bestreichen"""),
 schritte=["Safran mit einem Esslöffel Zucker im Mörser fein zerreiben.",
  "Butter in der Milch schmelzen, auf lauwarm abkühlen lassen, Safran einrühren und die Hefe darin auflösen.",
  "Mit Zucker, Salz, Quark und so viel Mehl verkneten, dass ein weicher, kaum klebender Teig entsteht. Zugedeckt 45 Minuten gehen lassen.",
  "In 20 Stücke teilen, jedes zu einem etwa 20 cm langen Strang rollen und die Enden in entgegengesetzte Richtungen einrollen – so entsteht ein S. In jede Schnecke eine Rosine drücken.",
  "Weitere 30 Minuten gehen lassen, mit verquirltem Ei bestreichen und bei 225 °C 8–10 Minuten backen."],
 zeit_min=120, schwierigkeit="mittel",
 herkunft="Lussekatter („Lucia-Katzen“) werden zum Luciafest am 13. Dezember gebacken, einem wichtigen vorweihnachtlichen Tag in Schweden und Norwegen. Die gelbe Farbe kommt vom Safran; die klassische S-Form heißt „julgalt“. Dazu trinkt man Kaffee oder Glögg.",
 quellen=[WP+"Lussekatt", EN+"Saint_Lucy's_Day"])

add(id="r-roscon", name="Roscón de Reyes", land="Spanien (auch Lateinamerika)", kategorie="kuchen",
 kurz="Hefekranz mit Orangenblütenduft, bunten kandierten Früchten und versteckter Überraschung – zum Dreikönigstag.", portionen="1 Kranz, 10 Stücke",
 hinweis="Figur und Bohne sind verschluckbar: vorher allen am Tisch Bescheid sagen und bei kleinen Kindern weglassen. Die Figur muss hitzefest sein (Keramik) oder wird erst nach dem Backen von unten hineingesteckt.",
 zutaten=Z("""500|g|Weizenmehl
20|g|frische Hefe
125|ml|lauwarme Milch
100|g|Zucker
2||Eier
80|g|weiche Butter
2|EL|Orangenblütenwasser
1||Bio-Orange und 1 Bio-Zitrone (abgeriebene Schale)
1|Prise|Salz
1||Ei zum Bestreichen
||kandierte Früchte (Orange, Kirschen), Mandelblättchen, Hagelzucker
1||kleine hitzefeste Figur und 1 getrocknete Bohne"""),
 schritte=["Hefe in der Milch auflösen, mit den übrigen Teigzutaten zehn Minuten zu einem glatten, weichen Teig kneten. Zugedeckt zwei Stunden gehen lassen (oder über Nacht im Kühlschrank).",
  "Den Teig zur Kugel formen, in die Mitte mit den Fingern ein Loch drücken und ihn vorsichtig zu einem großen Ring ziehen.",
  "Figur und Bohne von unten in den Teig drücken. Den Kranz eine Stunde gehen lassen.",
  "Mit verquirltem Ei bestreichen und mit kandierten Früchten, Mandeln und Hagelzucker belegen.",
  "Bei 180 °C 20–25 Minuten goldbraun backen. Nach Wunsch abgekühlt waagerecht aufschneiden und mit Schlagsahne füllen."],
 zeit_min=200, schwierigkeit="mittel",
 herkunft="In Spanien bringen traditionell die Heiligen Drei Könige die Geschenke, in der Nacht auf den 6. Januar. Am Dreikönigstag isst die Familie den Roscón: Wer die Figur findet, ist König oder Königin des Tages – und wer die Bohne erwischt, zahlt nach dem Brauch den nächsten Roscón. Ähnliche Königskuchen kennt man in Frankreich (Galette des Rois), Portugal und der Schweiz.",
 quellen=[WP+"Dreikönigskuchen", EN+"King_cake"])

json.dump(R,open("rezepte_teil2.json","w"),ensure_ascii=False,indent=1)
print(len(R))
