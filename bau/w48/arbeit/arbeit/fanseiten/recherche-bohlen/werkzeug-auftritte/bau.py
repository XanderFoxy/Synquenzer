# Baut bohlen-auftritte.json aus den Roh-Treffern (Wikipedia) und den Suchfunden (auftritte-roh/websuche-notizen.md).
# Aufruf: python3 -I bau.py <recherche-bohlen-ordner>
import json, re, sys, os
from urllib.parse import quote

B = sys.argv[1]
R = os.path.join(B, 'auftritte-roh')

def wp(lang, titel, anker=None):
    u = 'https://%s.wikipedia.org/wiki/%s' % (lang, quote(titel.replace(' ', '_'), safe='_(),.'))
    return u + ('#' + quote(anker.replace(' ', '_')) if anker else '')

Q_HP = wp('de', 'ZDF-Hitparade/Episodenliste')
Q_WD = wp('de', 'Liste der Wettpaten, Künstler, Stadtwetten und Lanz-Challenges der Fernsehshow „Wetten, dass..?“')
Q_MT = wp('de', 'Modern Talking')
Q_DB = wp('de', 'Dieter Bohlen')
Q_EN_DB = wp('en', 'Dieter Bohlen')
Q_EN_BS = wp('en', 'Blue System')
Q_EN_MT = wp('en', 'Modern Talking')
Q_THOMMY = wp('de', 'Thommys Pop Show', 'Peters Pop Show')
Q_F1 = wp('de', 'Formel Eins (Fernsehsendung)')
SL_BS = 'https://www.setlist.fm/setlists/blue-system-43d6df3b.html'
SL_MT = 'https://www.setlist.fm/setlists/modern-talking-4bd6ffb2.html'
SL_DB = 'https://www.setlist.fm/setlists/wd-3bd6d090.html'
FORUM = 'https://www.modern-talking.ru/showthread.php?p=268475&langid=3'
NAROD = 'https://dieterbohlen2010.narod.ru/various/bs_live.htm'
CA_BS = 'https://www.concertarchives.org/bands/blue-system'

def e(datum, kuenstler, art, anlass, ort=None, stadt=None, land='Deutschland', quelle=None, beleg='C', setlist_link=None, hinweis=None, titel=None, datum_text=None):
    d = {'datum': datum, 'datum_text': datum_text, 'kuenstler': kuenstler, 'art': art, 'ort': ort, 'stadt': stadt, 'land': land,
         'anlass': anlass, 'titel': titel, 'quelle': quelle if isinstance(quelle, list) else [quelle], 'beleg': beleg,
         'setlist_link': setlist_link, 'hinweis': hinweis}
    return {k: v for k, v in d.items() if v is not None or k in PFLICHT}

PFLICHT = ('datum', 'ort', 'stadt', 'land', 'anlass', 'quelle', 'setlist_link')
MON = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember']
def sortkey(x):
    if x.get('datum'): return x['datum']
    t = x.get('datum_text') or ''
    m = re.search(r'(\d{2})\.(\d{2})\.(\d{4})', t)
    if m: return '%s-%s-%s' % (m.group(3), m.group(2), m.group(1))
    y = re.search(r'(\d{4})', t); y = y.group(1) if y else '9999'
    for i, mo in enumerate(MON):
        if mo in t: return '%s-%02d-99' % (y, i + 1)
    return y + '-13'

# ---------------- TV ----------------
tv = []
for r in json.load(open(os.path.join(R, 'hitparade_treffer.json'), encoding='utf-8')):
    kue, _, tit = r['eintrag'].partition(':')
    kue = kue.strip(); tit = tit.strip()
    sonder = None; stadt = None
    if 'Phantasialand' in r['kopf']: sonder = 'Sommerhitparade aus dem Phantasialand'; stadt = 'Brühl'
    if 'Hits des Jahres' in r['kopf']: sonder = 'Hits des Jahres 1991'
    if kue == 'Sunday': kue = 'Sunday (Gruppe mit Dieter Bohlen)'
    sl = 'https://www.setlist.fm/setlist/blue-system/1988/zdf-hitparade-berlin-germany-2b51b4e2.html' if r['datum'] == '1988-06-15' else None
    tv.append(e(r['datum'], kue, 'TV', 'ZDF-Hitparade, Folge %s%s' % (r['folge'], (' – ' + sonder) if sonder else ''),
                ort='ZDF-Hitparade' + (' (Phantasialand)' if stadt else ''), stadt=stadt, quelle=Q_HP, beleg='A', titel=tit.replace(' (MAZ)', ''),
                setlist_link=sl, hinweis='MAZ = vorab aufgezeichneter Einspieler' if '(MAZ)' in tit else None))

for r in json.load(open(os.path.join(R, 'wettendass_treffer.json'), encoding='utf-8')):
    m = re.match(r'(Modern Talking|Blue System|Dieter Bohlen)(.*)', r['eintrag'])
    if m: kue = m.group(1); rest = m.group(2).strip()
    else: kue = 'Dieter Bohlen'; rest = r['eintrag']  # z. B. „Mark Medlock mit Dieter Bohlen …“
    rolle = r['rolle']
    if r['folge'] == '129': rolle = 'Künstler'  # Tabellenzeile mit Zusatzspalte, Auftritt laut Liste
    stadt = r['ort'].split('||')[0].strip()
    ortname = None
    mo = re.match(r'(.*?) \((.*)\)', stadt)
    if mo: stadt, ortname = mo.group(1), mo.group(2)
    land = 'Österreich' if stadt == 'Dornbirn' else 'Spanien' if stadt == 'Palma' else 'Deutschland'
    if rolle == 'Künstler':
        anl = 'Wetten, dass..?, Folge %s – Musikauftritt' % r['folge']
        if 'Medley' in rest: anl += ' (Comeback-Auftritt 1998)'
        tit = rest or None
        if kue == 'Dieter Bohlen' and 'Deutschland sucht den Superstar' in rest: tit = 'We Have a Dream (mit den DSDS-Finalisten)'
        if kue == 'Dieter Bohlen' and 'Mark Medlock' in rest: tit = 'You Can Get It (mit Mark Medlock)'
    else:
        anl = 'Wetten, dass..?, Folge %s – Wettpate' % r['folge']; tit = None
        if rest.startswith('und '): anl += ' (zusammen mit %s)' % rest[4:]
    tv.append(e(r['datum'], kue, 'TV', anl, ort=ortname or 'Wetten, dass..?', stadt=stadt, land=land, quelle=Q_WD, beleg='A', titel=tit))
