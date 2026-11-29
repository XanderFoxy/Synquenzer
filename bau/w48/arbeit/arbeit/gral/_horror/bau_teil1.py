# Baustein 1: Helfer + Horror-Kategorien 1-6 (Klassiker, Übernatürlich, Psycho, Neuere, Slasher, Zombies)
from urllib.parse import quote, quote_plus

PREIS_STAND = 'ca., Stand Nov 2026, geschätzt (nicht einzeln geprüft)'
FSK_W = 'laut Wikipedia-Infobox, Abruf Nov 2026 – vor dem Kauf prüfen'


def wiki(t):
    return 'https://de.wikipedia.org/wiki/' + quote(t.replace(' ', '_'), safe='()_,–-')


def links(such, amazon, wiki_de=None, lbx=None, extra=()):
    l = [{'shop': 'Amazon.de (Suche, ohne Affiliate)', 'url': 'https://www.amazon.de/s?k=' + quote_plus(amazon)},
         {'shop': 'JustWatch DE (wo streamen, leihen, kaufen)', 'url': 'https://www.justwatch.com/de/Suche?q=' + quote(such)}]
    if lbx:
        l.append({'shop': 'Letterboxd (Bewertungen)', 'url': 'https://letterboxd.com/search/films/' + quote(lbx) + '/'})
    if wiki_de:
        l.append({'shop': 'Wikipedia (Infos)', 'url': wiki(wiki_de)})
    l += list(extra)
    return l


def P(produkt, hersteller, jahr, laenge, preis, preis_hinweis, warum, kann, gegen, beleg, inhalt, wo, lk, fsk, schwoeren=None):
    d = {'produkt': produkt, 'hersteller': hersteller, 'jahr': jahr, 'laenge': laenge, 'preis_ca_eur': preis,
         'preis_hinweis': preis_hinweis + ' – ' + PREIS_STAND, 'warum': warum,
         'einzigartig': {'was_nur_er_kann': kann, 'gegenueber': gegen, 'beleg': beleg},
         'horrorfrei': False, 'inhalt_hinweis': inhalt, 'wo_sehen_de': wo, 'links': lk, 'fsk': fsk}
    if schwoeren:
        d['worauf_die_leute_schwoeren'] = schwoeren
    return d


def A(titel, jahr, regie, fsk, wofuer, preis, such=None, amazon=None):
    such = such or titel
    fsk_t = (f'FSK {fsk} (laut Wikipedia)' if fsk and fsk[0].isdigit() else (fsk or 'FSK nicht geprüft'))
    d = {'produkt': f'{titel} ({jahr})', 'hersteller': regie, 'jahr': jahr, 'fsk': fsk_t,
         'wofuer': f'{wofuer} – {fsk_t}', 'preis_ca_eur': preis,
         'links': [{'shop': 'JustWatch DE (wo streamen, leihen, kaufen)', 'url': 'https://www.justwatch.com/de/Suche?q=' + quote(such)},
                   {'shop': 'Amazon.de (Suche, ohne Affiliate)', 'url': 'https://www.amazon.de/s?k=' + quote_plus(amazon or (such + ' ' + jahr))}]}
    return d


def Q(titel, url, art='nachschlagewerk'):
    return {'titel': titel, 'url': url, 'art': art}


QW = lambda t: Q('Wikipedia: ' + t, wiki(t))
DATENLAGE = ('FSK, Länge und Regie laut deutscher Wikipedia (Infobox, Abruf Nov 2026); Preise geschätzt; '
             'Streaming wechselt ständig – JustWatch-Link zeigt den aktuellen Stand.')
NETFLIX = 'Netflix (Eigenproduktion, im Abo ohne Aufpreis – aus Wissen, Stand Nov 2026).'
JW = 'Digital leihen/kaufen, Blu-ray; zeitweise im Abo – JustWatch prüfen.'

K = []

