import json
W=json.load(open("wp_texte.json"))
WS="https://de.wikisource.org/w/index.php?search="
ENWS="https://en.wikisource.org/w/index.php?search="
HINW_U="Text nach der gängigen gemeinfreien Fassung; in dieser Sitzung nicht live gegen Wikisource abgeglichen (Wikisource war im Netz gesperrt). Vor Veröffentlichung einmal mit dem Wikisource-Link vergleichen."
HINW_W="Wortlaut so übernommen, wie ihn der verlinkte Wikipedia-Artikel abdruckt (gemeinfreier Text)."
G=[]
def add(**k): G.append(k)

add(id="g-storm-ruprecht", titel="Knecht Ruprecht", autor="Theodor Storm", lebensdaten="1817–1888", jahr=1862, sprache="de",
 kurz="Storm schrieb die Verse für ein Weihnachtsspiel seiner Kinder; gedruckt wurden sie zuerst in der Novelle „Unter dem Tannenbaum“.",
 text="""Von drauß’ vom Walde komm ich her;
Ich muß euch sagen, es weihnachtet sehr!
Allüberall auf den Tannenspitzen
Sah ich goldene Lichtlein sitzen;
Und droben aus dem Himmelstor
Sah mit großen Augen das Christkind hervor;
Und wie ich so strolcht’ durch den finstern Tann,
Da rief’s mich mit heller Stimme an:
„Knecht Ruprecht“, rief es, „alter Gesell,
Hebe die Beine und spute dich schnell!
Die Kerzen fangen zu brennen an,
Das Himmelstor ist aufgetan,
Alt’ und Junge sollen nun
Von der Jagd des Lebens einmal ruhn;
Und morgen flieg ich hinab zur Erden,
Denn es soll wieder Weihnachten werden!“
Ich sprach: „O lieber Herre Christ,
Meine Reise fast zu Ende ist;
Ich soll nur noch in diese Stadt,
Wo’s eitel gute Kinder hat.“
„Hast denn das Säcklein auch bei dir?“
Ich sprach: „Das Säcklein, das ist hier:
Denn Äpfel, Nuß und Mandelkern
Essen fromme Kinder gern.“
„Hast denn die Rute auch bei dir?“
Ich sprach: „Die Rute, die ist hier;
Doch für die Kinder nur, die schlechten,
Die trifft sie auf den Teil, den rechten.“
Christkindlein sprach: „So ist es recht;
So geh mit Gott, mein treuer Knecht!“
Von drauß’ vom Walde komm ich her;
Ich muß euch sagen, es weihnachtet sehr!
Nun sprecht, wie ich’s hierinnen find’!
Sind’s gute Kind, sind’s böse Kind?""",
 quelle={"original":"Theodor Storm: Unter dem Tannenbaum (Novelle), 1862","beleg":"https://de.wikipedia.org/wiki/Knecht_Ruprecht_(Theodor_Storm)","wikisource":WS+"Knecht+Ruprecht+Storm"},
 pruefung="Zeilen 1–34 mit dem Wikipedia-Artikel verglichen (dort Handschrift-Fassung mit Dialog-Schluss und alter Schreibung); hier die gedruckte 34-Zeilen-Fassung in heutiger Schreibung. "+HINW_U)

add(id="g-eichendorff-weihnachten", titel="Weihnachten", autor="Joseph von Eichendorff", lebensdaten="1788–1857", jahr=None, sprache="de",
 kurz="Ein stiller Gang durch die festlich erleuchtete Stadt hinaus ins verschneite Feld.",
 text="""Markt und Straßen stehn verlassen,
Still erleuchtet jedes Haus,
Sinnend geh ich durch die Gassen,
Alles sieht so festlich aus.

An den Fenstern haben Frauen
Buntes Spielzeug fromm geschmückt,
Tausend Kindlein stehn und schauen,
Sind so wunderstill beglückt.

Und ich wandre aus den Mauern
Bis hinaus ins freie Feld,
Hehres Glänzen, heil’ges Schauern!
Wie so weit und still die Welt!

Sterne hoch die Kreise schlingen,
Aus des Schnees Einsamkeit
Steigt’s wie wunderbares Singen –
O du gnadenreiche Zeit!""",
 quelle={"wikisource":WS+"Markt+und+Straßen+stehn+verlassen"}, pruefung=HINW_U)

