import json, sys
from urllib.parse import quote_plus
def such(q):
    return [
        {"seite":"booklooker","url":"https://www.booklooker.de/B%C3%BCcher/Angebote/titel="+quote_plus(q)},
        {"seite":"ZVAB","url":"https://www.zvab.com/servlet/SearchResults?kn="+quote_plus(q)},
        {"seite":"Kleinanzeigen","url":"https://www.kleinanzeigen.de/s-"+q.lower().replace(' ','-')+"/k0"},
        {"seite":"Medimops","url":"https://www.medimops.de/produkte-C0/?fcIsSearch=1&searchparam="+quote_plus(q)},
    ]
def gesamt(p):
    v=[x for k,x in p.items()]
    return round(sum(v)/len(v))

k1_pass={"vektormenschen":85,"viele_themen":55,"best_of_band":65,"notfall_survival_tricks":90,"farbige_cover":60,"weich_nicht_hardcover":75,"format_laenglich_oder_quadratisch":65,"kiosk_bahnhof":35,"zeitraum_1995_2010":80}
k1={
 "rang":1,
 "reihe":"Worst-Case-Scenario-Survival-Handbücher (Joshua Piven, David Borgenicht), auf Deutsch als „Survival-Buch“-Reihe",
 "warum":"Passt am besten zu den neuen Merkmalen: glatte, gesichtslose Strichfiguren, die Schritt für Schritt zeigen, was im Notfall zu tun ist (wie die Sicherheitskarte im Flugzeug), Notlagen und Tricks, viele Bände zu verschiedenen Themen und ein Sammelband mit dem Besten aus allen Bänden.",
 "was_nicht_passt":"Auf Deutsch sind nur wenige Bände belegt (Grundband, Reisen, Weihnachten). Der Sammelband („Complete“, 2007) ist gebunden und nur auf Englisch belegt. Wie die deutschen Ullstein-Cover aussahen, ist nicht belegt. Verkauf am Kiosk nicht belegt.",
 "baende":[
  {"titel":"Das Survival-Buch: Überleben in Extremsituationen","sprache":"de","verlag":"Ullstein Taschenbuch (Nr. 36256), München","jahr":"2000","seiten":181,"isbn":"978-3-548-36256-4"},
  {"titel":"Das Survival-Buch: Überleben in Extremsituationen (spätere Ausgabe, laut Händlertext „in neuer Ausstattung“)","sprache":"de","verlag":"Ullstein","jahr":"nicht belegt","isbn":"978-3-548-37401-7"},
  {"titel":"Das Travel Survival Buch: Überleben in Extremsituationen unterwegs","sprache":"de","verlag":"Ullstein Taschenbuch","jahr":"2001 (November)","seiten":197,"isbn":"978-3-548-36310-3"},
  {"titel":"Das Christmas-Survival-Buch: Überleben unterm Weihnachtsbaum","sprache":"de","verlag":"List Taschenbuch (Ullstein-Gruppe)","jahr":"2008","isbn":"978-3-548-60871-6"},
  {"titel":"Der perfekte Politiker: Ein Survival Buch (mit Turk Regan)","sprache":"de","verlag":"Berlin Press","jahr":"2008","isbn":None},
  {"titel":"Survival Kalender klein 2010: Überlebenshilfe für ein Jahr voller Gefahren","sprache":"de","verlag":"KV&H","jahr":"2009","isbn":None},
  {"titel":"Der Alleskönner (mit Ben H. Winters) – vermutlich die deutsche Fassung eines Sammelbands, Originaltitel nicht belegt","sprache":"de","verlag":"Gräfe und Unzer Autorenverlag","jahr":"2018","seiten":508,"isbn":"978-3-8338-6403-2","hinweis":"gebunden"},
  {"titel":"Das Worst-Case-Szenario-Survival-Handbuch: Überleben in Extremsituationen (Neuausgabe zum Jubiläum)","sprache":"de","verlag":"arsEdition","jahr":"2020","seiten":272,"isbn":"978-3-8458-3334-7"},
  {"titel":"The Worst-Case Scenario Survival Handbook (Original)","sprache":"en","verlag":"Chronicle Books, San Francisco","jahr":"1999","seiten":176,"isbn":"978-0-8118-2555-9"},
  {"titel":"The Worst-Case Scenario Survival Handbook: Travel","sprache":"en","verlag":"Chronicle Books","jahr":"2001","isbn":"978-0-8118-3131-4"},
  {"titel":"The Worst-Case Scenario Survival Handbook: Dating & Sex (mit Jennifer Worick)","sprache":"en","verlag":"Chronicle Books","jahr":"2001","isbn":None},
  {"titel":"The Worst-Case Scenario Survival Handbook: Holidays","sprache":"en","verlag":"Chronicle Books","jahr":"2002","isbn":"978-0-8118-3599-2"},
  {"titel":"The Worst-Case Scenario Survival Handbook: Christmas","sprache":"en","verlag":"Chronicle Books","jahr":"2002","seiten":176,"isbn":"978-0-8118-3759-0"},
  {"titel":"The Worst-Case Scenario Survival Handbook: Parenting (mit Sarah Jordan)","sprache":"en","verlag":"Chronicle Books","jahr":"nicht belegt","isbn":None},
  {"titel":"The Worst-Case Scenario Survival Handbook: College","sprache":"en","verlag":"Chronicle Books","jahr":"nicht belegt","isbn":"978-0-8118-4230-3"},
  {"titel":"The Worst-Case Scenario Survival Handbook: Extreme Edition","sprache":"en","verlag":"Chronicle Books","jahr":"2005","isbn":"978-0-8118-4538-0","hinweis":"Paperback"},
  {"titel":"Worst-Case Scenario Survival Handbook: Life","sprache":"en","verlag":"Chronicle Books","jahr":"nicht belegt","isbn":None},
  {"titel":"Worst-Case Scenario Pocket Guides (u. a. Cars, Driving, Retirement, New York City, San Francisco)","sprache":"en","verlag":"Chronicle Books","jahr":"nicht belegt","isbn":None,"hinweis":"kleine Hefte, Cars-Band 96 S."}
 ],
 "weitere_baende_nur_aus_eigener_kenntnis":"Golf, Work, Weddings im Original – nicht per Quelle geprüft, deshalb ohne Jahr und ISBN.",
 "best_of_band":{
  "englisch":"The Complete Worst-Case Scenario Survival Handbook (Chronicle Books, Okt./Nov. 2007): über 100 der beliebtesten Szenarien aus elf Bänden, 512 S., gebunden mit CD-ROM, etwa 18,5 × 15 cm, ISBN 978-0-8118-6136-6.",
  "englisch_2":"The Ultimate Worst-Case Scenario Survival Handbook (2012): großes Format etwa 26 × 21 cm, 272 S., Zeichnungen Brenda Brown, ISBN 978-1-4521-0828-5.",
  "deutsch":"Ein deutscher Sammelband aus der Zeit bis 2010 ist nicht belegt. „Der Alleskönner“ (2018) könnte einer sein, ist aber gebunden und zu spät."
 },
 "verlag":"Deutsch: Ullstein Taschenbuch und List (2000–2008), später Gräfe und Unzer (2018) und arsEdition (2020). Original: Chronicle Books (USA), später auch Quirk Books.",
 "cover_farben":"Original: gelber Grund, schwarze und rote Schrift, Warnschild mit einer Figur, die vor einem Krokodil flieht (Beschreibung eines Museumsshops). Die Folgebände hatten je eine eigene kräftige Grundfarbe – das ist eigene Kenntnis, nicht belegt. Die Farben der deutschen Ullstein-Cover sind nicht belegt.",
 "bindung":"Original und deutsche Ullstein-Bände: weich (Paperback/Taschenbuch). Sammelband 2007: gebunden.",
 "format":"Original etwa 18 cm hoch, handlich und hochkant. Der Sammelband „Ultimate“ ist groß und fast quadratisch (26 × 21 cm).",
 "illustrationsstil":"Zeichnungen von Brenda Brown (belegt für „Ultimate“ und „Book of Survival Questions“): schlichte, glatte Figuren ohne Gesicht, die Schritt für Schritt zeigen, was zu tun ist. Die Beschreibung des Stils ist eigene Kenntnis.",
 "kiosk_vertrieb":"Nicht belegt. Taschenbücher von Ullstein lagen üblicherweise auch im Bahnhofsbuchhandel – das ist eine Vermutung.",
 "passung":dict(k1_pass, gesamt=gesamt(k1_pass)),
 "coverseite_link":"https://www.abebooks.co.uk/9783548362564/Survival-Buch-%C3%9Cberleben-Extremsituationen-Piven-Joshua-3548362567/plp",
 "gebraucht_suchlinks":such("Survival-Buch Piven")+[
   {"seite":"ZVAB (ISBN Grundband)","url":"https://www.zvab.com/servlet/SearchResults?isbn=9783548362564"},
   {"seite":"booklooker (Travel Survival Buch)","url":"https://www.booklooker.de/B%C3%BCcher/Angebote/titel="+quote_plus("Travel Survival Buch")}],
 "quellen":[
  {"titel":"AbeBooks: Das Survival-Buch, Ullstein 2000, ISBN 3548362567","url":"https://www.abebooks.co.uk/9783548362564/Survival-Buch-%C3%9Cberleben-Extremsituationen-Piven-Joshua-3548362567/plp"},
  {"titel":"ZVAB: ISBN 9783548362564","url":"https://www.zvab.com/servlet/SearchResults?isbn=9783548362564&cm_sp=mbc-_-ISBN-_-all"},
  {"titel":"Deutsche Digitale Bibliothek: Ullstein 36256, 2000, 181 S.","url":"https://www.deutsche-digitale-bibliothek.de/item/6XFNVJT4YLMZXVQKXN4GTHTE35KDWRK4"},
  {"titel":"Goodreads: Ausgaben, darunter Das Travel Survival Buch (Ullstein TB 2001, 197 S.)","url":"https://www.goodreads.com/work/editions/540400-the-worst-case-scenario-survival-handbook?page=1"},
  {"titel":"LovelyBooks: Das Travel Survival Buch","url":"https://www.lovelybooks.de/autor/Joshua-Piven/Das-Travel-Survival-Buch-144754880-w/"},
  {"titel":"LovelyBooks: Das Christmas-Survival-Buch","url":"https://www.lovelybooks.de/autor/Joshua-Piven/Das-Christmas-Survival-Buch-143757690-w/"},
  {"titel":"LovelyBooks: Autorenseite David Borgenicht (deutsche Titel)","url":"https://www.lovelybooks.de/autor/David-Borgenicht/"},
  {"titel":"eBay-Produktseite: Der Alleskönner (GU 2018)","url":"https://www.ebay.de/p/241091303"},
  {"titel":"eBay-Produktseite: arsEdition 2020","url":"https://www.ebay.de/p/7042134240"},
  {"titel":"Bibliothekskatalog: Original 1999, 176 S., 18 cm","url":"https://search.centrecountylibrary.org/Record/120185/Description"},
  {"titel":"Wikipedia (en): Worst-Case Scenario series","url":"https://en.wikipedia.org/wiki/Worst-Case_Scenario_series"},
  {"titel":"Schweitzer: The Complete Worst-Case Scenario Survival Handbook (über 100 Szenarien aus elf Bänden)","url":"https://www.schweitzer-online.de/en/buch/Piven/Complete-Worst-Case-Scenario/9780811861366/A3879994/"},
  {"titel":"Barnes & Noble: Complete, gebunden mit CD-ROM","url":"https://www.barnesandnoble.com/w/the-complete-worst-case-scenario-survival-handbook-joshua-piven/1102406086"},
  {"titel":"Hardie Grant: Ultimate Worst-Case (Brenda Brown, 26,1 × 21,1 cm)","url":"https://publishing.hardiegrant.com/en-us/books/ultimate-worst-case-scenario-survival-handbook-by-chronicle-books/9781452108285"},
  {"titel":"Publishers Weekly: Book of Survival Questions (Illustratorin Brenda Brown)","url":"https://www.publishersweekly.com/9780811845397"},
  {"titel":"Museum of Science Shop: Cover-Beschreibung (gelb, schwarz-rot, Warnschild)","url":"https://shop.mos.org/products/the-worst-case-scenario-survival-handbook"},
  {"titel":"Publishers Weekly: Travel","url":"https://www.publishersweekly.com:443/9780811831314"},
  {"titel":"Publishers Weekly: Holidays","url":"https://publishersweekly.com/9780811835992"},
  {"titel":"Publishers Weekly: College","url":"https://publishersweekly.com/9780811842303"},
  {"titel":"QBD: Christmas (2002, 176 S.)","url":"https://www.qbd.com.au/the-worst-case-scenario-survival-handbook-christmas/joshua-piven/9780811837590"},
  {"titel":"Quirk Books: Extreme Edition","url":"https://quirkbooks.com/?p=13380"},
  {"titel":"Quirk Books: Life","url":"https://www.quirkbooks.com/?p=13403"},
  {"titel":"Chronicle Books: Pocket Guide New York City","url":"https://www.chroniclebooks.com/products/the-worst-case-scenario-pocket-guide-new-york-city-1"}
 ],
 "sicherheit":"Deutsche Bände, Jahre und ISBN aus Katalog- und Händlerangaben, alle ISBN-Prüfziffern stimmen. Cover der deutschen Bände und Kiosk nicht gesehen."
}

