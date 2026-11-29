#!/usr/bin/env python3
"""Baut daten-roh/noten-gemeinfrei.json (Recherche: gemeinfreie Weihnachtslieder, freie Notenquellen, eigene Klavierdateien).
Belege je Quelle: 'Commons-API' = Datei und Lizenz ueber die Wikipedia-API gelesen;
'Wikipedia-Verweis' = Link steht im Wikipedia-Artikel (Vorlage/Beleg), Seite selbst nicht abrufbar (Netz gesperrt);
'Websuche' = URL in Suchergebnissen gefunden; 'Wikipedia-Artikel' = Artikel abgerufen.
"""
import json, os, sys, urllib.parse

hier = os.path.dirname(os.path.abspath(__file__))
meta = json.load(open(os.path.join(hier, '..', 'roh-wiki', '_commons_meta.json'), encoding='utf-8'))
app = sys.argv[1]  # .../arbeit/weihnachten-app

def q(s):
    return urllib.parse.quote(s.replace(' ', '_'), safe="/:(),'!_-.~%*")

def imslp(id_, titel, beleg='Wikipedia-Verweis'):
    return {'titel': 'IMSLP: ' + titel, 'url': 'https://imslp.org/wiki/' + q(id_),
            'lizenz': 'Werk gemeinfrei; Lizenz steht bei jeder Datei auf IMSLP (alte Drucke meist Public Domain, neue Sätze teils CC) – nicht einzeln geprüft',
            'beleg': beleg}

def imslp_url(url, titel, beleg='Websuche'):
    return {'titel': 'IMSLP: ' + titel, 'url': url,
            'lizenz': 'Werk gemeinfrei; Lizenz steht bei jeder Datei auf IMSLP – nicht einzeln geprüft', 'beleg': beleg}

def cpdl(seite, titel):
    return {'titel': 'ChoralWiki (CPDL): ' + titel, 'url': 'https://www.cpdl.org/wiki/index.php/' + q(seite),
            'lizenz': 'Lizenz steht bei jeder Ausgabe (meist CPDL-Lizenz: frei kopier- und aufführbar) – nicht einzeln geprüft',
            'beleg': 'Wikipedia-Verweis'}

def mutopia(url, titel, lizenz):
    return {'titel': 'Mutopia: ' + titel, 'url': url, 'lizenz': lizenz, 'beleg': 'Websuche'}

def datei(name, titel):
    m = meta.get('Datei:' + name)
    if not m or m.get('fehlt'):
        raise SystemExit('Commons-Datei ohne Metadaten: ' + name)
    return {'titel': 'Wikimedia Commons: ' + titel, 'url': m['url'], 'lizenz': m['lizenz'], 'beleg': 'Commons-API'}

def kat(name, titel):
    return {'titel': 'Wikimedia Commons (Kategorie): ' + titel, 'url': 'https://commons.wikimedia.org/wiki/Category:' + q(name),
            'lizenz': 'verschieden – steht bei jeder Datei', 'beleg': 'Wikipedia-Verweis'}

def archiv(url, titel):
    return {'titel': 'Internet Archive: ' + titel, 'url': url, 'lizenz': 'Scan eines gemeinfreien Drucks (vor 1900)', 'beleg': 'Wikipedia-Verweis'}

def wiki(sprache, seite, titel=None):
    return {'titel': f'Wikipedia ({sprache}): ' + (titel or seite.replace('_', ' ')), 'url': f'https://{sprache}.wikipedia.org/wiki/' + q(seite),
            'lizenz': 'Artikeltext CC BY-SA 4.0; Notenbeispiel einer gemeinfreien Melodie', 'beleg': 'Wikipedia-Artikel'}

def W(sprache, seite):
    return f'https://{sprache}.wikipedia.org/wiki/' + q(seite)

def eigene(id_):
    p = f'daten/noten/{id_}-klavier.musicxml'
    if not os.path.isfile(os.path.join(app, p)):
        raise SystemExit('fehlt: ' + p)
    return p

E = []

E.append(dict(id='stille-nacht', titel='Stille Nacht, heilige Nacht', komponist='Franz Xaver Gruber (Melodie); Joseph Mohr (Text)', jahr=1818,
  gemeinfrei_grund='Gruber † 1863, Mohr † 1848 – Schutzfrist (70 Jahre nach dem Tod) längst abgelaufen.',
  freie_quellen=[datei('Autograph Mohr Stille Nacht.png', 'Autograph Joseph Mohrs (um 1820/25), älteste erhaltene Niederschrift, mit Gitarrenbegleitung'),
                 datei('Stille nacht.jpg', 'Autograph Franz Xaver Grubers (um 1860)'),
                 datei('Tyroler Lieder.jpg', 'Titelblatt „Vier ächte Tyroler-Lieder“ mit dem Erstdruck (um 1830)'),
                 mutopia('https://www.mutopiaproject.org/cgibin/make-table.cgi?Composer=GruberFX', 'alle Gruber-Sätze (Gitarre; Singstimme + Gitarre; Choralsatz)', 'je Stück auf Mutopia angegeben (Choralsatz laut Suche: Public Domain)'),
                 cpdl('Stille_Nacht_(Franz_Xaver_Gruber)', 'Stille Nacht (Gruber)'),
                 imslp_url('https://imslp.org/wiki/Category:Gruber,_Franz_Xaver', 'Komponistenseite Gruber (Werk H.145 und Bearbeitungen)'),
                 kat('Silent Night', 'Silent Night / Stille Nacht')],
  eigene_datei=eigene('stille-nacht'), schwierigkeit='mittel', schwierigkeit_bezug='eigene Klavierfassung (C-Dur, heute übliche Melodie)',
  hinweis='Zusätzlich vorhanden: daten/noten/stille-nacht.musicxml (nur Melodie, D-Dur).',
  quellen=[W('de', 'Stille_Nacht,_heilige_Nacht'), W('en', 'Silent_Night')]))