add(id="g-rilke-advent", titel="Advent", autor="Rainer Maria Rilke", lebensdaten="1875–1926", jahr=1898, sprache="de",
 kurz="Aus Rilkes früher Sammlung „Advent“: Die Tanne im Winterwald ahnt schon, dass sie bald Weihnachtsbaum wird.",
 text="""Es treibt der Wind im Winterwalde
die Flockenherde wie ein Hirt,
und manche Tanne ahnt, wie balde
sie fromm und lichterheilig wird;
und lauscht hinaus. Den weißen Wegen
streckt sie die Zweige hin – bereit,
und wehrt dem Wind und wächst entgegen
der einen Nacht der Herrlichkeit.""",
 quelle={"original":"Rainer Maria Rilke: Advent (Gedichtsammlung), 1898","wikisource":"https://de.wikisource.org/wiki/Advent_(Es_treibt_der_Wind_im_Winterwalde)","beleg":"https://de.wikipedia.org/wiki/Tannen (verlinkt die Wikisource-Seite)"},
 pruefung=HINW_U)

add(id="g-rilke-wunderweiss", titel="Es gibt so wunderweiße Nächte", autor="Rainer Maria Rilke", lebensdaten="1875–1926", jahr=None, sprache="de",
 kurz="Frühes Rilke-Gedicht über eine verschneite, silberne Winternacht.",
 text="""Es gibt so wunderweiße Nächte,
drin alle Dinge Silber sind.
Da schimmert mancher Stern so lind,
als ob er fromme Hirten brächte
zu einem neuen Jesuskind.

Weit wie mit dichtem Diamantstaube
bestreut, erscheinen Flur und Flut,
und in die Herzen, traumgemut,
steigt ein kapellenloser Glaube,
der leise seine Wunder tut.""",
 quelle={"wikisource":WS+"Es+gibt+so+wunderweiße+Nächte"},
 pruefung="Erscheinungsjahr/Sammlung bewusst offen gelassen (nicht sicher belegt). "+HINW_U)

add(id="g-ritter-christkind", titel="Vom Christkind", autor="Anna Ritter", lebensdaten="1865–1921", jahr=None, sprache="de",
 kurz="Ein Kind erzählt aufgeregt, es habe das Christkind mit seinem schweren Sack aus dem Wald kommen sehen.",
 text=W["ritter"], quelle={"beleg":"https://de.wikipedia.org/wiki/Anna_Ritter"}, pruefung=HINW_W)