# 1 Klassiker -------------------------------------------------------------
K.append({
    'id': 'horror-klassiker', 'name': 'Horror: Klassiker',
    'warum_wichtig': 'Fast jeder moderne Horrorfilm zitiert diese Werke. Wer sie kennt, erkennt die Kniffe, die bis heute wirken: '
                     'Andeuten statt Ausstellen, Ton statt Monster, Geduld statt Dauerschock.',
    'gral': P('Der Exorzist (The Exorcist)', 'Regie: William Friedkin (Warner Bros.)', '1973',
              '122 Min. (Director’s Cut 132 Min.)', 10, 'Blu-ray/4K ca. 10–25 €, digital leihen ca. 4 €',
              'Ein zwölfjähriges Mädchen verändert sich auf beängstigende Weise, Ärzte und Psychiater sind ratlos, am Ende bleibt nur '
              'der Exorzismus. Friedkin dreht das wie einen nüchternen Ärztefilm – gerade deshalb wirkt der Schrecken so echt. '
              'Erster Horrorfilm mit einer Oscar-Nominierung als bester Film; insgesamt zehn Nominierungen und zwei Oscars '
              '(Drehbuch nach Vorlage, Ton). Steht seit Jahrzehnten weit oben in Listen der unheimlichsten Filme.',
              'Die lange, klinische erste Hälfte mit Untersuchungen und Hirnscans: Der Film nimmt sich Zeit, bis man selbst nicht mehr '
              'an eine harmlose Erklärung glaubt – dazu ein Tondesign, das bis heute unter die Haut geht.',
              'Die meisten Besessenheitsfilme danach (Conjuring-Reihe, Der letzte Exorzismus) setzen auf schnelle Schreckmomente; '
              'Der Exorzist baut fast zwei Stunden lang Unbehagen auf.',
              'Oscar-Nominierungen und -Gewinne: Wikipedia (46. Oscarverleihung); FSK und Länge laut Wikipedia-Infobox.',
              'Drastische Besessenheitsszenen mit einem Kind, religiöse Schockbilder, Selbstverletzung, sehr realistische medizinische Eingriffe.',
              'Digital leihen/kaufen; als Warner-Titel zeitweise im Abo (z. B. HBO Max, seit Jan. 2026 in DE) – JustWatch prüfen (aus Wissen).',
              links('Der Exorzist', 'Der Exorzist 1973 Blu-ray', 'Der Exorzist', 'The Exorcist'),
              '16 (auch Director’s Cut; ' + FSK_W + ')',
              'Sinngemäß: „Wirkt nach 50 Jahren immer noch, weil er sich Zeit lässt“ – Einsteiger sehen ihn besser nicht allein. (sinngemäß aus Wissen)'),
    'preis_leistung': P('Nosferatu – Eine Symphonie des Grauens', 'Regie: Friedrich Wilhelm Murnau (Prana-Film, Deutschland)', '1922',
                        '94 Min. (laut Wikipedia; je nach Fassung und Bildrate verschieden)', 0,
                        '0 € – die Originalfassung gilt als gemeinfrei und liegt kostenlos z. B. im Internet Archive; restaurierte Blu-ray ca. 15 €',
                        'Der Urvater des Vampirfilms – und ein deutscher Film. Murnau verfilmte Bram Stokers „Dracula“ ohne Erlaubnis, benannte '
                        'alles um und verlor den Prozess gegen Stokers Witwe; die Kopien sollten vernichtet werden, zum Glück überlebten einige. '
                        'Max Schreck als Graf Orlok mit Rattenzähnen und Krallenfingern ist bis heute eine der unheimlichsten Gestalten des Kinos. '
                        'Kostet nichts und dauert nur gut anderthalb Stunden.',
                        'Echte Drehorte statt Studiokulissen und der Schatten an der Treppe – eine der meistzitierten Einstellungen der Filmgeschichte.',
                        'Spätere Dracula-Filme machen den Vampir verführerisch; Murnaus Orlok ist eine Seuche auf zwei Beinen. Robert Eggers’ '
                        'Neuverfilmung von 2024 greift genau das wieder auf.',
                        'Wikipedia (Nosferatu – Eine Symphonie des Grauens); gemeinfrei, weil Regisseur (gest. 1931) und Drehbuchautor Henrik Galeen '
                        '(gest. 1949) länger als 70 Jahre tot sind (aus Wissen). Restaurierte Fassungen mit neuer Musik sind eigens geschützt.',
                        'Stummfilm ohne Blut; eher unheimlich als schockierend – guter, sanfter Einstieg ins Genre.',
                        'Kostenlos und legal als gemeinfreier Film (z. B. Internet Archive, Wikimedia Commons); restaurierte Fassung als Blu-ray '
                        'oder zeitweise in Mediatheken – aus Wissen.',
                        links('Nosferatu Eine Symphonie des Grauens', 'Nosferatu 1922 Murnau Blu-ray', 'Nosferatu – Eine Symphonie des Grauens', None,
                              [{'shop': 'Internet Archive (kostenlos, gemeinfrei – Suche)', 'url': 'https://archive.org/search?query=Nosferatu+1922'},
                               {'shop': 'Wikimedia Commons (gemeinfreie Filmdateien – Suche)',
                                'url': 'https://commons.wikimedia.org/w/index.php?search=Nosferatu+1922&title=Special:MediaSearch&type=video'}]),
                        '12 (' + FSK_W + ')'),
    'geheimtipp': P('Schloß des Schreckens (The Innocents)', 'Regie: Jack Clayton (20th Century Fox, Großbritannien)', '1961', '100 Min.', 15,
                    'Blu-ray/DVD ca. 10–20 €, Angebot wechselt',
                    'Eine Gouvernante kommt in ein abgelegenes englisches Landhaus und glaubt, dass die beiden Kinder von den Geistern früherer '
                    'Angestellter beherrscht werden – oder bildet sie sich alles ein? Nach Henry James’ Novelle „Die Drehung der Schraube“, '
                    'Drehbuch u. a. von Truman Capote, in edlem Schwarz-Weiß gefilmt, mit Erscheinungen bei hellem Tageslicht. Unter '
                    'Filmkennern hoch geschätzt (u. a. in Martin Scorseses Liste der unheimlichsten Filme, aus Wissen), sonst kaum bekannt.',
                    'Bleibt bis zum Schluss doppeldeutig – Spuk oder Wahn – und lässt das Grauen am helllichten Tag geschehen.',
                    'Spätere Geisterhaus-Filme erklären ihre Geister; dieser vertraut darauf, dass das Ungesagte schlimmer ist. Die Netflix-Serie '
                    '„Spuk in Bly Manor“ (2020) erzählt dieselbe Vorlage neu.',
                    'Wikipedia (Schloß des Schreckens); FSK und Länge laut Infobox.',
                    'Kein Blut; unterschwellig verstörend, Kinder in Gefahr.',
                    JW, links('Schloß des Schreckens', 'Schloss des Schreckens 1961 The Innocents', 'Schloß des Schreckens', 'The Innocents'),
                    '16 (' + FSK_W + ')'),
    'alternativen': [
        A('Psycho', '1960', 'Regie: Alfred Hitchcock', '12', 'der Duschmord, der das Kino veränderte – Spannung pur, kaum Blut', 7),
        A('Alien – Das unheimliche Wesen aus einer fremden Welt', '1979', 'Regie: Ridley Scott', '16',
          'Science-Fiction-Horror: ein Raumschiff, ein Wesen, keine Fluchtmöglichkeit', 8, 'Alien 1979'),
        A('Rosemaries Baby', '1968', 'Regie: Roman Polański', '16', 'Schwangerschaft als Albtraum in einem New Yorker Mietshaus', 8),
        A('Der weiße Hai', '1975', 'Regie: Steven Spielberg', '16', 'Tierhorror und Urvater des Sommer-Blockbusters – der Hai bleibt lange unsichtbar', 8),
        A('Bis das Blut gefriert (The Haunting)', '1963', 'Regie: Robert Wise', '16', 'Geisterhaus ohne sichtbaren Geist – nur Geräusche und Türen', 10,
          'Bis das Blut gefriert'),
        A('Carrie – Des Satans jüngste Tochter', '1976', 'Regie: Brian De Palma', '16', 'Stephen Kings erstes Buch als Film: Mobbing und Rache beim Abschlussball', 8,
          'Carrie 1976'),
        A('Frankenstein', '1931', 'Regie: James Whale', '16', 'Boris Karloff als Monster – der Universal-Klassiker, kurz (71 Min.)', 8, 'Frankenstein 1931'),
        A('Das Cabinet des Dr. Caligari', '1920', 'Regie: Robert Wiene', '6', 'deutscher Stummfilm-Expressionismus mit schiefen, gemalten Kulissen', 10),
    ],
    'worauf_achten': [
        'Fassung prüfen: Viele Klassiker gibt es gekürzt, verlängert oder restauriert (Exorzist: Kinofassung oder Director’s Cut).',
        'Alte Filme brauchen Geduld – das Tempo ist langsamer, die Wirkung kommt über Stimmung.',
        'Stummfilme mit guter Musikfassung wählen; die Musik entscheidet, wie unheimlich sie wirken.',
    ],
    'vermeiden': [
        'Billige DVD-Ausgaben gemeinfreier Klassiker mit schlechtem Bild – dann lieber die kostenlose Archivfassung oder eine Restaurierung.',
        'Spätere Neuverfilmungen als Ersatz für das Original (z. B. Psycho 1998, The Haunting 1999) – sie gelten als deutlich schwächer (aus Wissen).',
    ],
    'quellen': [QW('Horrorfilm'), QW('Der Exorzist'), QW('Nosferatu – Eine Symphonie des Grauens'), QW('Schloß des Schreckens'),
                Q('Wikipedia (en): 46th Academy Awards', 'https://en.wikipedia.org/wiki/46th_Academy_Awards')],
    'sicherheit': 'teilweise', 'sicherheit_hinweis': DATENLAGE, 'neu_pruefen': '2027-06 (Streaming und Preise)',
})