E.append(dict(id='stille-nacht-original', titel='Stille Nacht – Grubers Originalfassung (zwei Singstimmen mit Gitarre, D-Dur)', komponist='Franz Xaver Gruber (Melodie); Joseph Mohr (Text)', jahr=1818,
  gemeinfrei_grund='Gruber † 1863, Mohr † 1848. Die Uraufführung 1818 in Oberndorf war für zwei Solostimmen, Chor und Gitarre; das Autograph von 1818 ist verschollen, ältestes erhaltenes ist Mohrs Handschrift um 1820/25.',
  freie_quellen=[datei('Autograph Mohr Stille Nacht.png', 'Autograph Joseph Mohrs (um 1820/25) – Melodie, zweite Stimme und Gitarre'),
                 mutopia('https://www.mutopiaproject.org/ftp/GruberFX/stille-orig/stille-orig-a4.pdf', '„stille-orig“ (PDF; laut Dateiname die Originalfassung – Inhalt hier nicht geprüft)', 'auf der Mutopia-Seite angegeben – nicht geprüft'),
                 mutopia('https://www.mutopiaproject.org/ftp/GruberFX/stille-orig/stille-orig.ly', '„stille-orig“ (LilyPond-Quelltext)', 'auf der Mutopia-Seite angegeben – nicht geprüft'),
                 wiki('de', 'Stille_Nacht,_heilige_Nacht', 'Stille Nacht, heilige Nacht (Notenbeispiel „Originalmelodie“, zweistimmig)')],
  eigene_datei=eigene('stille-nacht-original'), schwierigkeit='mittel', schwierigkeit_bezug='eigene Klavierfassung (rechte Hand zweistimmig, D-Dur)',
  hinweis='Zusätzlich vorhanden: daten/noten/stille-nacht-original.musicxml (beide Singstimmen ohne Begleitung). Gegenüber heute anders: Takt 3–4 („Alles schläft, einsam wacht“) mit Wechselnoten, Takt 9 („Schlafe in himmlischer Ruh“) tiefer.',
  quellen=[W('de', 'Stille_Nacht,_heilige_Nacht'), W('en', 'Silent_Night')]))

E.append(dict(id='o-tannenbaum', titel='O Tannenbaum', komponist='Volksweise; Text Ernst Anschütz nach August Zarnack', jahr=1824,
  gemeinfrei_grund='Volksweise (Lied geht aufs 16. Jh. zurück); Zarnack † 1827, Anschütz † 1861.',
  freie_quellen=[datei('Ernst Anschuetz - O-Tannenbaum-Handschrift.jpg', 'Handschrift von Ernst Anschütz (1824)'),
                 {'titel': 'Wikisource: O Tannenbaum (Zarnack) – Text', 'url': 'https://de.wikisource.org/wiki/' + q('O Tannenbaum (Zarnack)'), 'lizenz': 'gemeinfreier Text', 'beleg': 'Wikipedia-Verweis'},
                 wiki('de', 'O_Tannenbaum', 'O Tannenbaum (Notenbeispiel mit Akkorden)')],
  eigene_datei=eigene('o-tannenbaum'), schwierigkeit='mittel', schwierigkeit_bezug='eigene Klavierfassung (G-Dur, 3/4)',
  quellen=[W('de', 'O_Tannenbaum')]))

E.append(dict(id='o-du-froehliche', titel='O du fröhliche', komponist='Melodie „O sanctissima“ (anonym, Erstdruck 1792); Text Johannes Daniel Falk', jahr=1816,
  gemeinfrei_grund='Melodie 18. Jh. (anonym); Falk † 1826.',
  freie_quellen=[datei('OSanctissima1792.jpg', 'O sanctissima – frühester bekannter Druck (November 1792)'),
                 datei('Johannes Daniel Falk - Allerdreifeiertagslied.jpg', 'Falks „Allerdreifeiertagslied“ (1816)'),
                 kat('O du fröhliche', 'O du fröhliche'),
                 {'titel': 'Wikisource: O du fröliche – Text', 'url': 'https://de.wikisource.org/wiki/' + q('O du fröliche'), 'lizenz': 'gemeinfreier Text', 'beleg': 'Wikipedia-Verweis'}],
  eigene_datei=eigene('o-du-froehliche'), schwierigkeit='leicht', schwierigkeit_bezug='eigene Klavierfassung (C-Dur, 2/2)',
  quellen=[W('de', 'O_du_fröhliche')]))

