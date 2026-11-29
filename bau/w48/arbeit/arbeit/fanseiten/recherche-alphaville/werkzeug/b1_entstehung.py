# Baustein 1: Entstehung, Zeitleiste, Mitglieder, Marian Gold -> teil-entstehung.json
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from hilfe import *
SPIEGEL = web('Der Spiegel: Alphaville – Synthiepop made in Münster (18.03.2019)', 'https://www.spiegel.de/fotostrecke/alphaville-synthiepop-made-in-muenster-fotostrecke-167491.html')
BIO20 = web('Those Were The Days – 20 Jahre Alphaville (Biografie-PDF, alphaville.nu, 2003)', 'https://www.alphaville.nu/bio/Those_Were_The_Days-20_Jahre_Alphaville.pdf')
Z = []
def z(datum, ereignis, *quellen, hinweis=None):
    e = {'datum': datum, 'ereignis': ereignis, 'quellen': list(quellen)}
    if hinweis: e['hinweis'] = hinweis
    Z.append(e)
z('1954-05-26', 'Marian Gold wird als Hartwig Schierbaum in Herford geboren.', WP_GOLD_DE, WP_GOLD_EN)
z('1973', 'Gold macht Abitur im Internat Schloss Salem.', WP_GOLD_DE)
z('1976', 'Nach dem Wehrdienst zieht Gold nach West-Berlin.', WP_GOLD_DE)
z('Ende 1970er', 'Gold gründet in Berlin die Band Chinchilla Green; Bernhard Lloyd tritt einmal mit ihr auf, Ricky Echolette spielt dort ebenfalls.', WP_GOLD_EN, wp('de', 'Bernhard Lloyd'), wp('de', 'Ricky Echolette'))
z('1979', 'Gold schreibt nach eigener Aussage schon „Big in Japan“ (Text über ein drogenabhängiges Paar am Bahnhof Zoo).', wp('de', 'Big in Japan (Lied)'), wp('en', 'Big in Japan (Alphaville song)'))
z('1980', 'Gold zieht nach Münster; Lloyd und Gold kennen sich laut de-Wikipedia seit 1980 aus Berlin.', WP_GOLD_DE, wp('de', 'Bernhard Lloyd'))
z('1981', 'Gold und Lloyd gründen mit anderen das Künstlerkollektiv „Nelson Community“ (7 Mitglieder); erster Liveauftritt im Dezember 1981.', WP_BAND_DE, WP_GOLD_DE,
  hinweis='Ort widersprüchlich: de-Wikipedia nennt Münster, en-Wikipedia nennt ein Berliner Kollektiv; laut de-Artikel Bernhard Lloyd zog Lloyd erst 1983 nach Münster.')
