import json, datetime as dt
WP="https://de.wikipedia.org/wiki/"; EN="https://en.wikipedia.org/wiki/"
T=[]
def add(tag,art,titel,inhalt,quelle=None,**k):
    d=dict(tag=tag,datum=str(dt.date(2026,12,tag)),art=art,titel=titel,inhalt=inhalt,quelle=quelle); d.update(k); T.append(d)

add(1,"wissen","Wie der Adventskalender entstand",
 "Früher malten Familien 24 Kreidestriche an Wand oder Tür, und die Kinder durften jeden Tag einen wegwischen. Ein erster selbstgebastelter Kalender wird um 1851 vermutet. 1903 brachte der Münchner Verleger Gerhard Lang einen gedruckten Kalender heraus („Im Lande des Christkinds“) Um 1950 hatten Kalender mit Türchen zum Aufklappen die älteren Abreißkalender weitgehend verdrängt.",
 WP+"Adventskalender")
add(2,"gedicht","Die Tanne im Winterwald",
 "Rilke beschreibt eine Tanne, die schon ahnt, dass sie bald ein leuchtender Weihnachtsbaum wird. Acht Zeilen – perfekt zum Auswendiglernen bis Heiligabend.",
 None, verweis="g-rilke-advent")
add(3,"rezept","Backtag: Vanillekipferl",
 "Heute den Teig kneten, er darf über Nacht im Kühlschrank ruhen. Tipp: Die Kipferl nur lauwarm in Vanillezucker wälzen – heiß zerbrechen sie, kalt hält der Zucker nicht.",
 None, verweis="r-vanillekipferl")
add(4,"tradition","Barbaratag: Zweige schneiden",
 "Am 4. Dezember, dem Gedenktag der heiligen Barbara, schneidet man Zweige vom Kirsch- oder Apfelbaum und stellt sie in eine Vase. Mit etwas Glück blühen sie genau zu Heiligabend. Tipp: Zweige schräg anschneiden, in lauwarmes Wasser stellen und das Wasser alle paar Tage wechseln.",
 WP+"Barbarazweig")
add(5,"lied","Stiefel putzen!",
 "Heute Abend werden die Stiefel geputzt und vor die Tür gestellt – dazu passt das Nikolauslied „Lasst uns froh und munter sein“. In den Niederlanden kommt Sinterklaas übrigens schon heute Abend.",
 None, lied_titel="Lasst uns froh und munter sein")
add(6,"tradition","2. Advent und Nikolaustag",
 "Heute brennt die zweite Kerze – und es ist Nikolaustag. Der echte Nikolaus war im 4. Jahrhundert Bischof von Myra, einer Stadt in der heutigen Türkei. Eine Legende erzählt, er habe drei armen Mädchen heimlich Gold geschenkt, damit sie heiraten konnten. Daher kommen die heimlichen Gaben in Stiefeln und Strümpfen.",
 WP+"Nikolaus_von_Myra", advent_sonntag=2)
add(7,"gedicht","Von drauß’ vom Walde …",
 "Knecht Ruprecht ist in vielen Gegenden der Begleiter des Nikolaus. Theodor Storms Gedicht von 1862 kennt in Deutschland fast jedes Kind – zumindest den ersten Satz.",
 None, verweis="g-storm-ruprecht")
add(8,"rezept","Spekulatius mit Bildern",
 "In Belgien und den Niederlanden ist Spekulatius das Nikolausgebäck. Wer kein Holzmodel hat, sticht einfach Figuren aus – oder drückt mit einem Glas mit Relief-Boden ein Muster hinein.",
 None, verweis="r-spekulatius")
add(9,"wissen","Ein Wagenrad voller Kerzen",
 "Den ersten Adventskranz hängte der Hamburger Theologe Johann Hinrich Wichern 1839 im „Rauhen Haus“ auf, einem Heim für arme Kinder. Es war ein Wagenrad mit vier großen weißen Kerzen für die Sonntage und 20 kleinen roten für die Werktage – so konnten die Kinder die Tage bis Weihnachten zählen.",
 WP+"Adventskranz")
add(10,"basteln","Papier-Schneeflocken",
 "Ein quadratisches Blatt Papier zum Dreieck falten, noch einmal halbieren und dann in drei gleiche Teile fächern (so entstehen sechs Arme – wie bei echten Schneekristallen, die immer sechseckig wachsen). Mit der Schere Zacken, Bögen und Löcher in die Kanten schneiden, vorsichtig auffalten – keine Flocke gleicht der anderen. Kleine Kinder nur mit Kinderschere.",
 None)
add(11,"gedicht","Ein Abendspaziergang durch die Stadt",
 "Eichendorff geht durch die festlich erleuchteten Gassen und dann hinaus ins verschneite Feld. Tipp: Das Gedicht laut lesen, während draußen die Lichter angehen.",
 None, verweis="g-eichendorff-weihnachten")
add(12,"raetsel","Drei Winter-Rätsel",
 "1) Ich trage Nadeln, doch ich nähe nicht; im Dezember trag ich Kugeln und Licht. – 2) Ich male Blumen an dein Fenster und brauche keinen Pinsel; scheint die Sonne, sind sie fort. – 3) Ich habe 24 Türen, aber kein Haus. Jeden Tag geht eine auf – und hinter der letzten wartet Weihnachten.",
 None, loesung=["Der Tannenbaum","Der Frost (Eisblumen)","Der Adventskalender"])
