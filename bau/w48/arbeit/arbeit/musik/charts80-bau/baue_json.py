import json, re, sys, os, urllib.parse
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
os.chdir(os.path.dirname(os.path.abspath(__file__)))
ZIEL = '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/daten/charts-1980er.json'

tab = json.load(open('tabelle.json'))
alb = json.load(open('alben_info.json'))
de_listen = {y: json.load(open(f'listen/de_nr1_{y}.json'))['url'] for y in range(1980, 1990)}

rec = {}
for fn in ['texte_A.txt', 'texte_B.txt', 'texte_C.txt', 'texte_D.txt', 'texte_E.txt']:
    for z in open(fn, encoding='utf-8'):
        if z.startswith('#') or not z.strip():
            continue
        p = z.rstrip('\n').split('|')
        assert len(p) == 10, (fn, p[0])
        rec[int(p[0])] = dict(art=p[1], erst_titel=p[2], erst_jahr=int(p[3]), label=p[4], album=p[5],
                              album_jahr=int(p[6]), sicher=p[7], hintergrund=p[8], kaufhinweis=p[9])

# --- Korrekturen nach Abgleich ---
LABEL = {1: None, 2: 'CBS', 4: None, 5: 'Vertigo', 9: None, 13: None, 15: 'Full Moon / Epic', 24: 'EMI Electrola',
         30: 'Papagayo', 48: 'Wheatley (Australien)', 57: 'RCA', 85: 'Wheatley', 96: 'PWL / Mushroom', 98: 'WEA',
         99: 'Hed Arzi (Israel); in Deutschland Teldec', 104: 'EMI-Manhattan', 105: 'Mercury / Metronome', 109: None,
         110: 'je nach Land verschieden (u. a. Carrere, BCM)', 112: 'Virgin'}
for n, l in LABEL.items():
    rec[n]['label'] = l if l else '-'
rec[30].update(erst_jahr=1981, album='', album_jahr=0,
               kaufhinweis='Quellen uneinheitlich: de-Wikipedia nennt 1981 und das Album „Bitte Musik“, en-Wikipedia 1982 (Papagayo) ohne Album. Im Shop nach der Single bzw. dem frühesten Andy-Borg-Album mit dem Titel suchen.')
rec[89]['album_jahr'] = 1989
rec[89]['kaufhinweis'] = 'Die Single erschien Ende 1986, das Album „François“ laut Wikipedia erst 1989.'
rec[113]['album_jahr'] = 1980
rec[139].update(album='', album_jahr=0,
                kaufhinweis='Zuerst als Single (Februar 1982). Auf der ersten Ausgabe des Debütalbums „Trio“ (1981) fehlte der Titel; spätere Ausgaben enthalten ihn.')
EN_FALSCH = {13}                 # en-Treffer gehört zu einem anderen Lied
ALBUM_FALSCH = {13, 78, 100, 156, 188, 230, 44, 191}   # Album-Artikel passt nicht zur Hit-Fassung
CHARTS_UNSICHER = {10, 20, 43, 78, 21, 42, 44, 79, 92, 93, 100, 101, 106, 107, 156, 180, 191, 56}