E.append(dict(id='leise-rieselt-der-schnee', titel='Leise rieselt der Schnee', komponist='Text Eduard Ebel; Melodie: Urheber unbelegt (oft Ebel zugeschrieben, auch als Volksweise bezeichnet)', jahr=1895,
  gemeinfrei_grund='Schutzstatus geprüft: Eduard Ebel lebte 1839–1905 (nicht † 1929) – Text seit 1976 gemeinfrei. Ebels Veröffentlichung 1895 enthält nur den Text; die Melodie ist um 1900 verbreitet, ihr Urheber unbelegt – nach heutigem Stand gemeinfrei.',
  freie_quellen=[datei('De Ebel Gedichte 086.jpg', 'Ebel, Gesammelte Gedichte (1895), S. 86 – Erstdruck des Textes'),
                 imslp('Leise rieselt der Schnee (Anonymous)', 'Leise rieselt der Schnee (Anonymous)'),
                 cpdl('Leise rieselt der Schnee (Eduard Ebel)', 'Leise rieselt der Schnee'),
                 imslp('120 Handstücke für angehende Klavierspieler (Türk, Daniel Gottlob)', 'D. G. Türk, 120 Handstücke (1792) – Nr. 37 „Musette“ mit ähnlichem Beginn')],
  eigene_datei=eigene('leise-rieselt-der-schnee'), schwierigkeit='leicht', schwierigkeit_bezug='eigene Klavierfassung (G-Dur, 6/8)',
  quellen=[W('de', 'Leise_rieselt_der_Schnee'), W('de', 'Eduard_Ebel')]))

E.append(dict(id='jingle-bells', titel='Jingle Bells (The One Horse Open Sleigh)', komponist='James Lord Pierpont', jahr=1857,
  gemeinfrei_grund='Pierpont † 1893; Erstdruck 1857.',
  freie_quellen=[imslp_url('https://imslp.org/wiki/Category:Pierpont,_James', 'Komponistenseite Pierpont (u. a. „The One Horse Open Sleigh“)'),
                 datei('Jingle Bells refrain vector.svg', 'Refrain als Notenbild (SVG)'),
                 datei('Jingle Bells refrain vector.mid', 'Refrain als MIDI'),
                 kat('Jingle Bells (song)', 'Jingle Bells')],
  eigene_datei=eigene('jingle-bells'), schwierigkeit='leicht', schwierigkeit_bezug='eigene Klavierfassung (Refrain, G-Dur)',
  hinweis='Eigene Fassung: heute übliche Refrain-Melodie aus dem Gedächtnis, nicht gegen einen Druck geprüft (die Commons-Notenbilder konnten hier nicht geöffnet werden). Der Refrain von 1857 klang anders.',
  quellen=[W('en', 'Jingle_Bells'), W('de', 'Jingle_Bells')]))

E.append(dict(id='we-wish-you-a-merry-christmas', titel='We Wish You a Merry Christmas', komponist='Traditionell (Westengland); bekannter Chorsatz Arthur Warrell (1935)', jahr=None,
  gemeinfrei_grund='Volkslied, Urheber unbekannt. Warrells Satz von 1935: Warrell † 1939, in der EU seit 2010 frei; in den USA möglicherweise noch geschützt (Veröffentlichung 1935) – unsicher.',
  freie_quellen=[wiki('en', 'We_Wish_You_a_Merry_Christmas', 'We Wish You a Merry Christmas (Herkunft, frühe Quellen)')],
  eigene_datei=None, schwierigkeit='leicht', schwierigkeit_bezug='Melodie, geschätzt',
  hinweis='Kein gemeinfreier Notendruck geprüft gefunden – nur der Wikipedia-Artikel; deshalb hier keine eigene Fassung.',
  quellen=[W('en', 'We_Wish_You_a_Merry_Christmas')]))

E.append(dict(id='deck-the-halls', titel='Deck the Halls (Nos Galan)', komponist='Walisische Volksweise „Nos Galan“; englischer Text Thomas Oliphant', jahr=1862,
  gemeinfrei_grund='Melodie traditionell (Erstdruck 1794); Oliphant † 1873.',
  freie_quellen=[datei('Nos galan.png', '„Nos Galan“ – erster bekannter Druck (Edward Jones, 1794)'),
                 datei('Original printed version of Deck the Hall with Boughs of Holly.jpg', 'Oliphants Erstdruck des englischen Textes (1862)'),
                 datei('Deck the hall.png', 'Nachdruck „Deck the Hall“ (1877)'),
                 archiv('https://archive.org/details/musicalandpoeti00jonegoog', 'Edward Jones, Musical and Poetical Relicks of the Welsh Bards (1794)'),
                 cpdl('Deck_the_hall_(Traditional)', 'Deck the hall (Traditional)')],
  eigene_datei=None, schwierigkeit='leicht', schwierigkeit_bezug='Melodie, geschätzt',
  quellen=[W('en', 'Deck_the_Halls'), W('de', 'Deck_the_Halls')]))

