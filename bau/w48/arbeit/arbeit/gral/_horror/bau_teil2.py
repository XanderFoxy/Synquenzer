# Baustein 2: Horror-Kategorien 7-11 + Datei schreiben (daten/filme-horror.json) + Hinweis in filme-doku.json anpassen
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bau_teil1 import K, P, A, Q, QW, links, FSK_W, DATENLAGE, NETFLIX, JW

DATEN = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'daten')

# 7 Found Footage ---------------------------------------------------------
K.append({
    'id': 'horror-found-footage', 'name': 'Horror: Found Footage',
    'warum_wichtig': 'Angeblich „gefundenes“ Videomaterial: Weil alles aus der Kamera der Figuren kommt, fühlt sich der Horror wie echt an. '
                     'Billig herzustellen – deshalb gibt es viel Schrott, aber auch einige der unheimlichsten Filme überhaupt.',
    'gral': P('REC ([REC])', 'Regie: Jaume Balagueró & Paco Plaza (Spanien)', '2007', '78 Min.', 8, 'Blu-ray/DVD ca. 6–12 €',
              'Eine Fernsehreporterin begleitet nachts die Feuerwehr in Barcelona zu einem Einsatz in einem Mietshaus – dann wird das Haus '
              'von außen abgeriegelt, und drinnen breitet sich etwas aus. Fast in Echtzeit und komplett aus der Fernsehkamera erzählt, nur '
              '78 Minuten und ohne Leerlauf. Bekam ein US-Remake (Quarantine, 2008) und gilt bei Fans als Maßstab des Genres (aus Wissen).',
              'Echtzeit-Gefühl in einem abgeschlossenen Treppenhaus: Die Kamera ist zugleich Lichtquelle, Zeuge und einziger Halt – bis zur '
              'berühmten Nachtsicht-Schlussszene.',
              'Blair Witch zeigt fast nichts, Paranormal Activity wartet lange; REC ist von Anfang an Panik.',
              'Wikipedia (REC (Film)); FSK und Länge laut Infobox.',
              'Sehr intensiv, wackelige Handkamera, blutige Angriffe, verstörendes Finale.',
              JW, links('REC', 'REC 2007 Balaguero Plaza Blu-ray', 'REC (Film)', 'REC 2007'),
              '18 (' + FSK_W + ')'),
    'preis_leistung': P('Blair Witch Project', 'Regie: Daniel Myrick & Eduardo Sánchez (Haxan Films)', '1999', '78 Min. (laut Wikipedia)', 5,
                        'Blu-ray/DVD oft unter 8 €, digital leihen ca. 3–4 €',
                        'Drei Filmstudenten ziehen in die Wälder von Maryland, um eine Doku über eine Hexenlegende zu drehen – zurück bleibt nur '
                        'ihr Filmmaterial. Mit sehr kleinem Budget gedreht und mit einer frühen Internet-Kampagne vermarktet, die viele glauben '
                        'ließ, alles sei echt; gemessen am Budget einer der erfolgreichsten Filme überhaupt (aus Wissen). Zeigt fast nichts – und '
                        'genau das macht ihn unheimlich. Mit FSK 12 und kleinem Preis der Einstieg ins Genre.',
                        'Die Darsteller improvisierten weitgehend und wurden vom Team nachts mit Geräuschen verunsichert (aus Wissen) – die Angst '
                        'wirkt deshalb echt.',
                        'Spätere Found-Footage-Filme zeigen ihre Monster; Blair Witch überlässt alles der Fantasie. Wem Wackelbilder übel '
                        'machen, der sollte vorsichtig sein.',
                        'Wikipedia (Blair Witch Project); FSK und Länge laut Infobox.',
                        'Kein Blut; Wackelkamera (kann übel machen), Panik, Streit, offenes Ende.',
                        JW, links('Blair Witch Project', 'Blair Witch Project 1999', 'Blair Witch Project', 'The Blair Witch Project'),
                        '12 (' + FSK_W + ')'),
    'geheimtipp': P('Lake Mungo', 'Regie: Joel Anderson (Australien)', '2008', 'ca. 90 Min. (aus Wissen)', 15,
                    'Import-Blu-ray/DVD (englisch) ca. 10–20 € oder digital, Angebot wechselt',
                    'Eine australische Familie verliert ihre 16-jährige Tochter bei einem Badeunfall – danach tauchen auf Fotos und Videos seltsame '
                    'Dinge auf. Erzählt als ruhige Fernsehdokumentation mit Interviews und Archivbildern, ganz ohne Schockeffekte. Unter '
                    'Genrefans gilt er als einer der unheimlichsten Filme überhaupt, außerhalb der Szene ist er fast unbekannt (aus Wissen).',
                    'Ein Trauer-Dokudrama, das sich langsam als Geistergeschichte entpuppt – das Grauen steckt in wenigen Bildern, die man nicht vergisst.',
                    'Fast alle Found-Footage-Filme sind laut und hektisch; Lake Mungo ist leise und traurig.',
                    'Aus Wissen (Kritiken, Fan-Ranglisten); eine deutsche Veröffentlichung oder FSK-Prüfung wurde nicht gefunden.',
                    'Tod einer Jugendlichen, Trauer; keine Gewalt, aber einige sehr verstörende Momente.',
                    'In Deutschland nicht regulär erschienen (soweit gefunden) – englische Import-Ausgabe oder digital; JustWatch prüfen.',
                    links('Lake Mungo', 'Lake Mungo 2008 Blu-ray', None, 'Lake Mungo'),
                    'keine deutsche Freigabe gefunden (Import)'),
    'alternativen': [
        A('Paranormal Activity', '2007', 'Regie: Oren Peli', '16', 'Überwachungskamera im Schlafzimmer – mit winzigem Budget ein Welterfolg', 6),
        A('Cloverfield', '2008', 'Regie: Matt Reeves', '12', 'Monsterangriff auf New York, gefilmt mit der Kamera einer Abschiedsparty', 6),
        A('Unknown User (Unfriended)', '2014', 'Regie: Levan Gabriadze', '16', 'spielt komplett auf einem Laptop-Bildschirm während eines Videochats', 6, 'Unknown User'),
        A('Host', '2020', 'Regie: Rob Savage', 'keine FSK-Angabe gefunden', 'eine Online-Séance im Lockdown, knapp eine Stunde lang', 5, 'Host 2020'),
        A('Creep', '2014', 'Regie: Patrick Brice', 'keine FSK-Angabe gefunden', 'ein Videograf nimmt einen seltsamen Auftrag an – zwei Personen, viel Unbehagen', 5, 'Creep 2014'),
        A('Marble Hornets', '2009–2014', 'Macher: Troy Wagner & Joseph DeLage (Webserie)', 'keine FSK (Webserie)',
          'kostenlos vom Macher-Kanal auf YouTube; Ursprung der Slender-Man-Welle', 0, 'Marble Hornets', 'Marble Hornets'),
        A('Noroi – The Curse', '2005', 'Regie: Kōji Shiraishi (Japan)', 'keine FSK-Angabe gefunden', 'ein Paranormal-Reporter folgt einem Fluch – Kult unter Kennern', 15, 'Noroi The Curse'),
        A('Ghostwatch', '1992', 'BBC-Fernsehfilm (Regie: Lesley Manning)', 'keine FSK-Angabe gefunden',
          'als Live-Sendung getarnter Spukbericht, der in Großbritannien Panik auslöste (aus Wissen)', 15),
    ],
    'worauf_achten': [
        'Wackelkamera kann Übelkeit auslösen – auf kleinem Bildschirm oder mit Abstand schauen.',
        'Kurz ist hier gut: Die besten Found-Footage-Filme dauern 60–90 Minuten.',
    ],
    'vermeiden': [
        'Die vielen Fortsetzungen von Paranormal Activity und Blair Witch – das Prinzip nutzt sich schnell ab.',
    ],
    'quellen': [QW('Found Footage'), QW('Mockumentary'), QW('REC (Film)'), QW('Blair Witch Project'),
                Q('Wikipedia (en): Found footage film', 'https://en.wikipedia.org/wiki/Found_footage_film')],
    'sicherheit': 'teilweise', 'sicherheit_hinweis': DATENLAGE, 'neu_pruefen': '2027-06 (Streaming und Preise; deutsche Ausgabe von Lake Mungo)',
})