add(id="g-moore-nicholas", titel="A Visit from St. Nicholas („’Twas the Night Before Christmas“)", autor="Clement Clarke Moore (Zuschreibung; auch Henry Livingston Jr. wird als Verfasser vermutet)", lebensdaten="1779–1863", jahr=1823, sprache="en",
 kurz="Das Gedicht prägte das amerikanische Bild vom Weihnachtsmann: Schlitten, acht Rentiere, Kamin und Strümpfe. Erstdruck anonym 1823 in der Zeitung „Troy Sentinel“.",
 text="""’Twas the night before Christmas, when all through the house
Not a creature was stirring, not even a mouse;
The stockings were hung by the chimney with care,
In hopes that St. Nicholas soon would be there;
The children were nestled all snug in their beds,
While visions of sugar-plums danced in their heads;
And mamma in her ’kerchief, and I in my cap,
Had just settled our brains for a long winter’s nap,
When out on the lawn there arose such a clatter,
I sprang from the bed to see what was the matter.
Away to the window I flew like a flash,
Tore open the shutters and threw up the sash.
The moon on the breast of the new-fallen snow
Gave the lustre of mid-day to objects below,
When, what to my wondering eyes should appear,
But a miniature sleigh, and eight tiny reindeer,
With a little old driver, so lively and quick,
I knew in a moment it must be St. Nick.
More rapid than eagles his coursers they came,
And he whistled, and shouted, and called them by name;
“Now, Dasher! now, Dancer! now, Prancer and Vixen!
On, Comet! on, Cupid! on, Donder and Blitzen!
To the top of the porch! to the top of the wall!
Now dash away! dash away! dash away all!”
As dry leaves that before the wild hurricane fly,
When they meet with an obstacle, mount to the sky;
So up to the house-top the coursers they flew,
With the sleigh full of toys, and St. Nicholas too.
And then, in a twinkling, I heard on the roof
The prancing and pawing of each little hoof.
As I drew in my head, and was turning around,
Down the chimney St. Nicholas came with a bound.
He was dressed all in fur, from his head to his foot,
And his clothes were all tarnished with ashes and soot;
A bundle of toys he had flung on his back,
And he looked like a pedler just opening his pack.
His eyes—how they twinkled! his dimples how merry!
His cheeks were like roses, his nose like a cherry!
His droll little mouth was drawn up like a bow,
And the beard of his chin was as white as the snow;
The stump of a pipe he held tight in his teeth,
And the smoke it encircled his head like a wreath;
He had a broad face and a little round belly,
That shook when he laughed, like a bowlful of jelly.
He was chubby and plump, a right jolly old elf,
And I laughed when I saw him, in spite of myself;
A wink of his eye and a twist of his head,
Soon gave me to know I had nothing to dread;
He spoke not a word, but went straight to his work,
And filled all the stockings; then turned with a jerk,
And laying his finger aside of his nose,
And giving a nod, up the chimney he rose;
He sprang to his sleigh, to his team gave a whistle,
And away they all flew like the down of a thistle.
But I heard him exclaim, ere he drove out of sight,
“Happy Christmas to all, and to all a good-night.”""",
 quelle={"beleg":"https://en.wikipedia.org/wiki/A_Visit_from_St._Nicholas","wikisource":"https://en.wikisource.org/wiki/A_Visit_from_St._Nicholas","gutenberg":"https://www.gutenberg.org/ebooks/17135 (illustrierte Ausgabe 1912)"},
 pruefung="Heute übliche Fassung aus späteren Moore-Drucken (Rentiere „Donder and Blitzen“; der Erstdruck 1823 schrieb „Dunder and Blixem“). "+HINW_U.replace("Wikisource war","Wikisource/Gutenberg waren"))

add(id="g-fallersleben-traum", titel="Der Traum („Ich lag und schlief, da träumte mir“)", autor="August Heinrich Hoffmann von Fallersleben", lebensdaten="1798–1874", jahr=None, sprache="de",
 kurz="Ein Kind träumt von einem prächtig geschmückten Weihnachtsbaum mit Lichtern, goldenen Äpfeln und Zuckerpuppen. Auch als Lied (Melodie nach J. F. Reichardt) verbreitet.",
 text="""Ich lag und schlief, da träumte mir
ein wunderschöner Traum;
es stand auf unserm Tisch vor mir
ein hoher Weihnachtsbaum.

Nur bunte Lichter ohne Zahl,
die brannten rings umher;
die Zweige waren allzumal
von goldnen Äpfeln schwer.

Und Zuckerpuppen hingen dran,
das war mal eine Pracht.
Da gab’s, was ich nur wünschen kann
und was mir Freude macht.

Und als ich nach dem Baume sah
und ganz verwundert stand,
nach einem Apfel griff ich da,
und alles, alles schwand.

Da wacht’ ich auf aus meinem Traum,
und dunkel war’s um mich.
Du lieber, schöner Weihnachtsbaum,
sag an, wo find’ ich dich?

Da war es just, als rief er mir:
„Du darfst nur artig sein;
dann steh’ ich wiederum vor dir;
jetzt aber schlaf nur ein!

Und wenn du folgst und artig bist,
dann ist erfüllt dein Traum,
dann bringet dir der heil’ge Christ
den schönsten Weihnachtsbaum.“""",
 quelle={"beleg":"https://de.wikipedia.org/wiki/Zuckerpuppe_(Christbaumschmuck)","wikisource":WS+"Ich+lag+und+schlief+da+träumte+mir"},
 pruefung="Strophe 1 bis Mitte Strophe 3 mit dem Wikipedia-Abdruck abgeglichen; der Rest nach gängiger Fassung. "+HINW_U)