E.append(dict(id='o-holy-night', titel='O Holy Night (Minuit, chrétiens / Cantique de Noël)', komponist='Adolphe Adam; Text Placide Cappeau; englisch John Sullivan Dwight', jahr=1847,
  gemeinfrei_grund='Adam † 1856, Cappeau † 1877, Dwight † 1893.',
  freie_quellen=[imslp('Cantique de Noël (Adam, Adolphe)', 'Cantique de Noël (Adam)'),
                 datei('Partition originale de Minuit Chrétiens.jpg', 'Titelblatt der 6. Auflage (um 1852)'),
                 kat('O Holy Night', 'O Holy Night'),
                 {'titel': 'Wikisource (fr): Minuit, chrétiens – Text', 'url': 'https://fr.wikisource.org/wiki/' + q('Minuit, chrétiens'), 'lizenz': 'gemeinfreier Text', 'beleg': 'Wikipedia-Verweis'}],
  eigene_datei=None, schwierigkeit='schwer', schwierigkeit_bezug='Original mit Klavierbegleitung, geschätzt (großer Tonumfang)',
  quellen=[W('en', 'O_Holy_Night'), W('de', 'Minuit,_chrétiens')]))

E.append(dict(id='hark-the-herald-angels-sing', titel='Hark! The Herald Angels Sing', komponist='Felix Mendelssohn Bartholdy (Festgesang 1840), eingerichtet von William H. Cummings (1855); Text Charles Wesley', jahr=1840,
  gemeinfrei_grund='Mendelssohn † 1847, Cummings † 1915, Wesley † 1788.',
  freie_quellen=[imslp('Hark! The Herald Angels Sing (Cummings, William Hayman)', 'Hark! The Herald Angels Sing (Cummings)'),
                 {'titel': 'IMSLP: Partitur, nach der das Wikipedia-Notenbeispiel gesetzt ist', 'url': 'https://imslp.org/wiki/File:PMLP576994-Hark_the_Herald_Angels_Sing_Full_Score.pdf', 'lizenz': 'Lizenz auf der IMSLP-Dateiseite – nicht geprüft', 'beleg': 'Wikipedia-Verweis'},
                 imslp_url('https://imslp.org/wiki/Festgesang_zum_Gutenbergfest,_WoO_9_(Mendelssohn,_Felix)', 'Mendelssohn, Festgesang zum Gutenbergfest (1840) – Ursprung der Melodie (2. Satz)'),
                 cpdl('Hark!_the_herald_angels_sing_(Felix_Mendelssohn)', 'Hark! the herald angels sing (Mendelssohn)'),
                 kat('Hark the Herald Angels Sing', 'Hark the Herald Angels Sing')],
  eigene_datei=eigene('hark-the-herald-angels-sing'), schwierigkeit='mittel', schwierigkeit_bezug='eigene Klavierfassung (F-Dur)',
  quellen=[W('en', 'Hark!_The_Herald_Angels_Sing')]))

E.append(dict(id='joy-to-the-world', titel='Joy to the World', komponist='Lowell Mason (Melodie „Antioch“); Text Isaac Watts (1719)', jahr=1839,
  gemeinfrei_grund='Mason † 1872, Watts † 1748. Die Melodie wird oft fälschlich Händel zugeschrieben.',
  freie_quellen=[imslp_url('https://imslp.org/wiki/Joy_to_the_World_(Mason,_Lowell)', 'Joy to the World (Mason)'),
                 archiv('https://archive.org/details/modernpsalmistco00maso/page/143/mode/1up', 'Lowell Mason, The Modern Psalmist (1839), Nr. 144'),
                 kat('Joy To The World', 'Joy to the World')],
  eigene_datei=eigene('joy-to-the-world'), schwierigkeit='mittel', schwierigkeit_bezug='eigene Klavierfassung (C-Dur, 2/4)',
  quellen=[W('en', 'Joy_to_the_World'), W('de', 'Joy_to_the_World')]))

E.append(dict(id='the-first-noel', titel='The First Noel (The First Nowell)', komponist='Traditionell (Cornwall); bekannter Satz John Stainer (1871)', jahr=1823,
  gemeinfrei_grund='Volksweise; heutige Form gedruckt 1823/1833; Stainer † 1901.',
  freie_quellen=[datei('First Nowell Stainer complete.jpg', 'The First Nowell – Ausgabe Bramley/Stainer'),
                 datei('First Nowell stainer.mid', 'The First Nowell (Stainer) als MIDI'),
                 mutopia('https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=1243', 'The First Noel (Choralsatz, 1833)', 'Public Domain (laut Mutopia)')],
  eigene_datei=None, schwierigkeit='leicht', schwierigkeit_bezug='Melodie, geschätzt',
  quellen=[W('en', 'The_First_Noel')]))