# 2 Übernatürlich ---------------------------------------------------------
K.append({
    'id': 'horror-uebernatuerlich', 'name': 'Horror: Übernatürlich (Geister, Dämonen, Flüche)',
    'warum_wichtig': 'Die größte Horror-Sparte: Spukhäuser, Besessenheit, Flüche. Die Besten erzählen eigentlich von Trauer und Familie – '
                     'der Geist ist nur die Form, die der Schmerz annimmt.',
    'gral': P('Hereditary – Das Vermächtnis', 'Regie: Ari Aster (A24)', '2018', '128 Min.', 10, 'Blu-ray ca. 10–15 €, digital leihen ca. 4 €',
              'Nach dem Tod der Großmutter zerbricht eine Familie – erst an Trauer und Schuld, dann an etwas, das viel älter ist. Toni Collette '
              'spielt die Mutter mit großer Wucht. Ari Asters Debüt gilt als einer der verstörendsten Horrorfilme der letzten Jahrzehnte, '
              'gerade weil es zuerst ein Familiendrama ist.',
              'Ein Wendepunkt nach etwa einer halben Stunde, den kaum jemand kommen sieht, und Puppenhaus-Miniaturen, die die Familie wie '
              'Spielfiguren zeigen – die Hinweise liegen offen da, man sieht sie erst beim zweiten Mal.',
              'Conjuring & Co. arbeiten mit Schreckmomenten nach Rezept; Hereditary verzichtet weitgehend auf billige Jump-Scares und '
              'setzt auf Grauen, das nachwirkt.',
              'Wikipedia (Hereditary – Das Vermächtnis); FSK und Länge laut Infobox; Kritikerlob für Collette (aus Wissen).',
              'Sehr verstörend: Tod eines Kindes, Trauer, Selbstverletzung, drastische Bilder gegen Ende.',
              JW, links('Hereditary', 'Hereditary Das Vermächtnis Blu-ray', 'Hereditary – Das Vermächtnis', 'Hereditary'),
              '16 (' + FSK_W + ')',
              'Sinngemäß: „Hat mich tagelang nicht losgelassen“ – aber auch: nichts für einen lockeren Filmabend, eher Trauerdrama mit Horror. (sinngemäß aus Wissen)'),
    'preis_leistung': P('Conjuring – Die Heimsuchung', 'Regie: James Wan (New Line Cinema/Warner Bros.)', '2013', '112 Min.', 6,
                        'Blu-ray oft unter 10 €, digital leihen ca. 4 €',
                        'Die Dämonologen Ed und Lorraine Warren helfen 1971 einer Familie in einem Bauernhaus, in dem etwas umgeht. James Wan baut '
                        'Spannung wie ein Uhrmacher: ein Klatschspiel im Dunkeln, ein Schrank, eine Spieluhr. Der Film begründete eine ganze Reihe '
                        '(Annabelle, The Nun) und ist ein Lehrbuch für Spukhaus-Schrecken – günstig und überall zu haben. Der „wahre Fall“ '
                        'dahinter ist umstritten.',
                        'Altmodisches Handwerk: lange Kamerafahrten durch das Haus, man weiß immer, wo man ist – und erschrickt genau deshalb.',
                        'Die Fortsetzungen und Ableger werden schwächer; der erste Teil gilt als der beste der Reihe (aus Wissen).',
                        'Wikipedia (Conjuring – Die Heimsuchung); FSK und Länge laut Infobox.',
                        'Viele Schreckmomente, Besessenheit, Gewalt gegen Familienmitglieder.',
                        'Als Warner-Titel zeitweise im Abo (z. B. HBO Max), sonst digital leihen – JustWatch prüfen (aus Wissen).',
                        links('Conjuring Die Heimsuchung', 'Conjuring Die Heimsuchung Blu-ray', 'Conjuring – Die Heimsuchung', 'The Conjuring'),
                        '16 (' + FSK_W + ')'),
    'geheimtipp': P('Das Waisenhaus (El orfanato)', 'Regie: J. A. Bayona (Spanien, produziert von Guillermo del Toro)', '2007', '105 Min.', 7,
                    'Blu-ray/DVD ca. 6–10 €',
                    'Laura kehrt mit Mann und Adoptivsohn in das Waisenhaus zurück, in dem sie aufwuchs – dann verschwindet der Junge. Ein '
                    'Geisterfilm mit Herz: unheimlich, traurig und am Ende tief bewegend. In Spanien ein großer Erfolg mit mehreren '
                    'Goya-Preisen (aus Wissen), hierzulande fast vergessen. Mit FSK 12 einer der wenigen wirklich gruseligen Filme, die man '
                    'auch mit älteren Jugendlichen sehen kann.',
                    'Verbindet Spukgeschichte und Mutter-Trauerdrama so, dass das Ende rührt statt nur schockt.',
                    'Hollywood-Spukfilme setzen auf Dämonen und Schocks; Das Waisenhaus auf Atmosphäre und Gefühl – ähnlich wie The Others.',
                    'Wikipedia (Das Waisenhaus); FSK und Länge laut Infobox.',
                    'Wenig Blut, eine kurze drastische Unfallszene; Kinder in Gefahr, Verlust.',
                    JW, links('Das Waisenhaus', 'Das Waisenhaus 2007 Bayona', 'Das Waisenhaus', 'The Orphanage'),
                    '12 (' + FSK_W + ')'),
    'alternativen': [
        A('The Others', '2001', 'Regie: Alejandro Amenábar', '12', 'Nicole Kidman in einem abgedunkelten Landhaus – klassischer Grusel mit berühmter Wendung', 7),
        A('Ring – Das Original (Ringu)', '1998', 'Regie: Hideo Nakata', '16', 'das verfluchte Videoband – Auslöser der J-Horror-Welle', 8, 'Ring Das Original'),
        A('Poltergeist', '1982', 'Regie: Tobe Hooper (produziert von Steven Spielberg)', '16', 'Familien-Spuk mit Fernsehrauschen – Blockbuster-Grusel', 7, 'Poltergeist 1982'),
        A('It Follows', '2014', 'Regie: David Robert Mitchell', '12', 'ein Fluch, der langsam, aber unaufhaltsam auf einen zugeht', 7),
        A('Suspiria', '1977', 'Regie: Dario Argento', '16', 'Hexen an einer Freiburger Tanzschule – Farbrausch und laute Musik', 12, 'Suspiria 1977'),
        A('Insidious', '2010', 'Regie: James Wan', '16', 'ein Junge im Koma und ein Reich dahinter – sehr viele Schreckmomente', 6),
        A('Sinister', '2012', 'Regie: Scott Derrickson', '16', 'ein Krimiautor findet alte Super-8-Filme auf dem Dachboden', 6, 'Sinister 2012'),
        A('Talk to Me', '2022', 'Regie: Danny und Michael Philippou', '16', 'Jugendliche spielen mit einer einbalsamierten Hand Geisterbeschwörung', 10, 'Talk to Me 2022'),
        A('The Sixth Sense', '1999', 'Regie: M. Night Shyamalan', '16', '„Ich sehe tote Menschen“ – eher Gruseldrama, berühmte Auflösung', 6),
    ],
    'worauf_achten': [
        'Jump-Scare-Dichte: James-Wan-Filme (Conjuring, Insidious) erschrecken laut und oft, Hereditary oder The Others eher leise und nachhaltig.',
        'Fortsetzungen und Ableger fallen fast immer ab – mit dem ersten Teil anfangen.',
        'Bei asiatischem Horror lieber das Original als das US-Remake (Ring 1998 statt Ring 2002).',
    ],
    'vermeiden': [
        '„Nach wahren Begebenheiten“ als Qualitätsmerkmal – das ist fast immer Werbung.',
        'Billige Spukhaus-Fließbandware mit Dämonen-Logo im Titel; die Kritiken vorher kurz ansehen.',
    ],
    'quellen': [QW('Horrorfilm'), QW('Hereditary – Das Vermächtnis'), QW('Conjuring – Die Heimsuchung'), QW('Das Waisenhaus')],
    'sicherheit': 'teilweise', 'sicherheit_hinweis': DATENLAGE, 'neu_pruefen': '2027-06 (Streaming und Preise)',
})