# doppelter Eintrag Folge 169 (Wettpate + Auftritt) bleibt bewusst getrennt

tv += [
    e('1985-01-02', 'Modern Talking', 'TV', 'Tele-Illustrierte (ZDF) – frühe TV-Auftritte mit You’re My Heart, You’re My Soul', quelle='https://www.discogs.com/release/6153478-Modern-Talking-30', beleg='C', titel='You’re My Heart, You’re My Soul', hinweis='Datum nur aus einer Discogs-Inhaltsliste (DVD-Veröffentlichung) und einem Fanforum'),
    e('1985-01-04', 'Modern Talking', 'TV', 'WWF-Club (WDR)', quelle='https://www.discogs.com/release/6153478-Modern-Talking-30', beleg='C', titel='You’re My Heart, You’re My Soul'),
    e('1985-01-21', 'Modern Talking', 'TV', 'Formel Eins (ARD) – erster Auftritt dort, Moderation Ingolf Lück', ort='Bavaria-Film, Studiohalle 10', stadt='Geiselgasteig (bei München)', quelle=['https://schmusa.de/modern-talking-debuet-in-der-formel-1-21-01-1985/', 'https://www.youtube.com/watch?v=dRZRHt4Muak', Q_F1], beleg='B', titel='You’re My Heart, You’re My Soul', hinweis='Aufzeichnungsort der Sendung laut de.wikipedia „Formel Eins“'),
    e(None, 'Modern Talking, Blue System', 'TV', 'Peters Pop Show (ZDF, jährlich vor Weihnachten in der Westfalenhalle aufgezeichnet, bis 1993)', ort='Westfalenhalle', stadt='Dortmund', quelle=Q_THOMMY, beleg='A', datum_text='1980er/1990er, genaue Jahre im Beleg nicht genannt', hinweis='Wikipedia nennt beide als Gäste der Sendung, ohne Jahr. Für Blue System gibt es ein Video „Peters Pop-Show Ende 1991“ (TIDAL) und einen Eintrag Westfalenhalle 16.11.1991 bei concertarchives – ob identisch, ist nicht bestätigt.'),
    e('1988-04-07', 'Blue System', 'TV', 'Formel Eins', ort='Bavaria-Film, Studiohalle 10', stadt='Geiselgasteig (bei München)', quelle=[SL_BS, Q_F1], beleg='C', hinweis='Datum nur aus setlist.fm-Auszug'),
    e('1990-02-21', 'Blue System', 'TV', 'Ihr Einsatz, bitte', stadt='Berlin', quelle=SL_BS, beleg='C'),
    e('1990-08-25', 'Blue System', 'TV', 'Start ins Glück', stadt='Berlin', quelle=SL_BS, beleg='C'),
    e(None, 'Blue System', 'TV', 'Elf 99 (DFF-Jugendsendung)', quelle=SL_BS, beleg='D', datum_text='1990/1991 – setlist.fm-Auszüge nennen 25.08.1990, 14.11.1990 und 22.05.1991, Ort teils „Leipzig“', hinweis='widersprüchlich, vor Nutzung auf setlist.fm prüfen'),
    e('1990-09-09', 'Blue System', 'TV', 'ZDF-Fernsehgarten', stadt='Mainz', quelle='https://www.youtube.com/watch?v=g7v6ucLYUZ0', beleg='C', titel='Love Is Such a Lonely Sword'),
    e('1991-09-07', 'Blue System', 'TV', 'Nimm dir Zeit', quelle='https://www.youtube.com/watch?v=6Q4cjfkC5JI', beleg='C', titel='Déjà vu'),
    e('1991-11-21', 'Blue System', 'TV', 'Der Große Preis (ZDF)', quelle='https://www.youtube.com/watch?v=znx4BIdIve8', beleg='C', titel='Déjà vu'),
    e('1992-02-15', 'Blue System', 'TV', 'Musik liegt in der Luft (ZDF)', quelle='https://www.youtube.com/watch?v=AcWvZuXKk1Q', beleg='C', titel='Romeo and Juliet'),
    e('1992-05-07', 'Blue System', 'TV', 'ARD-Wunschkonzert', quelle='https://www.youtube.com/watch?v=xHvLm1ECPL8', beleg='C', titel='I Will Survive'),
    e('1992-05-14', 'Blue System', 'TV', 'ZDF Länderjournal', quelle='https://www.youtube.com/watch?v=R0UOr3dpY70', beleg='C', titel='I Will Survive'),
    e('1995-10-01', 'Blue System', 'TV', 'MDR DanceHouse', stadt='Leipzig', quelle='https://www.setlist.fm/setlist/blue-system/1995/mdr-dancehouse-leipzig-germany-2b51b40e.html', beleg='C', setlist_link='https://www.setlist.fm/setlist/blue-system/1995/mdr-dancehouse-leipzig-germany-2b51b40e.html'),
    e('2003-03-07', 'Modern Talking', 'TV', 'Countdown Grand Prix', stadt='Kiel', quelle=SL_MT, beleg='C'),
    e('2025-06-21', 'Dieter Bohlen', 'TV', 'Schlagerbooom Open Air (Gast, Duett mit Florian Silbereisen)', stadt='Kitzbühel', land='Österreich', quelle=['https://www.fernsehserien.de/news/schlagerbooom-open-air-2025-diese-gaeste-begruesst-florian-silbereisen-am-21-juni-2025', 'https://www.abendzeitung-muenchen.de/promis/schlagerbooom-florian-silbereisen-singt-im-duett-mit-dieter-bohlen-art-1064062'], beleg='B'),
]