add(id="g-heine-koenige", titel="Die heil’gen drei Könige aus Morgenland", autor="Heinrich Heine", lebensdaten="1797–1856", jahr=1827, sprache="de",
 kurz="Heines kurze, leicht spöttische Ballade über die Sterndeuter auf dem Weg nach Bethlehem, aus dem „Buch der Lieder“ (Zyklus „Die Heimkehr“).",
 text="""Die heil’gen drei Könige aus Morgenland,
Sie frugen in jedem Städtchen:
Wo geht der Weg nach Bethlehem,
Ihr lieben Buben und Mädchen?

Die Jungen und Alten, sie wußten es nicht,
Die Könige zogen weiter;
Sie folgten einem goldenen Stern,
Der leuchtete lieblich und heiter.

Der Stern blieb stehn über Josephs Haus,
Da sind sie hineingegangen;
Das Öchslein brüllte, das Kindlein schrie,
Die heil’gen drei Könige sangen.""",
 quelle={"original":"Heinrich Heine: Buch der Lieder, 1827 (Die Heimkehr)","wikisource":WS+"Die+heil'gen+drei+Könige+aus+Morgenland+Heine"}, pruefung=HINW_U)

add(id="g-fontane-nocheinmal", titel="Noch einmal ein Weihnachtsfest", autor="Theodor Fontane", lebensdaten="1819–1898", jahr=None, sprache="de",
 kurz="Ein Spätwerk: Der alte Dichter zieht zum Fest eine nachdenkliche, versöhnte Lebensbilanz.",
 text="""Noch einmal ein Weihnachtsfest,
Immer kleiner wird der Rest,
Aber nehm ich so die Summe,
Alles Grade, alles Krumme,
Alles Falsche, alles Rechte,
Alles Gute, alles Schlechte –
Rechnet sich aus all dem Braus
Doch ein richtig Leben heraus.
Und dies können ist das Beste
Wohl bei diesem Weihnachtsfeste.""",
 quelle={"wikisource":WS+"Noch+einmal+ein+Weihnachtsfest+Fontane"}, pruefung=HINW_U)

add(id="g-busch-stern", titel="Der Stern", autor="Wilhelm Busch", lebensdaten="1832–1908", jahr=None, sprache="de",
 kurz="Selbst der klügste Kopf, meint Busch augenzwinkernd, bekommt zu Weihnachten etwas vom Glanz des Sterns von Bethlehem ab.",
 text="""Hätt einer auch fast mehr Verstand
Als wie die drei Weisen aus Morgenland
Und ließe sich dünken, er wär wohl nie
Dem Sternlein nachgereist wie sie;
Dennoch, wenn nun das Weihnachtsfest
Seine Lichtlein wonniglich scheinen läßt,
Fällt auch auf sein verständig Gesicht,
Er mag es merken oder nicht,
Ein freundlicher Strahl
Des Wundersternes von dazumal.""",
 quelle={"original":"Wilhelm Busch: Zu guter Letzt, 1904 (Zuordnung nicht live geprüft)","wikisource":WS+"Wilhelm+Busch+Der+Stern"}, pruefung=HINW_U)

add(id="g-goethe-christgeschenk", titel="Christgeschenk", autor="Johann Wolfgang von Goethe", lebensdaten="1749–1832", jahr=None, sprache="de",
 kurz="Ein Sonett zu einer Schachtel Weihnachtsgebäck: Das schönste Geschenk ist das freundliche Erinnern über die Ferne.",
 text="""Mein süßes Liebchen! Hier in Schachtelwänden
Gar mannigfalt geformte Süßigkeiten.
Die Früchte sind es heil’ger Weihnachtszeiten,
Gebackne nur, den Kindern auszuspenden!

Dir möcht ich dann mit süßem Redewenden
Poetisch Zuckerbrot zum Fest bereiten;
Allein was soll’s mit solchen Eitelkeiten?
Weg den Versuch, mit Schmeichelei zu blenden!

Doch gibt es noch ein Süßes, das vom Innern
Zum Innern spricht, genießbar in der Ferne,
Das kann nur bis zu dir hinüberwehen.

Und fühlst du dann ein freundliches Erinnern,
Als blinkten froh dir wohlbekannte Sterne,
Wirst du die kleinste Gabe nicht verschmähen.""",
 quelle={"original":"Goethe: Sonette (Zyklus von 1807/08)","wikisource":WS+"Goethe+Christgeschenk"}, pruefung=HINW_U)

