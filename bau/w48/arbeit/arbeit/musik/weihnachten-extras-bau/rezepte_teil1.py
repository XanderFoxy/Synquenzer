import json
WP="https://de.wikipedia.org/wiki/"
def Z(s):
    out=[]
    for line in s.strip().split("\n"):
        m,e,z=[x.strip() for x in line.split("|")]
        out.append({"menge":m,"einheit":e,"zutat":z})
    return out
R=[]
def add(**k): R.append(k)

add(id="r-vanillekipferl", name="Vanillekipferl", land="Österreich / Böhmen (heute im ganzen deutschsprachigen Raum)", kategorie="plaetzchen",
 kurz="Zarte Mandel-Hörnchen aus Mürbeteig, noch warm in Vanillezucker gewälzt.", portionen="ca. 50 Stück",
 zutaten=Z("""250|g|Weizenmehl
200|g|kalte Butter
100|g|gemahlene Mandeln (blanchiert)
80|g|Zucker
2||Eigelb
1|Prise|Salz
60|g|Puderzucker zum Wälzen
1||Vanilleschote (Mark) oder 2 Päckchen Vanillezucker"""),
 schritte=["Mehl, Mandeln, Zucker und Salz mischen. Die kalte Butter in Würfeln und die Eigelbe dazugeben und alles zügig mit kühlen Händen zu einem glatten Teig verkneten.",
  "Den Teig in Folie wickeln und mindestens eine Stunde kalt stellen – dann bricht er beim Formen nicht.",
  "Ofen auf 175 °C Ober-/Unterhitze vorheizen. Den Teig zu fingerdicken Rollen formen, in kleine Stücke teilen und jedes zu einem etwa 5 cm langen Hörnchen biegen, die Enden etwas dünner.",
  "Auf Backpapier 10–12 Minuten backen. Die Kipferl sollen hell bleiben, nur die Spitzen dürfen leicht golden werden.",
  "Puderzucker mit dem Vanillemark mischen. Die Kipferl kurz abkühlen lassen (noch warm, aber nicht heiß) und vorsichtig darin wälzen."],
 zeit_min=90, schwierigkeit="mittel",
 herkunft="Vanillekipferl gelten als Wiener Gebäck und sind in den Ländern der früheren Habsburger Monarchie verbreitet. Eine Legende erzählt, sie seien nach dem Sieg über das osmanische Heer vor Wien 1683 in Form des Halbmonds gebacken worden – belegt ist das nicht. In Böhmen nimmt man statt Mandeln oft Walnüsse.",
 quellen=[WP+"Vanillekipferl"])

add(id="r-zimtsterne", name="Zimtsterne", land="Deutschland (Schwaben)", kategorie="plaetzchen",
 kurz="Saftige Mandelsterne ohne Mehl mit schneeweißer Eiweißglasur.", portionen="ca. 40 Stück",
 zutaten=Z("""3||Eiweiß (Größe M)
1|Prise|Salz
250|g|Puderzucker
2|TL|gemahlener Zimt
350|g|gemahlene Mandeln (plus etwas zum Ausrollen)"""),
 schritte=["Eiweiß mit Salz steif schlagen, dann den Puderzucker nach und nach einrieseln lassen und weiterschlagen, bis eine dicke, glänzende Masse entsteht.",
  "Etwa 5 Esslöffel davon als Glasur in einer kleinen Schüssel beiseitestellen.",
  "Zimt und Mandeln unter den Rest kneten, bis ein formbarer Teig entsteht. Ist er zu klebrig, noch etwas Mandeln dazugeben.",
  "Den Teig zwischen zwei Lagen Backpapier etwa 7 mm dick ausrollen. Sterne ausstechen – den Ausstecher zwischendurch in kaltes Wasser tauchen, dann klebt nichts.",
  "Die Sterne mit der Glasur bestreichen und etwa 30 Minuten antrocknen lassen.",
  "Bei 150 °C Ober-/Unterhitze 10–12 Minuten backen. Die Glasur soll weiß bleiben; innen bleiben die Sterne weich."],
 zeit_min=75, schwierigkeit="mittel",
 herkunft="Zimtsterne stammen aus Schwaben und gehören zu den bekanntesten deutschen Weihnachtsplätzchen. Nach den deutschen Leitsätzen für Feine Backwaren enthalten sie mindestens 25 % Mandeln und höchstens 10 % Mehl – unser Rezept kommt ganz ohne Mehl aus.",
 quellen=[WP+"Zimtstern"])