z('1982', 'Gold, Lloyd und Frank Mertens gründen das Pop-Trio „Forever Young“; erstes Demo des gleichnamigen Liedes ist ihre erste gemeinsame Aufnahme.', WP_BAND_DE, wp('de', 'Forever Young (Alphaville-Lied)'), BIO20)
z('1982-12-31', 'Erster und für zehn Jahre letzter Liveauftritt im Forum Enger (Silvester).', WP_BAND_DE, WP_BAND_EN, SPIEGEL)
z('1983', 'Umbenennung in Alphaville nach Jean-Luc Godards Film „Alphaville“ (1965); Plattenvertrag bei WEA (Warner).', WP_BAND_DE, WP_BAND_EN, wp('de', 'Bernhard Lloyd'))
z('1983-08', 'Zwei Wochen im Studio 54 (Berlin, Hohenzollerndamm) über den Budde-Verlag und Produzent Colin Pearson: erste Aufnahmen u. a. „Big in Japan“.', wp('de', 'Forever Young (Alphaville-Lied)'))
z('1984-01-12', 'Erste Single „Big in Japan“ erscheint – Platz 1 in Deutschland, Platz 1 der US-Dance-Charts.', WP_DISKO_DE, WP_BAND_DE)
z('1984-02-01', 'Erster Fernsehauftritt in der ZDF-Sendung „Flashlights“.', WP_BAND_DE, web('YouTube (Alphaville official): Big In Japan (Flashlights, 01.02.1984)', yt('HcsYb3OoM8c')))
z('1984-09-27', 'Debütalbum „Forever Young“ erscheint (DE Platz 3).', WP_DISKO_DE)
z('1984-12', 'Frank Mertens verlässt die Band (die öffentliche Aufmerksamkeit war ihm zu anstrengend).', wp('de', 'Frank Mertens'), WP_BAND_EN)
z('1985-01', 'Ricky Echolette (Keyboard, Gitarre) ersetzt Mertens; Alphaville wirkt bei „Band für Afrika – Nackt im Wind“ mit. Die Band zieht nach Berlin.', wp('de', 'Ricky Echolette'), WP_BAND_DE, WP_GOLD_DE)
z('1986-06-05', 'Zweites Album „Afternoons in Utopia“.', WP_DISKO_DE)
z('1989-04-04', 'Drittes Album „The Breathtaking Blue“ (Koproduktion mit Klaus Schulze) und Filmprojekt „Songlines“ mit neun Regisseuren.', WP_DISKO_DE, WP_BAND_DE)
z('1992', 'Erste Best-of „First Harvest 1984–92“; Golds erstes Soloalbum „So Long Celeste“.', WP_DISKO_DE, WP_GOLD_DE)
z('1993 (Sommer)', 'Erstes Konzert seit zehn Jahren in Beirut (Einladung der deutschen Botschaft) – laut de-Wikipedia erstes Konzert einer westlichen Band im Libanon nach dem Bürgerkrieg.', WP_BAND_DE)
z('1994-08-26', 'Viertes Album „Prostitute“; erstmals ist Rainer Bloss Co-Autor.', WP_DISKO_DE, WP_BAND_DE)
z('1995', 'Erste Tournee („Peace on Earth“); Martin Lister kommt als zusätzlicher Keyboarder dazu.', WP_BAND_DE)
z('1996', 'Golds zweites Soloalbum „United“ (Produzent Rupert Hine).', WP_GOLD_DE)
z('1997', 'Ricky Echolette steigt während der Aufnahmen zu „Salvation“ aus; Album erscheint am 01.09.1997.', wp('de', 'Ricky Echolette'), WP_DISKO_DE)
z('1999-01', 'Box „Dreamscapes“ (8 CDs, auf 5000 Stück limitiert).', WP_BAND_DE, WP_DISKO_DE)
z('1999-07', 'Erste US-Konzerte in Salt Lake City; der Auftritt vom 17.07.1999 erscheint 2001 als DVD „Little America“.', WP_BAND_DE)
z('2000-06-26', 'Erstes offizielles Livealbum „Stark Naked and Absolutely Live“.', WP_DISKO_DE, wp('de', 'Stark Naked and Absolutely Live'))
z('2003', 'Box „CrazyShow“ (4 CDs, 29.01.2003); Bernhard Lloyd steigt offiziell aus (en-Wikipedia: kurz nach dem 18.03.2003). Gold ist seitdem das letzte Gründungsmitglied.', WP_BAND_EN, wp('de', 'Bernhard Lloyd'), WP_GOLD_DE)
z('2009-12', '25-jähriges Jubiläum mit Konzert im Žofín-Palast in Prag.', WP_BAND_DE)
z('2010-11-19', 'Studioalbum „Catching Rays on Giant“ (DE Platz 9); Single „I Die for You Today“ DE Platz 15.', WP_DISKO_DE, WP_BAND_DE)
z('2014-05-21', 'Keyboarder Martin Lister stirbt; Nachfolger wird Carsten Brocker.', WP_BAND_EN, WP_BAND_DE)
z('2017-04-07', 'Siebtes Studioalbum „Strange Attractor“.', WP_DISKO_DE)
z('2018', 'Gold ist Teilnehmer bei „Sing meinen Song – Das Tauschkonzert“; zwei Konzerte im Whisky a Go Go, Los Angeles (25./26.05.2018).', WP_GOLD_DE, WP_BAND_EN)
z('2022-09-23', 'Achtes Studioalbum „Eternally Yours“ mit dem Deutschen Filmorchester Babelsberg (DE Platz 2).', WP_DISKO_DE, wp('de', 'Eternally Yours (Alphaville-Album)'))
z('2024', '„Forever Young“ wird über TikTok neu entdeckt (Nr. 1 der TikTok Billboard Top 50); Kompilation „Forever! Best of 40 Years“ (27.09.2024); Neufassung mit David Guetta & Ava Max (18.10.2024, DE Platz 10).', WP_BAND_EN, WP_DISKO_DE)
z('2025', 'Europäischer Kulturpreis (Musikalisches Lebenswerk); Gitarrist David Goodes geht, Lars Kutschke kommt.', WP_BAND_DE, WP_BAND_EN)
z('2026-04', 'Alphaville untersagt Donald Trump die Nutzung von „Forever Young“ in einem KI-Video.', WP_BAND_DE, web('WDR (16.04.2026)', 'https://www1.wdr.de/nachrichten/westfalen-lippe/alphaville-verbietet-trump-song-nutzung-forever-young-100.html'))
z('2026-08-06', 'Trennung von Schlagzeuger Jakob Kiersch bekannt gegeben; Nachfolger Patrick Metzger.', WP_BAND_EN)
z('2026-09', 'Ausladung vom Glücksgefühle-Festival (Hockenheimring) im Streit um politische Ansagen; nach Wiedereinladung verzichtet die Band.', WP_BAND_DE, web('n-tv (02.09.2026)', 'https://www.n-tv.de/der_tag/Alphaville-wuetend-ueber-Konzertabsage-Maulkorberlass-id31260343.html'), web('WDR (04.09.2026)', 'https://www1.wdr.de/nrw/muenster/alphaville-gluecksgefuehle-festival-politische-aeusserungen-100.html'))