# 3 Psycho-Horror ---------------------------------------------------------
K.append({
    'id': 'horror-psycho', 'name': 'Horror: Psycho-Horror',
    'warum_wichtig': 'Hier ist der Kopf das Spukhaus: Wahn, Angst und Schuld. Psycho-Horror wirkt oft länger nach als jedes Monster, '
                     'weil man das Gesehene nicht als „nur Fantasie“ abhaken kann.',
    'gral': P('Shining (The Shining)', 'Regie: Stanley Kubrick (Warner Bros.)', '1980',
              '119 Min. (EU-Fassung laut Wikipedia; längere US-Fassung ca. 144 Min., aus Wissen)', 10,
              'Blu-ray/4K ca. 10–25 €, digital leihen ca. 4 €',
              'Ein erfolgloser Schriftsteller übernimmt mit Frau und Sohn den Winterdienst in einem eingeschneiten Berghotel – und verliert '
              'langsam den Verstand. Kubrick macht aus Stephen Kings Roman eine kalte, präzise Albtraum-Maschine: symmetrische Bilder, '
              'endlose Flure, das Dreirad auf dem Teppich. King selbst mochte die Verfilmung nicht; Kritik und Publikum zählen sie trotzdem '
              'zu den größten Horrorfilmen.',
              'Steadicam-Fahrten (damals neu) hinter dem Dreirad durch die Hotelflure und ein Gebäude, dessen Grundriss nicht aufgeht – das '
              'Hotel wirkt falsch, ohne dass man sagen kann, warum.',
              'Typische Psychohorror-Filme erklären den Wahn; Shining lässt bewusst offen, was Geist und was Kopf ist.',
              'Wikipedia (Shining (1980)); FSK und EU-Länge laut Infobox; Kings Ablehnung der Verfilmung vielfach belegt (aus Wissen).',
              'Häusliche Gewalt, Alkoholismus, ein bedrohtes Kind, verstörende Bilder; mehr Spannung und Wahnsinn als Blut.',
              'Digital leihen/kaufen; als Warner-Titel zeitweise im Abo (z. B. HBO Max) – JustWatch prüfen (aus Wissen).',
              links('Shining', 'Shining Kubrick 4K Blu-ray', 'Shining (1980)', 'The Shining'),
              '16 (' + FSK_W + ')',
              'Sinngemäß: „Jedes Mal entdeckt man etwas Neues“ – und: die längere US-Fassung erklärt mehr, die EU-Fassung wirkt straffer. (sinngemäß aus Wissen)'),
    'preis_leistung': P('Das Schweigen der Lämmer', 'Regie: Jonathan Demme (Orion Pictures)', '1991', '118 Min.', 7,
                        'Blu-ray oft unter 10 €, digital leihen ca. 4 €',
                        'Die junge FBI-Anwärterin Clarice Starling bittet den inhaftierten Psychiater und Kannibalen Hannibal Lecter um Hilfe bei '
                        'der Jagd auf einen Serienmörder. Gilt als einziger Horrorfilm, der den Oscar als bester Film gewann – zusammen mit den '
                        'vier anderen Hauptpreisen (Regie, Hauptdarsteller, Hauptdarstellerin, Drehbuch). Anthony Hopkins ist nur rund eine '
                        'Viertelstunde zu sehen und prägt doch den ganzen Film. Als Blu-ray für wenig Geld zu haben.',
                        'Die Gespräche durch die Glasscheibe: Demme lässt die Figuren direkt in die Kamera sprechen, sodass man selbst angesehen wird.',
                        'Spätere Serienmörder-Filme (Hannibal, Roter Drache) setzen auf mehr Blut, erreichen aber nie diese Dichte.',
                        'Wikipedia (64. Oscarverleihung: fünf Hauptpreise); FSK und Länge laut Infobox; Bildschirmzeit Hopkins aus Wissen.',
                        'Serienmörder, Leichen, eine sehr brutale Ausbruchsszene; kein übernatürlicher Horror.',
                        JW, links('Das Schweigen der Lämmer', 'Das Schweigen der Lämmer Blu-ray', 'Das Schweigen der Lämmer (Film)', 'The Silence of the Lambs'),
                        '16 (' + FSK_W + ')'),
    'geheimtipp': P('Ekel (Repulsion)', 'Regie: Roman Polański (Großbritannien)', '1965', '104 Min.', 10, 'Blu-ray/DVD ca. 8–15 €',
                    'Eine junge Maniküristin (Catherine Deneuve) bleibt allein in der Londoner Wohnung ihrer Schwester – und gleitet in einen '
                    'Albtraum aus Angst, Ekel und Wahn. Polańskis erster englischsprachiger Film zeigt den Zusammenbruch fast nur aus ihrer Sicht: '
                    'Risse in den Wänden, Hände, die aus Mauern greifen. Auf der Berlinale 1965 ausgezeichnet (aus Wissen) und von Kritikern '
                    'oft als Vorläufer von Filmen wie Black Swan genannt, vielen Horrorfans aber unbekannt.',
                    'Eine Wohnung als Spiegel eines zerfallenden Kopfes – mit einfachsten Mitteln: Ton, verfaulendes Essen, sich verformende Räume.',
                    'Spätere Wahnfilme werden lauter und greller; Ekel bleibt still, schwarz-weiß und beklemmend eng.',
                    'Wikipedia (Ekel (1965)); FSK und Länge laut Infobox.',
                    'Sexualisierte Bedrohung und Gewalt, angedeuteter Missbrauch, zwei Tötungen.',
                    JW, links('Ekel Polanski', 'Ekel Repulsion Polanski Blu-ray', 'Ekel (1965)', 'Repulsion'),
                    '16 (' + FSK_W + ')'),
    'alternativen': [
        A('Der Babadook', '2014', 'Regie: Jennifer Kent', '16', 'eine erschöpfte Mutter, ein Kinderbuch, eine Gestalt – Trauer als Monster', 8),
        A('Black Swan', '2010', 'Regie: Darren Aronofsky', '16', 'eine Ballerina zerbricht am Perfektionismus – Oscar für Natalie Portman', 6),
        A('Sieben (Se7en)', '1995', 'Regie: David Fincher', '16', 'zwei Ermittler und ein Mörder, der die sieben Todsünden inszeniert', 7, 'Sieben 1995'),
        A('Wenn die Gondeln Trauer tragen', '1973', 'Regie: Nicolas Roeg', '16', 'ein trauerndes Paar in Venedig – Ahnung, Rot und ein Schockende', 12),
        A('Misery', '1990', 'Regie: Rob Reiner', '16', 'ein Schriftsteller in der Gewalt seines größten Fans – Oscar für Kathy Bates', 7, 'Misery 1990'),
        A('Saint Maud', '2019', 'Regie: Rose Glass', '16', 'eine fromme Pflegerin will die Seele ihrer Patientin retten', 10),
        A('Der Leuchtturm (The Lighthouse)', '2019', 'Regie: Robert Eggers', '16', 'zwei Leuchtturmwärter, Sturm, Alkohol und Wahnsinn in Schwarz-Weiß', 10,
          'Der Leuchtturm'),
    ],
    'worauf_achten': [
        'Psycho-Horror und Psychothriller gehen ineinander über – wer nur Spannung ohne Grauen sucht, findet sie unter „Thriller (ohne Horror)“.',
        'Viele dieser Filme handeln von Trauer, Sucht oder psychischer Krankheit – Inhaltshinweise lesen, wenn das Thema gerade nah ist.',
    ],
    'vermeiden': [
        'Filme, die psychische Krankheit nur als Schockeffekt benutzen (der „irre Mörder aus der Anstalt“) – sie wirken heute oft billig.',
    ],
    'quellen': [QW('Horrorfilm'), QW('Shining (1980)'), QW('Das Schweigen der Lämmer (Film)'), QW('Ekel (1965)'),
                Q('Wikipedia (en): Psychological horror', 'https://en.wikipedia.org/wiki/Psychological_horror'),
                Q('Wikipedia (en): 64th Academy Awards', 'https://en.wikipedia.org/wiki/64th_Academy_Awards')],
    'sicherheit': 'teilweise', 'sicherheit_hinweis': DATENLAGE, 'neu_pruefen': '2027-06 (Streaming und Preise)',
})