ORIGINAL = {
    10: ('Oliver Onions', 1980, 'italienisch-englisches Original'),
    18: ('Jackie DeShannon', 1975, 'erste Aufnahme'),
    20: ('Electronica’s', 1980, 'Instrumental-Fassung der Ententanz-Melodie (Melodie: Werner Thomas)'),
    19: ('Werner Thomas', None, 'Komponist der Ententanz-Melodie; Jahr der Erstaufnahme nicht geprüft'),
    21: ('Gloria Jones', 1965, 'Soul-Original'),
    42: ('Jack Lee', 1981, 'Aufnahme des Komponisten'),
    43: ('Masquerade (Drafi Deutscher)', 1983, 'englische Fassung „Guardian Angel“'),
    44: ('Yazoo', 1982, 'Original'),
    49: ('Raf', 1984, 'Original'),
    75: ('Madonna', 1983, 'Vorlage „Holiday“'),
    79: ('Bolland & Bolland', 1981, 'Original'),
    92: ('O’Chi Brown', 1985, 'erste Aufnahme'),
    93: ('Gwen McCrae / Brenda Lee', 1972, 'erste Aufnahmen'),
    100: ('Hank Ballard & The Midnighters / Chubby Checker', 1959, 'Original 1959, berühmte Fassung von Chubby Checker 1960'),
    101: ('Numarx', 1987, 'Original'),
    106: ('Gene Pitney', 1967, 'Hit-Fassung 1967'),
    107: ('Marc Seaberg', 1978, 'Original'),
    111: ('Los Kjarkas', 1981, 'Melodie-Vorlage „Llorando se fue“'),
    119: ('Dr. Hook', 1975, 'erste Aufnahme'),
    122: ('Dave Dee, Dozy, Beaky, Mick & Tich', 1967, 'Original'),
    133: ('The Blasters', 1980, 'Original'),
    156: ('The Supremes', 1966, 'Original'),
    170: ('Bill Conti', 1976, 'Original „Gonna Fly Now“'),
    180: ('Shocking Blue', 1969, 'Original'),
    191: ('Isley Jasper Isley', 1985, 'Original'),
    229: ('The Arrows', 1975, 'Original'),
}
EN_LISTEN = {'US': 'https://en.wikipedia.org/wiki/List_of_Billboard_Hot_100_number_ones_of_{j}',
             'UK': 'https://en.wikipedia.org/wiki/List_of_UK_Singles_Chart_number_ones_of_the_1980s'}
ART = {'S': 'Single', 'A': 'Album', 'E': 'EP'}


def such(term):
    term = term.replace('’', "'").replace('…', ' ')
    return 'https://music.apple.com/de/search?term=' + urllib.parse.quote(term)


def yt(term):
    term = term.replace('’', "'").replace('…', ' ')
    return 'https://www.youtube.com/results?search_query=' + urllib.parse.quote_plus(term)


def haupt(t):
    return re.sub(r'\s*\(.*?\)\s*', ' ', t).replace('…', ' ').strip()


en_all = json.load(open('en_art.json'))
enT = {v['titel']: v for v in en_all.values() if v.get('wikitext')}


def en_peak(r):
    v = enT.get(r['en_titel'])
    if not v:
        return None
    m = re.findall(r'\{\{\s*single ?chart\s*\|\s*(?:West )?Germany\d?\s*\|\s*(\d+)', v['wikitext'], re.I)
    return int(m[0]) if m else None