E.append(dict(id='god-rest-ye-merry-gentlemen', titel='God Rest Ye Merry, Gentlemen', komponist='Traditionell (England)', jahr=1833,
  gemeinfrei_grund='Volkslied; frühe Textfassung in einer Handschrift der 1650er, Melodie gedruckt u. a. 1827, bekannt durch William Sandys (1833).',
  freie_quellen=[datei('A Political Christmas Carol (Hone).png', 'Melodie in William Hones Druck (1827, Parodie-Text)'),
                 archiv('https://archive.org/details/popularmusicofol02chapuoft/page/752/mode/2up', 'William Chappell, Popular Music of the Olden Time, Bd. 2'),
                 {'titel': 'Hymnary.org: Melodie „God Rest Ye Merry“', 'url': 'https://hymnary.org/tune/god_rest_ye_merry_cornish', 'lizenz': 'Verzeichnis; Scans je nach Ausgabe', 'beleg': 'Wikipedia-Verweis'}],
  eigene_datei=None, schwierigkeit='mittel', schwierigkeit_bezug='Melodie, geschätzt (Moll)',
  quellen=[W('en', 'God_Rest_Ye_Merry,_Gentlemen')]))

E.append(dict(id='away-in-a-manger', titel='Away in a Manger', komponist='William J. Kirkpatrick („Cradle Song“, 1895) bzw. James R. Murray (1887)', jahr=1895,
  gemeinfrei_grund='Kirkpatrick † 1921, Murray † 1905; Text anonym (gedruckt ab 1882).',
  freie_quellen=[imslp_url('https://imslp.org/wiki/Category:Kirkpatrick,_William_J.', 'Komponistenseite Kirkpatrick'),
                 datei('Away in a manger Christian cynosure.png', 'früher Textdruck („Christian Cynosure“, 1882)'),
                 datei('Away in a manager little pilgrim songs.png', 'früher Druck mit Noten („Little Pilgrim Songs“, 1883)'),
                 datei('Cradle Song Gabriel.png', '„Cradle Song“ aus Gabriels „Vineyard Songs“ (1892)')],
  eigene_datei=None, schwierigkeit='leicht', schwierigkeit_bezug='Melodie, geschätzt',
  quellen=[W('en', 'Away_in_a_Manger')]))

E.append(dict(id='o-come-all-ye-faithful', titel='O Come, All Ye Faithful (Adeste fideles / Herbei, o ihr Gläub’gen)', komponist='John Francis Wade zugeschrieben; englisch Frederick Oakeley (1841)', jahr=1751,
  gemeinfrei_grund='18. Jh. (Wade † 1786); Oakeley † 1880.',
  freie_quellen=[datei('Adeste, fideles (earliest version).jpg', 'früheste erhaltene Handschrift (um 1745)'),
                 imslp('Adeste Fideles (Wade, John Francis)', 'Adeste Fideles (Wade)'),
                 mutopia('https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=367', 'Adeste Fideles (Wade, Cantus Diversi 1751)', 'Public Domain (laut Mutopia)'),
                 cpdl('Adeste fideles', 'Adeste fideles'),
                 kat('Adeste fideles', 'Adeste fideles'),
                 imslp('The Sacred Harp (Various)', 'The Sacred Harp (1860), S. 223')],
  eigene_datei=eigene('o-come-all-ye-faithful'), schwierigkeit='mittel', schwierigkeit_bezug='eigene Klavierfassung (G-Dur)',
  quellen=[W('en', 'O_Come,_All_Ye_Faithful'), W('de', 'Adeste_fideles')]))

E.append(dict(id='es-ist-ein-ros-entsprungen', titel='Es ist ein Ros entsprungen', komponist='Melodie anonym (Speyerer Gesangbuch 1599); Satz Michael Praetorius (1609)', jahr=1599,
  gemeinfrei_grund='16./17. Jh.; Praetorius † 1621.',
  freie_quellen=[datei('Speyerer Gesangbuch Es ist ein Ros entsprungen.jpg', 'Speyerer Gesangbuch 1599 (Erstveröffentlichung)'),
                 datei('Es ist ein Ros entsprungen, Wissenschaftliche Bibliothek Trier, Hs 2363 2304 (fol. 169r).jpg', 'älteste Überlieferung (Trier, Handschrift 1582–88; Foto)'),
                 imslp('Es ist ein Ros entsprungen (Praetorius, Michael)', 'Es ist ein Ros entsprungen (Praetorius)'),
                 mutopia('https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=1175', 'Es ist ein Ros’ entsprungen (Satz Praetorius 1609, Musae Sioniae Nr. 53)', 'auf der Mutopia-Seite angegeben – nicht geprüft'),
                 cpdl('Es ist ein Ros entsprungen (Michael Praetorius)', 'Es ist ein Ros entsprungen (Praetorius)'),
                 datei('Es ist ein Ros entsprungen (Prätorius).mid', 'Praetorius-Satz als MIDI'),
                 imslp('11 Chorale Preludes, Op.122 (Brahms, Johannes)', 'Brahms, 11 Choralvorspiele op. 122 (Nr. 8: Es ist ein Ros entsprungen, Orgel)')],
  eigene_datei=None, schwierigkeit='mittel', schwierigkeit_bezug='Praetorius-Satz vierstimmig, geschätzt',
  quellen=[W('de', 'Es_ist_ein_Ros_entsprungen'), W('en', 'Es_ist_ein_Ros_entsprungen')]))