add(id="r-spekulatius", name="Spekulatius", land="Niederlande / Belgien / Rheinland", kategorie="plaetzchen",
 kurz="Dünne, knusprige Gewürzkekse mit Bildern aus geschnitzten Holzmodeln.", portionen="ca. 40 Stück",
 zutaten=Z("""250|g|Weizenmehl
125|g|weiche Butter
100|g|brauner Zucker
1||Ei
50|g|gemahlene Mandeln
2|TL|Spekulatiusgewürz (Zimt, Nelke, Kardamom, Muskat)
1/2|TL|Backpulver
1|Prise|Salz"""),
 schritte=["Alle Zutaten zu einem glatten Mürbeteig verkneten, in Folie wickeln und mindestens zwei Stunden (gern über Nacht) kühlen. So entfalten sich die Gewürze.",
  "Ofen auf 180 °C Ober-/Unterhitze vorheizen.",
  "Mit Model: das Holzmodel dünn mit Mehl bestäuben, ein Teigstück fest hineindrücken, überstehenden Teig mit einem Messer abstreifen und das Bild durch Klopfen auf die Kante herauslösen.",
  "Ohne Model: den Teig 3 mm dünn ausrollen und Figuren ausstechen.",
  "Auf Backpapier 10–12 Minuten backen, bis die Ränder leicht braun sind. Auf einem Gitter abkühlen lassen – erst dann werden sie knusprig."],
 zeit_min=150, schwierigkeit="mittel",
 herkunft="Die Heimat des Spekulatius vermutet man in Belgien und den Niederlanden; dort heißt er speculaas oder spéculoos und wird traditionell zum Nikolaustag gegessen. Woher der Name kommt, ist nicht sicher geklärt. Typisch sind die Bildmotive aus geschnitzten Holzmodeln.",
 quellen=[WP+"Spekulatius"])

add(id="r-stollen", name="Christstollen nach Dresdner Art", land="Deutschland (Sachsen)", kategorie="kuchen",
 kurz="Schwerer Butter-Rosinen-Stollen, der mit Butter und Puderzucker ummantelt wochenlang reift.", portionen="1 Stollen (ca. 1,3 kg)",
 hinweis="„Dresdner Stollen“ und „Dresdner Christstollen“ sind seit 2010 geschützte geografische Angaben – so heißen dürfen nur Stollen aus dem Raum Dresden. Selbst gebacken ist es ein Stollen „nach Dresdner Art“.",
 zutaten=Z("""250|g|Rosinen
4|EL|Rum (oder Orangensaft)
500|g|Weizenmehl (Type 550)
42|g|frische Hefe (1 Würfel)
125|ml|lauwarme Milch
75|g|Zucker
1|Prise|Salz
1||Bio-Zitrone (abgeriebene Schale)
1|Msp.|gemahlener Kardamom oder Muskatblüte
250|g|weiche Butter
75|g|Orangeat
50|g|Zitronat
75|g|gehackte Mandeln
75|g|Butter zum Bestreichen
100|g|Puderzucker"""),
 schritte=["Am Vortag die Rosinen im Rum einweichen.",
  "Hefe in der lauwarmen Milch mit einem Teelöffel Zucker auflösen, mit etwas Mehl verrühren und diesen Vorteig 15 Minuten gehen lassen.",
  "Restliches Mehl, Zucker, Salz, Zitronenschale, Gewürz und die weiche Butter dazugeben und gut zehn Minuten zu einem glatten Teig kneten. Zugedeckt an einem warmen Ort etwa eine Stunde gehen lassen.",
  "Rosinen, Orangeat, Zitronat und Mandeln nur kurz unterkneten, damit die Früchte nicht zerdrückt werden.",
  "Den Teig zu einem Oval formen, in der Mitte längs mit dem Nudelholz eindrücken und eine Seite über die andere klappen – so entsteht die typische Stollenform. Noch 30 Minuten gehen lassen. Herausstehende Rosinen eindrücken, sie verbrennen sonst.",
  "Bei 180 °C Ober-/Unterhitze 50–60 Minuten backen; wird er oben zu dunkel, mit Backpapier abdecken.",
  "Noch heiß rundum mit der flüssigen Butter bestreichen und dick mit Puderzucker bestäuben. In Folie gewickelt kühl zwei bis drei Wochen reifen lassen."],
 zeit_min=240, schwierigkeit="schwer",
 herkunft="Stollen ist ein sehr altes Weihnachtsgebäck aus dem mitteldeutschen Raum; frühe Belege nennen Naumburg, Torgau und Siebenlehn. Der Legende nach erlaubte erst der „Butterbrief“ von Papst Innozenz VIII. (1491) Butter im Fastengebäck. 1731 ließ August der Starke beim Zeithainer Lustlager einen riesigen Stollen für seine Truppen backen.",
 quellen=[WP+"Stollen_(Gebäck)"])