# 8 Horror-Komödie --------------------------------------------------------
K.append({
    'id': 'horror-komoedie', 'name': 'Horror: Horror-Komödie',
    'warum_wichtig': 'Lachen und Gruseln liegen nah beieinander: Gute Horror-Komödien sind beides zugleich – und der beste Weg, '
                     'Menschen ans Genre heranzuführen, die sich sonst nicht trauen.',
    'gral': P('Shaun of the Dead', 'Regie: Edgar Wright (Working Title, Großbritannien)', '2004', '95 Min.', 7, 'Blu-ray ca. 6–10 €, digital leihen ca. 4 €',
              'Shaun, Elektromarkt-Verkäufer ohne Plan, bemerkt die Zombie-Apokalypse erst, als sie schon im Garten steht. Sein Plan: Mama '
              'holen, Freundin zurückgewinnen, im Stammpub abwarten. Edgar Wright und Simon Pegg treffen genau die Mitte: wirklich witzig, '
              'wirklich spannend und am Ende sogar traurig. Erster Teil der „Cornetto-Trilogie“ (mit Hot Fuzz und The World’s End).',
              'Jede Pointe wird vorbereitet und später wieder aufgegriffen – der Alltag vor und nach den Zombies sieht fast gleich aus.',
              'Parodien wie Scary Movie machen sich über Horror lustig; Shaun of the Dead liebt das Genre (eine Verbeugung vor Romero) und '
              'nimmt seine Figuren ernst.',
              'Wikipedia (Shaun of the Dead); FSK und Länge laut Infobox.',
              'Zombies, blutige Bisse und eine sehr drastische Szene gegen Ende; viel Humor.',
              JW, links('Shaun of the Dead', 'Shaun of the Dead Blu-ray', 'Shaun of the Dead', 'Shaun of the Dead'),
              '16 (' + FSK_W + ')'),
    'preis_leistung': P('5 Zimmer Küche Sarg (What We Do in the Shadows)', 'Regie: Jemaine Clement & Taika Waititi (Neuseeland)', '2014', '86 Min.', 6,
                        'DVD/Blu-ray ca. 5–10 €',
                        'Vier Vampire teilen sich in Wellington eine WG und streiten über den Abwasch – ein Filmteam begleitet sie. Die '
                        'Mockumentary ist mehr Komödie als Horror, hat aber genug Blut und Vampirregeln für Genrefans. Daraus wurde die '
                        'gleichnamige US-Serie (aus Wissen). Mit FSK 12, kurz und günstig ideal für gemischte Runden.',
                        'Uralte Monster mit Alltagsproblemen: Wie kommt man in einen Club, wenn man erst hereingebeten werden muss?',
                        'Vampir-Komödien sind oft albern; hier ist der Witz trocken und wirkt improvisiert.',
                        'Wikipedia (5 Zimmer Küche Sarg); FSK und Länge laut Infobox.',
                        'Etwas Blut, harmlose Schreckmomente; sehr witzig.',
                        JW, links('5 Zimmer Küche Sarg', '5 Zimmer Küche Sarg', '5 Zimmer Küche Sarg', 'What We Do in the Shadows'),
                        '12 (' + FSK_W + ')'),
    'geheimtipp': P('Tucker and Dale vs Evil', 'Regie: Eli Craig (Kanada/USA)', '2010', '89 Min.', 7, 'Blu-ray/DVD ca. 5–10 €',
                    'Zwei gutmütige Hinterwäldler wollen in ihrer neuen Waldhütte Urlaub machen – eine Gruppe Studenten hält sie für Axtmörder, '
                    'und dann geht alles schief. Eine Umkehrung des Hinterwäldler-Horrors, bei der die vermeintlichen Monster die Nettesten '
                    'sind. Bei Fans sehr beliebt, im Mainstream kaum bekannt.',
                    'Eine einzige Idee – ein großes Missverständnis – trägt den ganzen Film, und jeder Unfall wird absurder als der letzte.',
                    'The Cabin in the Woods spielt mit den Regeln des ganzen Genres; Tucker and Dale nimmt sich ein einziges Klischee vor und dreht es um.',
                    'Wikipedia (Tucker and Dale vs Evil); FSK und Länge laut Infobox.',
                    'Viele blutige Unfälle im Slapstick-Stil.',
                    JW, links('Tucker and Dale vs Evil', 'Tucker and Dale vs Evil', 'Tucker and Dale vs Evil', 'Tucker and Dale vs Evil'),
                    '16 (' + FSK_W + ')'),
    'alternativen': [
        A('Tanz der Teufel II', '1987', 'Regie: Sam Raimi', '16', 'eine Hütte, ein Buch, eine Kettensäge – Splatter-Slapstick', 10, 'Tanz der Teufel 2'),
        A('American Werewolf', '1981', 'Regie: John Landis', '16', 'Werwolf in London – die Verwandlung brachte Rick Baker den ersten Oscar für Maske', 8,
          'American Werewolf 1981'),
        A('The Cabin in the Woods', '2012', 'Regie: Drew Goddard', '16', 'fünf Freunde, eine Hütte – und ein Plan dahinter; am besten ohne Vorwissen', 6),
        A('Zombieland', '2009', 'Regie: Ruben Fleischer', '16', 'Roadmovie durch das Zombie-Amerika mit Überlebensregeln', 6),
        A('Ready or Not – Auf die Plätze, fertig, tot', '2019', 'Regie: Matt Bettinelli-Olpin & Tyler Gillett', '16',
          'Hochzeitsnacht mit tödlichem Versteckspiel der reichen Schwiegerfamilie', 7, 'Ready or Not 2019'),
        A('Gremlins – Kleine Monster', '1984', 'Regie: Joe Dante', '16', 'süße Mogwais, drei Regeln – Weihnachts-Chaos', 6, 'Gremlins'),
        A('One Cut of the Dead', '2017', 'Regie: Shin’ichirō Ueda (Japan)', '16',
          'mit sehr wenig Geld gedreht; nach dem ersten Drittel wird alles anders – unbedingt durchhalten', 10),
    ],
    'worauf_achten': [
        'Der Witz-Anteil schwankt stark: 5 Zimmer Küche Sarg ist fast reine Komödie, Tanz der Teufel II sehr blutig.',
        'Für gemischte Runden auf FSK 12 achten (5 Zimmer Küche Sarg, Happy Deathday).',
    ],
    'vermeiden': [
        'Reine Parodien (Scary-Movie-Reihe) als Horror-Komödie – meist weder witzig noch gruselig.',
        'Braindead (1992): Die ungekürzte Fassung ist laut Wikipedia in Deutschland nach § 131 StGB beschlagnahmt – Verbreitung ist strafbar, daher hier keine Empfehlung.',
    ],
    'quellen': [QW('Horrorkomödie'), QW('Shaun of the Dead'), QW('5 Zimmer Küche Sarg'), QW('Tucker and Dale vs Evil'), QW('Braindead')],
    'sicherheit': 'teilweise', 'sicherheit_hinweis': DATENLAGE, 'neu_pruefen': '2027-06 (Streaming und Preise)',
})