# 4 Neuere Meisterwerke ---------------------------------------------------
K.append({
    'id': 'horror-neuere-meisterwerke', 'name': 'Horror: Neuere Meisterwerke (seit 2010)',
    'warum_wichtig': 'Horror war selten so gut wie heute: Kleine Studios und neue Regisseure machen Filme, die Kritiker feiern und die '
                     'trotzdem Millionen ins Kino ziehen – bis hin zu Oscar-Rekorden.',
    'gral': P('Get Out', 'Regie: Jordan Peele (Blumhouse/Universal)', '2017', '104 Min.', 8, 'Blu-ray ca. 7–12 €, digital leihen ca. 4 €',
              'Ein junger Schwarzer Fotograf besucht zum ersten Mal die Familie seiner weißen Freundin – alle sind übertrieben freundlich, und '
              'etwas stimmt ganz und gar nicht. Jordan Peele verbindet Gesellschaftssatire, Spannung und echten Horror so geschickt, dass '
              'der Film für den Oscar als bester Film nominiert wurde und den Oscar für das beste Originaldrehbuch gewann. Mit kleinem '
              'Budget gedreht und weltweit ein großer Kassenerfolg (aus Wissen).',
              'Der „Sunken Place“: ein einziges Bild, das Ohnmacht und Rassismus als Albtraum greifbar macht – fast jede Szene bekommt '
              'beim zweiten Sehen eine zweite Bedeutung.',
              'Viele Horrorfilme nutzen Gesellschaftskritik als Dekoration; bei Get Out ist sie der Motor der Handlung.',
              'Wikipedia (90. Oscarverleihung: bestes Originaldrehbuch); FSK und Länge laut Infobox.',
              'Rassismus, Hypnose, Entführung; einige blutige Gewaltszenen im Finale.',
              'Digital leihen/kaufen; als Universal-Titel zeitweise im Abo – JustWatch prüfen.',
              links('Get Out', 'Get Out Jordan Peele Blu-ray', 'Get Out', 'Get Out'),
              '16 (' + FSK_W + ')'),
    'preis_leistung': P('A Quiet Place', 'Regie: John Krasinski (Paramount)', '2018', '90 Min.', 6, 'Blu-ray oft unter 10 €, digital leihen ca. 4 €',
                        'Eine Familie überlebt in einer Welt, in der blinde Kreaturen alles jagen, was ein Geräusch macht – also wird geflüstert, '
                        'gebärdet, barfuß gegangen. 90 Minuten fast ohne Dialog, bei denen man kaum zu atmen wagt. Kurz, spannend, auch für '
                        'Einsteiger geeignet und inzwischen sehr günstig.',
                        'Stille als Spannungsmittel: Die Familie spricht Gebärdensprache, gespielt u. a. von der gehörlosen Darstellerin Millicent Simmonds.',
                        'Kreaturfilme setzen sonst auf Lärm und Effekte; hier ist jedes Geräusch eine Gefahr – am besten mit guter Tonanlage oder Kopfhörern.',
                        'Wikipedia (A Quiet Place (Film)); FSK und Länge laut Infobox.',
                        'Monster-Schreckmomente, Tod eines Kindes am Anfang, eine Geburt in Lebensgefahr.',
                        'Digital leihen/kaufen; als Paramount-Titel zeitweise im Abo (z. B. Paramount+) – JustWatch prüfen (aus Wissen).',
                        links('A Quiet Place', 'A Quiet Place 2018 Blu-ray', 'A Quiet Place (Film)', 'A Quiet Place'),
                        '16 (' + FSK_W + ')'),
    'geheimtipp': P('His House', 'Regie: Remi Weekes (Netflix, Großbritannien)', '2020', '93 Min.', 0, '0 € im Netflix-Abo',
                    'Ein Flüchtlingspaar aus dem Südsudan bekommt in England ein heruntergekommenes Haus zugewiesen – und hat etwas aus der '
                    'Vergangenheit mitgebracht. Remi Weekes’ Debüt ist Spukhausfilm und Flüchtlingsdrama zugleich: Die Geister sind Schuld, '
                    'Trauer und die Angst, abgeschoben zu werden. Von Kritikern sehr gelobt, im großen Netflix-Katalog aber leicht zu übersehen.',
                    'Das Haus als Bild für das Ankommen in der Fremde: Wände, aus denen die Vergangenheit kriecht, und eine Behörde, die fast so '
                    'bedrohlich wirkt wie der Geist.',
                    'In klassischen Spukhausfilmen kauft eine Familie ein Haus und kann wegziehen; hier dürfen die Bewohner nicht einmal ausziehen.',
                    'Wikipedia (His House); Netflix-Eigenproduktion.',
                    'Ertrinken auf der Flucht, Tod eines Kindes, Fluchttrauma, viele Schreckmomente.',
                    NETFLIX, links('His House', 'His House 2020', 'His House', 'His House'),
                    'keine FSK-Angabe gefunden (Netflix-Eigenproduktion; Netflix nennt eine eigene Altersstufe)'),
    'alternativen': [
        A('Blood & Sinners (Sinners)', '2025', 'Regie: Ryan Coogler', '16',
          'Zwillingsbrüder, ein Musiklokal und Vampire im Mississippi-Delta 1932 – Rekord von 16 Oscar-Nominierungen, 4 Oscars', 15, 'Blood & Sinners'),
        A('Weapons – Die Stunde des Verschwindens', '2025', 'Regie: Zach Cregger', '16',
          '17 Kinder einer Schulklasse verschwinden in derselben Nacht – Oscar für Amy Madigan', 15, 'Weapons Die Stunde des Verschwindens'),
        A('Barbarian', '2022', 'Regie: Zach Cregger', '16', 'eine doppelt vermietete Ferienwohnung mit Keller – man sollte vorher nichts wissen', 10, 'Barbarian 2022'),
        A('Nosferatu – Der Untote', '2024', 'Regie: Robert Eggers', '16', 'prächtige Neuverfilmung des Murnau-Klassikers', 15),
        A('Longlegs', '2024', 'Regie: Oz Perkins', '16', 'FBI-Agentin jagt einen Serienmörder mit okkulten Botschaften – Nicolas Cage', 12),
        A('Nope', '2022', 'Regie: Jordan Peele', '12', 'Pferde-Ranch, Wolken, etwas am Himmel – Spektakel-Horror', 8),
        A('Bring Her Back', '2025', 'Regie: Danny und Michael Philippou', '18', 'zwei Geschwister bei einer Pflegemutter mit Geheimnis – sehr hart', 15),
        A('Smile – Siehst du es auch?', '2022', 'Regie: Parker Finn', '16', 'ein Fluch, der sich über ein Lächeln weitergibt', 8, 'Smile 2022'),
        A('Under the Shadow', '2016', 'Regie: Babak Anvari', 'keine FSK-Angabe gefunden',
          'Teheran 1988: Bombenalarm, eine Mutter, ihre Tochter und ein Dschinn', 10),
    ],
    'worauf_achten': [
        '„Elevated Horror“ (A24, Neon & Co.) ist oft langsamer und mehrdeutiger als Mainstream-Horror – wer Tempo will, nimmt eher A Quiet Place oder Smile.',
        'Bei neuen Filmen stehen die günstigen Preise erst ein bis zwei Jahre nach Kinostart an; bis dahin leihen statt kaufen.',
    ],
    'vermeiden': [
        'Trailer zu Barbarian, Weapons und Get Out – sie verraten zu viel.',
    ],
    'quellen': [QW('Get Out'), QW('A Quiet Place (Film)'), QW('His House'), QW('Blood & Sinners'),
                Q('Wikipedia (en): 90th Academy Awards', 'https://en.wikipedia.org/wiki/90th_Academy_Awards'),
                Q('Wikipedia (en): 98th Academy Awards (Sinners: 16 Nominierungen, 4 Oscars)', 'https://en.wikipedia.org/wiki/98th_Academy_Awards'),
                Q('Wikipedia (en): Weapons (2025 film)', 'https://en.wikipedia.org/wiki/Weapons_(2025_film)')],
    'sicherheit': 'teilweise', 'sicherheit_hinweis': DATENLAGE, 'neu_pruefen': '2027-03 (Horrorfilme des Jahres 2026 ergänzen)',
})