# ---------------- Konzerte / Tourneen ----------------
k = []
# Modern Talking 1985-1987
k.append(e('1987', 'Modern Talking', 'Konzertreihe', 'Zehn Konzerte in der Sowjetunion', stadt='Moskau; Leningrad (heute Sankt Petersburg)', land='Sowjetunion', quelle=['http://www.spiegel.de/kultur/musik/modern-talking-die-russen-moegen-s-anders-a-620893.html', Q_MT], beleg='B', datum_text='1987', hinweis='laut Spiegel Online (24.4.2009) über de.wikipedia; ein russischer Bericht ordnet die 1987er-Konzerte eher Thomas Anders zu – Besetzung daher nicht ganz sicher'))
k.append(e(None, 'Thomas Anders (unter dem Namen Modern Talking)', 'Tournee', 'Nach der Trennung 1987 tourte Anders bis Anfang 1989 unter dem Namen Modern Talking auf mehreren Kontinenten', land=None, quelle=Q_EN_MT, beleg='B', datum_text='1987–1989', hinweis='ohne Bohlen'))

# Blue System
k += [
    e(None, 'Blue System', 'Konzert', 'Erster Bühnenauftritt, veranstaltet von Radio Schleswig-Holstein', ort='Sporthalle Alsterdorf', stadt='Hamburg', quelle='https://www.last.fm/ru/music/Blue+System/+wiki', beleg='C', datum_text='26. März, Jahr nicht eindeutig (vermutlich 1988)'),
    e('1989-08-19', 'Blue System', 'Konzert', 'Auftritt Waldoper (Opera Leśna)', ort='Opera Leśna', stadt='Sopot', land='Polen', quelle=CA_BS + '?year=1989', beleg='C', setlist_link=SL_BS),
    e(None, 'Blue System', 'Tournee', 'Erste Sowjetunion-Tournee, 13 Shows, u. a. Sportkomplex Olimpijski Moskau (Video „Love Me on the Rocks“ dort gedreht)', ort='u. a. Olimpijski', stadt='Moskau u. a.', land='Sowjetunion', quelle=['https://ok.ru/group/52602914078908/topic/64460818494908', 'https://moderntalking.ru/library/der_macher/part7.htm'], beleg='C', datum_text='03.–16.11.1989', hinweis='Zahlen (über 400.000 Besucher) nur aus Fanquellen'),
    e(None, 'Blue System', 'Konzert', 'Konzert in Russland (Videoliste der Fans); ein anderer Bericht nennt ein Konzert am 3. Februar im Olimpijski mit 63.800 Besuchern ohne Jahr', stadt='Moskau?', land='Sowjetunion', quelle=[FORUM, 'https://tabloid.net.ru/iz-rossii-s-lyubovyu-zamorskie-zvezdy-na-gastrolyax-v-sssr/'], beleg='D', datum_text='02.02.1990 (Fanliste) / 3. Februar (Jahr offen)'),
    e(None, 'Blue System', 'Tournee', 'Zweite Sowjetunion-Tournee, 21 Konzerte, u. a. Minsk (Juni 1990), Kaunas, Kiew, Tallinn, Riga, Leningrad', land='Sowjetunion (heute u. a. Belarus, Litauen, Ukraine, Estland, Lettland, Russland)', quelle=['https://moderntalking.ru/library/der_macher/part7.htm', 'https://vk.ru/@mt_world-diter-bolen-i-blue-system-v-minske-iun-1990-goda-vospominani', NAROD], beleg='C', datum_text='Mitte Mai – 14.06.1990', hinweis='Mitschnitte: Kaunas https://www.youtube.com/watch?v=KvjdA3eloh4 , Kiew https://www.youtube.com/watch?v=QjR2LyGq8Kg (Nutzer-Uploads)'),
    e(None, 'Blue System', 'Konzertreihe', 'Sieben Konzerte in der DDR direkt nach der Sowjetunion-Tournee', land='DDR', quelle=['https://www.oocities.org/dieterbohlen_web/biography3.html', NAROD], beleg='C', datum_text='Juni/Juli 1990'),
    e(None, 'Blue System', 'Festival', '1. Leipziger Tanzhouse-Festival, Blue System als Hauptgast (laut Fanbiografie 60.000 Zuschauer)', stadt='Leipzig', land='DDR', quelle=['https://www.oocities.org/dieterbohlen_web/biography3.html', 'http://www.modern-talking.ru/showthread.php?t=2546', NAROD], beleg='D', datum_text='21.07.1990 (Fanbiografie/Forum) oder 29.06.1990 (Fan-Konzertliste)', hinweis='Datum widersprüchlich; Video „Blue System Leipzig – 1990“: https://www.youtube.com/watch?v=JBBYOTJZB0c'),
    e('1990-07-21', 'Blue System', 'Konzert', 'Open Air', ort='Freilichtbühne Kirschweg', stadt='Magdeburg', land='DDR', quelle=NAROD, beleg='C', hinweis='nur eine Fan-Konzertliste; kollidiert mit dem Leipzig-Datum 21.07.1990'),
    e('1990-09-15', 'Blue System', 'Konzert', 'Konzert', stadt='Kaunas', land='Sowjetunion (Litauen)', quelle=SL_BS, beleg='C', hinweis='setlist.fm-Auszug; Mitschnitte „live in Kaunas 1990“ sind nicht datiert'),
    e(None, 'Blue System', 'Konzerte', 'Konzerte in Moskau', stadt='Moskau', land='Sowjetunion', quelle=CA_BS + '?year=1991', beleg='C', datum_text='April und 01.06.1991 (Olimpijski)'),
    e(None, 'Blue System', 'Konzert', 'Konzert', ort='Westfalenhalle', stadt='Dortmund', quelle=CA_BS + '?year=1991', beleg='C', datum_text='Juni 1991 und 16.11.1991'),
    e('1991-07-21', 'Blue System', 'Konzert', 'Konzert am Knappensee (Badesee mit Strandbad, Lausitz)', ort='Knappensee', stadt='Lohsa/Hoyerswerda (Lausitz)', land='Deutschland (Sachsen)', quelle=FORUM, beleg='C', hinweis='Eintrag in einer Fan-Videoliste („Konzert am Knappensee am 21.07.1991“)'),
    e('1991-12-31', 'Blue System', 'Konzert', 'Silvesterkonzert', ort='Europahalle', stadt='Castrop-Rauxel', quelle=CA_BS + '?year=1991', beleg='C'),
    e('1992-04-18', 'Blue System', 'Konzert', 'Konzert', stadt='Rostock', quelle=FORUM, beleg='C'),
    e('1992-07-25', 'Blue System', 'Konzert', 'Konzert (Ausschnitte als Video)', stadt='Leipzig', land='Deutschland (Sachsen)', quelle='https://www.youtube.com/watch?v=dbbvMRqSG0Y', beleg='C'),
    e('1992-08-01', 'Blue System', 'Konzert', 'Konzert (fast vollständiger VHS-Mitschnitt)', stadt='Walddrehna (bei Luckau)', land='Deutschland (Brandenburg)', quelle=['https://www.youtube.com/watch?v=-v2YCBeBgJc', 'https://www.youtube.com/watch?v=SpXWPYzH5Z0', FORUM], beleg='C'),
    e('1992-08-08', 'Blue System', 'Konzert', 'Konzert (Fan-Videoliste, ca. 76 min)', stadt='Dresden', land='Deutschland (Sachsen)', quelle=FORUM, beleg='C'),
    e('1992-10-04', 'Blue System', 'Konzert', 'Konzert', stadt='Gelsenkirchen', quelle=FORUM, beleg='C'),
    e('1992-10-17', 'Blue System', 'Konzert', 'Konzert', stadt='Norderstedt', quelle=FORUM, beleg='C'),
]
bsd = [('1993-05-06', 'Cottbus', 'Brandenburg'), ('1993-05-19', 'Altenburg', 'Thüringen'), ('1993-07-02', 'Dülmen', 'Nordrhein-Westfalen'),
       ('1993-07-09', 'Essen', 'Nordrhein-Westfalen'), ('1993-09-18', 'Castrop-Rauxel', 'Nordrhein-Westfalen'), ('1993-09-25', 'Lauchhammer', 'Brandenburg'),
       ('1993-09-26', 'Rostock', 'Mecklenburg-Vorpommern'), ('1993-10-28', 'Magdeburg', 'Sachsen-Anhalt'), ('1993-10-29', 'Erfurt', 'Thüringen'),
       ('1993-10-30', 'Berlin', 'Berlin'), ('1993-10-31', 'Leipzig', 'Sachsen'), ('1993-11-03', 'Cottbus', 'Brandenburg'),
       ('1993-11-05', 'Wismar', 'Mecklenburg-Vorpommern'), ('1993-11-06', 'Freiberg', 'Sachsen')]