# 9 Folk-Horror -----------------------------------------------------------
K.append({
    'id': 'horror-folk', 'name': 'Horror: Folk-Horror',
    'warum_wichtig': 'Abgelegene Dörfer, alte Bräuche, eine Gemeinschaft, die etwas weiß, was der Fremde nicht weiß. Folk-Horror spielt oft '
                     'bei Tageslicht – und ist gerade deshalb so unheimlich.',
    'gral': P('The Wicker Man', 'Regie: Robin Hardy (British Lion, Großbritannien)', '1973',
              '84 Min. (Kinofassung; Director’s Cut 99, Final Cut 92 Min. – laut Wikipedia)', 12, 'Blu-ray ca. 10–20 €, je nach Fassung',
              'Ein streng christlicher Polizist reist auf eine abgelegene schottische Insel, um ein verschwundenes Mädchen zu suchen – und trifft '
              'auf eine fröhliche, heidnische Gemeinschaft mit ganz eigenen Plänen. Christopher Lee als Lord Summerisle, Volkslieder statt '
              'Schockmusik und ein Ende, das in die Filmgeschichte einging. Gilt zusammen mit Der Hexenjäger und The Blood on Satan’s Claw '
              'als Grundstein des britischen Folk-Horrors.',
              'Horror bei Sonnenschein und mit Gesang – die Bedrohung kommt nicht aus dem Dunkel, sondern aus einer Gemeinschaft, die sich '
              'völlig im Recht fühlt.',
              'Midsommar (2019) greift das Muster auf; das Remake von 2006 gilt als unfreiwillig komisch (aus Wissen) – unbedingt das Original nehmen.',
              'Wikipedia (The Wicker Man (1973), Folk-Horror); FSK und Fassungen laut Infobox.',
              'Wenig Blut, Nacktheit, religiöser Fanatismus, ein verstörendes Ende.',
              JW, links('The Wicker Man 1973', 'The Wicker Man 1973 Blu-ray', 'The Wicker Man (1973)', 'The Wicker Man 1973'),
              '16 (' + FSK_W + ')'),
    'preis_leistung': P('The Witch', 'Regie: Robert Eggers (A24)', '2015', '92 Min.', 7, 'Blu-ray ca. 6–10 €, digital leihen ca. 4 €',
                        'Neuengland um 1630: Eine puritanische Siedlerfamilie wird aus der Gemeinde verbannt und lebt am Waldrand – dann '
                        'verschwindet das Baby. Robert Eggers’ Debüt (und der Durchbruch von Anya Taylor-Joy) spricht in altertümlichem Englisch, '
                        'ist mit natürlichem Licht gefilmt und wirkt wie ein Albtraum aus der Zeit; am besten im Original mit Untertiteln. '
                        'Beim Sundance-Festival 2015 für die Regie ausgezeichnet (aus Wissen), inzwischen günstig.',
                        'Akribisch nachgestellte Kolonialzeit – Kleidung, Sprache, Glaube –, bis man selbst glaubt, dass im Wald eine Hexe lebt.',
                        'Moderne Hexenfilme setzen auf Effekte; The Witch auf Glaube, Hunger und Familienzerfall.',
                        'Wikipedia (The Witch (Film)); FSK und Länge laut Infobox.',
                        'Tod eines Babys (angedeutet), religiöser Wahn, wenige, aber drastische Bilder.',
                        JW, links('The Witch', 'The Witch Robert Eggers Blu-ray', 'The Witch (Film)', 'The Witch 2015'),
                        '16 (' + FSK_W + ')'),
    'geheimtipp': P('Hagazussa – Der Hexenfluch', 'Regie: Lukas Feigelfeld (Deutschland/Österreich)', '2017', '102 Min.', 10, 'Blu-ray/DVD ca. 8–15 €',
                    'Eine Ziegenhirtin lebt im 15. Jahrhundert mit ihrer kleinen Tochter allein in den Alpen; die Dorfbewohner halten sie für eine '
                    'Hexe. Fast ohne Dialog, mit gewaltigen Bergbildern und dröhnender Musik: deutschsprachiger Folk-Horror, der mehr Albtraum '
                    'als Erzählung ist. Lukas Feigelfelds Spielfilmdebüt lief international auf Festivals und ist hierzulande kaum bekannt.',
                    'Horror als Bild- und Klangrausch in der Alpenlandschaft – eher Kunstfilm als Gruselfilm.',
                    'The Witch erzählt eine klare Geschichte; Hagazussa lässt sich treiben und verlangt Geduld.',
                    'Wikipedia (Hagazussa – Der Hexenfluch; en: Fantastic Fest 2017, Kinostart DE Mai 2018); FSK und Länge laut Infobox.',
                    'Sehr langsam; einzelne sehr verstörende Gewaltszenen – Inhaltshinweise vorher lesen.',
                    JW, links('Hagazussa', 'Hagazussa Der Hexenfluch', 'Hagazussa – Der Hexenfluch', 'Hagazussa'),
                    '16 (' + FSK_W + ')'),
    'alternativen': [
        A('Midsommar', '2019', 'Regie: Ari Aster', '16', 'ein Mittsommerfest in Schweden bei Dauersonne – Trennungsdrama als Albtraum (Kinofassung 148, Director’s Cut 171 Min.)', 10),
        A('Der Hexenjäger (Witchfinder General)', '1968', 'Regie: Michael Reeves', '16', 'Hexenverfolgung im englischen Bürgerkrieg, Vincent Price', 12, 'Der Hexenjäger 1968'),
        A('The Blood on Satan’s Claw', '1971', 'Regie: Piers Haggard', 'keine FSK-Angabe gefunden', 'Dorfjugend verfällt einem Kult – Teil der britischen „Dreifaltigkeit“', 15,
          'The Blood on Satans Claw'),
        A('Kill List', '2011', 'Regie: Ben Wheatley', '18', 'zwei Auftragskiller geraten an einen Kult – sehr hart', 8),
        A('Apostle', '2018', 'Regie: Gareth Evans (Netflix)', 'keine FSK-Angabe gefunden', 'Insel-Sekte im Jahr 1905 – Netflix-Eigenproduktion, im Abo', 0),
        A('Lamb', '2021', 'Regie: Valdimar Jóhannsson (Island)', '16', 'ein Schäferpaar zieht ein seltsames Lamm auf – leise und seltsam', 10, 'Lamb 2021'),
        A('Des Teufels Bad', '2024', 'Regie: Veronika Franz & Severin Fiala (Österreich)', '16',
          'Oberösterreich 1750: eine junge Ehefrau zerbricht an Schwermut und Glauben – auf der Berlinale ausgezeichnet (aus Wissen)', 15),
    ],
    'worauf_achten': [
        'Folk-Horror ist meist langsam und stimmungsvoll – kein Film für schnelle Schocks.',
        'Fassungen von The Wicker Man unterscheiden sich deutlich; der Final Cut gilt als guter Mittelweg (aus Wissen).',
    ],
    'vermeiden': [
        'The Wicker Man (2006) mit Nicolas Cage statt des Originals.',
    ],
    'quellen': [QW('Folk-Horror'), QW('The Wicker Man (1973)'), QW('The Witch (Film)'), QW('Hagazussa – Der Hexenfluch'),
                Q('Wikipedia (en): Folk horror', 'https://en.wikipedia.org/wiki/Folk_horror'),
                Q('Wikipedia (en): Hagazussa', 'https://en.wikipedia.org/wiki/Hagazussa')],
    'sicherheit': 'teilweise', 'sicherheit_hinweis': DATENLAGE, 'neu_pruefen': '2027-06 (Streaming und Preise)',
})