# 5 Slasher ---------------------------------------------------------------
K.append({
    'id': 'horror-slasher', 'name': 'Horror: Slasher',
    'warum_wichtig': 'Ein Täter, meist maskiert, eine Gruppe, die nacheinander verschwindet: Der Slasher ist die einfachste Horrorformel – '
                     'und gerade deshalb sieht man an ihm am deutlichsten, wer Spannung kann und wer nur Blut zeigt.',
    'gral': P('Halloween – Die Nacht des Grauens', 'Regie: John Carpenter (Compass International)', '1978',
              '91 Min. (deutsche Kinofassung laut Wikipedia)', 10, 'Blu-ray/4K ca. 10–20 €, digital leihen ca. 4 €',
              'Halloween in einer amerikanischen Kleinstadt: Michael Myers, seit seiner Kindheit in der Psychiatrie, bricht aus und kehrt '
              'nach Hause zurück. Mit sehr kleinem Budget gedreht, mit Carpenters eigener, simpler Klaviermelodie vertont – und Vorbild für '
              'jeden maskierten Killer danach. Erstaunlich wenig Blut: Die Angst entsteht durch Kamera, Musik und Geduld.',
              'Die Kamera als Täterblick – die Eröffnung in einer langen subjektiven Einstellung – und eine Melodie, die man nie wieder loswird.',
              'Die vielen Fortsetzungen und Nachahmer setzen auf Blut und hohe Opferzahlen; das Original auf Spannung.',
              'Wikipedia (Halloween – Die Nacht des Grauens); FSK und Länge laut Infobox.',
              'Messermorde, Verfolgung und Bedrohung von Jugendlichen; wenig Blut im Vergleich zu späteren Slashern.',
              JW, links('Halloween Die Nacht des Grauens', 'Halloween 1978 Carpenter Blu-ray', 'Halloween – Die Nacht des Grauens', 'Halloween 1978'),
              '16 (' + FSK_W + ')'),
    'preis_leistung': P('Scream – Schrei!', 'Regie: Wes Craven (Dimension Films)', '1996', '111 Min.', 6, 'Blu-ray oft unter 10 €, digital leihen ca. 4 €',
                        'Ein maskierter Anrufer terrorisiert eine Kleinstadt, und die Jugendlichen kennen alle Horrorfilm-Regeln – was ihnen trotzdem '
                        'wenig hilft. Wes Craven und Drehbuchautor Kevin Williamson retteten das Genre, indem sie es zugleich auf die Schippe und '
                        'ernst nahmen. Die Eröffnungsszene mit Drew Barrymore gilt als eine der besten des Genres. Günstig und der ideale Einstieg.',
                        'Horror, der seine eigenen Klischees kommentiert und trotzdem spannend bleibt – dazu ein echtes Krimirätsel: Wer steckt hinter der Maske?',
                        'Ernsthafte Slasher wiederholen die Regeln; Scream spielt mit ihnen, ohne zur reinen Parodie wie Scary Movie zu werden.',
                        'Wikipedia (Scream – Schrei!); FSK und Länge laut Infobox.',
                        'Blutige Messermorde, Telefonterror – aber auch viel Witz.',
                        JW, links('Scream Schrei', 'Scream 1996 Wes Craven Blu-ray', 'Scream – Schrei!', 'Scream 1996'),
                        '16 (' + FSK_W + ')'),
    'geheimtipp': P('Jessy – Die Treppe in den Tod (Black Christmas)', 'Regie: Bob Clark (Kanada)', '1974', '98 Min.', 12,
                    'Blu-ray/DVD ca. 10–15 €, Angebot wechselt',
                    'Weihnachtsferien in einem Studentinnenwohnheim: obszöne Anrufe, dann verschwinden die Bewohnerinnen eine nach der anderen. '
                    'Vier Jahre vor Halloween nahm dieser kanadische Film vieles vorweg, was später als Slasher-Regel galt – den Täterblick, '
                    'die Anrufe aus dem eigenen Haus. Regisseur Bob Clark drehte später die Weihnachtskomödie „A Christmas Story“. Unter dem '
                    'deutschen Titel kennt ihn kaum jemand.',
                    'Der Täter bleibt bis zum Schluss ohne Gesicht und Motiv – das macht ihn unheimlicher als jede Maske.',
                    'Spätere Slasher erklären ihre Mörder; die beiden Remakes (2006, 2019) gelten als deutlich schwächer (aus Wissen).',
                    'Wikipedia (Jessy – Die Treppe in den Tod); FSK und Länge laut Infobox.',
                    'Morde, obszöne Telefonanrufe; Schwangerschaftsabbruch als Thema.',
                    JW, links('Jessy Die Treppe in den Tod', 'Jessy Die Treppe in den Tod Black Christmas 1974', 'Jessy – Die Treppe in den Tod', 'Black Christmas 1974'),
                    '16 (' + FSK_W + ')'),
    'alternativen': [
        A('Blutgericht in Texas (The Texas Chain Saw Massacre)', '1974', 'Regie: Tobe Hooper', '18',
          'Leatherface und eine Familie von Kannibalen – roh wie eine Dokumentation', 12, 'Blutgericht in Texas'),
        A('Nightmare – Mörderische Träume', '1984', 'Regie: Wes Craven', '16', 'Freddy Krueger tötet im Traum – also bloß nicht einschlafen', 8,
          'Nightmare Mörderische Träume'),
        A('Freitag der 13.', '1980', 'Regie: Sean S. Cunningham', '18', 'Ferienlager, Jugendliche, ein Mörder – Startpunkt der langen Reihe', 8, 'Freitag der 13. 1980'),
        A('Candyman’s Fluch', '1992', 'Regie: Bernard Rose', '18', 'eine urbane Legende in Chicago – Musik von Philip Glass', 10, 'Candyman 1992'),
        A('X', '2022', 'Regie: Ti West', '16', 'eine Filmcrew im Texas der 1970er auf einer abgelegenen Farm', 10, 'X Ti West'),
        A('Pearl', '2022', 'Regie: Ti West', '18', 'Vorgeschichte zu X: eine junge Farmerin will zum Film', 10, 'Pearl Ti West'),
        A('Happy Deathday', '2017', 'Regie: Christopher Landon', '12', 'Und täglich grüßt das Murmeltier als Slasher – eher Spaß als Schrecken', 6),
        A('Final Destination', '2000', 'Regie: James Wong', '16', 'kein Mörder, sondern der Tod selbst holt sich die Überlebenden', 6),
    ],
    'worauf_achten': [
        'FSK 18 und „uncut“ heißen oft nur: mehr Blut, nicht mehr Spannung.',
        'Reihen nicht stur nach Nummer schauen – bei Halloween und Scream lohnen vor allem die ersten Teile.',
    ],
    'vermeiden': [
        'Indizierte oder beschlagnahmte Fassungen aus dem Ausland bestellen: Beschlagnahmte Filme dürfen in Deutschland nicht verbreitet werden (§ 131 StGB); auf FSK-Kennzeichen achten.',
        'Torture-Porn-Reihen (Saw-Fortsetzungen, Hostel) als Einstieg – sehr drastisch, wenig Spannung.',
    ],
    'quellen': [QW('Slasher-Film'), QW('Halloween – Die Nacht des Grauens'), QW('Scream – Schrei!'), QW('Jessy – Die Treppe in den Tod')],
    'sicherheit': 'teilweise', 'sicherheit_hinweis': DATENLAGE, 'neu_pruefen': '2027-06 (Streaming und Preise)',
})