M = []
def m(name, rolle, von, bis, *quellen, buergerlich=None, geboren=None, hinweis=None):
    e = {'name': name, 'rolle': rolle, 'von': von, 'bis': bis, 'quellen': list(quellen)}
    if buergerlich: e['buergerlicher_name'] = buergerlich
    if geboren: e['geboren'] = geboren
    if hinweis: e['hinweis'] = hinweis
    M.append(e)
m('Marian Gold', 'Gesang (Gründer)', '1982', 'heute', WP_GOLD_DE, WP_BAND_EN, buergerlich='Hartwig Schierbaum', geboren='26.05.1954, Herford')
m('Bernhard Lloyd', 'Keyboards, Gitarre (Gründer)', '1982', '2003', wp('de', 'Bernhard Lloyd'), WP_BAND_EN, buergerlich='Bernd Gössling', geboren='02.06.1960, Enger', hinweis='Live nicht dabei 1996–1999 und 2000–2003 (en-Wikipedia); später Projekt Atlantic Popes mit Max Holler; remasterte ab 2019 mit Gold die ersten Alben.')
m('Frank Mertens', 'Keyboards (Gründer)', '1982', '1984', wp('de', 'Frank Mertens'), WP_BAND_EN, buergerlich='Frank Sorgatz', geboren='26.10.1961, Enger', hinweis='Danach Band Lonely Boys (bis 1987), später bildender Künstler.')
m('Ricky Echolette', 'Keyboards, Klavier, Gitarre', '1985', '1997', wp('de', 'Ricky Echolette'), WP_BAND_EN, buergerlich='Wolfgang Neuhaus', geboren='06.08.1958, Enger')
m('Rainer Bloss', 'Co-Autor, Keyboards/Synthesizer (kein festes Bandmitglied)', 'ca. 1994', '2015', wp('de', 'Rainer Bloss'), WP_BAND_DE, hinweis='Ab „Prostitute“ (1994) ständiger Co-Autor; zuvor lange Partner von Klaus Schulze; gestorben 10.12.2015.')
m('Martin Lister', 'Keyboards, Begleitgesang', '1995 (live) / 2003', '2014', WP_BAND_EN, WP_BAND_DE, hinweis='Gestorben 21.05.2014; Co-Autor auf „Catching Rays on Giant“.')
m('David Goodes', 'Gitarre', '1995 (live) / 2003', '2025', WP_BAND_EN, WP_BAND_DE)
m('Robbie France', 'Schlagzeug (Tour)', '1995', '1997/98', wp('en', 'Robbie France'), WP_BAND_EN, hinweis='Gestorben 2012.')
m('Pierson Grange', 'Schlagzeug', '1998 (live) / 2003', '2009', WP_BAND_EN)
m('Jakob Kiersch', 'Schlagzeug', '2009', '2026', WP_BAND_EN, WP_BAND_DE)
m('Maja Kim', 'Bass', '2011', '2016', WP_BAND_EN, WP_BAND_DE)
m('Carsten Brocker', 'Keyboards, Drum-Programmierung', '2014', 'heute', WP_BAND_EN, WP_BAND_DE)
m('Alexandra Merl', 'Bass, Keyboards, Begleitgesang', '2016', 'heute', WP_BAND_EN, WP_BAND_DE)
m('Lars Kutschke', 'Gitarre', '2025', 'heute', WP_BAND_EN, WP_BAND_DE)
m('Patrick Metzger', 'Schlagzeug', '2026', 'heute', WP_BAND_EN, wp('de', 'Patrick Metzger'))
m('Elisabeth Markstein', 'Begleitgesang (Tour)', '2023/2024', 'heute', WP_BAND_EN, WP_BAND_DE, hinweis='Jahr widersprüchlich: en 2023, de 2024.')
m('Ulrike Weidemüller', 'Begleitgesang (Tour)', '2023/2024', 'heute', WP_BAND_EN, WP_BAND_DE, hinweis='Jahr widersprüchlich: en 2023, de 2024.')
TOUR_EHEMALS = ['Rudy Nielson (Gitarre 1993–1995)', 'Hans-Joachim Behrendt (Schlagzeug 1993–1995)', 'Alex Slavik (Bass 1995–1997)', 'James Mack (Schlagzeug 1997)', 'Rob Harris (Gitarre 1998–2000)', 'Shane Meehan (Schlagzeug 1999–2001)', 'Christian Marsac (Gitarre 2000–2003)']