k2_pass={"vektormenschen":45,"viele_themen":55,"best_of_band":20,"notfall_survival_tricks":85,"farbige_cover":50,"weich_nicht_hardcover":80,"format_laenglich_oder_quadratisch":50,"kiosk_bahnhof":30,"zeitraum_1995_2010":5}
k2={
 "rang":4,
 "reihe":"„Life Hacks“-Reihe (Keith Bradford), deutsch bei rororo",
 "warum":"Genau der MacGyver-Gedanke: kurze Kniffe, wie man mit Alltagsdingen Probleme löst. Der deutsche Titel nennt „1000 Tricks“, das passt zu einer früheren Erinnerung. Weich gebunden, mit Folgebänden.",
 "was_nicht_passt":"Erst ab 2015, also nach der Jugendzeit. Kein Notfall- oder Überlebensbuch im engeren Sinn. Zeichenstil und Coverfarbe nicht belegt. Kein Sammelband belegt.",
 "baende":[
  {"titel":"Life Hacks: 1000 Tricks, die das Leben leichter machen","jahr":"2015 (24.11.)","seiten":208,"isbn":"978-3-499-63104-7"},
  {"titel":"Uni Hacks","jahr":"2018","isbn":None}
 ],
 "best_of_band":"nicht belegt",
 "verlag":"Rowohlt Taschenbuch (rororo). Original: Adams Media (USA)",
 "cover_farben":"nicht belegt",
 "bindung":"Taschenbuch",
 "format":"Taschenbuch, genaue Maße nicht belegt",
 "illustrationsstil":"Zeichnungen von Kathy Konkle (laut Händler), Stil nicht belegt",
 "kiosk_vertrieb":"nicht belegt",
 "passung":dict(k2_pass, gesamt=gesamt(k2_pass)),
 "coverseite_link":"https://www.ebay.de/p/211677458",
 "gebraucht_suchlinks":such("Life Hacks Bradford"),
 "quellen":[
  {"titel":"eBay-Produktseite: Life Hacks (2015, Taschenbuch)","url":"https://www.ebay.de/p/211677458"},
  {"titel":"Galaxus: Life Hacks (deutsch, 2015)","url":"https://www.galaxus.ch/en/s18/product/life-hacks-german-keith-bradford-2015-guidebooks-6512882"},
  {"titel":"Galaxus: Uni Hacks (deutsch, 2018)","url":"https://www.galaxus.ch/en/s18/product/uni-hacks-german-keith-bradford-2018-guidebooks-7201470"},
  {"titel":"Simon & Schuster: Life Hacks (Original)","url":"https://www.simonandschuster.biz/books/Life-Hacks/Keith-Bradford/Life-Hacks-Series/9781440582851"}
 ],
 "sicherheit":"Titel, Jahr, ISBN aus Händlerangaben, Prüfziffer stimmt."
}