for d, st, bl in bsd:
    k.append(e(d, 'Blue System', 'Konzert', '„Backstreet Dreams“-Tour 1993', stadt=st, land='Deutschland (%s)' % bl, quelle=[FORUM, NAROD] if st == 'Freiberg' else FORUM, beleg='C',
               hinweis='Europahalle laut concertarchives' if st == 'Castrop-Rauxel' else None))
k.append(e(None, 'Blue System', 'Konzerte', '„Backstreet Dreams“-Tour 1993, weitere Stationen', stadt='Bonn; Köln', quelle=NAROD, beleg='C', datum_text='Herbst 1993, Tage nicht genannt'))
k += [
    e('1994-12-09', 'Blue System', 'Konzert', 'Konzert (Video „Concert in Bad Blankenburg“)', stadt='Bad Blankenburg', land='Deutschland (Thüringen)', quelle='https://www.allformusic.fr/blue-system/concerts', beleg='C'),
    e('1997-03-08', 'Blue System', 'Konzert', 'Konzert', ort='Kremlpalast', stadt='Moskau', land='Russland', quelle=SL_BS, beleg='C'),
    e('1998-03-21', 'Blue System', 'Konzert', 'Konzert', ort='Eesti Näitused', stadt='Tallinn', land='Estland', quelle='https://www.setlist.fm/setlist/blue-system/1998/eesti-naitused-tallinn-estonia-43c7fbf7.html', beleg='C', setlist_link='https://www.setlist.fm/setlist/blue-system/1998/eesti-naitused-tallinn-estonia-43c7fbf7.html'),
]

# Modern Talking 1998 Back for Good Tour (unbelegt)
bfg = open(os.path.join(R, 'en_bfg_tour_alt.wiki'), encoding='utf-8').read()
rows = re.findall(r'\|(\w+ \d+, 1998)\n\|(?:\[\[)?([^\]\n|]+)(?:\|([^\]\n]+))?(?:\]\])?', bfg)
mon = {'January': 1, 'February': 2, 'March': 3, 'April': 4, 'May': 5, 'June': 6, 'July': 7, 'August': 8, 'September': 9, 'October': 10, 'November': 11, 'December': 12}
de_st = {'Vienna': 'Wien', 'Munich': 'München', 'Prague': 'Prag', 'Moscow': 'Moskau', 'Tokyo': 'Tokio', 'Beijing': 'Peking', 'Cape Town': 'Kapstadt', 'Furth im Wald': 'Furth im Wald', 'Samara, Russia': 'Samara'}
bfg_termine = []
for dt, a, b in rows:
    mname, day, _ = re.split(r'[ ,]+', dt)
    iso = '1998-%02d-%02d' % (mon[mname], int(day))
    st = de_st.get(a.strip(), (b or a).strip())
    bfg_termine.append({'datum': iso, 'stadt': st})
k.append(e(None, 'Modern Talking', 'Tournee', '„Back for Good“-Tour 1998 (Comeback-Tour), Start Magdeburg, Ende Silvester – Teilnehmerin im Chor laut Artikel Nadja Abd el Farrag; DVD/VHS aus Budapest und Moskau', land='Europa, Asien, Afrika', quelle='https://en.wikipedia.org/w/index.php?oldid=960441400', beleg='D', datum_text='07.05.–31.12.1998',
           hinweis='Termine stammen aus einem gelöschten, ausdrücklich unbelegten englischen Wikipedia-Artikel; Einzeldaten (z. B. Chemnitz 10.05., Leipzig 14.05.1998) und die Zahl „300.000 in Budapest“ sind NICHT bestätigt. Endpunkt laut Text Wels (Österreich), laut Tabelle Moskau.'))