add(id="r-elisenlebkuchen", name="Elisenlebkuchen", land="Deutschland (Nürnberg)", kategorie="plaetzchen",
 kurz="Saftige Nuss-Lebkuchen auf Oblaten, fast ohne Mehl, mit Schokolade oder Zuckerguss.", portionen="ca. 25 Stück",
 zutaten=Z("""4||Eier
250|g|brauner Zucker
200|g|gemahlene Haselnüsse
200|g|gemahlene Mandeln
100|g|Orangeat, sehr fein gehackt
100|g|Zitronat, sehr fein gehackt
15|g|Lebkuchengewürz
1/2||Bio-Zitrone (abgeriebene Schale)
1/2|TL|Backpulver
1|Prise|Salz
25||Backoblaten (7 cm)
150|g|Zartbitterkuvertüre oder Zuckerguss aus 150 g Puderzucker und 2–3 EL Zitronensaft"""),
 schritte=["Eier und Zucker mindestens fünf Minuten zu einer hellen, dicken Creme aufschlagen.",
  "Nüsse, Mandeln, Orangeat, Zitronat, Gewürz, Zitronenschale, Backpulver und Salz unterheben. Die Masse 30 Minuten quellen lassen.",
  "Mit zwei nassen Esslöffeln jeweils einen Hügel auf jede Oblate setzen und mit nassem Messer zur Kuppel glätten; ein Rand der Oblate bleibt frei.",
  "Am besten einige Stunden (oder über Nacht) offen antrocknen lassen – dann reißen sie beim Backen nicht.",
  "Bei 160 °C Ober-/Unterhitze 20–25 Minuten backen. Sie sollen innen noch weich sein.",
  "Abgekühlt mit geschmolzener Kuvertüre oder Zuckerguss überziehen. In einer Blechdose mit einem Apfelschnitz bleiben sie saftig."],
 zeit_min=75, schwierigkeit="mittel",
 herkunft="Nürnberg lag an großen Handelsstraßen, über die Gewürze kamen, und der Reichswald lieferte Honig – so wurde die Stadt zur Lebkuchenhauptstadt. „Nürnberger Lebkuchen“ ist seit 1996 eine geschützte geografische Angabe. „Elisenlebkuchen“ heißt die feinste Sorte der Oblatenlebkuchen mit besonders viel Nüssen und wenig oder gar keinem Mehl.",
 quellen=[WP+"Nürnberger_Lebkuchen", WP+"Lebkuchen"])

add(id="r-bethmaennchen", name="Bethmännchen", land="Deutschland (Frankfurt am Main)", kategorie="plaetzchen",
 kurz="Marzipankugeln mit drei Mandelhälften, goldgelb gebacken.", portionen="ca. 20 Stück",
 zutaten=Z("""200|g|Marzipanrohmasse
50|g|Puderzucker
50|g|gemahlene blanchierte Mandeln
1–2|TL|Rosenwasser
1/2||Eiweiß
30||ganze geschälte Mandeln (halbiert = 60 Hälften)
1||Eigelb
1|EL|Milch"""),
 schritte=["Marzipan in kleinen Stücken mit Puderzucker, gemahlenen Mandeln, Rosenwasser und dem halben Eiweiß glatt verkneten.",
  "Daraus etwa 20 walnussgroße Kugeln rollen und auf ein Blech mit Backpapier setzen.",
  "An jede Kugel drei Mandelhälften senkrecht von unten nach oben andrücken.",
  "Eigelb mit Milch verquirlen und die Kugeln damit bestreichen.",
  "Bei 180 °C Ober-/Unterhitze 10–12 Minuten backen, bis sie goldgelb sind."],
 zeit_min=40, schwierigkeit="leicht",
 herkunft="Bethmännchen sind nach der Frankfurter Bankiersfamilie Bethmann benannt. Eine Legende erzählt, ein Pariser Koch habe sie 1838 erfunden und ursprünglich vier Mandeln – eine pro Sohn – verwendet; das ist aber umstritten, denn Simon Moritz von Bethmann starb schon 1826. Wahrscheinlich ist das Gebäck älter.",
 quellen=[WP+"Bethmännchen"])