GOLD = {
 'name': 'Marian Gold', 'buergerlicher_name': 'Hartwig Schierbaum',
 'geburt': {'datum': '1954-05-26', 'ort': 'Herford (Westfalen)', 'quellen': [WP_GOLD_DE, WP_GOLD_EN]},
 'stimme': 'Hohe Stimme (de-Wikipedia: Countertenor-Lage); Vorbilder im Auftreten: David Bowie, Roxy Music.',
 'werdegang': [
  'Sang als Kind in einem Herforder Madrigalchor.',
  'Abitur 1973 auf Schloss Salem, danach Wehrdienst.',
  '1976 nach West-Berlin, Hausbesetzer-Szene; Ende der 1970er Band Chinchilla Green.',
  '1980 nach Münster, 1981 Künstlerkollektiv Nelson Community, 1982 Trio „Forever Young“, 1983 Alphaville.',
  'Schreibt bei Alphaville die Texte (laut Album-Credits „Forever Young“: Texte Gold, Musik Lloyd/Mertens; später Musik meist gemeinsam).',
  '1986 Begleitgesang bei „Tschernobyl (Das letzte Signal)“ (Wolf Maahn & Unterstützung) – laut de-Wikipedia sein einziger Charthit als Solointerpret (DE 24).',
  '1992 Soloalbum „So Long Celeste“, 1996 „United“ (Produzent Rupert Hine).',
  'Seit 1993 wieder live als Alphaville; seit 2003 letztes verbliebenes Gründungsmitglied.',
  '2001 mit der Band Sputnik Roadhouse im Fernsehfilm „Klassentreffen – Mordfall unter Freunden“ (Sat.1); 2002 Tour mit Night of the Proms.',
  '2003 Gesangsrolle „Der Gesandte“ in der Oper „L’invenzione degli angeli / Die Erfindung der Engel“ von Klaus Schulze und Hermann Schneider.',
  '2005 Duett „Für Dich“ mit DJ Kai Hawaii (im Online-Spiel „Dark Age of Camelot“).',
  '2018 Teilnehmer bei „Sing meinen Song – Das Tauschkonzert“.',
  '2020 Gastsänger bei Renard (Markus Reinhardt, Ex-Wolfsheim): „Hotel“ und „Damn Happy“.',
  '2022 arrangierte er 23 Alphaville-Lieder mit dem Deutschen Filmorchester Babelsberg neu („Eternally Yours“).',
  'Lebt in Berlin.'],
 'quellen': [WP_GOLD_DE, WP_GOLD_EN, WP_BAND_DE, web('Berliner Zeitung: Porträt „Wir waren blutige Amateure“', 'https://www.berliner-zeitung.de/kultur/musik/alphaville-saenger-marian-gold-im-portraet---wir-waren-blutige-amateure--26905504'),
             web('Frankenpost: Marian Gold im Interview', 'https://www.frankenpost.de/inhalt.kunst-und-kultur-marian-gold-von-alphaville-im-interview-man-betritt-immer-wieder-unbekanntes-land.7438c55a-a204-4be3-bdf6-48911d80a19e.html'),
             web('Spiegel einestages: Interview Gold & Lloyd (2019)', 'https://www.spiegel.de/geschichte/alphaville-stars-marian-gold-und-bernhard-lloyd-im-interview-a-1257505.html')],
 'privates_bewusst_weggelassen': 'Familienangaben (Ehe, Kinder) sind in den Quellen vorhanden, aber für eine Fanseite nicht nötig.'
}
speichere('teil-entstehung.json', {'zeitleiste': Z, 'mitglieder': M, 'ehemalige_tourmusiker': TOUR_EHEMALS, 'bandname': {'text': 'Name nach Jean-Luc Godards Science-Fiction-Film „Alphaville“ (1965, dt. „Lemmy Caution gegen Alpha 60“); vorher hieß das Trio „Forever Young“.', 'quellen': [WP_BAND_DE, WP_BAND_EN]}, 'herkunft': {'text': 'Gegründet in Münster; die drei Gründer stammen aus Enger bzw. Herford (Westfalen).', 'quellen': [WP_BAND_DE]}, 'marian_gold': GOLD})
print(len(Z), 'Zeitleiste,', len(M), 'Mitglieder')