lieder = []
for r in tab:
    n = r['nr']; m = rec[n]
    erg = r.get('ergaenzung')
    # Chart
    if erg:
        teile = [x.split(':') for x in erg['charts'].split(',')]
        chart = dict(land=teile[0][0], platz=int(teile[0][1]), wochen=None)
        if len(teile) > 1:
            chart['auch'] = [dict(land=a, platz=int(b)) for a, b in teile[1:]]
        chart['hinweis'] = 'Ergänzung: in Deutschland nicht Nummer 1 und nicht in den Jahres-Top-20 der 1980er-Listen hier; Wochenzahl nicht erfasst.'
        jahr = erg['jahr']
    else:
        dc = r['de_charts'] if (r['de_charts'] and n not in CHARTS_UNSICHER) else None
        chart = dict(land='DE', platz=1 if r['nr1_ab'] else (dc['platz'] if dc else None),
                     wochen=dc['wochen'] if dc else None)
        if chart['platz'] is None and n not in CHARTS_UNSICHER and n not in EN_FALSCH:
            chart['platz'] = en_peak(r)
        if r['nr1_ab']:
            chart['wochen_platz1'] = r['wochen_nr1']
            chart['nr1_ab'] = r['nr1_ab']
        if r['jahrescharts']:
            chart['jahrescharts'] = r['jahrescharts']
        if chart['platz'] is None:
            chart['hinweis'] = 'Höchstplatz nicht geprüft (nur Jahresplatz bekannt).'
        jahr = max(1980, int(r['nr1_ab'][:4])) if r['nr1_ab'] else r['jahrescharts'][0]['jahr']
    # Erstveröffentlichung / Album
    label = None if m['label'] in ('-', '') else m['label']
    erst = dict(art=ART[m['art']], titel=m['erst_titel'], jahr=m['erst_jahr'], label=label)
    album = None
    if m['album'] and m['album'] != '-':
        aj = m['album_jahr'] or None
        album = dict(titel=m['album'], jahr=aj)
        if aj is None:
            album['hinweis'] = 'Erscheinungsjahr des Albums nicht geprüft'
    # Kaufen
    ip = {164: 'Raf'}.get(n, r['interpret'])
    ips = haupt(ip)
    kaufen = []
    if m['art'] == 'S':
        kaufen.append(dict(shop='iTunes/Apple Music', art='original', link=such(f"{ips} {haupt(r['titel'])}"),
                           hinweis=f"Erstveröffentlichung: Single „{m['erst_titel']}“ ({m['erst_jahr']}). Im Shop die Single- bzw. Original-Fassung wählen, keine Neuaufnahme, kein Remix."))
        if album:
            kaufen.append(dict(shop='iTunes/Apple Music', art='original', link=such(f"{ips} {haupt(album['titel'])}"),
                               hinweis=f"Ursprüngliches Album „{album['titel']}“" + (f" ({album['jahr']})" if album['jahr'] else '') + '. Die Ausgabe aus dem Erscheinungsjahr wählen, nicht Best-of oder Sampler.'))
    else:
        kaufen.append(dict(shop='iTunes/Apple Music', art='original', link=such(f"{ips} {haupt(m['erst_titel'])}"),
                           hinweis=f"Erstveröffentlichung: {ART[m['art']]} „{m['erst_titel']}“ ({m['erst_jahr']}). Die Ausgabe aus dem Erscheinungsjahr wählen, nicht Best-of oder Sampler."))
    if not album:
        kaufen.append(dict(shop='iTunes/Apple Music', art='naechstes_original', link=such(f"{ips} {haupt(r['titel'])}"),
                           hinweis='Fehlt die Original-Single digital: das früheste reguläre Album oder die erste Best-of des Interpreten mit derselben Aufnahme nehmen.'))
        kaufen.append(dict(shop='iTunes/Apple Music', art='compilation', link=such(f"{haupt(r['titel'])} {ips}"),
                           hinweis='Nur als letzter Ausweg: Sampler oder Compilation. Dann auf die Original-Aufnahme achten (keine Neuaufnahme, kein Remix).'))
    # doppelte Links zusammenfassen
    ks = []
    for k in kaufen:
        if ks and ks[-1]['link'] == k['link'] and ks[-1]['art'] == k['art']:
            ks[-1]['hinweis'] += ' ' + k['hinweis']
        else:
            ks.append(k)
    kaufen = ks
    if m['kaufhinweis']:
        kaufen[0]['hinweis'] += ' ' + m['kaufhinweis']
    kaufen[0]['hinweis'] += ' Ob der Titel digital erhältlich ist, konnte von hier aus nicht geprüft werden (Shop nicht erreichbar) – deshalb Suchlinks.'
    video = dict(suchlink=yt(f"{ips} {haupt(r['titel'])} official video"),
                 hinweis='Suchlink. Ein offizielles Video konnte von hier aus nicht geprüft werden; auf den offiziellen Kanal des Interpreten oder Labels achten.')
    # Quellen
    q = []
    if r['de_url']:
        q.append(r['de_url'])
    if r['en_url'] and n not in EN_FALSCH:
        q.append(r['en_url'])
    a = alb.get(r['en_album_link']) if r.get('en_album_link') else None
    if a and n not in ALBUM_FALSCH and a.get('url'):
        q.append(a['url'])
    if erg:
        for land in [x.split(':')[0] for x in erg['charts'].split(',')]:
            q.append(EN_LISTEN[land].format(j=erg['jahr']))
    else:
        if r['nr1_ab']:
            q.append(de_listen[jahr])
        for jc in r['jahrescharts']:
            if jc['platz'] <= 10:
                q.append(de_listen[jc['jahr']])
            q.append(f"https://www.offiziellecharts.de/charts/single-jahr/for-date-{jc['jahr']}")
    q = list(dict.fromkeys(q))
    wiki_belegt = bool(r['de_url'] or (r['en_url'] and n not in EN_FALSCH))
    sicher = 'geprüft' if (m['sicher'] == 'g' and wiki_belegt) else 'aus_wissen'
    eintrag = dict(nr=n, titel=r['titel'], interpret=ip, jahr=jahr, chart=chart, erstveroeffentlichung=erst,
                   original_album=album, kaufen=kaufen, video=video, hintergrund=m['hintergrund'], quellen=q,
                   sicherheit=sicher)
    if n in ORIGINAL:
        o = ORIGINAL[n]
        eintrag['original_aufnahme'] = dict(interpret=o[0], jahr=o[1], hinweis=o[2])
    if erg:
        eintrag['ergaenzung'] = True
    lieder.append(eintrag)