add(id="r-spritzgebaeck", name="Spritzgebäck", land="Deutschland", kategorie="plaetzchen",
 kurz="Mürbe Butterkringel, durch die Sterntülle gespritzt, gern mit Schokoladenspitzen.", portionen="ca. 60 Stück",
 zutaten=Z("""250|g|weiche Butter
125|g|Puderzucker
1|Päckchen|Vanillezucker
1|Prise|Salz
1||Ei
300|g|Weizenmehl
75|g|Speisestärke
100|g|gemahlene Mandeln
100|g|Zartbitterkuvertüre (nach Wunsch)"""),
 schritte=["Butter mit Puderzucker, Vanillezucker und Salz cremig rühren, dann das Ei unterrühren.",
  "Mehl, Stärke und Mandeln mischen und kurz unterrühren, bis ein weicher, spritzfähiger Teig entsteht.",
  "Den Teig in einen Spritzbeutel mit großer Sterntülle füllen (oder durch einen Fleischwolf mit Spritzgebäck-Vorsatz drücken) und Kringel, S-Formen oder Stangen auf Backpapier spritzen.",
  "Bei 180 °C Ober-/Unterhitze 10–12 Minuten backen, bis die Ränder hellgolden sind.",
  "Abgekühlt nach Wunsch eine Hälfte in geschmolzene Kuvertüre tauchen."],
 zeit_min=60, schwierigkeit="mittel",
 herkunft="Spritzgebäck ist ein klassisches deutsches Weihnachts- und Teegebäck. Der Trick ist ein weicher Mürbeteig mit etwas Ei, der sich durch eine Tülle pressen lässt; dazu gehören auch Bärentatzen und Flammende Herzen. Früher drehte man den Teig oft durch den Fleischwolf mit Spezialaufsatz.",
 quellen=[WP+"Spritzgebäck"])

add(id="r-pfeffernuesse", name="Pfeffernüsse", land="Deutschland", kategorie="plaetzchen",
 kurz="Kleine, runde Honig-Gewürzkuchen mit weißem Zuckerguss.", portionen="ca. 50 Stück",
 zutaten=Z("""250|g|Honig
100|g|Zucker
50|g|Butter
500|g|Weizenmehl
1||Ei
2|TL|Lebkuchengewürz
1|Msp.|gemahlener schwarzer Pfeffer (nach Wunsch)
1|TL|Natron (oder 1 Päckchen Backpulver)
2|EL|Milch
200|g|Puderzucker
3|EL|Wasser oder Zitronensaft"""),
 schritte=["Honig, Zucker und Butter in einem Topf erwärmen, bis alles geschmolzen ist, dann lauwarm abkühlen lassen.",
  "Mehl mit Gewürzen mischen. Natron in der Milch auflösen und mit dem Ei und der Honigmasse zum Mehl geben. Zu einem festen Teig verkneten und zugedeckt einige Stunden ruhen lassen.",
  "Walnussgroße Kugeln formen und mit Abstand auf ein Blech mit Backpapier setzen.",
  "Bei 180 °C Ober-/Unterhitze 12–15 Minuten backen.",
  "Puderzucker mit Wasser oder Zitronensaft glatt rühren und die noch warmen Pfeffernüsse damit überziehen."],
 zeit_min=60, schwierigkeit="leicht",
 herkunft="Pfeffer ist meist gar nicht drin: Im Mittelalter nannte man viele exotische Gewürze einfach „Pfeffer“, daher der Name – wie beim Pfefferkuchen. Offenbach am Main war seit dem 18. Jahrhundert für seine Pfeffernüsse berühmt.",
 quellen=[WP+"Pfeffernuss"])

add(id="r-butterplaetzchen", name="Butterplätzchen zum Ausstechen", land="Deutschland", kategorie="plaetzchen",
 kurz="Das Plätzchen zum Ausstechen und Verzieren – ideal zum Backen mit Kindern.", portionen="ca. 60 Stück",
 zutaten=Z("""300|g|Weizenmehl
200|g|kalte Butter
100|g|Zucker
1||Eigelb
1|Päckchen|Vanillezucker
1|Prise|Salz
150|g|Puderzucker mit 2 EL Zitronensaft (Guss)
||bunte Streusel, Hagelzucker"""),
 schritte=["Mehl, Butter in Würfeln, Zucker, Eigelb, Vanillezucker und Salz rasch zu einem Mürbeteig verkneten und eine Stunde kühlen.",
  "Portionsweise auf wenig Mehl 3–4 mm dick ausrollen und Sterne, Herzen, Tannen oder Monde ausstechen.",
  "Bei 180 °C Ober-/Unterhitze 8–10 Minuten hell backen.",
  "Abgekühlt mit Guss bestreichen und sofort mit Streuseln verzieren."],
 zeit_min=90, schwierigkeit="leicht",
 herkunft="Ausstechplätzchen aus Mürbeteig gibt es in ganz Deutschland; in Schwaben heißen sie „Ausstecherle“. Weil man sie ausstechen, bemalen und bestreuen kann, sind sie für viele Familien der Einstieg ins Weihnachtsbacken.",
 quellen=[WP+"Plätzchen"])

json.dump(R,open("rezepte_teil1.json","w"),ensure_ascii=False,indent=1)
print(len(R))