E.append(dict(id='ihr-kinderlein-kommet', titel='Ihr Kinderlein, kommet', komponist='Johann Abraham Peter Schulz (Melodie 1794); Text Christoph von Schmid (um 1808/10)', jahr=1794,
  gemeinfrei_grund='Schulz † 1800, von Schmid † 1854.',
  freie_quellen=[imslp_url('https://imslp.org/wiki/Category:Schulz,_Johann_Abraham_Peter', 'Komponistenseite J. A. P. Schulz (u. a. „Lieder im Volkston“)'),
                 wiki('de', 'Ihr_Kinderlein,_kommet', 'Ihr Kinderlein, kommet (Notenbeispiel, Geschichte der Melodie)')],
  eigene_datei=eigene('ihr-kinderlein-kommet'), schwierigkeit='leicht', schwierigkeit_bezug='eigene Klavierfassung (C-Dur, 2/4)',
  quellen=[W('de', 'Ihr_Kinderlein,_kommet')]))

E.append(dict(id='kling-gloeckchen', titel='Kling, Glöckchen, klingelingeling', komponist='Text Karl Enslin (gedruckt 1854); Melodie: Urheber unbekannt (ohne Komponist gedruckt 1862)', jahr=1854,
  gemeinfrei_grund='Enslin † 1875; Melodie 19. Jh., anonym. Die Angabe „Melodie von Benedikt Widmann“ beruht laut Wikipedia auf einer Verwechslung.',
  freie_quellen=[imslp('Kling, Glöckchen, klingelingeling! (Widmann, Benedikt)', 'Kling, Glöckchen (unter B. Widmann geführt – Herausgeber der Erstausgabe 1854, dort andere Melodie)'),
                 datei('Kling, Glöckchen, klingelingeling.mid', 'heutige Melodie als MIDI (Satz Rabanus Flavus)')],
  eigene_datei=eigene('kling-gloeckchen'), schwierigkeit='mittel', schwierigkeit_bezug='eigene Klavierfassung (F-Dur, Sechzehntel)',
  quellen=[W('de', 'Kling,_Glöckchen,_klingelingeling')]))

E.append(dict(id='alle-jahre-wieder', titel='Alle Jahre wieder', komponist='Friedrich Silcher (Melodie 1842); Text Wilhelm Hey (1837)', jahr=1842,
  gemeinfrei_grund='Silcher † 1860, Hey † 1854.',
  freie_quellen=[imslp_url('https://imslp.org/wiki/Alle_Jahre_wieder_(Silcher,_Friedrich)', 'Alle Jahre wieder (Silcher)'),
                 imslp_url('https://imslp.org/wiki/Kinderlieder_(Silcher,_Friedrich)', 'Silcher, Kinderlieder (enthält „Alle Jahre wieder“)'),
                 imslp('Alle Jahre wieder kommt das Christuskind (Rinck, Christian Heinrich)', 'andere Melodie von Ch. H. Rinck (1827)')],
  eigene_datei=eigene('alle-jahre-wieder'), schwierigkeit='leicht', schwierigkeit_bezug='eigene Klavierfassung (C-Dur)',
  quellen=[W('de', 'Alle_Jahre_wieder')]))

E.append(dict(id='suesser-die-glocken-nie-klingen', titel='Süßer die Glocken nie klingen', komponist='Text Friedrich Wilhelm Kritzinger; Melodie Volkslied („Seht, wie die Sonne dort sinket“, belegt ab 1841)', jahr=1860,
  gemeinfrei_grund='Kritzinger † 1890; Melodie Volksweise.',
  freie_quellen=[datei('Kritzinger Süsser die Glocken 1866.jpg', 'Kritzinger, Weihnachtsbüchlein für Schule und Haus (1866), S. 12'),
                 datei('Suesser die Glocken nie klingen.pdf', 'Text und Noten (PDF)'),
                 datei('Süßer die Glocken nie klingen.mid', 'MIDI'),
                 cpdl('Süßer_die_Glocken_nie_klingen_(Anonymous)', 'Süßer die Glocken nie klingen'),
                 {'titel': 'Hymnary.org: Druck in einem Liederbuch von 1895', 'url': 'https://hymnary.org/hymn/DLSC1895/page/126', 'lizenz': 'Scan eines gemeinfreien Drucks', 'beleg': 'Wikipedia-Verweis'}],
  eigene_datei=None, schwierigkeit='leicht', schwierigkeit_bezug='Melodie, geschätzt (6/8)',
  quellen=[W('de', 'Süßer_die_Glocken_nie_klingen')]))