k[-1]['termine_unbelegt'] = bfg_termine
k += [
    e('2002-10-23', 'Modern Talking', 'Konzert', 'Konzert', stadt='Sankt Petersburg', land='Russland', quelle=SL_MT, beleg='C'),
    e('2002-12-31', 'Modern Talking', 'Konzerte', 'Zwei Auftritte in der Silvesternacht', stadt='Moskau', land='Russland', quelle=Q_MT, beleg='A', hinweis='de.wikipedia mit Beleg Bohlen/Kessler „Hinter den Kulissen“ (2003)'),
    e('2003-06-07', 'Modern Talking', 'Konzert', 'Tourauftakt; Bohlen verkündet vor 25.000 Zuschauern die Auflösung des Duos', stadt='Rostock', quelle=Q_MT, beleg='A', hinweis='Spielstätte im Beleg nicht genannt'),
    e('2003-06-21', 'Modern Talking', 'Konzert', 'Letztes Modern-Talking-Konzert (vertraglich nicht absagbar)', ort='Parkbühne Wuhlheide', stadt='Berlin', quelle=[SL_MT, Q_MT, 'https://www.roughtrade.com/gb/artist/modern-talking'], beleg='B', hinweis='de.wikipedia: „zwei Wochen später in Berlin“; Ort und Tag laut setlist.fm/Rough Trade'),
]

# Bohlen solo
k += [
    e('2019-03-14', 'Dieter Bohlen', 'Konzert', 'Konzert mit Band (Modern-Talking-Hits)', ort='Crocus City Hall', stadt='Moskau', land='Russland', quelle='https://www.tt.com/artikel/15425070/fuer-zwei-konzerte-dieter-bohlen-laesst-modern-talking-aufleben', beleg='B'),
    e('2019-08-31', 'Dieter Bohlen', 'Konzert', 'Bühnen-Comeback nach 16 Jahren, erstes Solokonzert mit den Liedern des „Mega Album“', ort='Zitadelle Spandau', stadt='Berlin', quelle=[Q_DB, 'https://www.morgenpost.de/kultur/article226949005/Dieter-Bohlen-live-in-der-Zitadelle-Spandau-Berlin-Duenn-gehaucht-bis-gekraechzt.html'], beleg='A', hinweis='de.wikipedia schreibt „September 2019“; Bericht der Morgenpost vom 1.9.2019, Tag 31.8. laut Presse-Suchauszug'),
    e('2019-10-05', 'Dieter Bohlen', 'Konzert', '„Mega Tour“ 2019', ort='SAP Arena', stadt='Mannheim', quelle='https://www.echo24.de/people/dieter-bohlen-mega-ueberraschung-infos-tour-tickets-terminen-zr-11883739.html', beleg='B'),
    e('2019-11-02', 'Dieter Bohlen', 'Konzert', '„Mega Tour“ 2019', ort='Mercedes-Benz Arena (heute Uber Eats Music Hall)', stadt='Berlin', quelle='https://www.uber-eats-music-hall.de/en/events/tickets/detail/dieter-bohlen/2019-11-02-2000', beleg='A'),
    e('2019-11-16', 'Dieter Bohlen', 'Konzert', '„Mega Tour“ 2019', stadt='Dortmund', quelle='https://www.echo24.de/people/dieter-bohlen-mega-ueberraschung-infos-tour-tickets-terminen-zr-11883739.html', beleg='B'),
    e(None, 'Dieter Bohlen', 'Konzert', '„Mega Tour“ 2019', stadt='Wien', land='Österreich', quelle='https://www.abendzeitung-muenchen.de/inhalt.fans-sind-enttaeuscht-dieter-bohlen-sagt-konzerte-ab.3888fac5-a9e3-4373-a67c-cfbab021b9e1.html', beleg='B', datum_text='November/Dezember 2019'),
    e('2019-12-07', 'Dieter Bohlen', 'Konzert', '„Mega Tour“ 2019, letzter Termin', ort='Olympiahalle', stadt='München', quelle=['https://www.olympiapark.de/en/events/dieter-bohlen-n213', 'https://www.jambase.com/show/dieter-bohlen-olympiahalle-20191207'], beleg='A', hinweis='Teil-Setlist bei JamBase'),
    e(None, 'Dieter Bohlen', 'Absage', 'Für 2020 geplante Konzerte abgesagt (mehr Zeit für die Familie)', land=None, quelle='https://www.abendzeitung-muenchen.de/inhalt.fans-sind-enttaeuscht-dieter-bohlen-sagt-konzerte-ab.3888fac5-a9e3-4373-a67c-cfbab021b9e1.html', beleg='B', datum_text='2020'),
    e('2022-08-06', 'Dieter Bohlen', 'Festival', 'Festival „Lieblingslieder“', ort='Rheinaue', stadt='Bonn', quelle=['https://www.nau.ch/people/welt/dieter-bohlen-plant-ruckkehr-auf-die-buhne-mit-seinen-hits-66237533', 'https://www.promiflash.de/news/2022/08/07/comeback-dieter-bohlen-singt-seine-modern-talking-songs.html'], beleg='B'),
]
pm23 = 'https://sparkassenpark.de/app/uploads/2022/08/PM_DAS-GROeSSTE-COMENBACK-ALLER-ZEITEN_Dieter-Bohlen-1.pdf'
ev23 = 'https://www.eventim.de/magazin/rock-pop/grosse-live-tour-2023-dieter-bohlen-kuendigt-das-groesste-comeback-aller-zeiten-an'
t23 = [('2023-04-16', 'Max-Schmeling-Halle', 'Berlin', 'Deutschland', 'Tourauftakt, ca. 4.200 Zuschauer (Abendzeitung)'),
       ('2023-04-19', 'Quarterback Immobilien Arena', 'Leipzig', 'Deutschland', None), ('2023-04-21', 'Wunderino Arena', 'Kiel', 'Deutschland', 'teils 22.04. angegeben'),
       ('2023-04-22', 'Sporthalle', 'Hamburg', 'Deutschland', None), ('2023-04-25', 'Westfalenhalle', 'Dortmund', 'Deutschland', None),
       ('2023-04-29', 'GETEC Arena', 'Magdeburg', 'Deutschland', None), ('2023-04-30', 'Messe', 'Erfurt', 'Deutschland', None),
       ('2023-05-01', 'Mitsubishi Electric Halle', 'Düsseldorf', 'Deutschland', None), (None, 'DAS STADTWERK.Donau-Arena', 'Regensburg', 'Deutschland', 'Zusatzshow Mai 2023 (Stand Januar 2023), Tag in den Auszügen uneinheitlich'),
       ('2023-05-05', 'JOYNEXT Arena', 'Dresden', 'Deutschland', None), (None, 'StadtHalle', 'Rostock', 'Deutschland', 'Zusatzshow Mai 2023 (Stand Januar 2023), Tag in den Auszügen uneinheitlich'),
       ('2023-05-07', 'Palladium', 'Köln', 'Deutschland', 'teils 08.05. angegeben'), ('2023-05-08', 'Hallenstadion', 'Zürich', 'Schweiz', 'teils 09.05. angegeben'),
       ('2023-05-09', 'Wiener Stadthalle', 'Wien', 'Österreich', 'als letzte Tour angekündigt; Enddaten in den Quellen uneinheitlich')]