add(13,"tradition","3. Advent: Luciafest",
 "Heute brennt die dritte Kerze, und in Schweden ist Luciatag. Ein Mädchen im weißen Kleid mit rotem Band und einem Kranz aus Kerzen im Haar führt einen Lichterzug an, alle singen „Sankta Lucia“. Nach dem alten julianischen Kalender war der 13. Dezember einmal die längste Nacht des Jahres – deshalb das viele Licht.",
 EN+"Saint_Lucy's_Day", advent_sonntag=3, lied_titel="Sankta Lucia")
add(14,"rezept","Gelbe Lucia-Katzen",
 "Zum Luciatag backt man in Schweden Lussekatter: Hefeschnecken in S-Form, die vom Safran leuchtend gelb werden.",
 None, verweis="r-lussekatter")
add(15,"wissen","Seit wann gibt es den Weihnachtsbaum?",
 "Schon 1539 ist ein Weihnachtsbaum im Straßburger Münster belegt. 1605 schreibt jemand aus Straßburg, man stelle zu Weihnachten Tannenbäume in die Stuben und hänge Rosen aus buntem Papier, Äpfel, Oblaten und Zucker daran. Von dort aus verbreitete sich der Brauch über Deutschland in die ganze Welt.",
 WP+"Weihnachtsbaum")
add(16,"lied","Heute singen: O Tannenbaum",
 "Passend zum Baum von gestern – singen und dabei schon mal überlegen, welcher Schmuck dieses Jahr an den Baum kommt.",
 None, lied_titel="O Tannenbaum")
add(17,"rezept","Lebkuchen aus Nürnberg",
 "Nürnberg lag an alten Gewürz-Handelswegen und hatte Honig aus dem Reichswald – darum wurde es die Lebkuchenstadt. Elisenlebkuchen sind die feinste Sorte, fast ganz aus Nüssen.",
 None, verweis="r-elisenlebkuchen")
add(18,"gedicht","Wie der Weihnachtsmann nach Amerika kam",
 "Das Gedicht „A Visit from St. Nicholas“ von 1823 erfand vieles, was wir heute vom Weihnachtsmann kennen: den Schlitten, acht Rentiere mit Namen, den Weg durch den Kamin und die Strümpfe. Auf Englisch vorlesen – oder abwechselnd Zeile für Zeile.",
 None, verweis="g-moore-nicholas")
add(19,"wissen","Weihnachten rund um die Welt",
 "In Mexiko ziehen an den neun Abenden vom 16. bis 24. Dezember die „Posadas“ durch die Straßen und spielen die Herbergssuche von Maria und Josef nach, oft mit Piñata. In Australien fällt Weihnachten in den Hochsommer, viele feiern am Strand. In Russland, Serbien oder Äthiopien feiern orthodoxe Christen nach dem alten Kalender erst am 7. Januar. Und in Spanien bringen die Heiligen Drei Könige die Geschenke – am 6. Januar.",
 [EN+"Las_Posadas", EN+"Christmas_in_Australia", WP+"Dreikönigskuchen"])
add(20,"tradition","4. Advent: Weihnachtsmärkte",
 "Alle vier Kerzen brennen! Weihnachtsmärkte gibt es schon seit dem Mittelalter: Der Dresdner Striezelmarkt geht auf ein Privileg von 1434 zurück, das einen freien Markt „am Tage vor dem Heiligen Christabend“ erlaubte. Der Name kommt vom „Striezel“ – einem alten Wort für Stollen.",
 WP+"Weihnachtsmarkt", advent_sonntag=4)
add(21,"basteln","Wintersonnenwende: ein Windlicht",
 "Heute, am 21. Dezember, ist auf der Nordhalbkugel der kürzeste Tag des Jahres – ab morgen werden die Tage wieder länger. Zur Feier ein Windlicht: ein leeres Marmeladenglas mit Transparentpapier-Schnipseln und Kleister bekleben, trocknen lassen, ein Teelicht hineinstellen. Für Kinder lieber ein LED-Teelicht nehmen.",
 None)
add(22,"rezept","Punsch für alle",
 "Heute wird es warm in der Tasse: Kinderpunsch für alle, Glühwein für die Großen.",
 None, verweis="r-kinderpunsch", verweis_2="r-gluehwein")
add(23,"raetsel","Das große Weihnachts-Quiz",
 "1) Welche Farbe hatten die 20 kleinen Kerzen auf dem ersten Adventskranz? – 2) In welchem Land bringen die Drei Könige die Geschenke? – 3) Wie viele Rentiere ziehen im Gedicht von 1823 den Schlitten? – 4) Welches Gewürz macht Lussekatter gelb? – 5) Was soll eine Karpfenschuppe im Geldbeutel bringen?",
 None, loesung=["Rot","Spanien","Acht","Safran","Geld im neuen Jahr"])
add(24,"lied","Heiligabend: Stille Nacht",
 "„Stille Nacht, heilige Nacht“ erklang zum ersten Mal an Heiligabend 1818 in der Kirche St. Nikola in Oberndorf bei Salzburg – Text von Joseph Mohr, Melodie von Franz Xaver Gruber, gesungen von den beiden selbst. Heute ist das Lied in mehr als 300 Sprachen und Dialekte übertragen; seit 2011 gehört es in Österreich zum immateriellen Kulturerbe der UNESCO. Frohe Weihnachten!",
 WP+"Stille_Nacht,_heilige_Nacht", lied_titel="Stille Nacht, heilige Nacht", verweis_2="g-ritter-christkind")
json.dump(T,open("advent.json","w"),ensure_ascii=False,indent=1)
from collections import Counter; print(len(T), Counter(t["art"] for t in T))