E.append(dict(id='morgen-kommt-der-weihnachtsmann', titel='Morgen kommt der Weihnachtsmann', komponist='Melodie „Ah! vous dirai-je, maman“ (Frankreich, 18. Jh.); Text August Heinrich Hoffmann von Fallersleben (1835)', jahr=1835,
  gemeinfrei_grund='Volksweise; Hoffmann von Fallersleben † 1874. Achtung: verbreitete neuere Textfassungen (z. B. von Hilger Schallehn) können geschützt sein – die eigene Datei hat deshalb keinen Text.',
  freie_quellen=[imslp_url("https://imslp.org/wiki/12_Variations_on_'Ah%2C_vous_dirai-je_maman'%2C_K.265%2F300e_(Mozart%2C_Wolfgang_Amadeus)", 'Mozart, 12 Variationen über „Ah, vous dirai-je maman“ KV 265 (dieselbe Melodie)'),
                 wiki('de', 'Morgen_kommt_der_Weihnachtsmann', 'Morgen kommt der Weihnachtsmann (Originaltext, Notenbeispiel mit Akkorden)')],
  eigene_datei=eigene('morgen-kommt-der-weihnachtsmann'), schwierigkeit='sehr leicht', schwierigkeit_bezug='eigene Klavierfassung (C-Dur, Akkorde gehalten)',
  quellen=[W('de', 'Morgen_kommt_der_Weihnachtsmann')]))

E.append(dict(id='lasst-uns-froh-und-munter-sein', titel='Lasst uns froh und munter sein', komponist='Volkslied (19. Jh., möglicherweise aus dem Hunsrück)', jahr=None,
  gemeinfrei_grund='Volkslied des 19. Jahrhunderts, Urheber unbekannt.',
  freie_quellen=[datei('Lasst uns froh und munter sein 1.svg', 'Notensatz der 1. Strophe (SVG)'),
                 wiki('de', 'Lasst_uns_froh_und_munter_sein')],
  eigene_datei=eigene('lasst-uns-froh-und-munter-sein'), schwierigkeit='leicht', schwierigkeit_bezug='eigene Klavierfassung (C-Dur)',
  quellen=[W('de', 'Lasst_uns_froh_und_munter_sein')]))

E.append(dict(id='tochter-zion', titel='Tochter Zion, freue dich', komponist='Georg Friedrich Händel („See, the conqu’ring hero comes“, 1747); Text Friedrich Heinrich Ranke (nach 1823)', jahr=1747,
  gemeinfrei_grund='Händel † 1759, Ranke † 1876.',
  freie_quellen=[imslp_url('https://imslp.org/wiki/Judas_Maccabaeus,_HWV_63_(Handel,_George_Frideric)', 'Händel, Judas Maccabaeus HWV 63 (Partituren, Klavierauszüge)'),
                 imslp_url("https://imslp.org/wiki/File:PMLP44521-Handel,_GF,_Judas_Maccabaeus,_HWV_63,_See_the_conqu'ring_-_Tochter_Zion,_Ed.Kleemeyer.pdf", '„See the conqu’ring hero comes – Tochter Zion“ (Ausgabe Kleemeyer)'),
                 cpdl('Canticorum_jubilo_(George_Frideric_Handel)', 'Canticorum jubilo (Händel)'),
                 kat("See, the conqu'ring hero comes", 'See, the conqu’ring hero comes'),
                 datei('Chor-der-Jünglinge-Endversion-1.png', 'Vergleich: Händels Joshua und „Tochter Zion“')],
  eigene_datei=None, schwierigkeit='mittel', schwierigkeit_bezug='Melodie, geschätzt',
  quellen=[W('de', 'Tochter_Zion,_freue_dich')]))

E.append(dict(id='nussknacker', titel='Der Nussknacker – Suite op. 71a / Ballett op. 71 (u. a. Tanz der Zuckerfee, Blumenwalzer)', komponist='Pjotr Iljitsch Tschaikowsky', jahr=1892,
  gemeinfrei_grund='Tschaikowsky † 1893.',
  freie_quellen=[imslp_url('https://imslp.org/wiki/The_Nutcracker_(suite),_Op.71a_(Tchaikovsky,_Pyotr)', 'Nussknacker-Suite op. 71a (u. a. Klavierfassung von Tschaikowsky)'),
                 imslp_url('https://imslp.org/wiki/The_Nutcracker_(ballet),_Op.71_(Tchaikovsky,_Pyotr)', 'Nussknacker-Ballett op. 71 (u. a. Klavierauszug Tanejew, von Tschaikowsky vereinfacht)'),
                 kat('The Nutcracker', 'The Nutcracker')],
  eigene_datei=None, schwierigkeit='schwer', schwierigkeit_bezug='Original-Klaviersätze, geschätzt',
  quellen=[W('en', 'The_Nutcracker'), W('de', 'Der_Nussknacker')]))