for d, o, st, la, h in t23:
    q = [pm23, ev23]
    if st == 'Berlin': q.append('https://www.abendzeitung-muenchen.de/kultur/musik/dieter-bohlen-feiert-in-berlin-den-auftakt-seiner-comeback-tour-art-894784')
    if 'Zusatz' in (h or '') or st == 'Dresden': q = ['https://www.berliner-kurier.de/show/dieter-bohlen-wieder-auf-tour-jetzt-stehen-die-termine-fest-und-es-gibt-eine-traurige-nachricht-wo-der-poptitan-auftritt-wie-sie-an-tickets-kommen-li.255605'] + q
    q.append('https://www.bigfm.de/nachrichten/musiknews/dieter-bohlen-abschiedstour-in-2023-mit-pietro-lombardi')
    k.append(e(d, 'Dieter Bohlen', 'Konzert', 'Tour „Dieter Bohlen – Live 2023 – Das größte Comeback aller Zeiten“ (angekündigt mit Pietro Lombardi)', ort=o, stadt=st, land=la, quelle=q, beleg='A' if d else 'C', datum_text='Mai 2023' if not d else None,
               hinweis=(h + '; ' if h else '') + 'Termine laut Veranstalter-Ankündigung; Durchführung einzeln nicht geprüft'))
k += [
    e('2024-08-09', 'Dieter Bohlen', 'Festival', '„40 Jahre Modern Talking“ beim Live am Harz Open Air', ort='Live am Harz Open Air', quelle='https://www.concertarchives.org/bands/dieter-bohlen?page=2', beleg='C'),
    e('2025-03-16', 'Dieter Bohlen', 'Konzert', 'Konzert', ort='Ergo Arena', stadt='Danzig (Gdańsk)', land='Polen', quelle=SL_DB, beleg='C'),
    e('2025-06-06', 'Dieter Bohlen', 'Konzert', 'Open Air', ort='Stadtplatz', stadt='Aarberg', land='Schweiz', quelle=SL_DB, beleg='C'),
    e('2025-09-26', 'Dieter Bohlen', 'Konzert', 'Tour „Dieter Bohlen live 2025 – Jetzt oder nie“ (Ende September bis Mitte Oktober 2025)', ort='Sporthalle', stadt='Hamburg', quelle='https://shazam.com/artist/dieter-bohlen/2627866/events', beleg='C', hinweis='Shazam zählte 12 Konzerte 2025 (Deutschland, Österreich, Litauen)'),
    e('2025-10-09', 'Dieter Bohlen', 'Konzert', 'Tour „Dieter Bohlen live 2025 – Jetzt oder nie“', ort='Stadthalle Zwickau', stadt='Zwickau', land='Deutschland (Sachsen)', quelle='https://arena-ticket.com/en/dieter-bohlen-live-2025-jetzt-oder-nie-zwickau-stadthalle-zwickau-09-10-2025-2000-uhr/', beleg='A', hinweis='Ticketseite; Durchführung nicht geprüft'),
    e(None, 'Dieter Bohlen', 'Festival', '„Die 80er Live 2025“', ort='Veltins-Arena', stadt='Gelsenkirchen', quelle=SL_DB, beleg='C', datum_text='2025, Tag offen'),
    e(None, 'Dieter Bohlen', 'Absage/Streit', 'Bericht des litauischen Rundfunks LRT: zwei Bohlen-Konzerte in Litauen abgesagt; Bohlen erklärte, es seien dort nie Konzerte geplant gewesen', land='Litauen', quelle=[Q_EN_DB, 'https://www.musikexpress.de/dieter-bohlen-litauen-konzerte-skandal-dementi-3175637/', 'https://www.ukrinform.net/rubric-society/4104338-lithuania-cancels-concerts-by-former-modern-talking-member-dieter-bohlen-following-his-statements-about-dream-team-with-russia.html'], beleg='B', datum_text='März 2026'),
    e('2026-07-10', 'Dieter Bohlen', 'Konzert', '„Dieter Bohlen – Live mit Band – Sommer Open Air“', ort='Peißnitzinsel', stadt='Halle (Saale)', quelle=['https://www.eventim.de/en/event/dieter-bohlen-live-mit-band-sommer-open-air-halle-saale-peissnitzinsel-21110772/', 'https://www.news.de/promis/856645086/dieter-bohlen-tour-2026-2027-konzert-termine-und-tickets-fuer-tournee-und-auftritte-in-halle-saale-nordhorn-und-co-stand-22-02-2026/1/'], beleg='A', hinweis='ein Suchauszug nannte den 10.10.2026 – vermutlich Verwechslung mit Bochum; Durchführung nicht geprüft'),
    e('2026-08-15', 'Dieter Bohlen', 'Konzert', '„Sommer Open Air 2026 – 25 No. 1 Hits von Modern Talking und Blue System“, mit siebenköpfiger Band', ort='Festwiese Bentheimer Eisenbahn', stadt='Nordhorn', quelle='https://www.regioactive.de/konzert/dieter-bohlen-sommer-open-air-2026-nordhorn-festwiese-bentheimer-eisenbahn-2026-08-15-tickets-1nDVGSWLvH', beleg='A', hinweis='Ticketportal; Durchführung nicht geprüft'),
    e('2026-08-21', 'Dieter Bohlen', 'Konzert', '„Das (fast) Heimspiel – Sommer Open Air 2026“', ort='Freilichtbühne Wiesmoor', stadt='Wiesmoor', quelle='https://www.news.de/promis/856645086/dieter-bohlen-tour-2026-2027-konzert-termine-und-tickets-fuer-tournee-und-auftritte/1/', beleg='B', hinweis='Durchführung nicht geprüft'),
    e('2026-10-10', 'Dieter Bohlen', 'Konzert', '„Dieter Bohlen & Band – Der Poptitan live in Bochum“', ort='RuhrCongress', stadt='Bochum', quelle=['https://www.regioactive.de/konzert/dieter-bohlen-band-der-poptitan-live-in-bochum-ruhrcongress-2026-10-10-mbWNKTPcfg', 'https://www.mvp.de/bochum/veranstaltungen/dieter-bohlen-band-der-poptitan-live-in-bochum/'], beleg='D', hinweis='ein Ticketeintrag führt den Termin als abgesagt – Status offen'),
]