k3_pass={"vektormenschen":20,"viele_themen":70,"best_of_band":30,"notfall_survival_tricks":75,"farbige_cover":40,"weich_nicht_hardcover":30,"format_laenglich_oder_quadratisch":30,"kiosk_bahnhof":95,"zeitraum_1995_2010":90}
k3={
 "rang":2,
 "reihe":"Micky-Maus-Sammelreihe „Das schlaue Buch“ (u. a. Serie „Survival“) – aus der Vorrunde",
 "warum":"Lag sicher am Kiosk, lief in mehreren Serien zu verschiedenen Themen, eine davon nur zum Überleben.",
 "was_nicht_passt":"Karten bzw. Seiten für einen Sammelordner, keine dicken weichen Bücher. Zeichenstil nicht belegt. Disney-Umfeld, das Xander ausdrücklich nicht meint.",
 "baende":[
  {"titel":"Das schlaue Buch (1. Serie), Hefte 27/1994–24/1996","jahr":"1994–1996","isbn":None},
  {"titel":"Survival (eigener Ordner), Hefte 24/1997–5/1998","jahr":"1997–1998","isbn":None},
  {"titel":"Detektive – Das Handbuch, Hefte 12–23/1998","jahr":"1998","isbn":None},
  {"titel":"Das schlaue Buch 2000, Hefte 12–28/2000","jahr":"2000","isbn":None},
  {"titel":"Das neue schlaue Buch, Hefte 18–31/2001","jahr":"2001","isbn":None}
 ],
 "best_of_band":"nicht belegt",
 "verlag":"Egmont Ehapa (Beilage zur Micky Maus)",
 "cover_farben":"nicht belegt",
 "bindung":"Karten/Seiten im Sammelordner",
 "format":"nicht belegt",
 "illustrationsstil":"nicht belegt",
 "kiosk_vertrieb":"ja, als Heftbeilage",
 "passung":dict(k3_pass, gesamt=gesamt(k3_pass)),
 "coverseite_link":"https://www.kleinanzeigen.de/s-micky-maus-schlaue-buch-sammelordner/k0",
 "gebraucht_suchlinks":such("Micky Maus schlaue Buch Survival"),
 "quellen":[
  {"titel":"Wikipedia: Micky Maus (Zeitschrift), Sammelkarten","url":"https://de.wikipedia.org/wiki/Micky_Maus_(Zeitschrift)#Sammelkarten"}
 ],
 "sicherheit":"Serien laut Wikipedia (Vorrunde). Stil nicht belegt."
}