# 6 Zombies ---------------------------------------------------------------
K.append({
    'id': 'horror-zombies', 'name': 'Horror: Zombies und Infizierte',
    'warum_wichtig': 'Zombiefilme erzählen vom Zusammenbruch der Ordnung – und davon, wie Menschen sich verhalten, wenn alle Regeln wegfallen. '
                     'Die besten sind deshalb eher Gesellschaftsdrama als Monsterfilm.',
    'gral': P('28 Days Later', 'Regie: Danny Boyle, Drehbuch: Alex Garland (Großbritannien)', '2002', '113 Min.', 8,
              'Blu-ray ca. 7–12 €, digital leihen ca. 4 €',
              'Ein Fahrradkurier erwacht im Krankenhaus – und London ist menschenleer. Ein „Wutvirus“ hat die Bevölkerung in rasende '
              'Infizierte verwandelt. Boyle drehte weitgehend mit einfachen Digitalkameras, was den Bildern eine rohe, fast dokumentarische '
              'Härte gibt. Der Film machte schnelle Infizierte statt schlurfender Toter populär und hat das Genre geprägt (aus Wissen). '
              '2025 folgte mit 28 Years Later die erfolgreichste Fortsetzung der Reihe.',
              'Die Bilder vom leeren London und die bittere Erkenntnis im letzten Drittel, dass Menschen gefährlicher sind als Infizierte.',
              'Romeros Zombies sind langsam und gesellschaftskritisch; 28 Days Later ist schnell, panisch und modern – Train to Busan und '
              'World War Z bauen darauf auf.',
              'Wikipedia (28 Days Later, 28 Years Later); FSK und Länge laut Infobox.',
              'Sehr brutal, Massenpanik, sexuelle Bedrohung im letzten Drittel.',
              JW, links('28 Days Later', '28 Days Later Blu-ray', '28 Days Later', '28 Days Later'),
              '18 (' + FSK_W + ')'),
    'preis_leistung': P('Die Nacht der lebenden Toten', 'Regie: George A. Romero (USA)', '1968', '96 Min.', 6, 'Blu-ray/DVD ca. 5–10 €',
                        'Sieben Menschen verbarrikadieren sich in einem Farmhaus, draußen kommen die Toten zurück. Mit winzigem Budget in '
                        'Schwarz-Weiß gedreht, erfand Romero damit den modernen Zombie – und besetzte die Hauptrolle 1968 mit dem Schwarzen '
                        'Schauspieler Duane Jones, was das bittere Ende noch politischer macht. In den USA ist der Film gemeinfrei, weil der '
                        'Copyright-Vermerk fehlte; ob das auch in Deutschland gilt, ist wegen eines deutsch-amerikanischen Urheberrechtsabkommens '
                        'von 1892 rechtlich nicht eindeutig – deshalb hier als sehr günstige Blu-ray statt Gratis-Link.',
                        'Die Regeln des Zombiefilms an einem Abend erfunden: Tote kehren zurück, ein Biss steckt an, nur ein Kopftreffer hilft – '
                        'und die größte Gefahr ist der Streit unter den Überlebenden.',
                        'Die Fortsetzungen Zombie – Dawn of the Dead (1978) und Day of the Dead (1985) sind größer und blutiger; das Original ist der Ursprung.',
                        'Wikipedia (Die Nacht der lebenden Toten); FSK und Länge laut Infobox; Gemeinfreiheit in den USA und Rechtslage in DE aus Wissen.',
                        'Schwarz-Weiß; Kannibalismus angedeutet, Tod eines Kindes, ein bitteres Ende.',
                        'Günstige Blu-ray/DVD, digital – JustWatch prüfen.',
                        links('Die Nacht der lebenden Toten', 'Die Nacht der lebenden Toten 1968 Blu-ray', 'Die Nacht der lebenden Toten', 'Night of the Living Dead'),
                        '16 (' + FSK_W + ')'),
    'geheimtipp': P('Rammbock', 'Regie: Marvin Kren, Drehbuch: Benjamin Hessler (Deutschland)', '2010', '63 Min.', 8, 'DVD/Blu-ray ca. 5–10 €',
                    'Ein Wiener will in Berlin seine Ex-Freundin zurückgewinnen – ausgerechnet an dem Tag, an dem ein Wutvirus ausbricht. Er sitzt '
                    'mit einem jungen Handwerkslehrling in einem Berliner Hinterhaus fest. Nur gut eine Stunde lang, deutsch, mit wenig Geld und '
                    'viel Einfallsreichtum gedreht: ein Zombiefilm über Einsamkeit und Nachbarschaft, den kaum jemand kennt.',
                    'Der Hinterhof als ganze Welt: Die Nachbarn verständigen sich über Fenster und Balkone – Zombiefilm als Berliner Kammerspiel.',
                    'Hollywood-Zombiefilme zeigen Großstadt-Chaos; Rammbock bleibt im Haus und wird dadurch persönlich.',
                    'Wikipedia (Rammbock (Film)); FSK und Länge laut Infobox.',
                    'Blutige Angriffe, aber kürzer und weniger drastisch als die großen Genrefilme.',
                    JW, links('Rammbock', 'Rammbock Marvin Kren', 'Rammbock (Film)', 'Rammbock'),
                    '16 (' + FSK_W + ')'),
    'alternativen': [
        A('Train to Busan', '2016', 'Regie: Yeon Sang-ho', '16', 'Zombies im Schnellzug nach Busan – Action, Tempo und viel Gefühl', 8),
        A('28 Years Later', '2025', 'Regie: Danny Boyle', '18', 'Fortsetzung: ein Junge und seine kranke Mutter auf einer Insel nach der Seuche', 15),
        A('Zombie – Dawn of the Dead', '1978', 'Regie: George A. Romero', '18',
          'Überlebende verschanzen sich im Einkaufszentrum – Konsumkritik; mehrere deutsche Schnittfassungen, auf FSK-18-Kennzeichen achten', 15,
          'Zombie Dawn of the Dead 1978'),
        A('The Girl with All the Gifts', '2016', 'Regie: Colm McCarthy', '16', 'ein infiziertes Mädchen, das denken kann – Zombiefilm mit Herz', 8),
        A('Dawn of the Dead', '2004', 'Regie: Zack Snyder', '18', 'temporeiches Remake mit sehr starker Eröffnung', 7, 'Dawn of the Dead 2004'),
        A('World War Z', '2013', 'Regie: Marc Forster', '16', 'Zombie-Blockbuster als weltweiter Seuchen-Thriller, wenig Blut', 6),
    ],
    'worauf_achten': [
        'Bei älteren Zombiefilmen gibt es in Deutschland oft mehrere Schnittfassungen – auf das FSK-Zeichen und die Laufzeit achten.',
        'Wer Tempo will: 28 Days Later oder Train to Busan; wer Gesellschaftskritik will: Romero.',
    ],
    'vermeiden': [
        'Billige Zombie-Fließbandfilme mit „of the Dead“ im Titel ohne bekannten Regisseur – fast immer enttäuschend.',
        'Importe beschlagnahmter Fassungen (§ 131 StGB) – die Verbreitung ist in Deutschland strafbar.',
    ],
    'quellen': [QW('Zombiefilm'), QW('28 Days Later'), QW('Die Nacht der lebenden Toten'), QW('Rammbock (Film)'),
                Q('Wikipedia (en): 28 Years Later', 'https://en.wikipedia.org/wiki/28_Years_Later')],
    'sicherheit': 'teilweise', 'sicherheit_hinweis': DATENLAGE, 'neu_pruefen': '2027-06 (Streaming und Preise)',
})
