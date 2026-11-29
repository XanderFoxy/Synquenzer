# Baustein 2b: Alben, Boxen, Kompilationen, Remixalben, Videoalben + Titellisten mit Autoren -> teil-alben.json
import sys, os, re; sys.path.insert(0, os.path.dirname(__file__))
from hilfe import *
IB = lade('roh/infobox.json'); DE = lade('roh/de_seiten.json')
KURZ = {'Gold': 'Marian Gold', 'Lloyd': 'Bernhard Lloyd', 'Echolette': 'Ricky Echolette', 'Lister': 'Martin Lister', 'Bloss': 'Rainer Bloss',
        'Goodes': 'David Goodes', 'Kappel': 'Ingmar Kappel', 'Schwarz-Ruszczynski': 'Andreas Schwarz-Ruszczynski', 'Ternelli': 'Lorenzo Ternelli', 'Rick Echolette': 'Ricky Echolette'}
def sauber(t):
    if not t: return ''
    t = t.replace('Schwarz-Rusczczynski', 'Schwarz-Ruszczynski')
    t = re.sub(r'<ref[^>]*/>|<ref[^>]*>.*?</ref>', '', t, flags=re.S)
    t = re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]', r'\1', t)
    t = re.sub(r'\{\{\s*hlist\s*\|([^{}]*)\}\}', lambda m: ', '.join(x.strip() for x in m.group(1).split('|')), t)
    t = t.replace("''", '').replace('[[', '').strip()
    return t
def namen(t):
    t = sauber(t)
    if not t: return ''
    teile = [KURZ.get(x.strip(), x.strip()) for x in re.split(r',| and | und ', t) if x.strip()]
    return ', '.join(dict.fromkeys(teile))
def titelliste(key, std_musik='', std_text='', nur_erste=True, bloecke=None, std_autoren=None):
    v = IB.get(key)
    if not v: return []
    out = []
    for b in v['tracks'][:bloecke or (1 if nur_erste else None)]:
        aw = sauber(b.get('all_writing', '')); al = sauber(b.get('all_lyrics', ''))
        if aw.startswith('|'): aw = ''
        if std_autoren: aw = std_autoren
        for r in b['rows']:
            t = sauber(r.get('title', '')).split('|')[0].replace(']]', '').strip()
            if not t: continue
            e = {'titel': t}
            if r.get('length'): e['laenge'] = r['length'].strip()
            mu, ly, wr = namen(r.get('music', '')), namen(r.get('lyrics', '')), namen(r.get('writer', ''))
            if wr: e['autoren'] = wr
            else:
                if mu or std_musik: e['musik'] = mu or std_musik
                if ly or al or std_text: e['text'] = ly or (namen(al) if al else '') or std_text
                if not (mu or std_musik or ly or al or std_text) and aw: e['autoren'] = aw
            if r.get('note'):
                n = sauber(r['note'])
                n = re.sub(r'^Lyrics by (.*)$', lambda m: 'Text: ' + namen(m.group(1)), n)
                n = n.replace('B-side to', 'B-Seite von').replace('B-side', 'B-Seite').replace('single version', 'Single-Fassung').replace('From the US single release', 'aus der US-Single').replace('From the promotional US single release', 'aus der US-Promo-Single').replace('from the US release', 'aus der US-Ausgabe')
                e['anmerkung'] = n
                if n.startswith('Text: '): e['text'] = n[6:]; e['musik'] = e.pop('autoren', aw)
            out.append(e)
    return out
def eternally():
    t = DE['Eternally Yours (Alphaville-Album)']
    rows = re.findall(r'\|\s*align="center"\|(\d+)\.\s*\n\|\s*([^\n]+)\n\|\s*([^\n]+)\n\|\s*align="center"\|([\d:]+)', t)
    return [{'titel': sauber(a), 'herkunft': sauber(b), 'laenge': c} for n, a, b, c in rows]
A = []
def alb(titel, art, datum, label, chart_de, produzenten, tracks=None, autoren=None, wpt=None, hinweis=None, kuenstler='Alphaville', extra_q=()):
    e = {'titel': titel, 'kuenstler': kuenstler, 'art': art, 'datum': datum, 'jahr': int(datum[:4]), 'label': label, 'chart_de': chart_de, 'produzenten': produzenten}
    if autoren: e['autoren'] = autoren
    if tracks: e['titelliste'] = tracks
    e['apple_music_suchlink'] = apple(titel, kuenstler.split(' &')[0])
    e['youtube'] = {'offiziell_url': None, 'suchlink': yt_suche(titel + ' full album', kuenstler.split(' &')[0]), 'beleg': 'kein offizieller Album-Link belegt – nur Suchlink'}
    e['songtext_link'] = songtext(titel, kuenstler.split(' &')[0])
    q = [WP_DISKO_DE, WP_DISKO_EN]
    for lang, t in (wpt or []): q.insert(0, wp(lang, t))
    e['quellen'] = q + list(extra_q)
    if hinweis: e['hinweis'] = hinweis
    A.append(e)