add(id="g-morgenstern-advent", titel="Advent", autor="Christian Morgenstern", lebensdaten="1871–1914", jahr=None, sprache="de",
 kurz="Der Winter kommt „als Knecht Ruprecht“ – und alles wartet schon auf den Stern.",
 text="""Noch ist Herbst nicht ganz entflohn,
Aber als Knecht Ruprecht schon
Kommt der Winter hergeschritten,
Und alsbald aus Schnees Mitten
Klingt des Schlittenglöckleins Ton.

Und was jüngst noch, fern und nah,
Bunt auf uns herniedersah,
Weiß sind Türme, Dächer, Zweige,
Und das Jahr geht auf die Neige,
Und das schönste Fest ist da.

Tag du der Geburt des Herrn,
Heute bist du uns noch fern,
Aber Tannen, Engel, Fahnen
Lassen uns den Tag schon ahnen,
Und wir sehen schon den Stern.""",
 quelle={"wikisource":WS+"Morgenstern+Advent+Noch+ist+Herbst"}, pruefung=HINW_U)

add(id="g-claudius-winter", titel="Ein Lied hinterm Ofen zu singen („Der Winter ist ein rechter Mann“)", autor="Matthias Claudius", lebensdaten="1740–1815", jahr=1782, sprache="de",
 kurz="Claudius macht den Winter zu einem kerngesunden, polternden Kerl, der Kälte liebt – später ein bekanntes Volkslied.",
 text=W["claudius"], quelle={"original":"Matthias Claudius: Asmus omnia sua secum portans (Sämmtliche Werke des Wandsbecker Bothen), 1782","beleg":"https://de.wikipedia.org/wiki/Der_Winter_ist_ein_rechter_Mann","wikisource":"https://de.wikisource.org/wiki/Ein_Lied_hinterm_Ofen_zu_singen"},
 pruefung=HINW_W+" Alte Schreibung („todt“, „Beym“) wie im Erstdruck.")

add(id="g-storm-weihnachtslied", titel="Weihnachtslied", autor="Theodor Storm", lebensdaten="1817–1888", jahr=None, sprache="de",
 kurz="Tannenduft, Kerzen, ferne Glocken: Storm beschreibt das „froh erschrockene“ Herz am Heiligen Abend.",
 text="""Vom Himmel in die tiefsten Klüfte
Ein milder Stern herniederlacht;
Vom Tannenwalde steigen Düfte
Und hauchen durch die Winterlüfte,
Und kerzenhelle wird die Nacht.

Mir ist das Herz so froh erschrocken,
Das ist die liebe Weihnachtszeit!
Ich höre fernher Kirchenglocken
Mich lieblich heimatlich verlocken
In märchenstille Herrlichkeit.

Ein frommer Zauber hält mich nieder,
Anbetend, staunend muß ich stehn;
Es sinkt auf meine Augenlider
Ein goldner Kindertraum hernieder,
Ich fühl’s, ein Wunder ist geschehn.""",
 quelle={"wikisource":WS+"Storm+Weihnachtslied+Vom+Himmel+in+die+tiefsten+Klüfte"}, pruefung=HINW_U)

add(id="g-rossetti-midwinter", titel="In the Bleak Midwinter (ursprünglich „A Christmas Carol“)", autor="Christina Rossetti", lebensdaten="1830–1894", jahr=1872, sprache="en",
 kurz="Erschien im Januar 1872 in „Scribner’s Monthly“; durch die Vertonungen von Gustav Holst und Harold Darke wurde es in England zum Weihnachtslied.",
 text=W["rossetti"], quelle={"beleg":"https://en.wikipedia.org/wiki/In_the_Bleak_Midwinter","wikisource":"https://en.wikisource.org/wiki/In_the_Bleak_Midwinter"}, pruefung=HINW_W)