# 10 Body-Horror ----------------------------------------------------------
K.append({
    'id': 'horror-body', 'name': 'Horror: Body-Horror',
    'warum_wichtig': 'Der eigene Körper als Schauplatz des Grauens: Verwandlung, Verfall, Fremdes im Inneren. Body-Horror erzählt so von '
                     'Krankheit, Alter und Identität – und braucht starke Nerven.',
    'gral': P('Das Ding aus einer anderen Welt (The Thing)', 'Regie: John Carpenter (Universal)', '1982', '109 Min.', 10,
              'Blu-ray/4K ca. 10–25 €, digital leihen ca. 4 €',
              'Eine Forschungsstation in der Antarktis: Ein außerirdisches Wesen kann jeden Menschen und jedes Tier perfekt nachahmen – und '
              'niemand weiß mehr, wer noch er selbst ist. Rob Bottins handgemachte Verwandlungseffekte gelten bis heute als unerreicht, '
              'Ennio Morricone schrieb die Musik. Beim Kinostart ein Misserfolg, heute einer der meistbewunderten Horrorfilme (aus Wissen).',
              'Handgemachte Effekte, die auch nach über 40 Jahren schockieren, und ein Misstrauen, das sich auf den Zuschauer überträgt – die '
              'Bluttest-Szene ist eine der spannendsten des Genres.',
              'Das Prequel von 2011 ersetzte viele handgemachte Effekte durch Computerbilder und gilt als deutlich schwächer (aus Wissen).',
              'Wikipedia (Das Ding aus einer anderen Welt (1982)); FSK und Länge laut Infobox.',
              'Extrem drastische Verwandlungen (auch von Hunden, als Effekt), Paranoia, Feuer.',
              JW, links('Das Ding aus einer anderen Welt 1982', 'Das Ding aus einer anderen Welt 1982 Blu-ray', 'Das Ding aus einer anderen Welt (1982)', 'The Thing 1982'),
              '16 (' + FSK_W + ')'),
    'preis_leistung': P('Die Fliege (The Fly)', 'Regie: David Cronenberg (Brooksfilms/20th Century Fox)', '1986', '96 Min.', 8, 'Blu-ray ca. 6–12 €',
                        'Ein Wissenschaftler (Jeff Goldblum) testet seine Teleportationsmaschine an sich selbst – ohne zu bemerken, dass eine Fliege '
                        'mit in der Kapsel war. Was folgt, ist eine langsame, tragische Verwandlung und zugleich eine Liebesgeschichte. Oscar für '
                        'das beste Make-up; für viele Cronenbergs bester Film. Inzwischen günstig.',
                        'Body-Horror mit Herz: Der Verfall des Körpers steht für Krankheit und Altern, und man leidet mit der Figur mit.',
                        'Viele Monsterfilme zeigen Verwandlung als Spektakel; Die Fliege erzählt sie als Drama in Etappen.',
                        'Wikipedia (Die Fliege (1986); 59. Oscarverleihung: bestes Make-up); FSK und Länge laut Infobox.',
                        'Sehr eklige Verwandlungsbilder, Gewalt, eine Albtraum-Geburtsszene.',
                        JW, links('Die Fliege 1986', 'Die Fliege 1986 Cronenberg Blu-ray', 'Die Fliege (1986)', 'The Fly 1986'),
                        '18 (' + FSK_W + ')'),
    'geheimtipp': P('Raw (Grave)', 'Regie: Julia Ducournau (Frankreich/Belgien)', '2016', '99 Min.', 8, 'Blu-ray/DVD ca. 6–12 €',
                    'Justine, streng vegetarisch erzogen, beginnt ihr Studium an einer Tierarzthochschule – nach einem Aufnahmeritual mit rohem '
                    'Fleisch entdeckt sie einen Hunger, der ihr Angst macht. Erwachsenwerden als Körper-Albtraum, zugleich schwarzhumorig und '
                    'zärtlich. Das Debüt von Julia Ducournau, die danach mit Titane die Goldene Palme in Cannes gewann.',
                    'Verwandelt das Gefühl, im eigenen Körper fremd zu sein, in echten Horror – ohne Monster, nur mit einer Studentin und ihrer Schwester.',
                    'Titane ist radikaler und schwerer zugänglich; Raw ist der bessere Einstieg in Ducournaus Kino.',
                    'Wikipedia (Raw (2016); en: 2021 Cannes Film Festival – Goldene Palme für Titane); FSK und Länge laut Infobox.',
                    'Kannibalismus, Selbstverletzung, Aufnahmerituale; einige sehr eklige Szenen.',
                    JW, links('Raw 2016', 'Raw Grave Ducournau', 'Raw (2016)', 'Raw 2016'),
                    '16 (' + FSK_W + ')'),
    'alternativen': [
        A('The Substance', '2024', 'Regie: Coralie Fargeat', '16',
          'ein Mittel, das eine jüngere Version von einem selbst erschafft – Drehbuchpreis Cannes 2024, Oscar für Make-up und Frisuren', 12),
        A('Videodrome', '1983', 'Regie: David Cronenberg', '16', 'ein Fernsehsender, der den Körper verändert – Medien-Albtraum', 12),
        A('Titane', '2021', 'Regie: Julia Ducournau', '16', 'Goldene Palme 2021 – radikal, verstörend, nichts für Einsteiger', 10),
        A('Tetsuo: The Iron Man', '1989', 'Regie: Shin’ya Tsukamoto (Japan)', '16', 'ein Mann verwandelt sich in Metall – 67 Minuten Schwarz-Weiß-Rausch', 12, 'Tetsuo The Iron Man'),
        A('Possessor', '2020', 'Regie: Brandon Cronenberg', '18', 'eine Agentin übernimmt fremde Körper für Auftragsmorde – sehr hart', 10, 'Possessor 2020'),
        A('Hellraiser – Das Tor zur Hölle', '1987', 'Regie: Clive Barker', '16', 'ein Rätselwürfel öffnet das Tor zu den Zenobiten', 8, 'Hellraiser 1987'),
        A('Crimes of the Future', '2022', 'Regie: David Cronenberg', '16', 'Performance-Künstler lassen sich neue Organe entfernen – Alterswerk', 10, 'Crimes of the Future 2022'),
    ],
    'worauf_achten': [
        'Body-Horror ist die drastischste Sparte – Ekelgrenze ehrlich einschätzen, lieber mit Die Fliege oder The Thing anfangen.',
        'Handgemachte Effekte (1980er) wirken oft stärker als Computerbilder – bei Remakes und Prequels vorher Kritiken lesen.',
    ],
    'vermeiden': [
        'Torture-Porn (Hostel, The Human Centipede) mit Body-Horror verwechseln – dort geht es um Quälerei, nicht um Verwandlung.',
    ],
    'quellen': [QW('Body-Horror'), QW('Das Ding aus einer anderen Welt (1982)'), QW('Die Fliege (1986)'), QW('Raw (2016)'),
                Q('Wikipedia (en): 59th Academy Awards', 'https://en.wikipedia.org/wiki/59th_Academy_Awards'),
                Q('Wikipedia (en): 97th Academy Awards', 'https://en.wikipedia.org/wiki/97th_Academy_Awards'),
                Q('Wikipedia (en): 2021 Cannes Film Festival', 'https://en.wikipedia.org/wiki/2021_Cannes_Film_Festival')],
    'sicherheit': 'teilweise', 'sicherheit_hinweis': DATENLAGE, 'neu_pruefen': '2027-06 (Streaming und Preise)',
})