daten = dict(
    bereich='Chartsongs der 1980er (Schwerpunkt Deutschland): alle deutschen Nummer-eins-Singles 1980–1989 (Media Control) und die Single-Jahres-Top-20 Deutschland je Jahr, ergänzt um sehr bekannte UK-/US-Nummer-eins-Hits, die in Deutschland nicht dabei waren',
    stand='Nov 2026',
    hinweis='Original-Finder: zuerst die früheste Veröffentlichung des Interpreten, der das Lied bekannt gemacht hat (Single oder ursprüngliches Album), dann nächstliegende Originale, Sampler nur als letzter Ausweg (markiert). Kauf- und Videolinks sind Suchlinks, weil der Shop und die Videoplattform von der Recherche-Umgebung aus nicht erreichbar waren; die digitale Verfügbarkeit ist daher nicht geprüft. Hintergrundtexte in eigenen Worten, keine Songtexte.',
    felder=dict(
        jahr='Chartjahr im Bereich (Jahr der ersten Woche auf Platz 1, sonst Jahr der Jahrescharts; bei Ergänzungen Jahr der UK/US-Nummer 1)',
        chart='land; platz = Höchstplatz (1 bei Nummer-eins-Hits; null = nicht geprüft); wochen = Wochen in den Top 100 insgesamt laut Wikipedia-Charttabelle (null = nicht erfasst); wochen_platz1 = Wochen auf Platz 1 laut Nummer-eins-Liste; nr1_ab = erste Woche auf Platz 1; jahrescharts = Platz in den Single-Jahrescharts',
        erstveroeffentlichung='früheste Veröffentlichung in der Diskografie des Hit-Interpreten (Single oder Album, je nachdem was zuerst erschien); label = Label der Erstveröffentlichung, wenn bekannt (oft länderabhängig)',
        original_album='reguläres Album, auf dem das Lied ursprünglich erschien (null = keins bzw. nicht gesichert)',
        original_aufnahme='bei Coverversionen bzw. älteren Vorlagen: wer das Lied zuerst aufnahm',
        sicherheit='geprüft = Erscheinungsjahr und Album/Single mit Wikipedia (Infobox/Einleitung, de und/oder en) abgeglichen; aus_wissen = nicht mit einer abrufbaren Quelle abgeglichen'),
    quellen_listen=dict(
        nummer_eins=[de_listen[y] for y in range(1980, 1990)],
        jahrescharts=[f'https://www.offiziellecharts.de/charts/single-jahr/for-date-{y}' for y in range(1980, 1990)],
        jahrescharts_hinweis='Plätze 1–10 aus den Wikipedia-Listen (Quelle dort: offiziellecharts.de), Plätze 11–20 aus den Jahreschart-Seiten von offiziellecharts.de über eine Websuche gelesen. 1989: In der Wikipedia-Liste fehlt „Swing the Mood“ (Jive Bunny, Jahresplatz 7 laut offiziellecharts.de und dem Wikipedia-Artikel zum Lied); hier korrigiert, die Plätze 8–11 rücken entsprechend.'),
    lieder=lieder)
os.makedirs(os.path.dirname(ZIEL), exist_ok=True)
json.dump(daten, open(ZIEL, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('geschrieben', ZIEL, len(lieder))