k4_pass={"vektormenschen":30,"viele_themen":20,"best_of_band":10,"notfall_survival_tricks":90,"farbige_cover":50,"weich_nicht_hardcover":80,"format_laenglich_oder_quadratisch":60,"kiosk_bahnhof":40,"zeitraum_1995_2010":70}
k4={
 "rang":3,
 "reihe":"SAS Survival Guide (John „Lofty“ Wiseman), Kleinformat-Reihe „Collins Gem“",
 "warum":"Klassisches kleines, weiches Überlebensbuch, oft in Bahnhofs- und Flughafenbuchhandlungen; die Gem-Reihe hat viele Themen.",
 "was_nicht_passt":"Englisch, eine deutsche Ausgabe des Kleinformats ist nicht belegt. Nur ein Thema (Wildnis), keine glatten Piktogramm-Figuren belegt, kein Sammelband.",
 "baende":[
  {"titel":"SAS Survival Guide (Collins Gem)","jahr":"2004 (Ausgabe)","isbn":"978-0-00-718330-2"},
  {"titel":"SAS Survival Guide 2. Auflage (Collins Gem)","jahr":"nicht belegt","isbn":"978-0-00-813378-8"}
 ],
 "best_of_band":"nein",
 "verlag":"HarperCollins (Collins Gem)",
 "cover_farben":"nicht belegt",
 "bindung":"Taschenbuch, Kleinformat",
 "format":"Taschenformat",
 "illustrationsstil":"nicht belegt",
 "kiosk_vertrieb":"nicht belegt",
 "passung":dict(k4_pass, gesamt=gesamt(k4_pass)),
 "coverseite_link":"https://www.williamcollinsbooks.co.uk/products/sas-survival-guide-how-to-survive-in-the-wild-on-land-or-sea-collins-gem-john-lofty-wiseman-9780008133788/",
 "gebraucht_suchlinks":such("SAS Survival Guide Collins Gem"),
 "quellen":[
  {"titel":"imusic: SAS Survival Guide 2004, Collins Gem","url":"https://imusic.uk/books/9780007183302/john-lofty-wiseman-2004-sas-survival-guide-how-to-survive-anywhere-on-land-or-at-sea-collins-gem-taschenbuch"},
  {"titel":"William Collins: SAS Survival Guide (Collins Gem)","url":"https://www.williamcollinsbooks.co.uk/products/sas-survival-guide-how-to-survive-in-the-wild-on-land-or-sea-collins-gem-john-lofty-wiseman-9780008133788/"}
 ],
 "sicherheit":"Nur als Gegenprobe aufgenommen, schwache Passung."
}