# ---------------- aktuell / künftig (Stand 29.11.2026) ----------------
EV27 = 'https://www.eventim.de/artist/dieter-bohlen/dieter-bohlen-cheri-cheri-lady-tour-2027-3490656/'
kuenftig = [
    e('2027-05-21', 'Dieter Bohlen', 'Konzert', '„Cheri Cheri Lady Tour 2027“ – Auftakt', ort='Uber Eats Music Hall', stadt='Berlin', quelle=[EV27, 'https://www.berlin.de/tickets/pop-rock/dieter-bohlen-cheri-cheri-lady-tour-2027-7b1923d9-dbee-4e8b-b57c-9b70fafbe9a1/', 'https://www.mvp.de/berlin/veranstaltungen/dieter-bohlen-cheri-cheri-lady-tour-2027-uber-eats-music-hall/'], beleg='A', hinweis='berlin.de führt zwei Berliner Einträge; 20 Uhr'),
    e('2027-05-22', 'Dieter Bohlen', 'Konzert', '„Cheri Cheri Lady Tour 2027“', ort='Rudolf Weber-Arena', stadt='Oberhausen', quelle=[EV27, 'https://www.netzwelt.de/news/260611-dsds-juror-dieter-bohlen-2027-tour-dann-spielt-pop-titan-eurer-stadt.html'], beleg='A'),
    e('2027-05-26', 'Dieter Bohlen', 'Konzert', '„Cheri Cheri Lady Tour 2027“', ort='Circus-Krone-Bau', stadt='München', quelle=[EV27, 'https://www.regioactive.de/konzert/dieter-bohlen-cheri-lady-tour-2027-muenchen-circus-krone-bau-2027-05-26-tickets-l9WbGFQ8nc', 'https://www.in-muenchen.de/events/dieter-bohlen-circus-krone.html'], beleg='A'),
    e('2027-05-28', 'Dieter Bohlen', 'Konzert', '„Cheri Cheri Lady Tour 2027“', ort='Sporthalle', stadt='Hamburg', quelle=[EV27, 'https://www.regioactive.de/konzert/dieter-bohlen-cheri-lady-tour-2027-hamburg-sporthalle-2027-05-28-tickets-wJ6hwvVxLd', 'https://www.mvp.de/hamburg/veranstaltungen/dieter-bohlen-cheri-cheri-lady-tour-2027-sporthalle-hamburg/'], beleg='A'),
    e('2027-05-29', 'Dieter Bohlen', 'Konzert', '„Cheri Cheri Lady Tour 2027“', ort='GETEC Arena', stadt='Magdeburg', quelle=[EV27, 'https://www.regioactive.de/konzert/dieter-bohlen-cheri-lady-tour-2027-magdeburg-getec-arena-2027-05-29-tickets-dcJ7fVKzxX'], beleg='A'),
    e('2027-08-13', 'Dieter Bohlen', 'Konzert', 'Open Air (im Vorverkauf)', ort='Volksparkstadion Rheinhausen', stadt='Duisburg', quelle='https://www.netzwelt.de/news/260611-dsds-juror-dieter-bohlen-2027-tour-dann-spielt-pop-titan-eurer-stadt.html', beleg='B', hinweis='nur ein Pressebericht; auf eventim prüfen'),
]
for x in kuenftig: x['stand'] = '2026-11-29'