# 11 Serien ---------------------------------------------------------------
K.append({
    'id': 'horror-serien', 'name': 'Horror: Serien',
    'warum_wichtig': 'Serien haben Zeit, die ein Film nicht hat: Figuren, die man liebt, bevor ihnen etwas zustößt. Die besten Horrorserien '
                     'sind deshalb zuerst Familien- oder Gesellschaftsdramen.',
    'gral': P('Spuk in Hill House (The Haunting of Hill House)', 'Schöpfer: Mike Flanagan (Netflix)', '2018', '1 Staffel, 10 Folgen (je 43–71 Min.)', 0,
              '0 € im Netflix-Abo',
              'Die Geschwister Crain wuchsen in einem Spukhaus auf; Jahre später holt sie ein Familienunglück zurück. Mike Flanagan erzählt frei '
              'nach Shirley Jacksons Roman ein Familiendrama auf zwei Zeitebenen, in dem jede Folge einer Figur gehört – und in dessen '
              'Bildhintergründen Geister versteckt sind, die man oft erst beim zweiten Sehen entdeckt. Netflix-Eigenproduktion, also im Abo '
              'ohne Aufpreis; abgeschlossen.',
              'Folge 6 („Two Storms“) besteht aus wenigen, minutenlangen Plansequenzen, die zwischen Gegenwart und Vergangenheit wechseln – '
              'Fernsehen auf Kinoniveau (aus Wissen).',
              'Viele Horrorserien strecken eine Idee über Staffeln; Hill House ist abgeschlossen und erzählt eine ganze Familiengeschichte.',
              'Wikipedia (Spuk in Hill House); Netflix-Eigenproduktion.',
              'Suizid, Sucht, Tod von Familienmitgliedern, viele Schreckmomente.',
              NETFLIX, links('Spuk in Hill House', 'Spuk in Hill House', 'Spuk in Hill House'),
              'keine FSK-Angabe gefunden (Netflix-Eigenproduktion; Netflix-Altersstufe beachten)'),
    'preis_leistung': P('Midnight Mass', 'Schöpfer: Mike Flanagan (Netflix)', '2021', '1 Staffel, 7 Folgen (je 60–70 Min.)', 0, '0 € im Netflix-Abo',
                        'Auf eine verarmte Fischerinsel kommt ein charismatischer junger Priester – und plötzlich geschehen Wunder. Sieben Folgen '
                        'über Glaube, Schuld, Sucht und Vergebung, die sich langsam in Horror verwandeln. Mehr Drama als Grusel, mit langen '
                        'Monologen, die man mögen muss. Im Netflix-Abo ohne Aufpreis und an einem Wochenende geschaut.',
                        'Eine Horrorserie, die religiösen Glauben ernst nimmt, statt ihn nur als Kulisse zu benutzen.',
                        'Hill House ist gruseliger; Midnight Mass ruhiger und nachdenklicher.',
                        'Wikipedia (Midnight Mass); Netflix-Eigenproduktion.',
                        'Blut, religiöser Fanatismus, Alkoholismus, ein Unfalltod in Rückblenden.',
                        NETFLIX, links('Midnight Mass', 'Midnight Mass Serie', 'Midnight Mass'),
                        'keine FSK-Angabe gefunden (Netflix-Eigenproduktion; Netflix-Altersstufe beachten)'),
    'geheimtipp': P('Kingdom', 'Drehbuch: Kim Eun-hee, Regie Staffel 1: Kim Seong-hun (Netflix, Südkorea)', '2019–2020',
                    '2 Staffeln, 12 Folgen (je 36–57 Min.) + Spielfilm-Special „Ashin of the North“', 0, '0 € im Netflix-Abo',
                    'Korea zur Joseon-Zeit: Der Kronprinz kommt einer Verschwörung auf die Spur, während sich eine Seuche ausbreitet, die Tote '
                    'wieder aufstehen lässt. Hofintrige, Hunger und Zombie-Horror in prächtigen historischen Kostümen. Eine der ersten großen '
                    'koreanischen Netflix-Serien, lange vor Squid Game (aus Wissen) – bis heute ein Geheimtipp.',
                    'Zombies als Bild für ein Volk, das von seinen Herrschern ausgehungert wird – dazu Schwertkämpfe und Palastpolitik wie in einem Historienepos.',
                    'The Walking Dead streckt die Idee über elf Staffeln; Kingdom erzählt dicht in zwölf Folgen.',
                    'Wikipedia (Kingdom (südkoreanische Fernsehserie)); Netflix-Eigenproduktion.',
                    'Sehr blutig, Massensterben, Hunger.',
                    NETFLIX, links('Kingdom', 'Kingdom Netflix Serie', 'Kingdom (südkoreanische Fernsehserie)'),
                    'keine FSK-Angabe gefunden (Netflix-Eigenproduktion; Netflix-Altersstufe beachten)'),
    'alternativen': [
        A('Hannibal', '2013–2015', 'Schöpfer: Bryan Fuller', 'nicht geprüft', '3 Staffeln: Hannibal Lecter als Kochkunst-Albtraum – sehr stilvoll, sehr blutig', 30, 'Hannibal Serie'),
        A('The Terror', 'ab 2018', 'AMC (Staffel 1 nach Dan Simmons)', 'nicht geprüft', 'Staffel 1: die verschollene Franklin-Expedition im arktischen Eis – jede Staffel eigenständig', 25, 'The Terror Serie'),
        A('Twin Peaks', '1990–1991, 2017', 'Schöpfer: David Lynch & Mark Frost', 'nicht geprüft', 'Mordfall in einer Kleinstadt, der ins Unheimliche kippt – Kult', 40, 'Twin Peaks'),
        A('Stranger Things', '2016–2025', 'Schöpfer: Matt und Ross Duffer (Netflix)', 'nicht geprüft', '80er-Jahre-Abenteuer mit Monstern – Horror für Einsteiger, 5 Staffeln, im Netflix-Abo', 0),
        A('The Walking Dead', '2010–2022', 'AMC, nach dem Comic von Robert Kirkman', 'nicht geprüft', '11 Staffeln Zombie-Apokalypse – die frühen Staffeln gelten als die stärksten (aus Wissen)', 40),
        A('Penny Dreadful', '2014–2016', 'Schöpfer: John Logan', 'nicht geprüft', 'Frankenstein, Dorian Gray und Vampire im viktorianischen London, 3 Staffeln', 25),
        A('Der Untergang des Hauses Usher', '2023', 'Schöpfer: Mike Flanagan (Netflix)', 'nicht geprüft', 'Edgar Allan Poe als Pharma-Familiendrama, 8 Folgen, im Netflix-Abo', 0),
        A('Marianne', '2019', 'Schöpfer: Samuel Bodin (Netflix, Frankreich)', 'nicht geprüft', 'eine Horrorautorin und ihre Romanfigur – sehr gruselig, nach 1 Staffel abgesetzt', 0, 'Marianne Netflix'),
        A('Evil', '2019–2024', 'Schöpfer: Robert & Michelle King', 'nicht geprüft', 'eine Psychologin, ein Priester und ein Techniker prüfen Besessenheitsfälle – mit Humor', 30, 'Evil Serie'),
    ],
    'worauf_achten': [
        'Abgeschlossen oder offen? Hill House, Midnight Mass und Usher sind in sich abgeschlossen; Marianne wurde ohne Auflösung abgesetzt.',
        'Netflix-Eigenproduktionen bleiben in der Regel im Netflix-Abo; andere Serien wandern zwischen Anbietern – JustWatch prüfen.',
    ],
    'vermeiden': [
        'American Horror Story am Stück als Einstieg – die Staffeln schwanken stark in der Qualität (aus Wissen).',
    ],
    'quellen': [QW('Spuk in Hill House'), QW('Midnight Mass'), QW('Kingdom (südkoreanische Fernsehserie)'), QW('Horrorfilm')],
    'sicherheit': 'teilweise', 'sicherheit_hinweis': DATENLAGE, 'neu_pruefen': '2027-06 (Streaming und Preise)',
})