out={
 "stand":"2026-11-29",
 "runde":2,
 "neue_merkmale":["glatte, symbolische Vektormenschen (keine Comicfiguren)","viele Bände zu verschiedenen Themen","vermutlich ein Best-of-Sammelband","Notfälle, Überleben, Tricks (MacGyver-artig)","sehr farbige Cover, z. B. Orange","weich wie ein Magazin, aber dicker","länglich oder quadratisch","Kiosk oder Bahnhofsbuchhandel"],
 "ergebnis_kurz":"Neuer klarer Favorit ist die Worst-Case-Reihe. Auf Deutsch erschien sie als „Survival-Buch“-Reihe bei Ullstein (Grundband 2000, Reisen 2001, Weihnachten 2008 bei List), auf Englisch mit vielen Themenbänden und dem Sammelband „The Complete …“ (2007). Ihre glatten Strichfiguren passen am besten. Nicht belegt sind die Farben der deutschen Cover und der Verkauf am Kiosk. Der englische Sammelband ist gebunden.",
 "frage_an_xander":"Stand vorne „Survival-Buch“ oder „Worst-Case“, und war ein Warnschild mit einer kleinen Figur darauf? Wenn ja, ist es fast sicher diese Reihe. Waren die Bücher auf Englisch, war es die Originalreihe aus den USA mit dem Sammelband „The Complete Worst-Case Scenario Survival Handbook“.",
 "kandidaten":[k1,k3,k4,k2],
 "ausgeschlossen":[
  {"reihe":"Schlaue Tips und Tricks mit Tick, Trick & Track (Schneider-Buch)","grund":"Xander: „nichts mit Tick, Trick und Track“ – Disney-Enten statt glatter Figuren."}
 ],
 "ohne_treffer_gesucht":["Kiosk-Bookazines zu Survival/Tricks 1995–2010","deutsche MacGyver-Trickbuch-Reihe","deutsche Ausgabe des „Boys' Book of Survival“","Kiosk-Sonderheft-Reihe mit Haushalts-Tricks und Best-of"],
 "rang_hinweis":"Reihenfolge nach Gesamtpassung (Mittel der Merkmale).",
 "grenzen":"Seitenabruf war im Netz der Sitzung gesperrt (Deutsche Digitale Bibliothek, LovelyBooks, bookbot), deshalb stützt sich alles auf Suchergebnisse. Keine Cover selbst gesehen. ISBN-Prüfziffern per Rechnung geprüft."
}
p=sys.argv[1]
json.dump(out,open(p,'w'),ensure_ascii=False,indent=1)
print('geschrieben',p)