FY_T = titelliste('en:Forever Young (Alphaville album)', 'Bernhard Lloyd, Frank Mertens', 'Marian Gold', bloecke=2)
alb('Forever Young', 'Studioalbum', '1984-09-27', 'WEA', 3, 'Colin Pearson, Wolfgang Loos, Andreas Budde', FY_T, 'Texte: Marian Gold; Musik: Bernhard Lloyd, Frank Mertens (laut Album-Credits)', [('en', 'Forever Young (Alphaville album)'), ('de', 'Forever Young (Album)')],
    'DE 3× Gold; 2019 als Super-Deluxe-Ausgabe (35 Jahre) neu aufgelegt, dann DE Platz 8. Schlagzeug auf „The Jet Set“: Curt Cress.')
AU_T = titelliste('en:Afternoons in Utopia', std_autoren='Marian Gold, Bernhard Lloyd, Ricky Echolette')
alb('Afternoons in Utopia', 'Studioalbum', '1986-06-05', 'WEA / Atlantic', 13, 'Peter Walsh (Hauptteil), Wolfgang Loos, Steve Thompson & Michael Barbiero', AU_T, 'Marian Gold, Bernhard Lloyd, Ricky Echolette (außer „Lady Bright“: Albert & The Heart of Gold)', [('en', 'Afternoons in Utopia')],
    '27 Gastmusiker; 2021 remastert (Lloyd, Stefan Betke) mit Bonus-CD.')
BB_T = titelliste('en:The Breathtaking Blue', std_autoren='Marian Gold, Bernhard Lloyd, Ricky Echolette')
alb('The Breathtaking Blue', 'Studioalbum', '1989-04-04', 'WEA', 23, 'Klaus Schulze, Alphaville', BB_T, 'Marian Gold, Bernhard Lloyd, Ricky Echolette (außer „For a Million“: Text auch Janey Diamond)', [('en', 'The Breathtaking Blue')],
    'Als CD+G mit Texten und deutscher Übersetzung erschienen; Filmprojekt „Songlines“. 2021 remastert.')
PR_T = titelliste('en:Prostitute (Alphaville album)')
alb('Prostitute', 'Studioalbum', '1994-08-26', 'WEA', 78, 'Alphaville', PR_T, 'Musik/Text je Titel siehe Titelliste (Rainer Bloss erstmals Co-Komponist)', [('en', 'Prostitute (Alphaville album)'), ('de', 'Prostitute')],
    'Aufgenommen in den Lunapark Studios Berlin; DE-Charts erst 2023 nach Vinyl-Neuauflage (Platz 78). Letztes Album mit Ricky Echolette.')
SA_T = titelliste('en:Salvation (Alphaville album)', 'Bernhard Lloyd, Marian Gold, Ricky Echolette', 'Marian Gold')
alb('Salvation', 'Studioalbum', '1997-09-01', 'WEA / Metropolis (USA)', 66, 'Andy Richards (Sarm Productions)', SA_T, 'Musik: Bernhard Lloyd, Marian Gold, Ricky Echolette; Texte: Marian Gold', [('en', 'Salvation (Alphaville album)'), ('de', 'Salvation (Alphaville-Album)')],
    'Aufgenommen u. a. in den Eden Studios, London; Streicher-Arrangements Anne Dudley und John Altman. 2023 remastert.')
CR_T = titelliste('en:Catching Rays on Giant')
alb('Catching Rays on Giant', 'Studioalbum', '2010-11-19', 'We Love Music (Universal)', 9, 'Jochen Schmalbach, Thorsten Brötzmann u. a. (laut Single-Credits)', CR_T, None, [('en', 'Catching Rays on Giant'), ('de', 'Catching Rays on Giant')],
    'Erstes kommerzielles Studioalbum nach 13 Jahren; „Call Me Down“ singt Martin Lister. Gesamtproduzent im Album-Artikel nicht genannt.')
ST_T = titelliste('en:Strange Attractor (album)')
alb('Strange Attractor', 'Studioalbum', '2017-04-07', 'Polydor (Universal)', 39, 'Alphaville, Andreas Schwarz-Ruszczynski', ST_T, 'Texte: Marian Gold; Musik je Titel siehe Titelliste', [('en', 'Strange Attractor (album)'), ('de', 'Strange Attractor (Album)')],
    'Aufgenommen u. a. in den Hansa-Studios Berlin; „Beyond the Laughing Sky“ mit Anna Gold als Co-Komponistin.')