E.append(dict(id='vom-himmel-hoch', titel='Vom Himmel hoch, da komm ich her', komponist='Martin Luther (Text 1535, Melodie 1539)', jahr=1539,
  gemeinfrei_grund='16. Jahrhundert (Luther † 1546).',
  freie_quellen=[datei('Straßburger Gesangbuch 1541 Vom Himmel hoch (Isny).jpg', 'Straßburger Gesangbuch 1541'),
                 datei('VomHimmel00007012.jpg', 'Druck von 1567'),
                 cpdl('Vom Himmel hoch', 'Vom Himmel hoch'),
                 imslp('Vom Himmel hoch, da komm ich her, BWV 769 (Bach, Johann Sebastian)', 'Bach, Kanonische Veränderungen BWV 769 (Orgel)')],
  eigene_datei=None, schwierigkeit='leicht', schwierigkeit_bezug='Melodie, geschätzt',
  quellen=[W('de', 'Vom_Himmel_hoch,_da_komm_ich_her')]))

E.append(dict(id='macht-hoch-die-tuer', titel='Macht hoch die Tür, die Tor macht weit', komponist='Text Georg Weissel (1623); Melodie anonym (Halle 1704)', jahr=1704,
  gemeinfrei_grund='17./18. Jahrhundert.',
  freie_quellen=[datei('Macht hoch die Tür (1734).jpg', 'Freylinghausensches Gesangbuch 1734 (Melodie mit beziffertem Bass)'),
                 datei('Macht hoch die Tür, die Tor macht weit.mid', 'MIDI')],
  eigene_datei=None, schwierigkeit='mittel', schwierigkeit_bezug='Melodie, geschätzt (3/4, Auftakt)',
  quellen=[W('de', 'Macht_hoch_die_Tür')]))

E.append(dict(id='am-weihnachtsbaum-die-lichter-brennen', titel='Am Weihnachtsbaum die Lichter brennen', komponist='Text Hermann Kletke (1841); Melodie Volksweise (um 1830)', jahr=1841,
  gemeinfrei_grund='Kletke † 1886; Melodie anonym.',
  freie_quellen=[datei('Am Weihnachtsbaum die Lichter brennen (1841).jpg', 'Kletkes Erstdruck des Textes (1841)'),
                 wiki('de', 'Am_Weihnachtsbaum_die_Lichter_brennen')],
  eigene_datei=None, schwierigkeit='leicht', schwierigkeit_bezug='Melodie, geschätzt',
  quellen=[W('de', 'Am_Weihnachtsbaum_die_Lichter_brennen')]))

# ── Prüfen ──
pflicht = ['id', 'titel', 'komponist', 'jahr', 'gemeinfrei_grund', 'freie_quellen', 'eigene_datei', 'schwierigkeit', 'quellen']
ids = set()
for e in E:
    for k in pflicht:
        assert k in e, (e['id'], k)
    assert e['id'] not in ids, e['id']
    ids.add(e['id'])
    assert e['freie_quellen'], e['id']
    for fq in e['freie_quellen']:
        assert set(fq) >= {'titel', 'url', 'lizenz'}, fq
        assert fq['url'].startswith('https://'), fq['url']
        assert ' ' not in fq['url'], fq['url']
    if e['eigene_datei']:
        assert os.path.isfile(os.path.join(app, e['eigene_datei'])), e['eigene_datei']
    assert e['jahr'] is None or 1500 < e['jahr'] < 1950
mit = sum(1 for e in E if e['eigene_datei'])
daten = {
    'bereich': 'Weihnachten – Klaviernoten (gemeinfreie Lieder)',
    'stand': '2026-11-29',
    'hinweis': 'Nur gemeinfreie Lieder (Urheber seit über 70 Jahren tot oder unbekannt/alt). Freie Quellen sind Links, nichts kopiert. '
               'Eigene Klavierfassungen: rechte Hand Melodie (mit Text der 1. Strophe), linke Hand Grundton + Akkord, leichte Tonart; '
               'Melodie-Quelle steht im Kopf jeder Datei. Pfade relativ zur App. Beleg je Quelle: Commons-API = Datei und Lizenz geprüft; '
               'Wikipedia-Verweis = Link aus dem Wikipedia-Artikel übernommen; Websuche = URL in Suchergebnissen gefunden. '
               'IMSLP, CPDL und Mutopia waren von hier aus nicht direkt abrufbar – Lizenzen dort je Datei selbst prüfen.',
    'anzahl': len(E), 'mit_eigener_datei': mit,
    'lieder': E,
}
ziel = os.path.join(app, 'daten-roh', 'noten-gemeinfrei.json')
os.makedirs(os.path.dirname(ziel), exist_ok=True)
with open(ziel, 'w', encoding='utf-8') as f:
    json.dump(daten, f, ensure_ascii=False, indent=1)
    f.write('\n')
json.load(open(ziel, encoding='utf-8'))
print(ziel, len(E), 'Lieder,', mit, 'mit eigener Datei,', os.path.getsize(ziel), 'Bytes')
