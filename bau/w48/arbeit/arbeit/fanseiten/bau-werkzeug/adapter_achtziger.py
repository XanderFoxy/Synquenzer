# Rohdaten daten/achtziger.json -> Normformat fanseite-1 (mit Block "serien")
from fs_hilfe import Seite, satz

FANSEITE = {'garfield-freunde': 'https://garfield-lexikon.pages.dev/', 'alf': 'https://alf-lexikon.pages.dev/'}
GENRE_SYMBOL = {'Action': 'blitz', 'Drama': 'maske', 'Familie': 'haus', 'Komödie': 'lachen', 'Krimi': 'lupe',
                'Science-Fiction': 'rakete', 'Zeichentrick': 'pinsel'}

def pruef_link(u, titel):
    # Direkte JustWatch-Seiten (/de/Serie/<name>) waren aus der Sandbox nicht prüfbar und Namen können sich ändern.
    # Die Suchseite funktioniert immer und führt zum selben Eintrag.
    import urllib.parse
    if u.startswith('https://www.justwatch.com/de/Serie/'):
        return 'https://www.justwatch.com/de/suche?q=' + urllib.parse.quote(titel.split(' – ')[0])
    return u

def dienst_art(d):
    s = d.lower()
    if s.startswith('kein'):
        return 'keins'
    if s == 'unklar':
        return 'unklar'
    if 'gratis' in s:
        return 'gratis'
    if 'nur kauf' in s or '(kauf)' in s or s.startswith('kauf'):
        return 'kauf'
    return 'abo'

def baue(r, info):
    S = Seite('achtziger', 'Serien der 80er', 'Wo du die Kult-Serien heute siehst', 'Nov 2026', r['hinweis'])
    B = S.bereich('serien', 'Alle Serien', '%d Kult-Serien' % len(r['serien']), 'play')
    serien = []
    for x in r['serien']:
        stream = [{'d': s['dienst'], 'stand': s['stand'], 'art': dienst_art(s['dienst']),
                   'unsicher': ('unklar' in s['stand'].lower() or 'nicht eigens' in s['stand'].lower()) or None}
                  for s in x['streaming_de']]
        for s in stream:
            if not s['unsicher']:
                del s['unsicher']
        arten = {s['art'] for s in stream}
        kauf = bool(x['kaufen_de']) or 'kauf' in arten
        f = []
        if arten & {'gratis', 'abo'}:
            f.append('stream')
        if 'gratis' in arten:
            f.append('gratis')
        if kauf:
            f.append('kauf')
        if kauf and not (arten & {'gratis', 'abo'}):
            f.append('nurkauf')
        if x['status'] == 'nur teilweise':
            f.append('teilweise')
        if x['status'] == 'nicht erhältlich':
            f.append('nicht')
        c = {'id': x['id'], 'titel': x['titel_de'], 'original': x['titel_original'] if x['titel_original'] != x['titel_de'] else None,
             'jahre': x['jahre'], 'land': x['land'], 'genre': x['genre'], 'text': x['kurz'], 'kult': x['warum_kult'],
             'de': x['deutsche_ausstrahlung'], 'stream': stream, 'kaufen': [{'art': k['art'], 'hinweis': k['hinweis']} for k in x['kaufen_de']],
             'status': x['status'], 'status_warum': x['status_warum'], 'pruefen': pruef_link(x['quelle_verfuegbarkeit'], x['titel_de']),
             'q': S.q(x['quellen']), 'f': f, 'herkunft': 'de' if 'Deutschland' in x['land'] else 'int',
             'fanseite': FANSEITE.get(x['id'])}
        serien.append({k: v for k, v in c.items() if v not in (None, '', [])})
    B.block('serien', genres=r['genres'], hinweis=r['hinweis'], stand=r['stand'], serien=serien)

    Bq = S.bereich('quellen', 'Quellen & Hinweise', 'Wie die Angaben entstanden', 'kette')
    Bq.text(r['hinweis'], titel='So aktuell sind die Angaben', ton='unsicher')
    Bq.text('Diese Seite enthält keine Partner- oder Werbelinks. „Verfügbarkeit prüfen“ führt zu einer unabhängigen Suchseite.', ton='hinweis')
    Bq.block('quellen', titel='Alle Quellen')

    n = len(serien)
    def zahl(flag):
        return sum(1 for s in serien if flag in s['f'])
    kach = [{'titel': 'Alle Serien', 'kurz': '%d Serien' % n, 'symbol': 'play', 'ziel': 'serien', 'anzahl': n},
            {'titel': 'Gratis streamen', 'kurz': 'Mediathek & werbefinanziert', 'symbol': 'geschenk', 'ziel': 'serien?v=gratis', 'anzahl': zahl('gratis')},
            {'titel': 'Im Stream', 'kurz': 'gratis oder im Abo', 'symbol': 'tv', 'ziel': 'serien?v=stream', 'anzahl': zahl('stream')},
            {'titel': 'Nur zu kaufen', 'kurz': 'DVD, Blu-ray, Download', 'symbol': 'disc', 'ziel': 'serien?v=nurkauf', 'anzahl': zahl('nurkauf')},
            {'titel': 'Nur teilweise', 'kurz': 'Lücken bei Folgen oder Ton', 'symbol': 'puzzle', 'ziel': 'serien?v=teilweise', 'anzahl': zahl('teilweise')},
            {'titel': 'Aus Deutschland', 'kurz': 'Pumuckl bis Schwarzwaldklinik', 'symbol': 'flagge', 'ziel': 'serien?h=de',
             'anzahl': sum(1 for s in serien if s['herkunft'] == 'de')}]
    for g in r['genres']:
        kach.append({'titel': g, 'kurz': 'Genre', 'symbol': GENRE_SYMBOL.get(g, 'stern'), 'ziel': 'serien?g=' + g,
                     'anzahl': sum(1 for s in serien if s['genre'] == g)})
    kach.append({'titel': 'Quellen & Hinweise', 'kurz': 'Stand ' + r['stand'], 'symbol': 'kette', 'ziel': 'quellen'})
    S.d['kacheln'] = kach
    for s in serien:
        S.wusst(s['titel'] + ': ' + satz(s['kult']), 'serien/' + s['id'])
    return S