alb('Eternally Yours', 'Studioalbum (Orchesterfassungen)', '2022-09-23', 'Neue Meister (Edel)', 2, 'Marian Gold, Christian Lohr, Max Knoth', eternally(), None, [('de', 'Eternally Yours (Alphaville-Album)')],
    'Mit dem Deutschen Filmorchester Babelsberg; neues Lied „Eternally Yours“ und Cover „Diamonds Are Forever“ (Original Shirley Bassey).', kuenstler='Alphaville & Deutsches Filmorchester Babelsberg')
# Live / Kompilationen / Remix / Boxen / Video
alb('Stark Naked and Absolutely Live', 'Livealbum', '2000-06-26', 'Navigator Music (SPV)', None, 'Marian Gold, Martin Lister', None, None, [('de', 'Stark Naked and Absolutely Live')], '3 Wochen Platz 1 der deutschen Alternative Charts (de-Wikipedia); versteckter Titel: akustisches „Dance with Me“.')
alb('Alphaville (Amiga-Kompilation)', 'Kompilation', '1988-01', 'Amiga', None, None, hinweis='Nur in der DDR erschienen, auch als „The Best Of“ bekannt.')
alb('The Singles Collection', 'Kompilation', '1988-10-18', 'Atlantic (WEA)', None, None, hinweis='Nur Nordamerika; ohne „Sounds Like a Melody“.')
alb('First Harvest 1984–92', 'Kompilation', '1992-03-11', 'WEA', None, 'verschiedene', wpt=[('en', 'First Harvest 1984–92')], hinweis='Datum de 11.03.1992, en 23.03.1992; Finnland Platz 2, Schweden Platz 13; über 188.000 verkauft.')
alb('History', 'Kompilation (Fanclub)', '1993-01', 'Eigenverlag', None, None, hinweis='Nur an Fanclub-Mitglieder.')
alb('Dreamscapes', 'Box (8 CDs)', '1999-01', 'Navigator Music', None, 'Alphaville', hinweis='Auf 5000 Stück limitiert; Zeitreise von den frühesten Demos bis 1999 (u. a. Demo von „Golden Feeling“, „Dream Machine“).')
alb('Visions of Dreamscapes', 'Kompilation', '1999-09', 'Aphex Music', None, None, hinweis='Nur Brasilien.')
alb('Forever Pop', 'Remixalbum', '2001-10-22', 'Warner', 59, 'verschiedene Remixer', hinweis='U. a. „Dance with Me 2001“ (Paul van Dyk), „Sounds Like a Melody“ (Staggman Remix).', extra_q=[wp('de', 'Sounds Like a Melody')])
alb('Little America – Live 1999 in Salt Lake City', 'Videoalbum (DVD)', '2001-09-28', 'Eigenverlag', None, 'Regie: Nikolaus (Nicholas) Buchholz', hinweis='Limitiert auf 2500 Stück; Konzert vom 17.07.1999.')
alb('CrazyShow', 'Box (4 CDs)', '2003-01-29', 'Navigator Music / Alphaville', None, 'Alphaville', hinweis='Limitiert; mit Beilage „Elegy“ (700 Stück). Ohne Bernhard Lloyd.')
alb('Forever Young & Other Hits', 'Kompilation', '2003-09-05', 'Flashback (WMG)', None, None)
alb('So80s presents Alphaville', 'Remix-/Kompilationsalbum', '2014-10-10', 'Soundcolours (WMG)', 26, 'verschiedene', titelliste('en:So80s presents Alphaville', bloecke=2), None, [('en', 'So80s presents Alphaville')],
    'Original-12"-Mixe und B-Seiten (zusammengestellt mit Blank & Jones). Datum: de 10.10.2014, en 31.10.2014. Apple-ID laut en-Wikipedia: id921992859.',
    extra_q=[web('iTunes (laut en-Wikipedia-Beleg)', 'https://itunes.apple.com/de/album/so80s-presents-alphaville/id921992859')])
alb('The Breathtaking Blue Songlines', 'Videoalbum', '1989-09', 'Warner Music Vision', None, 'neun Regisseure, u. a. Godfrey Reggio, Alex Proyas, Susanne Bier, Christoph & Wolfgang Lauenstein', wpt=[('en', 'Songlines (Alphaville video)')])
alb('Live at the Whisky a Go Go', 'Box (5 CD + 2 DVD + 2 Blu-ray)', '2019-01', 'LA Concert Group', None, None, hinweis='Konzerte vom 25./26.05.2018 in Los Angeles.')
alb('Forever! Best of 40 Years', 'Kompilation (3 CDs)', '2024-09-27', 'Warner Music', 8, None, None, None, [('de', 'Forever! Best of 40 Years')], 'Fans durften die 40 Titel per Abstimmung wählen; LP-Fassung mit 13 Titeln.')
speichere('teil-alben.json', A)
print(len(A), 'Alben/Boxen;', sum(len(a.get('titelliste', [])) for a in A), 'Titel in Titellisten')
for a in A:
    if a.get('titelliste'): print(' ', a['titel'], len(a['titelliste']), a['titelliste'][0])