# ---------------- Staubelsbad ----------------
kand = [
    {'rang': 1, 'ort': 'Freiberg', 'region': 'Mittelsachsen (rund 35 km von Döbeln)', 'datum': '1993-11-06', 'anlass': 'Blue System, „Backstreet Dreams“-Tour 1993', 'quelle': [FORUM, NAROD], 'beleg': 'C', 'lautaehnlichkeit': 'gering', 'begruendung': 'einziger belegter Blue-System-Termin im Landkreis Mittelsachsen'},
    {'rang': 2, 'ort': 'Knappensee (Strandbad, Lausitz)', 'region': 'Sachsen (Landkreise Bautzen/Görlitz)', 'datum': '1991-07-21', 'anlass': 'Blue System, Konzert am Knappensee', 'quelle': [FORUM], 'beleg': 'C', 'lautaehnlichkeit': 'gering (aber Badesee/Strandbad – passt zu „…bad“)', 'begruendung': 'einziger belegter Sommer-Auftritt an einem Badesee in Sachsen'},
    {'rang': 3, 'ort': 'Dresden', 'region': 'Sachsen', 'datum': '1992-08-08', 'anlass': 'Blue System, Sommerkonzert', 'quelle': [FORUM], 'beleg': 'C', 'lautaehnlichkeit': 'keine', 'begruendung': 'belegter Sommer-Termin in Sachsen; Spielort nicht genannt (Freibad/Open Air denkbar, aber unbelegt)'},
    {'rang': 4, 'ort': 'Leipzig', 'region': 'Sachsen', 'datum': '1990 (Tanzhouse-Festival 29.06. oder 21.07.), 1992-07-25, 1993-10-31', 'anlass': 'Blue System, Festival und Konzerte', 'quelle': ['https://www.oocities.org/dieterbohlen_web/biography3.html', 'https://www.youtube.com/watch?v=dbbvMRqSG0Y', FORUM], 'beleg': 'C', 'lautaehnlichkeit': 'keine', 'begruendung': 'häufigster sächsischer Ort in den Fanlisten; 1990 noch DDR'},
    {'rang': 5, 'ort': 'Bad Blankenburg', 'region': 'Thüringen (Saalfeld-Rudolstadt)', 'datum': '1994-12-09', 'anlass': 'Blue System, Konzert', 'quelle': ['https://www.allformusic.fr/blue-system/concerts'], 'beleg': 'C', 'lautaehnlichkeit': 'mittel („…b…bad“-Klang, enthält „Bad“)', 'begruendung': 'einziger belegter Blue-System-Ort mit „Bad“ im Namen in Ostdeutschland, aber nicht in Sachsen'},
    {'rang': 6, 'ort': 'Walddrehna', 'region': 'Brandenburg (bei Luckau, nahe Sachsen)', 'datum': '1992-08-01', 'anlass': 'Blue System, Open-Air-Konzert (VHS-Mitschnitt)', 'quelle': ['https://www.youtube.com/watch?v=-v2YCBeBgJc'], 'beleg': 'C', 'lautaehnlichkeit': 'gering', 'begruendung': 'kleiner Ort, Sommer 1992, gut dokumentiert'},
    {'rang': 7, 'ort': 'Altenburg', 'region': 'Thüringen (an der Grenze zu Sachsen)', 'datum': '1993-05-19', 'anlass': 'Blue System, „Backstreet Dreams“-Tour', 'quelle': [FORUM], 'beleg': 'C', 'lautaehnlichkeit': 'keine', 'begruendung': 'nahe Mittelsachsen'},
]
kand_unbelegt = [
    {'ort': 'Stausee Baderitz (Zschaitz-Ottewig, bei Döbeln)', 'grund': 'nur Lautähnlichkeit „Stau…bad…“; KEIN Beleg für einen Blue-System-Auftritt gefunden'},
    {'ort': 'Bad Staffelstein (Oberfranken, Bayern)', 'grund': 'nur Lautähnlichkeit „Staffels-bad“; KEIN Beleg, liegt nicht in Ostdeutschland'},
    {'ort': '„Stadtbad“ oder „Strandbad“ als Spielort', 'grund': 'möglicherweise kein Ortsname, sondern ein Freibad/Stadtbad (z. B. Sommer-Open-Air 1990–1993); KEIN Beleg'},
]

daten = {
    'titel': 'Auftritte von Modern Talking, Blue System und Dieter Bohlen (Chronologie)',
    'stand': '2026-11-29',
    'belegstufen': {
        'A': 'Wikipedia-Liste/-Artikel mit Einzelnachweis, Veranstalter- oder Ticketseite (offiziell)',
        'B': 'Presse- oder Nachrichtenbericht (über Suchmaschinen-Auszug gelesen)',
        'C': 'Fan-Datenbank, Fanforum, setlist.fm/concertarchives oder Video-Titel – unbestätigt',
        'D': 'widersprüchlich oder ausdrücklich unbelegt – nur als Spur verwenden',
    },
    'methode': [
        'Wikipedia (de/en) direkt abgerufen und maschinell ausgewertet: ZDF-Hitparade-Episodenliste, Wetten-dass-Künstlerliste, Artikel Modern Talking, Dieter Bohlen, Thommys Pop Show, alte Fassung „Back for Good Tour“.',
        'setlist.fm, concertarchives.org, eventim, Fanseiten waren aus der Arbeitsumgebung nicht abrufbar; deren Angaben stammen aus Suchmaschinen-Auszügen und sind vor Veröffentlichung auf der Originalseite zu prüfen.',
        'Nichts ergänzt, was nicht in einer Quelle stand; Unsicheres ist als Belegstufe C/D markiert.',
    ],
    'setlist_kuenstlerseiten': {'Blue System': SL_BS, 'Modern Talking': SL_MT, 'Dieter Bohlen': SL_DB},
    'tv_auftritte': sorted(tv, key=sortkey),
    'konzerte_und_tourneen': sorted(k, key=sortkey),
    'aktuelle_und_kuenftige_termine': kuenftig,
    'kandidaten_staubelsbad': kand,
    'kandidaten_staubelsbad_nur_lautaehnlich_ohne_beleg': kand_unbelegt,
    'staubelsbad_fazit': 'Kein Ort namens „Staubelsbad“ und kein Blue-System-Auftritt mit ähnlich klingendem Namen belegt. Belegte Blue-System-Auftritte in Sachsen 1990–1995: Leipzig (1990, 1992, 1993, 1995 TV), Knappensee (21.07.1991), Dresden (08.08.1992), Freiberg (06.11.1993). Hilfreich wären Jahr, Jahreszeit und ob es ein Freibad/See war.',
    'offene_punkte': [
        'concertarchives nennt für den 17.11.1989 Blue System bei „Wetten, dass..?“ in der Deutschlandhalle Berlin bzw. „Peters Pop Show“ in der Westfalenhalle – die Wikipedia-Liste der Wetten-dass-Künstler führt Blue System 1989 nicht. Nicht übernommen.',
        'Tourdaten Modern Talking 1999–2001 (z. B. „Alone Tour“ 1999) nicht belegt gefunden.',
        'Durchführung der Bohlen-Termine 2026 (Halle, Nordhorn, Wiesmoor, Bochum) nicht geprüft; Bochum teils als abgesagt gelistet.',
        'Einzelne setlist.fm-Setlist-Links nur dort eingetragen, wo die genaue Seiten-Adresse bekannt war; sonst Künstlerseite nutzen.',
    ],
}
out = os.path.join(B, 'bohlen-auftritte.json')
json.dump(daten, open(out, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(out, len(tv), 'TV', len(k), 'Konzerte', len(kuenftig), 'künftig', len(bfg_termine), 'BfG-Termine')