# Marble Hornets: Webserie, kostenlos auf YouTube statt Amazon-Suche
for _k in K:
    for _a in _k.get('alternativen', []):
        if _a['produkt'].startswith('Marble Hornets'):
            _a['links'] = [{'shop': 'YouTube (kostenlos vom Macher-Kanal – Suche)', 'url': 'https://www.youtube.com/results?search_query=Marble+Hornets+Entry+1'},
                           {'shop': 'Wikipedia (Infos)', 'url': 'https://de.wikipedia.org/wiki/Marble_Hornets'}]

HORROR = {
    'bereich': 'Filme, Serien und Dokus',
    'stand': 'Nov 2026',
    'erstellt': '2026-11-29',
    'hinweise': [
        'Horror ist ein normales Genre in diesem Bereich: Gleicher Bereichsname wie filme-doku.json, deshalb erscheinen die Horror-Kategorien '
        '(„Horror: …“) dort mit. Alle Einträge hier haben horrorfrei: false.',
        'Auswahl nach Kritiker-Konsens und Genre-Ranglisten (aus Wissen) und nach dem, was Filmfans immer wieder empfehlen. Oscar- und '
        'Festivalangaben laut Wikipedia; Preise: ca., Stand Nov 2026, geschätzt, nicht einzeln geprüft.',
        'FSK, Länge und Regie stammen aus der Infobox der deutschen Wikipedia (Abruf Nov 2026) und sind vor dem Kauf zu prüfen. Wo „keine '
        'Angabe gefunden“ steht, gibt es dort keine FSK-Prüfung (oft Netflix-Eigenproduktionen oder Importe).',
        'Keine Empfehlung für Fassungen, die in Deutschland beschlagnahmt sind (§ 131 StGB); bei älteren Titeln auf das FSK-Kennzeichen achten.',
        'Streaming wechselt ständig; sicher sind nur Netflix-Eigenproduktionen im Netflix-Abo. Für alles andere führt der JustWatch-Link zum aktuellen Stand.',
        'Links: Amazon.de- und JustWatch-Suche ohne Affiliate, Letterboxd- und Wikipedia-Seiten. Keine Bilder – Filmplakate und Standbilder sind urheberrechtlich geschützt.',
    ],
    'kategorien': K,
}

if __name__ == '__main__':
    ziel = os.path.join(DATEN, 'filme-horror.json')
    with open(ziel, 'w', encoding='utf-8') as fh:
        json.dump(HORROR, fh, ensure_ascii=False, indent=1)
        fh.write('\n')
    print('geschrieben', ziel, len(K), 'Kategorien')
