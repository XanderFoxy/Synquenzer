import json, sys

def Z(menge, einheit, zutat):
    return {"menge": menge, "einheit": einheit, "zutat": zutat}

def Q(titel, url):
    return {"titel": titel, "url": url}

LAENDER = [
 {
  "land": "Myanmar", "iso2": "MM", "kontinent": "Asien",
  "gerichte": [
   {
    "name": "Mohinga (Fischsuppe mit Reisnudeln)",
    "original": "Mont hin gar",
    "kurz": "Eine sämige, nach Zitronengras duftende Fischsuppe mit feinen Reisnudeln und knusprigen Küchlein – Myanmars Frühstück an jeder Straßenecke.",
    "herkunft": "Mohinga gilt weithin als inoffizielles Nationalgericht Myanmars und wird vor allem morgens gegessen: an Straßenständen, bei fliegenden Händlern und in Teehäusern. Die Brühe aus Süßwasserfisch spiegelt das Leben an Flüssen wie dem Irrawaddy und an der Küste wider. Wann und wo genau das Gericht entstand, ist nicht sicher belegt; eine frühe Erwähnung findet sich in Versen des Dichters U Ponnya aus der Konbaung-Zeit im 19. Jahrhundert. Es gibt deutliche regionale Unterschiede, etwa eine kräftigere Variante aus Rakhine an der Westküste mit mehr Fischpaste und weniger Brühe. Zu Familienfesten wird Mohinga in großen Töpfen für viele Gäste gekocht.",
    "urrezept": "Fisch, traditionell meist Wels, regional auch Schlangenkopffisch, wird gegart, entgrätet und mit einer Paste aus Zitronengras, Ingwer, Knoblauch, Schalotten, Kurkuma und Chili angebraten. Die Brühe wird mit geröstetem Reis- und Kichererbsenmehl gebunden und mit Fischsauce und Garnelenpaste gewürzt; oft ziehen Scheiben vom zarten Inneren des Bananenstamms darin. Serviert wird über dünnen Reisnudeln, dazu hart gekochtes Ei, frittierte Linsen- oder Bohnenküchlein, Limette, Koriander und Chiliflocken.",
    "heute": "Mohinga gibt es heute überall im Land, auch als Instantsuppe; in Yangon und Mandalay haben einzelne Stände eine treue Stammkundschaft. Wo kein Bananenstamm zu bekommen ist, wird er weggelassen oder durch Bambussprossen ersetzt.",
    "echt_tipps": [
      "Brühe mit geröstetem Reis- und Kichererbsenmehl sämig gebunden, aber nicht dick wie Brei",
      "Zitronengras großzügig – die Suppe soll duften, nicht fischig riechen",
      "Bananenstamm-Scheiben für leicht knackigen Biss, wenn erhältlich",
      "Knusprige Beilagen frisch dazu, damit sie nicht aufweichen"
    ],
    "beruehmte_versionen": [],
    "zutaten": [
      Z(500, "g", "Welsfilet oder anderer fester Fisch"),
      Z(1.5, "l", "Wasser"),
      Z(4, "Stängel", "Zitronengras (aufgeteilt)"),
      Z(30, "g", "Ingwer (aufgeteilt)"),
      Z(6, "Zehen", "Knoblauch"),
      Z(6, "Stück", "Schalotten"),
      Z(1, "TL", "Kurkuma (aufgeteilt)"),
      Z(1, "TL", "Paprikapulver edelsüß"),
      Z(1, "TL", "Chiliflocken (aufgeteilt)"),
      Z(4, "EL", "Erdnussöl"),
      Z(1, "TL", "Garnelenpaste"),
      Z(3, "EL", "Fischsauce"),
      Z(3, "EL", "Kichererbsenmehl"),
      Z(3, "EL", "Reismehl"),
      Z(150, "g", "Bananenstamm-Mark (optional, ersatzweise Bambussprossen)"),
      Z(400, "g", "dünne Reisnudeln"),
      Z(4, "Stück", "Eier"),
      Z(8, "Stück", "frittierte Linsen- oder Bohnenküchlein (optional)"),
      Z(1, "Bund", "Koriander"),
      Z(2, "Stück", "Limetten"),
      Z(1, "Prise", "Salz")
    ],
    "portionen": 4,
    "schritte": [
      "Fisch mit 2 flach geklopften Zitronengrasstängeln, der Hälfte des Ingwers in Scheiben, ½ TL Kurkuma und etwas Salz in das Wasser legen und 10–12 Minuten leise garen. Fisch herausnehmen, die Brühe durch ein Sieb gießen und aufheben.",
      "Fisch grob zerpflücken und dabei alle Gräten entfernen.",
      "Vom restlichen Zitronengras den hellen Teil mit restlichem Ingwer, Knoblauch und Schalotten zu einer Paste mixen. Im Öl 5 Minuten braten, dann restliche Kurkuma, Paprika, ½ TL Chiliflocken und Garnelenpaste 1 Minute mitrösten. Den Fisch zugeben und 3 Minuten mitbraten.",
      "Kichererbsen- und Reismehl in einer trockenen Pfanne unter Rühren hellbraun und nussig rösten und mit 200 ml kaltem Wasser glattrühren.",
      "Fischbrühe aufkochen, Fischmischung, Mehlmischung, Fischsauce und den in Scheiben geschnittenen Bananenstamm zugeben. 20–30 Minuten unter gelegentlichem Rühren köcheln, bis die Suppe sämig ist, und abschmecken.",
      "Eier hart kochen und halbieren. Reisnudeln nach Packungsangabe garen und abspülen.",
      "Nudeln in Schalen verteilen, mit der heißen Suppe übergießen und mit Ei, Küchlein, Koriander, Limettenvierteln und restlichen Chiliflocken servieren."
    ],
    "zeit_min": 75,
    "schwierigkeit": "mittel",
    "quellen": [
      Q("Wikipedia (en): Mohinga", "https://en.wikipedia.org/wiki/Mohinga"),
      Q("Wikipedia (en): Burmese cuisine", "https://en.wikipedia.org/wiki/Burmese_cuisine")
    ]
   },
   {
    "name": "Lahpet Thoke (Salat aus fermentierten Teeblättern)",
    "original": "Lahpet thoke",
    "kurz": "Fermentierte Teeblätter mit knusprigen Bohnen, Erdnüssen, Knoblauch und Sesam – herb, sauer, nussig und herrlich knackig.",
    "herkunft": "Myanmar ist eines der wenigen Länder, in denen Tee nicht nur getrunken, sondern gegessen wird: Junge Teeblätter, vor allem aus dem Shan-Staat, werden gedämpft und über Monate fermentiert. Lahpet hat dort eine lange kulturelle Bedeutung; im alten Myanmar galt er als Friedenszeichen zwischen verfeindeten Königreichen, das nach der Beilegung eines Streits ausgetauscht und gemeinsam gegessen wurde, und er gehörte zur königlichen Hofküche. Bis heute wird es Gästen angeboten und gehört zu Hochzeiten, Spenden an Mönche und anderen Feiern. Ein bekanntes burmesisches Sprichwort nennt den Lahpet das beste aller Blätter.",
    "urrezept": "Traditionell wird Lahpet in einer Lackschale mit Fächern serviert: in der Mitte die mit Öl, Knoblauch und Chili angemachten Teeblätter, rundherum geröstete Erdnüsse, frittierte Bohnen und Linsen, frittierter Knoblauch, Sesam, getrocknete Garnelen und Ingwer. Jeder nimmt sich nach Geschmack. Als Salat (Thoke) wird alles mit Tomate, Kohl, Chili, Limette und Fischsauce gemischt.",
    "heute": "Der gemischte Salat ist in Teehäusern und Restaurants Standard, oft als Vorspeise, und in burmesischen Lokalen im Ausland sehr beliebt. Fermentierte Teeblätter und fertige Mischungen knuspriger Beilagen werden abgepackt verkauft.",
    "echt_tipps": [
      "Echte fermentierte Teeblätter – leicht sauer und bitter, nicht bloß eingeweichter grüner Tee",
      "Viele verschiedene Knusperelemente: Bohnen, Linsen, Erdnüsse, Knoblauch, Sesam",
      "Mit Erdnussöl, Limette und Fischsauce ausbalanciert",
      "Erst kurz vor dem Servieren mischen, damit alles knackig bleibt"
    ],
    "beruehmte_versionen": [],
    "zutaten": [
      Z(80, "g", "fermentierte Teeblätter (Asialaden; ersatzweise 20 g großblättriger grüner Tee, siehe Schritt 1)"),
      Z(3, "EL", "Erdnussöl"),
      Z(2, "Zehen", "Knoblauch"),
      Z(1, "Stück", "grüne Chili"),
      Z(3, "EL", "Limettensaft (aufgeteilt)"),
      Z(1, "EL", "Fischsauce"),
      Z(150, "g", "Weißkohl"),
      Z(2, "Stück", "Tomaten"),
      Z(2, "EL", "getrocknete Garnelen (optional)"),
      Z(50, "g", "geröstete Erdnüsse"),
      Z(50, "g", "frittierte Bohnen oder Linsen (z. B. geröstete Saubohnen)"),
      Z(3, "EL", "Röstknoblauch"),
      Z(1, "EL", "gerösteter Sesam"),
      Z(1, "Prise", "Salz")
    ],
    "portionen": 4,
    "schritte": [
      "Fermentierte Teeblätter kurz abspülen und gut ausdrücken. Ersatz ohne echte Teeblätter: grünen Tee mit heißem Wasser übergießen, 10 Minuten ziehen lassen, zwei- bis dreimal kalt spülen, kräftig ausdrücken, fein hacken und mit 1 EL Limettensaft und Salz mindestens 1 Stunde durchziehen lassen. Ehrlich gesagt ahmt das den gegorenen Geschmack nur nach.",
      "Teeblätter mit Erdnussöl, fein gehacktem frischem Knoblauch, gehackter Chili, 2 EL Limettensaft und Fischsauce zu einer würzigen Paste verrühren und 15 Minuten ziehen lassen.",
      "Kohl in feine Streifen schneiden und Tomaten würfeln.",
      "Getrocknete Garnelen kurz in warmem Wasser einweichen, abtropfen lassen und grob hacken.",
      "Kurz vor dem Servieren Kohl, Tomaten und Teeblätter mischen. Erdnüsse, Bohnen, Röstknoblauch, Garnelen und Sesam darüberstreuen und alles einmal durchheben.",
      "Abschmecken – sauer, salzig, leicht bitter und scharf – und sofort servieren, gern mit Reis oder grünem Tee."
    ],
    "zeit_min": 30,
    "schwierigkeit": "leicht",
    "quellen": [
      Q("Wikipedia (en): Lahpet", "https://en.wikipedia.org/wiki/Lahpet"),
      Q("Wikipedia (en): Burmese cuisine", "https://en.wikipedia.org/wiki/Burmese_cuisine")
    ]
   }
  ]
 },
 {
  "land": "Kambodscha", "iso2": "KH", "kontinent": "Asien",
  "gerichte": [
   {
    "name": "Fisch-Amok (gedämpftes Fischcurry im Bananenblatt)",
    "original": "Amok trey",
    "kurz": "Zarter Fisch in einer duftenden, cremigen Kokos-Curry-Creme, im Bananenblatt gedämpft – sanft, aromatisch und kaum scharf.",
    "herkunft": "Amok trey gilt als Nationalgericht Kambodschas und steht heute auf fast jeder Speisekarte des Landes. Grundlage ist Kroeung, eine Würzpaste aus Zitronengras, Galgant, Kurkuma, Kaffirlimette und Knoblauch, die das Herz der Khmer-Küche bildet. Oft wird erzählt, das Gericht stamme aus der königlichen Hofküche; belegt ist das nicht. Verwandte Gerichte gibt es in den Nachbarländern, etwa Hor mok in Thailand und Mok pa in Laos, und welches Land es zuerst hatte, ist umstritten. Hier wird Amok Kambodscha zugeordnet, wo es am stärksten als Nationalgericht gilt.",
    "urrezept": "Fester Süßwasserfisch aus dem Mekong oder dem Tonle-Sap-See wird mit Kroeung, Kokosmilch, Fischsauce, Palmzucker, Garnelenpaste und Ei vermischt, auf die leicht bitteren Blätter des Noni-Baums gelegt und in Schälchen aus Bananenblatt gedämpft, bis die Masse stockt. Obenauf kommen ein Klecks dicker Kokoscreme und feine Streifen Kaffirlimettenblatt und Chili.",
    "heute": "Restaurants servieren Amok oft in gefalteten Bananenblatt-Körbchen oder in einer ausgehöhlten Kokosnuss; im Alltag wird es auch lockerer und suppiger gekocht. Es gibt Varianten mit Huhn, Garnelen oder Tofu. Statt Noni-Blättern wird im Ausland meist Spinat oder Pak Choi verwendet.",
    "echt_tipps": [
      "Frisch gestampfte Kroeung-Paste mit viel Zitronengras und frischer Kurkuma",
      "Gedämpft, nicht gekocht – die Masse soll gerade eben stocken und cremig bleiben",
      "Leicht bittere Noni-Blätter (oder ersatzweise Spinat) als Bett",
      "Mild gewürzt: Amok ist aromatisch, aber kaum scharf"
    ],
    "beruehmte_versionen": [],
    "zutaten": [
      Z(600, "g", "festes weißes Fischfilet (z. B. Wels oder Kabeljau)"),
      Z(3, "Stängel", "Zitronengras"),
      Z(20, "g", "Galgant"),
      Z(20, "g", "frische Kurkuma (oder 1 TL gemahlen)"),
      Z(4, "Zehen", "Knoblauch"),
      Z(3, "Stück", "Schalotten"),
      Z(2, "Stück", "milde getrocknete rote Chilis, eingeweicht"),
      Z(5, "Blatt", "Kaffirlimettenblätter (aufgeteilt)"),
      Z(400, "ml", "Kokosmilch"),
      Z(2, "EL", "Fischsauce"),
      Z(1, "TL", "Palmzucker"),
      Z(0.5, "TL", "Garnelenpaste"),
      Z(1, "Stück", "Ei"),
      Z(150, "g", "Noni-Blätter oder junger Blattspinat"),
      Z(4, "Stück", "große Stücke Bananenblatt (oder hitzefeste Schälchen)"),
      Z(1, "Stück", "rote Chili zum Garnieren")
    ],
    "portionen": 4,
    "schritte": [
      "Hellen Teil des Zitronengrases, Galgant, Kurkuma, Knoblauch, Schalotten, Chilis und 3 Limettenblätter klein schneiden und im Mörser oder Mixer zu einer feinen Paste (Kroeung) verarbeiten.",
      "Fisch in 3 cm große Stücke schneiden.",
      "Von der Kokosmilch 4 EL dicke Creme abnehmen und beiseitestellen. Die übrige Kokosmilch mit Kroeung, Fischsauce, Palmzucker, Garnelenpaste und Ei glattrühren und den Fisch unterheben.",
      "Bananenblätter kurz über einer Flamme oder in heißem Wasser geschmeidig machen, zu Körbchen falten und mit Zahnstochern feststecken – oder Schälchen verwenden.",
      "Noni-Blätter oder Spinat in die Körbchen legen und die Fischmischung daraufgeben.",
      "Im Dämpfeinsatz über sprudelndem Wasser zugedeckt 20–25 Minuten dämpfen, bis die Masse gestockt, aber noch cremig ist.",
      "Mit je 1 EL Kokoscreme, feinen Streifen der restlichen Limettenblätter und Chili belegen, noch 2 Minuten dämpfen und mit Jasminreis servieren."
    ],
    "zeit_min": 60,
    "schwierigkeit": "mittel",
    "quellen": [
      Q("Wikipedia (en): Fish amok", "https://en.wikipedia.org/wiki/Fish_amok"),
      Q("Wikipedia (en): Cambodian cuisine", "https://en.wikipedia.org/wiki/Cambodian_cuisine")
    ]
   }
  ]
 },
 {
  "land": "Laos", "iso2": "LA", "kontinent": "Asien",
  "gerichte": [
   {
    "name": "Larb (Hackfleischsalat mit Kräutern und geröstetem Reis)",
    "original": "Lap",
    "kurz": "Saftiges Hackfleisch mit Limette, Fischsauce, Chili, viel Minze und nussigem geröstetem Reis – frisch, scharf und mit Klebreis aus der Hand gegessen.",
    "herkunft": "Larb gilt als Nationalgericht von Laos und gehört dort zu Festen und Feiern; wie oft erklärt wird, klingt das Wort ähnlich wie ein laotisches Wort für Glück. Gegessen wird es mit Klebreis, dem Grundnahrungsmittel des Landes. Auch im Nordosten Thailands (Isan), dessen Bevölkerung überwiegend laotischer Herkunft ist, sowie in Teilen Myanmars und Südchinas ist Larb verbreitet, weshalb es im Ausland oft als thailändisch gilt. Hier wird es Laos zugeordnet, wo es am stärksten als Nationalgericht gilt.",
    "urrezept": "Fein gehacktes Fleisch, Fisch oder Innereien wird mit Limettensaft, Fischsauce oder Padaek (laotische fermentierte Fischsauce), Chili, Schalotten und reichlich Kräutern wie Minze, Koriander und Langkoriander gemischt. Unverzichtbar ist Khao khua, trocken gerösteter und gemahlener Klebreis, der Nussigkeit und Biss gibt. Es gibt auch traditionelle rohe Varianten, die wegen Krankheitserregern gesundheitlich riskant sind.",
    "heute": "Heute ist Larb aus gegartem Huhn, Schwein, Ente, Fisch oder Pilzen am häufigsten; Restaurants im Ausland bereiten es oft milder und ohne Innereien zu. Dazu gibt es rohes Gemüse wie Kohl, grüne Bohnen und Gurke.",
    "echt_tipps": [
      "Khao khua frisch rösten und mahlen – der Duft macht den Unterschied",
      "Padaek oder kräftige Fischsauce für die typische laotische Würze",
      "Sehr viel frische Minze und Koriander",
      "Mit warmem Klebreis und rohem Gemüse aus der Hand essen"
    ],
    "beruehmte_versionen": [],
    "zutaten": [
      Z(400, "g", "Klebreis (als Beilage)"),
      Z(3, "EL", "roher Klebreis (für das Reispulver)"),
      Z(500, "g", "Hähnchen- oder Schweinehack"),
      Z(3, "EL", "Wasser"),
      Z(4, "EL", "Limettensaft"),
      Z(2, "EL", "Fischsauce"),
      Z(1, "EL", "Padaek (optional)"),
      Z(1, "TL", "geröstete Chiliflocken"),
      Z(0.5, "TL", "Zucker (optional)"),
      Z(3, "Stück", "Schalotten"),
      Z(3, "Stück", "Lauchzwiebeln"),
      Z(1, "Bund", "Minze"),
      Z(1, "Bund", "Koriander"),
      Z(4, "Blatt", "Langkoriander (optional)"),
      Z(300, "g", "rohes Gemüse (Weißkohl, Gurke, grüne Bohnen)")
    ],
    "portionen": 4,
    "schritte": [
      "Klebreis für die Beilage mindestens 4 Stunden oder über Nacht einweichen, abtropfen lassen und in einem mit Tuch ausgelegten Dämpfkorb 25–30 Minuten dämpfen; nach der Hälfte der Zeit wenden.",
      "Für das Reispulver den rohen Klebreis in einer trockenen Pfanne bei mittlerer Hitze 8–10 Minuten goldbraun rösten, abkühlen lassen und im Mörser grob mahlen.",
      "Hackfleisch mit dem Wasser in eine Pfanne geben und bei mittlerer Hitze 5–6 Minuten unter Rühren krümelig gar ziehen lassen, ohne es anzubraten.",
      "Etwas abkühlen lassen und Limettensaft, Fischsauce, Padaek, Chiliflocken und Zucker unterrühren.",
      "Schalotten in feine Ringe schneiden, Lauchzwiebeln und Kräuter grob hacken und mit 2 EL Reispulver unterheben.",
      "Abschmecken – sauer, salzig und scharf –, mit dem restlichen Reispulver bestreuen und mit Klebreis und rohem Gemüse servieren."
    ],
    "zeit_min": 60,
    "schwierigkeit": "leicht",
    "quellen": [
      Q("Wikipedia (en): Larb", "https://en.wikipedia.org/wiki/Larb"),
      Q("Wikipedia (en): Lao cuisine", "https://en.wikipedia.org/wiki/Lao_cuisine")
    ]
   }
  ]
 },
 {
  "land": "Brunei", "iso2": "BN", "kontinent": "Asien",
  "gerichte": [
   {
    "name": "Ambuyat (Sagostärke-Brei mit scharfen Dips)",
    "original": "Ambuyat",
    "kurz": "Ein durchsichtiger, zäh-klebriger Stärkebrei, den man mit einer Bambusgabel aufwickelt und in saure, scharfe Saucen tunkt – ungewöhnlich, gesellig und ein echtes Erlebnis.",
    "herkunft": "Ambuyat ist das bekannteste Nationalgericht Bruneis und wird aus der Stärke der Sagopalme (malaiisch Rumbia) gemacht. Die Stärke wird aus dem Mark des Stammes ausgewaschen und ist auf Borneo seit Langem ein Grundnahrungsmittel, besonders dort, wo wenig Reis wuchs. Während der japanischen Besatzung im Zweiten Weltkrieg, als Reis knapp war, soll Ambuyat für viele Menschen überlebenswichtig gewesen sein. Ähnliche Gerichte gibt es in den malaysischen Bundesstaaten Sabah und Sarawak (dort etwa Linut) und auf den Molukken (Papeda).",
    "urrezept": "Trockene Sagostärke wird mit wenig kaltem Wasser angerührt und dann unter schnellem Rühren mit kochendem Wasser übergossen, bis eine durchsichtige, zähe Masse entsteht. Gegessen wird gemeinsam aus einer Schüssel mit einer zweizinkigen Bambusgabel (Candas), mit der man eine Portion aufwickelt und in Cacah tunkt – saure, scharfe Dips etwa aus der Binjai-Frucht, aus fermentierter Durian (Tempoyak) oder aus Chili und Garnelenpaste. Der Bissen wird traditionell nicht gekaut, sondern geschluckt.",
    "heute": "Ambuyat ist heute vor allem ein Gemeinschaftsessen für Familie und Gäste, mit vielen Beilagen wie gebratenem oder gegrilltem Fisch, Rindfleisch, gedünstetem Farn und anderem Gemüse. Restaurants in der Hauptstadt Bandar Seri Begawan servieren es als Platte für mehrere Personen.",
    "echt_tipps": [
      "Reine Sagostärke, kochend heißes Wasser und schnelles Rühren, bis die Masse glasig ist",
      "Mit der Bambusgabel aufwickeln und sofort in den Dip tunken, solange es heiß ist",
      "Der Dip muss kräftig sauer und scharf sein, denn der Brei selbst schmeckt neutral",
      "Gemeinsam aus einer großen Schüssel essen"
    ],
    "beruehmte_versionen": [],
    "zutaten": [
      Z(200, "g", "Sagostärke (Sagomehl, keine Sagoperlen; Tapiokastärke geht notfalls, schmeckt aber anders)"),
      Z(100, "ml", "kaltes Wasser"),
      Z(700, "ml", "kochendes Wasser"),
      Z(4, "Stück", "rote Chilis"),
      Z(4, "Stück", "kleine scharfe Chilis"),
      Z(2, "Stück", "Schalotten"),
      Z(1, "TL", "Garnelenpaste (Belacan), geröstet"),
      Z(3, "EL", "Tamarindenpaste oder Limettensaft (statt Binjai)"),
      Z(1, "TL", "Zucker"),
      Z(1, "TL", "Salz (aufgeteilt)"),
      Z(4, "EL", "Wasser (für den Dip)"),
      Z(400, "g", "Makrele oder anderer Fisch zum Braten"),
      Z(1, "TL", "Kurkuma"),
      Z(4, "EL", "neutrales Öl (aufgeteilt)"),
      Z(300, "g", "grünes Blattgemüse (z. B. Wasserspinat)"),
      Z(2, "Zehen", "Knoblauch")
    ],
    "portionen": 4,
    "schritte": [
      "Für den Dip Chilis, Schalotten und Garnelenpaste im Mörser zerstoßen und mit Tamarinde, Zucker, ½ TL Salz und Wasser verrühren. Er soll deutlich sauer und scharf sein. Die Binjai-Frucht ist hierzulande kaum zu bekommen; Tamarinde ist ein Ersatz.",
      "Fisch mit Kurkuma und ½ TL Salz einreiben und in 3 EL Öl von beiden Seiten knusprig braten.",
      "Blattgemüse mit gehacktem Knoblauch im restlichen Öl 2 Minuten pfannenrühren und leicht salzen.",
      "Sagostärke in einer großen, hitzefesten Schüssel mit dem kalten Wasser glattrühren, bis keine Klümpchen mehr da sind.",
      "Das kochende Wasser in dünnem Strahl unter sehr kräftigem Rühren zugießen, bis die Masse plötzlich durchsichtig, zäh und glänzend wird. Bleibt sie milchig, noch etwas kochendes Wasser zugeben.",
      "Sofort servieren: Mit einer Bambusgabel oder zwei Essstäbchen eine Portion aufwickeln, in den Dip tunken und zusammen mit Fisch und Gemüse essen."
    ],
    "zeit_min": 40,
    "schwierigkeit": "leicht",
    "quellen": [
      Q("Wikipedia (en): Ambuyat", "https://en.wikipedia.org/wiki/Ambuyat"),
      Q("Wikipedia (en): Bruneian cuisine", "https://en.wikipedia.org/wiki/Bruneian_cuisine")
    ]
   }
  ]
 },
 {
  "land": "Osttimor", "iso2": "TL", "kontinent": "Asien",
  "gerichte": [
   {
    "name": "Batar Da'an (Mais-Bohnen-Kürbis-Eintopf)",
    "original": "Batar da'an",
    "kurz": "Ein schlichter, sättigender Eintopf aus Mais, Mungbohnen und Kürbis – Hausmannskost, wie sie in den Bergdörfern Osttimors seit Generationen auf den Tisch kommt.",
    "herkunft": "Batar da'an bedeutet in der Landessprache Tetum etwa „gekochter Mais“. Mais ist in Osttimor neben Reis das wichtigste Grundnahrungsmittel und wird vor allem in den Bergregionen angebaut. Vor allem Koch- und Reiseportale nennen den Eintopf oft das Nationalgericht des Landes; gesicherte Angaben zu Alter und Ursprung gibt es aber kaum. Die Küche Osttimors ist durch die Nachbarschaft zu Indonesien und die lange portugiesische Kolonialzeit geprägt, Batar da'an gehört jedoch zur einfachen bäuerlichen Alltagsküche.",
    "urrezept": "Getrocknete oder frische Maiskörner werden mit Mungbohnen und Kürbis lange weich gekocht und nur mit Zwiebel, Knoblauch und Salz gewürzt. Je nach Region und Haushalt kommen Öl, Blattgemüse oder Kräuter dazu. Gegessen wird es als Hauptmahlzeit oder als Beilage zu Fisch und Fleisch.",
    "heute": "In der Hauptstadt Dili wird Batar da'an inzwischen auch in Restaurants als traditionelles Gericht für Gäste angeboten, teils mit mehr Gemüse oder mit Fleisch. In den Dörfern bleibt es Alltagsessen.",
    "echt_tipps": [
      "Getrocknete Maiskörner über Nacht eingeweicht – sie haben mehr Biss als Dosenmais",
      "Mungbohnen so lange kochen, bis sie zerfallen und den Eintopf binden",
      "Kürbis in großen Stücken, damit er nicht ganz zerkocht",
      "Schlicht würzen: Zwiebel, Knoblauch, Salz"
    ],
    "beruehmte_versionen": [],
    "zutaten": [
      Z(250, "g", "getrocknete Maiskörner (oder 500 g Mais aus der Dose)"),
      Z(150, "g", "getrocknete Mungbohnen"),
      Z(500, "g", "Kürbis (z. B. Hokkaido)"),
      Z(1, "Stück", "Zwiebel"),
      Z(3, "Zehen", "Knoblauch"),
      Z(2, "EL", "Kokos- oder Pflanzenöl"),
      Z(1.5, "l", "Wasser"),
      Z(1.5, "TL", "Salz"),
      Z(100, "g", "Blattspinat (optional)")
    ],
    "portionen": 4,
    "schritte": [
      "Maiskörner und Mungbohnen getrennt über Nacht in reichlich Wasser einweichen.",
      "Mais abgießen, mit dem Wasser aufsetzen und zugedeckt 60–90 Minuten weich kochen. Mit Dosenmais entfällt dieser Schritt.",
      "Mungbohnen abgießen, zum Mais geben und weitere 30 Minuten kochen, bis sie weich sind und zu zerfallen beginnen.",
      "Zwiebel und Knoblauch hacken und im Öl glasig anschwitzen.",
      "Kürbis in 3 cm große Würfel schneiden und mit Zwiebel und Knoblauch in den Topf geben. 15–20 Minuten köcheln, bis der Kürbis weich ist; bei Bedarf etwas Wasser nachgießen, der Eintopf soll aber dick bleiben.",
      "Salzen, nach Wunsch den Spinat unterrühren und 2 Minuten ziehen lassen. Heiß servieren, als Hauptgericht oder als Beilage zu gegrilltem Fisch."
    ],
    "zeit_min": 150,
    "schwierigkeit": "leicht",
    "quellen": [
      Q("Wikipedia (en): East Timorese cuisine", "https://en.wikipedia.org/wiki/East_Timorese_cuisine")
    ]
   }
  ]
 }
]

if __name__ == "__main__":
    json.dump(LAENDER, open(sys.argv[1], "w", encoding="utf-8"), ensure_ascii=False, indent=1)
