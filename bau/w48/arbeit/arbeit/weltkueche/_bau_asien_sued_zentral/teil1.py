# Südasien: Indien, Pakistan, Bangladesch, Sri Lanka
def z(menge, einheit, zutat):
    return {"menge": menge, "einheit": einheit, "zutat": zutat}

def wp(titel, pfad, sprache="en"):
    return {"titel": "Wikipedia (%s): %s" % (sprache, titel), "url": "https://%s.wikipedia.org/wiki/%s" % (sprache, pfad)}

LAENDER = [
{
 "land": "Indien", "iso2": "IN", "kontinent": "Asien",
 "gerichte": [
  {
   "name": "Biryani",
   "original": "Biryānī",
   "kurz": "Duftender Basmati, zartes Fleisch, Safran und Röstzwiebeln, zusammen im verschlossenen Topf gegart – ein Festessen, bei dem jeder Löffel anders schmeckt.",
   "herkunft": "Biryani ist ein geschichtetes Reisgericht mit Fleisch, Gewürzen und Safran, das sich an den muslimischen Fürstenhöfen des indischen Subkontinents entwickelte, vor allem in der Mogulzeit ab dem 16. Jahrhundert. Der Name wird meist vom persischen „biryan“ (gebraten, geröstet) abgeleitet; das Gericht verbindet persische Pilaw-Technik mit indischen Gewürzen und dem langsamen Garen im verschlossenen Topf (Dum). Eigene Schulen entstanden an den Höfen von Hyderabad und Lucknow; die Kartoffel im Kolkata-Biryani geht angeblich auf die Köche des 1856 nach Kolkata verbannten Nawabs Wajid Ali Shah zurück. Dass die Mogul-Kaiserin Mumtaz Mahal das Gericht für ausgezehrte Soldaten erfinden ließ, ist eine beliebte, aber unbelegte Legende. Auch Pakistan (Sindhi- und Karachi-Biryani) und Bangladesch (Kacchi-Biryani aus Dhaka) sehen Biryani als eigenes Nationalgericht; hier steht es bei Indien, wo die meisten Regionalstile entstanden.",
   "urrezept": "Kacchi-Art aus Hyderabad: Rohes Ziegen- oder Hammelfleisch wird in Joghurt, Gewürzen, Röstzwiebeln und Minze mariniert und unten in einen schweren Topf gelegt, darüber kommt nur halb gegarter Basmati. Mit Safranmilch und Ghee beträufelt, wird der Deckel mit Teig versiegelt, und Fleisch und Reis garen über der Glut im eigenen Dampf. Bei der Pakki-Art aus Lucknow werden Fleisch und Reis getrennt vorgegart und erst zum Dämpfen geschichtet.",
   "heute": "Es gibt Dutzende Regionalstile: Hyderabadi, Lucknowi, Kolkata mit Kartoffel und Ei, Malabar mit kleinkörnigem Reis, Dindigul aus Tamil Nadu, dazu Hähnchen-, Fisch-, Garnelen- und Gemüseversionen. Biryani gilt seit Jahren als eines der meistbestellten Gerichte bei indischen Essenslieferdiensten. In einfachen Lokalen wird oft vereinfacht, etwa mit Lebensmittelfarbe statt Safran.",
   "echt_tipps": [
    "Gereifter, langkörniger Basmati, nur zu etwa 70 Prozent vorgegart",
    "Echter Safran in warmer Milch statt Lebensmittelfarbe",
    "Topf fest verschließen (Teigrand oder Alufolie unter dem Deckel), damit der Dampf bleibt",
    "Röstzwiebeln (Birista) selbst langsam goldbraun frittieren"
   ],
   "beruehmte_versionen": [
    {"wer": "Paradise, Secunderabad (Hyderabad)", "was": "1953 als kleines Café neben dem früheren Paradise-Kino in Secunderabad eröffnet, wurde es zum bekanntesten Namen für Hyderabadi-Biryani und hat heute viele Filialen."}
   ],
   "zutaten": [
    z(1, "kg", "Hähnchenteile mit Knochen (Keulen, Oberschenkel)"),
    z(250, "g", "Joghurt (10 % Fett)"),
    z(2, "EL", "Ingwer-Knoblauch-Paste"),
    z(1.5, "TL", "mildes Chilipulver"),
    z(0.5, "TL", "Kurkuma"),
    z(1.5, "TL", "Garam Masala"),
    z(1, "Stück", "Zitrone (Saft)"),
    z(2, "Stück", "grüne Chilis"),
    z(3, "Stück", "große Zwiebeln"),
    z(150, "ml", "Pflanzenöl zum Frittieren"),
    z(1, "Bund", "Minze"),
    z(1, "Bund", "Koriandergrün"),
    z(400, "g", "Basmatireis"),
    z(6, "Stück", "grüne Kardamomkapseln"),
    z(4, "Stück", "Nelken"),
    z(1, "Stück", "Zimtstange (5 cm)"),
    z(2, "Stück", "Lorbeerblätter"),
    z(1, "TL", "Kreuzkümmelsamen"),
    z(1, "Prise", "Safranfäden"),
    z(60, "ml", "warme Milch"),
    z(4, "EL", "Ghee"),
    z(3, "TL", "Salz (plus Salz für das Reiswasser)")
   ],
   "portionen": 4,
   "schritte": [
    "Reis waschen, bis das Wasser klar bleibt, und 30 Minuten in kaltem Wasser einweichen.",
    "Zwiebeln in feine Ringe schneiden und im Öl bei mittlerer Hitze 15–20 Minuten goldbraun frittieren. Auf Küchenpapier abtropfen lassen, das Zwiebelöl aufheben.",
    "Hähnchen mit Joghurt, Ingwer-Knoblauch-Paste, Chilipulver, Kurkuma, Garam Masala, 1,5 TL Salz, Zitronensaft, gehackten Chilis, der Hälfte der Röstzwiebeln, der Hälfte der Kräuter und 3 EL Zwiebelöl mischen. Mindestens 2 Stunden, besser über Nacht, im Kühlschrank marinieren.",
    "Safran in der warmen Milch einweichen.",
    "3 Liter Wasser mit Kardamom, Nelken, Zimt, Lorbeer, Kreuzkümmel und reichlich Salz (es soll fast wie Meerwasser schmecken) aufkochen. Reis darin 4–5 Minuten kochen, bis er außen weich, innen aber noch fest ist, dann abgießen.",
    "Hähnchen samt Marinade in einem schweren Topf (mindestens 4 Liter) verteilen und mit 2 EL Ghee beträufeln.",
    "Reis locker darüberschichten, restliche Röstzwiebeln und Kräuter darauf verteilen, Safranmilch und 2 EL Ghee darüberträufeln.",
    "Topf mit Alufolie und Deckel fest verschließen. 5 Minuten bei hoher Hitze erhitzen, bis es dampft, dann auf kleinster Flamme 40 Minuten garen – am besten auf einer zweiten Pfanne als Hitzepuffer.",
    "Vom Herd nehmen und 10 Minuten geschlossen ruhen lassen. Mit einem großen Löffel senkrecht bis zum Boden ausstechen, damit jede Portion Fleisch und Reis enthält. Dazu Gurken-Joghurt (Raita) reichen."
   ],
   "zeit_min": 180,
   "schwierigkeit": "mittel",
   "quellen": [wp("Biryani", "Biryani"), wp("Biryani", "Biryani", "de"), wp("Paradise Food Court", "Paradise_Food_Court")]
  },
  {
   "name": "Masala Dosa (Reis-Linsen-Crêpe mit Kartoffelfüllung)",
   "original": "Masāle dose (Kannada) / Masala dosa",
   "kurz": "Ein hauchdünner, knuspriger Fladen aus vergorenem Reis-Linsen-Teig mit würziger Kartoffelfüllung – Südindiens berühmtestes Frühstück.",
   "herkunft": "Dosa, ein dünner Fladen aus vergorenem Teig aus Reis und Linsen, ist in Südindien seit vielen Jahrhunderten verbreitet; ob er zuerst im tamilischen Raum oder in Karnataka entstand, ist umstritten. Die Füllung mit gewürzten Kartoffeln ist deutlich jünger, denn Kartoffeln kamen frühestens um 1600 nach Indien – meist werden die Portugiesen als Überbringer genannt – und wurden erst unter britischer Herrschaft breit angebaut. Die Masala Dosa wird eng mit der vegetarischen Küche von Udupi an der Küste Karnatakas verbunden, deren Lokale sie im 20. Jahrhundert in ganz Indien bekannt machten; als ihr Schöpfer gilt oft der Gastwirt K. Krishna Rao, der sie in den 1930er-Jahren in seinen Udupi-Lokalen in Madras (heute Chennai) bekannt gemacht haben soll. Bengaluru gilt heute als Hochburg der knusprigen, mit Ghee gebackenen Masala Dosa.",
   "urrezept": "Reis und geschälte Urdbohnen (Urad Dal) mit etwas Bockshornklee werden eingeweicht, auf dem Mahlstein fein vermahlen und über Nacht vergoren. Der Teig wird auf einer heißen Gusseisenplatte dünn ausgestrichen, mit Ghee oder Öl knusprig gebacken und mit einer trockenen Kartoffel-Zwiebel-Masse mit Senfsamen, Curryblättern und Kurkuma gefüllt. Dazu gehören Kokos-Chutney und Sambar, eine würzige Linsen-Gemüse-Soße.",
   "heute": "Beliebte Abwandlungen sind die Mysore Masala Dosa mit einer scharfen roten Chutney-Schicht, die sehr lange und dünne Paper Dosa und die schnelle Rava Dosa aus Grieß ohne Gärung; in Städten gibt es auch Käse- oder Pizza-Dosas. Fertigen Dosa-Teig kauft man in Indien im Kühlregal. Weltweit gehört die Masala Dosa zum festen Angebot südindischer Restaurants.",
   "echt_tipps": [
    "Teig lange und warm gären lassen, bis er luftig und leicht säuerlich ist",
    "Sehr heiße, gut eingeölte Gusseisenplatte; Teig in Spiralen hauchdünn ausstreichen",
    "Kartoffelfüllung eher trocken, mit Curryblättern und gerösteter Urad Dal",
    "Sofort servieren, solange sie knuspert – mit frischem Kokos-Chutney und Sambar"
   ],
   "beruehmte_versionen": [
    {"wer": "Mavalli Tiffin Rooms (MTR), Bengaluru", "was": "Das 1924 als Brahmin Coffee Club gegründete und 1960 umbenannte vegetarische Lokal ist eine der bekanntesten Adressen für Masala Dosa in Südindien."},
    {"wer": "Vidyarthi Bhavan, Bengaluru", "was": "1943 gegründetes Traditionslokal im Viertel Basavanagudi, berühmt für seine knusprige, mit viel Butter gebackene Masala Dosa."}
   ],
   "zutaten": [
    z(300, "g", "Reis (Parboiled- oder Idli-Reis)"),
    z(100, "g", "Urad Dal (geschälte Urdbohnen)"),
    z(1, "TL", "Bockshornkleesamen"),
    z(1.5, "TL", "Salz (für den Teig)"),
    z(600, "g", "mehligkochende Kartoffeln"),
    z(2, "Stück", "Zwiebeln"),
    z(2, "Stück", "grüne Chilis"),
    z(1, "Stück", "Ingwer (2 cm)"),
    z(1, "TL", "schwarze Senfsamen"),
    z(1, "TL", "Urad Dal (für die Füllung)"),
    z(15, "Stück", "Curryblätter"),
    z(0.5, "TL", "Kurkuma"),
    z(3, "EL", "Pflanzenöl"),
    z(1, "TL", "Salz (für die Füllung)"),
    z(0.5, "Bund", "Koriandergrün"),
    z(4, "EL", "Ghee oder Öl zum Backen"),
    z(150, "g", "frisch geriebene Kokosnuss (oder TK)"),
    z(1, "Stück", "grüne Chili (für das Chutney)"),
    z(100, "ml", "Wasser (für das Chutney)")
   ],
   "portionen": 4,
   "schritte": [
    "Am Vortag: Reis mit Bockshornklee und Urad Dal getrennt waschen und jeweils in Wasser 6 Stunden einweichen.",
    "Urad Dal mit wenig Wasser sehr fein und schaumig mixen, dann den Reis fein mixen. Beides mit 1,5 TL Salz zu einem dickflüssigen Teig verrühren.",
    "Teig zugedeckt an einem warmen Ort 10–14 Stunden gären lassen, bis er deutlich aufgegangen ist und leicht säuerlich riecht. In einer kühlen Küche hilft der Backofen mit eingeschaltetem Licht.",
    "Kartoffeln weich kochen, pellen und grob zerdrücken.",
    "Öl erhitzen, Senfsamen aufspringen lassen, Urad Dal goldbraun rösten, Curryblätter, gehackte Chilis und Ingwer kurz mitbraten. Zwiebeln in Streifen glasig dünsten, Kurkuma, Salz, Kartoffeln und einen Schluck Wasser zugeben, 3 Minuten durchwärmen und Koriander unterheben.",
    "Für das Chutney Kokos, Chili, eine Prise Salz und Wasser fein mixen.",
    "Teig bei Bedarf mit Wasser verdünnen, bis er wie Pfannkuchenteig fließt. Eine Gusseisenpfanne stark erhitzen und mit etwas Öl auf Küchenpapier abreiben.",
    "Eine Kelle Teig in die Mitte geben und sofort mit dem Kellenboden in Spiralen von innen nach außen dünn ausstreichen.",
    "Rand und Oberfläche mit Ghee beträufeln und 2–3 Minuten backen, bis die Unterseite goldbraun und knusprig ist; nicht wenden.",
    "2 EL Füllung in die Mitte setzen, den Fladen zusammenklappen oder rollen und sofort mit Chutney servieren."
   ],
   "zeit_min": 75,
   "schwierigkeit": "mittel",
   "quellen": [wp("Masala dosa", "Masala_dosa"), wp("Dosa (food)", "Dosa_(food)"), wp("Vidyarthi Bhavan", "Vidyarthi_Bhavan")]
  }
 ]
},
{
 "land": "Pakistan", "iso2": "PK", "kontinent": "Asien",
 "gerichte": [
  {
   "name": "Nihari (Gewürzeintopf mit Rinderhaxe)",
   "original": "Nihārī",
   "kurz": "Stundenlang geschmortes Rindfleisch in einer samtigen, tiefroten Gewürzsoße – ein Frühstück für Könige und Hafenarbeiter zugleich.",
   "herkunft": "Nihari ist ein langsam geschmorter Eintopf aus Rinder- oder Hammelhaxe, der in der späten Mogulzeit in den muslimischen Küchen Nordindiens entstand, der verbreitetsten Überlieferung nach im 18. Jahrhundert; Alt-Delhi und Lucknow beanspruchen beide den Ursprung. Der Name kommt vom arabischen „nahar“ (Tag, Morgen), weil man ihn der Überlieferung nach früh nach dem Morgengebet aß, als kräftige Mahlzeit vor der Arbeit. Nach der Teilung 1947 brachten Einwanderer aus Delhi und Uttar Pradesh das Gericht nach Karachi, wo es zu einem Wahrzeichen der Stadtküche wurde. Heute gilt Nihari vielen als Nationalgericht Pakistans, in Alt-Delhi wird er rund um die Jama Masjid aber ebenso gefeiert.",
   "urrezept": "Fleisch mit Knochen und Markknochen (Nalli) schmort mit Ghee und einer eigenen Gewürzmischung aus Fenchel, Langpfeffer, schwarzem und grünem Kardamom, Zimt, Nelken, Muskatblüte und getrocknetem Ingwer stundenlang, früher über Nacht in großen versiegelten Kesseln. Zum Schluss wird die Soße mit geröstetem Weizenmehl gebunden. Die rote Gewürzfettschicht obenauf (Tari) gilt als Qualitätszeichen; als Taar bezeichnen Lokale in Alt-Delhi dagegen den Rest vom Vortag, den sie in den neuen Topf geben.",
   "heute": "In Pakistan ist Rindfleisch-Nihari am verbreitetsten, oft mit Hirn (Maghaz) oder Mark (Nalli Nihari) als Zugabe. Fertige Gewürzmischungen und der Schnellkochtopf machen ihn zum Alltagsgericht. In Lokalen wird er bis heute vor allem morgens und am Wochenende gegessen.",
   "echt_tipps": [
    "Fleisch mit viel Bindegewebe und Markknochen, so lange geschmort, bis es zerfällt",
    "Frisch geröstete, selbst gemahlene Gewürze mit Fenchel und Langpfeffer",
    "Obenauf eine glänzende Schicht Gewürzfett (Tari)",
    "Mit Ingwerstreifen, grünen Chilis, Koriander, Zitrone und Röstzwiebeln servieren, dazu Naan"
   ],
   "beruehmte_versionen": [
    {"wer": "Javed Nihari, Karachi", "was": "Gilt als eine der bekanntesten Nihari-Adressen Karachis."},
    {"wer": "Haji Shabrati Nihari Wale, Alt-Delhi", "was": "Kleines Traditionslokal nahe der Jama Masjid, das für Nihari am frühen Morgen bekannt ist."}
   ],
   "zutaten": [
    z(1.2, "kg", "Rinderhaxe in Scheiben (mit Knochen)"),
    z(2, "Stück", "Markknochen"),
    z(100, "g", "Ghee"),
    z(1, "Stück", "Zwiebel"),
    z(2, "EL", "Ingwer-Knoblauch-Paste"),
    z(1, "EL", "Fenchelsamen"),
    z(2, "Stück", "schwarze Kardamomkapseln"),
    z(6, "Stück", "grüne Kardamomkapseln"),
    z(6, "Stück", "Nelken"),
    z(1, "Stück", "Zimtstange"),
    z(1, "TL", "schwarze Pfefferkörner"),
    z(2, "Stück", "Langpfeffer (optional)"),
    z(1, "Stück", "Muskatblüte (Macis)"),
    z(1, "TL", "Ingwerpulver"),
    z(2, "TL", "mildes Chilipulver"),
    z(1, "EL", "Koriander, gemahlen"),
    z(2, "TL", "Salz"),
    z(2, "l", "Wasser"),
    z(4, "EL", "Weizenvollkornmehl (Atta)"),
    z(1, "Stück", "Ingwer (5 cm, in feinen Streifen)"),
    z(4, "Stück", "grüne Chilis"),
    z(1, "Bund", "Koriandergrün"),
    z(2, "Stück", "Zitronen"),
    z(4, "EL", "Röstzwiebeln")
   ],
   "portionen": 6,
   "schritte": [
    "Fenchel, beide Kardamomsorten, Nelken, Zimt, Pfeffer, Langpfeffer und Muskatblüte in einer trockenen Pfanne duften lassen, abkühlen und fein mahlen. Mit Ingwerpulver, Chili und Koriander mischen.",
    "Ghee in einem schweren Topf erhitzen, die fein gehackte Zwiebel goldbraun braten.",
    "Fleisch und Markknochen zugeben und rundum anbraten, dann die Ingwer-Knoblauch-Paste 2 Minuten mitbraten.",
    "Drei Viertel der Gewürzmischung und das Salz 1 Minute mitrösten, mit dem heißen Wasser aufgießen, aufkochen und abschäumen.",
    "Zugedeckt bei kleinster Hitze 5–6 Stunden schmoren (oder im Ofen bei 140 °C), bis das Fleisch vom Knochen fällt.",
    "Mehl in einer trockenen Pfanne hellbraun rösten, mit 250 ml kaltem Wasser glatt rühren und in den Eintopf rühren. 20 Minuten unter häufigem Rühren sämig köcheln.",
    "2 EL Ghee aus dem Topf (oder frisches) erhitzen, die restliche Gewürzmischung darin kurz aufschäumen lassen und über den Nihari gießen.",
    "In tiefen Tellern mit Ingwerstreifen, gehackten Chilis, Koriander, Zitronenspalten und Röstzwiebeln servieren, dazu Naan."
   ],
   "zeit_min": 390,
   "schwierigkeit": "mittel",
   "quellen": [wp("Nihari", "Nihari"), wp("Pakistani cuisine", "Pakistani_cuisine")]
  },
  {
   "name": "Chapli Kebab (paschtunische Hackfleischfladen)",
   "original": "Chaplī kabāb",
   "kurz": "Große, flache Hackfleischfladen mit Koriandersamen und Granatapfelkernen, in heißem Fett knusprig gebraten – das Straßenessen von Peshawar.",
   "herkunft": "Chapli Kebab stammt aus der paschtunischen Küche im Nordwesten Pakistans, vor allem aus Peshawar und dem nahen Charsadda, und ist auch im Osten Afghanistans verbreitet. Der Name wird oft vom Paschto-Wort „chaprikh“ für „flach“ abgeleitet, andere führen ihn wegen der Form auf „chappal“ (Sandale) zurück; gesichert ist keine der beiden Deutungen. Typisch sind grob gehacktes, fettes Fleisch, zerstoßener Koriandersamen und getrocknete Granatapfelkerne, gebraten in Rindertalg auf einer großen, flachen Eisenpfanne. Mit paschtunischen Zuwanderern wurde er in ganz Pakistan bekannt, etwa in Karachi und Lahore.",
   "urrezept": "Grob gewolftes Rind- oder Hammelfleisch mit viel Fett, Zwiebeln, Tomaten, grünen Chilis, zerstoßenem Koriandersamen, Anardana (getrocknete Granatapfelkerne), Chiliflocken und Maismehl oder Ei als Bindung. Die Masse wird zu großen, dünnen Fladen gedrückt und in reichlich heißem Talg knusprig gebraten, oft mit einer Tomatenscheibe obenauf.",
   "heute": "Heute gibt es Chapli Kebab auch aus Hähnchen oder magerem Hack, aus der Pfanne oder vom Grill; Restaurants servieren ihn als Burger-Patty oder im Naan mit Joghurtsoße. In Peshawar wird er weiterhin in Talg gebraten.",
   "echt_tipps": [
    "Fettes Fleisch (mindestens 20 Prozent Fett), grob und nicht fein gewolft",
    "Anardana und frisch zerstoßener Koriandersamen für den säuerlich-würzigen Geschmack",
    "Dünn und groß formen und im heißen Fett mit knusprigem Rand braten",
    "Mit Naan, rohen Zwiebeln und grüner Chutney servieren"
   ],
   "beruehmte_versionen": [
    {"wer": "Kebabbratereien in Charsadda und Peshawar", "was": "Die Gegend um Charsadda gilt in Pakistan als Heimat besonders würziger Chapli Kebabs aus großen Talgpfannen."}
   ],
   "zutaten": [
    z(500, "g", "grobes Rinderhack (ca. 20 % Fett)"),
    z(1, "Stück", "Zwiebel"),
    z(2, "Stück", "Tomaten"),
    z(2, "Stück", "grüne Chilis"),
    z(1, "EL", "Koriandersamen"),
    z(1, "TL", "Kreuzkümmelsamen"),
    z(1, "EL", "Anardana (getrocknete Granatapfelkerne)"),
    z(1, "TL", "Chiliflocken"),
    z(1, "TL", "Salz"),
    z(0.5, "TL", "schwarzer Pfeffer"),
    z(1, "Stück", "Ei"),
    z(2, "EL", "feines Maismehl"),
    z(0.5, "Bund", "Koriandergrün"),
    z(100, "ml", "Öl oder Rindertalg zum Braten")
   ],
   "portionen": 4,
   "schritte": [
    "Koriandersamen, Kreuzkümmel und Anardana in einer trockenen Pfanne kurz rösten und im Mörser grob zerstoßen.",
    "Zwiebel fein hacken, mit einer Prise Salz 5 Minuten ziehen lassen und den Saft kräftig ausdrücken. Eine Tomate entkernen und klein würfeln, die zweite in Scheiben schneiden.",
    "Hack mit Zwiebel, Tomatenwürfeln, gehackten Chilis, allen Gewürzen, Salz, Ei, Maismehl und gehacktem Koriander 2 Minuten verkneten und 20 Minuten kalt stellen.",
    "Mit nassen Händen 8 Kugeln formen und auf Backpapier zu etwa 1 cm dünnen, handtellergroßen Fladen drücken. Nach Wunsch eine Tomatenscheibe hineindrücken.",
    "Fett in einer großen Pfanne stark erhitzen und die Kebabs pro Seite 3–4 Minuten braten, bis sie knusprig und durchgegart sind.",
    "Kurz auf Küchenpapier abtropfen lassen und mit Naan, Zwiebelringen und Joghurt-Minz-Soße servieren."
   ],
   "zeit_min": 45,
   "schwierigkeit": "leicht",
   "quellen": [wp("Chapli kebab", "Chapli_kebab"), wp("Pakistani cuisine", "Pakistani_cuisine")]
  }
 ]
},
{
 "land": "Bangladesch", "iso2": "BD", "kontinent": "Asien",
 "gerichte": [
  {
   "name": "Shorshe Ilish (Hilsa in Senfsauce)",
   "original": "Shorshe ilish",
   "kurz": "Der Nationalfisch Bangladeschs in einer scharfen, cremigen Senfsauce mit Senföl – intensiver und eigenwilliger schmeckt kaum ein Fischgericht.",
   "herkunft": "Der Hilsa-Hering (Ilish) ist der Nationalfisch Bangladeschs; er steigt in der Monsunzeit aus dem Golf von Bengalen in Flüsse wie Padma und Meghna auf, um zu laichen. Shorshe Ilish, Hilsa in Senfsauce, ist ein Klassiker der bengalischen Küche, die Bangladesch mit dem indischen Westbengalen teilt – beide Seiten streiten gern darüber, wessen Ilish besser schmeckt. Das bengalische Sprichwort „Mache bhate Bangali“ (Fisch und Reis machen den Bengalen) zeigt, wie zentral Fisch mit Reis für die Esskultur ist. Bangladesch ließ den Ilish 2017 als geografische Herkunftsangabe eintragen und schützt die Bestände mit Fangverboten in der Laichzeit.",
   "urrezept": "Hilsa-Stücke werden mit Kurkuma und Salz eingerieben und in einer Paste aus frisch gemahlenen gelben und schwarzen Senfkörnern mit grünen Chilis gegart, mit reichlich Senföl und Schwarzkümmel (Kalonji). Klassisch im Topf oder als Bhapa Ilish im verschlossenen Gefäß gedämpft; gegessen wird mit heißem weißem Reis.",
   "heute": "Abwandlungen sind Ilish mit Joghurt, mit Kokos-Senf-Paste oder in Bananenblättern gedämpft (Ilish Paturi). Zum bengalischen Neujahr (Pohela Boishakh) ist in Dhaka Panta Ilish üblich, gewässerter Reis mit gebratenem Ilish. Außerhalb Bangladeschs gibt es Ilish meist tiefgekühlt im Asienladen.",
   "echt_tipps": [
    "Ilish aus der Monsunzeit, fettreich und silbrig – am liebsten aus der Padma",
    "Senfpaste frisch und nur kurz mahlen, zu langes Mahlen macht sie bitter",
    "Reines Senföl, zum Schluss noch etwas roh darüberträufeln",
    "Fisch nicht umrühren, sondern den Topf schwenken, damit die zarten Stücke ganz bleiben"
   ],
   "beruehmte_versionen": [],
   "zutaten": [
    z(600, "g", "Ilish (Hilsa), in 6 Scheiben (TK aus dem Asienladen)"),
    z(3, "EL", "gelbe Senfkörner"),
    z(1, "EL", "schwarze oder braune Senfkörner"),
    z(4, "Stück", "grüne Chilis"),
    z(1, "TL", "Kurkuma"),
    z(1.5, "TL", "Salz"),
    z(5, "EL", "Senföl (als Speiseöl gekennzeichnet)"),
    z(0.5, "TL", "Schwarzkümmel (Kalonji)"),
    z(150, "ml", "Wasser"),
    z(300, "g", "Reis (zum Servieren)")
   ],
   "portionen": 4,
   "schritte": [
    "Beide Senfsorten 30 Minuten in warmem Wasser einweichen.",
    "Fisch abspülen, mit 0,5 TL Kurkuma und 0,5 TL Salz einreiben und 10 Minuten ziehen lassen. Reis kochen.",
    "Senfkörner abgießen und mit 1 Chili, einer Prise Salz und 3 EL Wasser nur kurz zu einer feinen Paste mixen.",
    "4 EL Senföl in einer weiten Pfanne erhitzen, bis es leicht raucht (das mildert die Schärfe), dann etwas abkühlen lassen. Hinweis: In Deutschland ist Senföl oft nur zur äußerlichen Anwendung deklariert, für die Küche ein als Speiseöl zugelassenes nehmen.",
    "Schwarzkümmel und die übrigen, längs geschlitzten Chilis kurz im Öl brutzeln lassen. Senfpaste, restliches Kurkuma, Salz und 150 ml Wasser einrühren und aufkochen.",
    "Fischstücke nebeneinander einlegen, mit Sauce übergießen und zugedeckt bei kleiner Hitze 8–10 Minuten garen. Nicht rühren, nur die Pfanne schwenken.",
    "Mit 1 EL rohem Senföl beträufeln, 5 Minuten ziehen lassen und mit Reis servieren. Vorsicht: Ilish hat viele feine Gräten."
   ],
   "zeit_min": 50,
   "schwierigkeit": "mittel",
   "quellen": [wp("Shorshe ilish", "Shorshe_ilish"), wp("Ilish", "Ilish"), wp("Bengali cuisine", "Bengali_cuisine")]
  }
 ]
},
{
 "land": "Sri Lanka", "iso2": "LK", "kontinent": "Asien",
 "gerichte": [
  {
   "name": "Reis und Curry",
   "original": "Bath curry (Singhalesisch)",
   "kurz": "Ein Berg Reis, umringt von mehreren kleinen Currys und frischem Kokos-Sambol – in Sri Lanka probiert man mit jedem Bissen eine neue Mischung.",
   "herkunft": "Reis mit mehreren Currys ist in Sri Lanka die tägliche Hauptmahlzeit, bei Singhalesen, Tamilen und Muslimen gleichermaßen. Reisbau mit großen Bewässerungsanlagen prägte die Insel schon in den alten Königreichen um Anuradhapura, und Kokosnuss, Zimt und Pfeffer gehören seit jeher zu ihrer Küche. Chilischoten kamen erst ab dem 16. Jahrhundert mit den Portugiesen aus Amerika; die Kolonialzeit unter Portugiesen, Niederländern und Briten brachte weitere Einflüsse. Typisch sind ein Linsen-Dhal (Parippu), ein Fleisch- oder Fischcurry, Gemüsecurrys, ein Sambol aus Kokos und ein Mallung aus fein geschnittenen Blättern.",
   "urrezept": "Gekochter Reis, oft roter Landreis oder kleinkörniger Samba-Reis, in der Mitte, rundherum mehrere Currys: weiße mit Kokosmilch, rote mit Chili und schwarze mit dunkel geröstetem Currypulver. Dazu Pol Sambol aus frisch geriebener Kokosnuss mit Chili, Limette und getrocknetem Maledivenfisch sowie Papadam. Gegessen wird traditionell mit der rechten Hand.",
   "heute": "Zu Hause gibt es meist drei bis fünf Beilagen, an Festtagen viel mehr. Mittags wird Reis und Curry überall als Tellergericht oder im Paket zum Mitnehmen verkauft; Lamprais, in Bananenblatt gebackener Reis mit Curry, ist eine Variante der niederländischstämmigen Burgher-Gemeinschaft. Vegetarische Zusammenstellungen sind sehr verbreitet.",
   "echt_tipps": [
    "Mehrere Currys mit unterschiedlicher Farbe und Würze statt einem einzigen",
    "Dunkel geröstetes Currypulver mit Koriander, Kreuzkümmel und Fenchel für das schwarze Curry",
    "Frische Kokosnuss für Sambol und Kokosmilch",
    "Ceylon-Zimt, Curryblätter und Pandanblatt für das typische Aroma"
   ],
   "beruehmte_versionen": [],
   "zutaten": [
    z(400, "g", "Reis (Samba- oder Basmatireis)"),
    z(800, "g", "Hähnchenschenkel ohne Knochen"),
    z(2, "EL", "dunkel geröstetes Currypulver (srilankische Art)"),
    z(1, "TL", "Chilipulver"),
    z(2, "TL", "Salz (aufgeteilt)"),
    z(3, "EL", "Kokos- oder Pflanzenöl"),
    z(2, "Stück", "Zwiebeln"),
    z(5, "Zehen", "Knoblauch"),
    z(1, "Stück", "Ingwer (3 cm)"),
    z(1, "Stück", "Ceylon-Zimtstange"),
    z(4, "Stück", "grüne Kardamomkapseln"),
    z(20, "Stück", "Curryblätter"),
    z(1, "Stück", "Pandanblatt (optional)"),
    z(400, "ml", "Kokosmilch (aufgeteilt)"),
    z(200, "g", "rote Linsen"),
    z(0.5, "TL", "Kurkuma"),
    z(2, "Stück", "grüne Chilis"),
    z(1, "TL", "schwarze Senfsamen"),
    z(150, "g", "frisch geriebene Kokosnuss (für Pol Sambol)"),
    z(1, "Stück", "kleine rote Zwiebel (für Pol Sambol)"),
    z(1, "TL", "Chiliflocken"),
    z(1, "Stück", "Limette"),
    z(1, "EL", "Maledivenfisch, gerieben (optional)")
   ],
   "portionen": 4,
   "schritte": [
    "Hähnchen in Stücke schneiden, mit Currypulver, Chilipulver und 1 TL Salz mischen und 20 Minuten ziehen lassen.",
    "Für das Curry 2 EL Öl erhitzen, Zimt, Kardamom, die Hälfte der Curryblätter und das Pandanblatt kurz anbraten. 1 Zwiebel, 3 Knoblauchzehen und den Ingwer gehackt zugeben und glasig dünsten.",
    "Hähnchen 5 Minuten mitbraten, 150 ml Wasser zugießen und 20 Minuten köcheln. 200 ml Kokosmilch einrühren und weitere 10 Minuten offen einkochen.",
    "Linsen waschen und mit 500 ml Wasser, Kurkuma, 1 geschlitzten Chili, der halben zweiten Zwiebel und 2 Knoblauchzehen 15 Minuten weich kochen. 200 ml Kokosmilch und 0,5 TL Salz einrühren und 3 Minuten ziehen lassen.",
    "1 EL Öl erhitzen, Senfsamen aufspringen lassen, restliche Curryblätter und die übrige Zwiebelhälfte goldbraun braten und über das Dhal gießen.",
    "Reis waschen und garen.",
    "Für das Pol Sambol die rote Zwiebel fein hacken und im Mörser mit Chiliflocken, 0,5 TL Salz und Maledivenfisch zerreiben. Kokos untermischen und mit Limettensaft abschmecken.",
    "Reis in die Mitte des Tellers setzen, Curry, Dhal und Sambol rundherum anrichten und nach Belieben Papadam dazu reichen."
   ],
   "zeit_min": 80,
   "schwierigkeit": "mittel",
   "quellen": [wp("Rice and curry (Sri Lanka)", "Rice_and_curry_(Sri_Lanka)"), wp("Sri Lankan cuisine", "Sri_Lankan_cuisine")]
  },
  {
   "name": "Kiribath (Kokos-Milchreis)",
   "original": "Kiribath",
   "kurz": "Cremiger Reis in Kokosmilch, in Rauten geschnitten und mit scharfer Zwiebel-Chili-Paste gegessen – Sri Lankas Glücksgericht für jeden Neuanfang.",
   "herkunft": "Kiribath, wörtlich „Milchreis“, ist in Sri Lanka das Fest- und Glücksgericht schlechthin. Es wird zum singhalesisch-tamilischen Neujahr im April als erstes Essen zur glückverheißenden Stunde serviert. Viele Familien essen es traditionell auch am ersten Tag jedes Monats sowie bei Hochzeiten, Geburtstagen und anderen Neuanfängen. Gegart wird der Reis nicht in Kuhmilch, sondern in dicker Kokosmilch, danach wird er flach gedrückt und in Rauten geschnitten.",
   "urrezept": "Weißer Reis wird in Wasser fast weich gekocht und dann mit dicker, leicht gesalzener Kokosmilch weitergegart, bis die Masse cremig-fest ist. Auf einem Teller glattgestrichen, oft mit einem Stück Bananenblatt angedrückt, wird er in Rauten geschnitten. Dazu isst man Lunu Miris, eine scharfe Zwiebel-Chili-Paste, oder süß Palmzucker (Jaggery) und Banane.",
   "heute": "Varianten mit Mungbohnen (Mung Kiribath) oder mit Kithul-Palmzucker; im Alltag oft zum Frühstück. In Hotels gehört Kiribath zum srilankischen Frühstücksbuffet.",
   "echt_tipps": [
    "Dicke, frische Kokosmilch und nur Salz – kein Zucker im Reis",
    "Reis so lange garen, bis er klebrig zusammenhält und sich sauber in Rauten schneiden lässt",
    "Lunu Miris im Mörser stoßen, mit Limette und nach Belieben Maledivenfisch"
   ],
   "beruehmte_versionen": [],
   "zutaten": [
    z(400, "g", "weißer Rundkorn- oder Samba-Reis"),
    z(800, "ml", "Wasser"),
    z(400, "ml", "dicke Kokosmilch"),
    z(1, "TL", "Salz"),
    z(6, "Stück", "Schalotten (für Lunu Miris)"),
    z(2, "TL", "Chiliflocken"),
    z(1, "EL", "Maledivenfisch, gerieben (optional)"),
    z(0.5, "Stück", "Limette"),
    z(0.5, "TL", "Salz (für Lunu Miris)")
   ],
   "portionen": 4,
   "schritte": [
    "Reis waschen, mit dem Wasser aufkochen und zugedeckt bei kleiner Hitze etwa 15 Minuten garen, bis das Wasser fast aufgesogen und der Reis sehr weich ist.",
    "Kokosmilch mit Salz verrühren, zum Reis gießen und unter Rühren bei kleiner Hitze 8–10 Minuten weitergaren, bis die Masse dick und klebrig ist.",
    "Reis auf einen flachen Teller geben und mit einem geölten Löffelrücken oder Bananenblatt 2–3 cm dick glattdrücken.",
    "10 Minuten abkühlen lassen und mit einem nassen Messer in Rauten schneiden.",
    "Für Lunu Miris Schalotten fein hacken und im Mörser mit Chiliflocken, Salz und Maledivenfisch zu einer groben Paste stoßen; mit Limettensaft abschmecken.",
    "Kiribath lauwarm mit Lunu Miris servieren – oder süß mit Palmzucker und Banane."
   ],
   "zeit_min": 40,
   "schwierigkeit": "leicht",
   "quellen": [wp("Kiribath", "Kiribath"), wp("Sri Lankan cuisine", "Sri_Lankan_cuisine")]
  }
 ]
}
]