add(id="g-longfellow-bells", titel="Christmas Bells („I heard the bells on Christmas Day“)", autor="Henry Wadsworth Longfellow", lebensdaten="1807–1882", jahr=None, sprache="en",
 kurz="Mitten im Amerikanischen Bürgerkrieg geschrieben (1863/64, die Angaben schwanken): Verzweiflung über den Krieg – und am Ende Hoffnung auf Frieden.",
 text=W["longfellow"], quelle={"beleg":"https://en.wikipedia.org/wiki/I_Heard_the_Bells_on_Christmas_Day","wikisource":ENWS+"Christmas+Bells+Longfellow"},
 pruefung=HINW_W+" (Die Original-Gedichtfassung hat 7 Strophen; als Lied werden meist nur einige gesungen.)")

add(id="g-hardy-oxen", titel="The Oxen", autor="Thomas Hardy", lebensdaten="1840–1928", jahr=1915, sprache="en",
 kurz="Nach altem englischem Volksglauben knien die Ochsen um Mitternacht in der Heiligen Nacht – Hardy wünscht sich, es wäre wahr.",
 text="""Christmas Eve, and twelve of the clock.
“Now they are all on their knees,”
An elder said as we sat in a flock
By the embers in hearthside ease.

We pictured the meek mild creatures where
They dwelt in their strawy pen,
Nor did it occur to one of us there
To doubt they were kneeling then.

So fair a fancy few would weave
In these years! Yet, I feel,
If someone said on Christmas Eve,
“Come; see the oxen kneel,

“In the lonely barton by yonder coomb
Our childhood used to know,”
I should go with him in the gloom,
Hoping it might be so.""",
 quelle={"wikisource":ENWS+"The+Oxen+Hardy"}, pruefung="Erstdruck Dezember 1915 (nicht live geprüft). "+HINW_U)

add(id="g-tennyson-ringout", titel="Ring Out, Wild Bells (In Memoriam A. H. H., Gesang 106)", autor="Alfred Tennyson", lebensdaten="1809–1892", jahr=1850, sprache="en",
 kurz="Das Silvester-Gedicht: Die Glocken läuten das alte Jahr aus und das neue ein – mit dem Wunsch nach Frieden und Güte.",
 text="""Ring out, wild bells, to the wild sky,
The flying cloud, the frosty light:
The year is dying in the night;
Ring out, wild bells, and let him die.

Ring out the old, ring in the new,
Ring, happy bells, across the snow:
The year is going, let him go;
Ring out the false, ring in the true.

Ring out the grief that saps the mind
For those that here we see no more;
Ring out the feud of rich and poor,
Ring in redress to all mankind.

Ring out a slowly dying cause,
And ancient forms of party strife;
Ring in the nobler modes of life,
With sweeter manners, purer laws.

Ring out the want, the care, the sin,
The faithless coldness of the times;
Ring out, ring out my mournful rhymes
But ring the fuller minstrel in.

Ring out false pride in place and blood,
The civic slander and the spite;
Ring in the love of truth and right,
Ring in the common love of good.

Ring out old shapes of foul disease;
Ring out the narrowing lust of gold;
Ring out the thousand wars of old,
Ring in the thousand years of peace.

Ring in the valiant man and free,
The larger heart, the kinder hand;
Ring out the darkness of the land,
Ring in the Christ that is to be.""",
 quelle={"beleg":"https://en.wikipedia.org/wiki/Ring_Out,_Wild_Bells","wikisource":ENWS+"In+Memoriam+A.H.H.+CVI"}, pruefung=HINW_U)

for g in G:
    g["gemeinfrei"]=True
    g["zeilen"]=len([l for l in g["text"].split("\n") if l.strip()])
json.dump(G,open("gedichte.json","w"),ensure_ascii=False,indent=1)
print(len(G),"Gedichte"); [print(g["id"],g["zeilen"]) for g in G]
