import json, os, re, sys, unicodedata, urllib.parse, collections
# s4_baue.py -> ../daten/kuenstler-bis-1979.json : Steckbriefe aus interpreten.json + fakten.json (+ hand.json)
HIER = os.path.dirname(os.path.abspath(__file__)); os.chdir(HIER)
D = '../daten/'
I = json.load(open('interpreten.json'))
F = json.load(open('fakten.json'))
HAND = json.load(open('hand.json')) if os.path.exists('hand.json') else {}
NR1 = json.load(open(D + 'nr1-wochen-1950-1979.json'))

def n(s):
    s = (s or '').replace('’', "'").replace('&', ' and ')
    s = unicodedata.normalize('NFKD', s.lower()).encode('ascii', 'ignore').decode()
    s = re.sub(r'\(.*?\)', '', s); s = re.sub(r"'", '', s); s = re.sub(r'[^a-z0-9]+', ' ', s).strip()
    return re.sub(r'^the ', '', s)

def gleich(a, b):
    a, b = n(a), n(b)
    return bool(a) and (a == b or (len(a) > 6 and b.startswith(a)) or (len(b) > 6 and a.startswith(b)))

def yt(q):
    return 'https://www.youtube.com/results?search_query=' + urllib.parse.quote(q)

PROJEKT = {'M': 'Studioprojekt von Robin Scott', 'Wum': 'Zeichentrickfigur von Loriot', 'Hot Butter': 'Studioprojekt',
           'Silver Convention': 'Studioprojekt (Produzenten Michael Kunze und Silvester Levay)', 'MFSB': 'Studio-Hausband in Philadelphia',
           'Love Unlimited Orchestra': 'Orchester-Projekt von Barry White', 'The Archies': 'Studioprojekt zur Zeichentrickserie',
           'Santa Esmeralda': 'Studioprojekt', 'Phil Cordell': None, 'Club Honolulu': None, 'Dan the Banjo Man': None,
           'Walter Murphy': None, 'Guido & Maurizio De Angelis': 'Komponisten-Duo, als Oliver Onions', 'The Les Humphries Singers': None,
           'Gebrüder Blattschuss': None, 'Edwin Hawkins Singers': None}

LAND = {'United States': 'USA', 'U.S.': 'USA', 'US': 'USA', 'U.S': 'USA', 'USA': 'USA', 'United Kingdom': 'Großbritannien', 'UK': 'Großbritannien',
        'England': 'England', 'Scotland': 'Schottland', 'Wales': 'Wales', 'Northern Ireland': 'Nordirland', 'Ireland': 'Irland',
        'Sweden': 'Schweden', 'Netherlands': 'Niederlande', 'the Netherlands': 'Niederlande', 'Germany': 'Deutschland', 'West Germany': 'Deutschland',
        'France': 'Frankreich', 'Italy': 'Italien', 'Spain': 'Spanien', 'Canada': 'Kanada', 'Australia': 'Australien', 'Belgium': 'Belgien',
        'Austria': 'Österreich', 'Switzerland': 'Schweiz', 'Denmark': 'Dänemark', 'Norway': 'Norwegen', 'Greece': 'Griechenland', 'Egypt': 'Ägypten',
        'Japan': 'Japan', 'Jamaica': 'Jamaika', 'Yugoslavia': 'Jugoslawien', 'Croatia': 'Kroatien', 'South Africa': 'Südafrika',
        'New Zealand': 'Neuseeland', 'Mexico': 'Mexiko', 'Brazil': 'Brasilien', 'Czechoslovakia': 'Tschechoslowakei', 'Hungary': 'Ungarn',
        'Poland': 'Polen', 'Finland': 'Finnland', 'Portugal': 'Portugal', 'Trinidad and Tobago': 'Trinidad und Tobago', 'Serbia': 'Serbien',
        'Kingdom of Yugoslavia': 'Jugoslawien', 'Union of South Africa': 'Südafrika', 'British Jamaica': 'Jamaika', 'Colony of Jamaica': 'Jamaika',
        'Kingdom of Egypt': 'Ägypten', 'British Guiana': 'Britisch-Guayana', 'Guyana': 'Guyana', 'Montserrat': 'Montserrat', 'Grenada': 'Grenada',
        'French Third Republic': 'Frankreich', 'Weimar Republic': 'Deutschland', 'Nazi Germany': 'Deutschland', 'Kingdom of Italy': 'Italien',
        'Kingdom of Greece': 'Griechenland', 'Empire of Japan': 'Japan', 'Second Polish Republic': 'Polen', 'Federal Republic of Germany': 'Deutschland',
        'Allied-occupied Germany': 'Deutschland', 'Irish Free State': 'Irland', 'Socialist Federal Republic of Yugoslavia': 'Jugoslawien',
        'Francoist Spain': 'Spanien', 'Spanish State': 'Spanien', 'Second Spanish Republic': 'Spanien', 'Kingdom of Hungary': 'Ungarn',
        'Czechoslovak Republic': 'Tschechoslowakei', 'British Hong Kong': 'Hongkong', 'British India': 'Indien', 'Mandatory Palestine': 'Palästina (Mandatsgebiet)',
        'Kingdom of Romania': 'Rumänien', 'Romania': 'Rumänien', 'Bulgaria': 'Bulgarien', 'Kingdom of Bulgaria': 'Bulgarien', 'Belgian Congo': 'Belgisch-Kongo',
        'Dominion of Canada': 'Kanada', 'Territory of Hawaii': 'Hawaii', 'Free State of Prussia': 'Preußen', 'Danzig': 'Danzig', 'Free City of Danzig': 'Danzig',
        'British occupation zone in Germany': 'Deutschland (britische Besatzungszone)', 'American occupation zone in Germany': 'Deutschland (amerikanische Besatzungszone)',
        'Kingdom of Serbs, Croats and Slovenes': 'Jugoslawien', 'Kingdom of the Netherlands': 'Niederlande', 'Dutch East Indies': 'Niederländisch-Indien',
        'Austria-Hungary': 'Österreich-Ungarn', 'German Empire': 'Deutsches Reich', 'Soviet Union': 'Sowjetunion', 'Russia': 'Russland',
        'California': 'Kalifornien', 'U.S.A.': 'USA', 'United States of America': 'USA', 'Great Britain': 'Großbritannien',
        'Munich': 'München', 'Cologne': 'Köln', 'Vienna': 'Wien', 'Copenhagen': 'Kopenhagen', 'Rome': 'Rom', 'Milan': 'Mailand', 'Naples': 'Neapel',
        'Athens': 'Athen', 'Brussels': 'Brüssel', 'The Hague': 'Den Haag', 'Zurich': 'Zürich', 'Belgrade': 'Belgrad', 'Warsaw': 'Warschau', 'Prague': 'Prag',
        'Lisbon': 'Lissabon', 'Moscow': 'Moskau', 'Nuremberg': 'Nürnberg', 'Hanover': 'Hannover', 'Lucerne': 'Luzern', 'Geneva': 'Genf', 'Venice': 'Venedig',
        'Florence': 'Florenz', 'Gothenburg': 'Göteborg', 'Bavaria': 'Bayern', 'Lower Saxony': 'Niedersachsen', 'North Rhine-Westphalia': 'Nordrhein-Westfalen',
        'Hesse': 'Hessen', 'Rhineland-Palatinate': 'Rheinland-Pfalz', 'Saxony': 'Sachsen', 'Thuringia': 'Thüringen', 'Styria': 'Steiermark', 'Carinthia': 'Kärnten',
        'Tyrol': 'Tirol', 'Corfu': 'Korfu', 'Crete': 'Kreta', 'Sicily': 'Sizilien', 'Sardinia': 'Sardinien', 'Bucharest': 'Bukarest', 'Alexandria': 'Alexandria',
        'Cairo': 'Kairo', 'Hamburg': 'Hamburg', 'Berlin': 'Berlin', 'Frankfurt': 'Frankfurt am Main', 'Antwerp': 'Antwerpen', 'Flanders': 'Flandern',
        'Wallonia': 'Wallonien', 'Catalonia': 'Katalonien', 'Andalusia': 'Andalusien', 'Lombardy': 'Lombardei', 'Tuscany': 'Toskana', 'Piedmont': 'Piemont',
        'Bohemia': 'Böhmen', 'Silesia': 'Schlesien', 'Prussia': 'Preußen', 'East Prussia': 'Ostpreußen', 'Pomerania': 'Pommern', 'Szczecin': 'Stettin',
        'Gdańsk': 'Danzig', 'Wrocław': 'Breslau', 'Zagreb': 'Zagreb', 'Ljubljana': 'Ljubljana', 'Strasbourg': 'Straßburg', 'Brittany': 'Bretagne', 'Normandy': 'Normandie',
        'Cuba': 'Kuba', 'Argentina': 'Argentinien', 'Puerto Rico': 'Puerto Rico', 'Israel': 'Israel', 'Turkey': 'Türkei', 'India': 'Indien'}

GENRE = {'pop': 'Pop', 'rock': 'Rock', 'pop rock': 'Pop-Rock', 'soft rock': 'Soft Rock', 'hard rock': 'Hard Rock', 'glam rock': 'Glam Rock',
         'disco': 'Disco', 'soul': 'Soul', 'funk': 'Funk', 'r&b': 'Rhythm and Blues', 'rhythm and blues': 'Rhythm and Blues', 'country': 'Country',
         'folk': 'Folk', 'folk rock': 'Folk-Rock', 'schlager': 'Schlager', 'europop': 'Europop', 'euro disco': 'Eurodisco', 'eurodisco': 'Eurodisco',
         'rock and roll': 'Rock ’n’ Roll', "rock 'n' roll": 'Rock ’n’ Roll', 'rockabilly': 'Rockabilly', 'doo-wop': 'Doo-Wop', 'easy listening': 'Easy Listening',
         'jazz': 'Jazz', 'traditional pop': 'Traditional Pop', 'psychedelic rock': 'Psychedelic Rock', 'blues rock': 'Blues-Rock', 'blues': 'Blues',
         'heavy metal': 'Heavy Metal', 'progressive rock': 'Progressive Rock', 'bubblegum pop': 'Bubblegum-Pop', 'bubblegum': 'Bubblegum-Pop',
         'beat': 'Beat', 'beat music': 'Beat', 'merseybeat': 'Merseybeat', 'chanson': 'Chanson', 'gospel': 'Gospel', 'reggae': 'Reggae', 'ska': 'Ska',
         'new wave': 'New Wave', 'punk rock': 'Punk', 'power pop': 'Power Pop', 'garage rock': 'Garage Rock', 'surf rock': 'Surf-Rock', 'surf music': 'Surf-Rock',
         'baroque pop': 'Barock-Pop', 'sunshine pop': 'Sunshine Pop', 'electronic': 'Elektronische Musik', 'electronic music': 'Elektronische Musik',
         'synth-pop': 'Synthpop', 'synthpop': 'Synthpop', 'instrumental': 'Instrumental', 'film score': 'Filmmusik', 'adult contemporary': 'Adult Contemporary',
         'teen pop': 'Teen-Pop', 'novelty': 'Novelty-Song', "children's music": 'Kindermusik', 'philadelphia soul': 'Philly Soul', 'blue-eyed soul': 'Blue-Eyed Soul',
         'vocal': 'Vocal', 'big band': 'Big Band', 'latin': 'Latin', 'latin pop': 'Latin Pop', 'vocal jazz': 'Vocal Jazz', 'swing': 'Swing',
         'country pop': 'Country-Pop', 'country rock': 'Country-Rock', 'outlaw country': 'Outlaw Country', 'nashville sound': 'Nashville Sound',
         'southern rock': 'Southern Rock', 'boogie rock': 'Boogie Rock', 'jazz-funk': 'Jazz-Funk', 'post-disco': 'Post-Disco', 'dance': 'Dance',
         'dance-pop': 'Dance-Pop', 'motown': 'Motown', 'northern soul': 'Northern Soul', 'psychedelic soul': 'Psychedelic Soul', 'psychedelic pop': 'Psychedelic Pop',
         'art rock': 'Art Rock', 'blues-rock': 'Blues-Rock', 'acid rock': 'Acid Rock', 'garage punk': 'Garage Punk', 'proto-punk': 'Proto-Punk',
         'chamber pop': 'Kammerpop', 'singer-songwriter': 'Singer-Songwriter', 'yacht rock': 'Yacht Rock', 'arena rock': 'Arena Rock', 'symphonic rock': 'Symphonic Rock',
         'pop music': 'Pop', 'rock music': 'Rock', 'soul music': 'Soul', 'funk rock': 'Funk Rock', 'roots rock': 'Roots Rock', 'swamp rock': 'Swamp Rock',
         'mod': 'Mod', 'british rhythm and blues': 'British Rhythm and Blues', 'freakbeat': 'Freakbeat', 'chicano rock': 'Chicano Rock',
         'tejano': 'Tejano', 'tex-mex': 'Tex-Mex', 'cajun': 'Cajun', 'ska punk': 'Ska-Punk', 'rocksteady': 'Rocksteady', 'calypso': 'Calypso',
         'exotica': 'Exotica', 'lounge': 'Lounge', 'orchestral': 'Orchestermusik', 'orchestral pop': 'Orchester-Pop', 'classical': 'Klassik', 'opera': 'Oper',
         'operetta': 'Operette', 'musical theatre': 'Musical', 'show tunes': 'Musical', 'cabaret': 'Kabarett', 'comedy': 'Comedy', 'yé-yé': 'Yéyé',
         'french pop': 'französischer Pop', 'italo disco': 'Italo Disco', 'hi-nrg': 'Hi-NRG', 'boogie': 'Boogie', 'smooth soul': 'Smooth Soul',
         'quiet storm': 'Quiet Storm', 'jazz fusion': 'Jazz Fusion', 'smooth jazz': 'Smooth Jazz', 'gospel music': 'Gospel', 'r&b music': 'Rhythm and Blues',
         'contemporary r&b': 'Contemporary R&B', 'christmas music': 'Weihnachtsmusik', 'flamenco': 'Flamenco', 'rumba': 'Rumba', 'rumba catalana': 'Rumba Catalana',
         'ranchera': 'Ranchera', 'canzone': 'Canzone', 'italian pop': 'italienischer Pop', 'enka': 'Enka', 'kayōkyoku': 'Kayōkyoku', 'tango': 'Tango',
         'sophisti-pop': 'Sophisti-Pop', 'shock rock': 'Shock Rock', 'glam metal': 'Glam Metal', 'electropop': 'Electropop', 'new romantic': 'New Romantic',
         'space disco': 'Space Disco', 'electronica': 'Electronica', 'deutschrock': 'Deutschrock', 'volkstümliche musik': 'Volkstümliche Musik',
         'blue-eyed soul music': 'Blue-Eyed Soul', 'chicago soul': 'Chicago Soul', 'southern soul': 'Southern Soul', 'deep soul': 'Deep Soul',
         'brill building': 'Brill-Building-Pop', 'girl group': 'Girlgroup-Pop', 'vocal group': 'Vokalgruppe', 'pop-rock': 'Pop-Rock', 'pop soul': 'Pop-Soul',
         'rock & roll': 'Rock ’n’ Roll', 'disco-funk': 'Disco-Funk', 'nu-disco': 'Nu-Disco', 'dance music': 'Dance', 'hip hop': 'Hip-Hop', 'rap': 'Rap',
         'hip-hop': 'Hip-Hop', 'gospel soul': 'Gospel', 'ballad': 'Ballade', 'schlager music': 'Schlager', 'neue deutsche welle': 'Neue Deutsche Welle'}

def genre_de(g):
    g = g.strip().strip('.').replace('Rhythm-and-Blues', 'Rhythm and Blues')
    if not g: return None
    k = g.lower()
    k = {'popmusik': 'pop', 'rockmusik': 'rock', 'schlagermusik': 'schlager', 'folk-pop': 'folk pop', 'soulmusik': 'soul', 'beatmusik': 'beat',
         'discomusik': 'disco', 'countrymusik': 'country', 'rock ’n’ roll': "rock 'n' roll"}.get(k, k)
    if k == 'folk pop': return 'Folk-Pop'
    if k in GENRE: return GENRE[k]
    return g[0].upper() + g[1:]

def liste(s):
    s = re.sub(r'\[\d+\]', '', s or '')
    s = re.sub(r'(?i)rock (and|&|’n’|\'n\'|n) roll', 'Rock ’n’ Roll', s); s = re.sub(r'(?i)rhythm (and|&) blues', 'Rhythm and Blues', s)
    s = s.replace('Rhythm and Blues', 'Rhythm-and-Blues')
    teile = re.split(r'\s*(?:/|,|;|·|•|\||\n| and | und )\s*', s)
    return [t.strip() for t in teile if t.strip() and len(t.strip()) < 40]

def land_de(s):
    if not s: return s
    if ' / ' in s: return ' / '.join(land_de(t) for t in s.split(' / '))
    teile = [t.strip() for t in re.split(r',\s*', s)]
    teile = [LAND.get(t, t) for t in teile]
    # "Detroit, Michigan, USA" bleibt; doppelte Länderangaben weg
    out = []
    for t in teile:
        if t and t not in out: out.append(t)
    return ', '.join(out)

def land_schoen(h):
    if not h: return h
    h = h.replace('Vereinigte Staaten von Amerika', 'USA').replace('Vereinigte Staaten', 'USA')
    h = re.sub(r'\b(England|Schottland|Wales|Nordirland), (Vereinigtes Königreich|Großbritannien|UK)\b', r'\1', h)
    h = h.replace('Vereinigtes Königreich', 'Großbritannien')
    return h

def jahr(s):
    m = re.search(r'(1[89]\d\d|20[0-2]\d)', s or '')
    return int(m.group(1)) if m else None

# ---- Deutsche Nr.-1-Liste 1954–1979: früheste Nr. 1 je Interpret
nr1_de = []
for e in NR1['de']:
    if e.get('erste_woche_auf_1'):
        nr1_de.append(e)

def nr1_frueh(namen):
    best = None
    for e in nr1_de:
        ip = e['interpret']
        teile = re.split(r'\s*(?:&|und|and|feat\.|mit|with|/|,)\s*', ip)
        if any(gleich(nm, ip) or any(gleich(nm, t) for t in teile) for nm in namen):
            if not best or e['woche_ab'] < best['woche_ab']: best = e
    return best

DEPLATZ = re.compile(r'In Deutschland erreichte (?:es|das Lied|der Titel|die Single) (?:Platz|Rang) (\d+)')

def archiv_de(x):
    """Archiv-Lieder mit belegtem DE-Platz -> (jahr, titel, platz, lied)"""
    out = []
    for l in x['lieder']:
        c = l['chart'] or {}
        p = None
        if c.get('land') == 'DE' and c.get('platz'): p = c['platz']
        for w in l.get('weitere_charts') or []:
            if w.get('land') == 'DE' and w.get('platz') and not w.get('jahresplatz'): p = p or w['platz']
        m = DEPLATZ.search(l.get('hintergrund') or '')
        if m and not p: p = int(m.group(1))
        jp = c.get('jahresplatz') if c.get('land') == 'DE' else None
        for w in l.get('weitere_charts') or []:
            if w.get('land') == 'DE' and w.get('jahresplatz'): jp = jp or w['jahresplatz']
        if p or jp: out.append((l['jahr'], l['titel'], p, l, jp))
    return out

def lied_zu(x, titel):
    for l in x['lieder']:
        if gleich(l['titel'], titel) or gleich(l['titel'].split(' (')[0], titel.split(' (')[0]): return l
    return None

def video_fuer(x, titel, l=None):
    l = l or lied_zu(x, titel)
    v = (l or {}).get('video') or {}
    off = v.get('offiziell_url')
    return {'zu_titel': titel, 'offiziell_url': off or None,
            'suchlink': v.get('suchlink') or yt(f"{x['name']} {titel}"),
            'hinweis': 'Offizielles Video laut Wikipedia-Artikel zum Lied.' if off else 'Kein offizielles Video belegt – Suchlink; Kanal des Künstlers oder der Plattenfirma bevorzugen.'}

def art_bestimmen(name, f):
    if name in PROJEKT and PROJEKT[name]: return 'Projekt', PROJEKT[name]
    ei = f.get('en_info') or {}
    bg = (ei.get('background') or '').lower()
    if f.get('de_band'): return 'Band', None
    if 'group' in bg or 'band' in bg: return 'Band', None
    if f.get('de_person'): return 'Solo', None
    if bg in ('solo_singer', 'non_vocal_instrumentalist', 'non_performing_personnel'): return 'Solo', None
    if ei.get('_vorlage', '').lower() == 'infobox person': return 'Solo', None
    kurz = (f.get('en_kurz') or '').lower()
    if re.search(r'\b(band|group|duo|trio|quartet|ensemble|orchestra|choir)\b', kurz): return 'Band', None
    if re.search(r'\b(singer|musician|songwriter|actor|actress|pianist|guitarist|trumpeter|composer|bandleader|conductor)\b', kurz): return 'Solo', None
    lead = (f.get('de_lead') or '')[:300]
    if re.search(r'(Band|[Gg]ruppe|[Dd]uo|Trio|Formation|Orchester|Quartett|Quintett|Ensemble|Chor)\b', lead): return 'Band', None
    if re.search(r'(Sänger|Sängerin|Musiker|Musikerin|Komponist|Schauspieler)', lead): return 'Solo', None
    return None, None

out = []
for x in I:
    name = x['name']; f = F.get(name, {}); h = HAND.get(name, {})
    namen = [name] + x['auch_als']
    art, art_genauer = art_bestimmen(name, f)
    ei = f.get('en_info') or {}; pd = f.get('de_person') or {}; db = f.get('de_band') or {}
    # Herkunft
    herkunft = None; hq = None
    def genauer(de_wert, en_wert):
        # de bevorzugt; en nur, wenn es denselben Ort mit Region/Land nennt und de nur den Ort ohne Komma
        if de_wert and en_wert and ',' not in de_wert and ',' in en_wert:
            e0 = n(en_wert.split(',')[0]); d0 = n(de_wert)
            if e0 and (e0 == d0 or e0 in d0 or d0 in e0): return land_de(en_wert), 'en'
        if de_wert: return de_wert, 'de'
        if en_wert: return land_de(en_wert), 'en'
        return None, None
    if art == 'Band' or art == 'Projekt':
        herkunft, hq = genauer(db.get('herkunft'), ei.get('origin'))
        if not herkunft: herkunft, hq = genauer(pd.get('geburtsort'), ei.get('birth_place'))
    else:
        herkunft, hq = genauer(pd.get('geburtsort'), ei.get('birth_place'))
        if not herkunft: herkunft, hq = genauer(None, ei.get('origin'))
    if herkunft: herkunft = land_schoen(herkunft).strip(' ,')
    # aktiv seit
    kand = []
    if db.get('gründung'): kand.append((jahr(db['gründung']), 'de-Infobox (Gründung)'))
    if ei.get('years_active'): kand.append((jahr(ei['years_active']), 'en-Infobox (years active)'))
    if f.get('de_gruendung'): kand.append((f['de_gruendung'], 'de-Einleitung (gegründet)'))
    kand = [k for k in kand if k[0]]
    aktiv_seit, aq = (kand[0] if kand else (None, None))
    if not aktiv_seit:
        js = [s_['jahr'] for s_ in f.get('de_singles', []) if s_.get('jahr')] + [c['jahr'] for c in f.get('de_charts', []) if c.get('jahr')]
        js = [j for j in js if 1900 < j < 2030]
        if js: aktiv_seit, aq = min(js), 'Näherung: früheste in der de-Diskografie genannte Veröffentlichung'
    else:
        js = [s_['jahr'] for s_ in f.get('de_singles', []) if s_.get('jahr')] + [c['jahr'] for c in f.get('de_charts', []) if c.get('jahr')]
        js = [j for j in js if 1900 < j < 2030]
        if js and min(js) < aktiv_seit:
            aq = f'früheste belegte Veröffentlichung laut de-Diskografie (Infobox: {aktiv_seit})'; aktiv_seit = min(js)
    def kurz_titel(t_):
        if ' / ' in t_:
            l_ = lied_zu(x, t_.split(' / ')[0])
            if l_: return l_['titel']
            t_ = re.sub(r'\s*/\s*/\s*', ' / ', t_)
            t_ = re.sub(r'\s*/\s*[^/]*\((?:[Ee]nglische|[Ee]nglischsprachige|[Dd]eutsche|[Ff]ranzösische|[Ii]talienische) (?:Version|Fassung)\)', '', t_).strip(' /')
        return t_
    # Charteinträge DE (de-Wiki)
    ch = [c for c in f.get('de_charts', []) if c.get('pos_de')]
    for c in ch: c['cj'] = c.get('jahr_de') or c.get('jahr')
    ch = [c for c in ch if c['cj']]
    SPAET = re.compile(r'(?i)chartrück|wiedereinstieg|wiederveröffentlich|neuauflage|erneut|erreichte erst|erst (19|20)\d\d|ab den (19|20)\d0ern|\b20\d\d\b')
    WEIH = re.compile(r'(?i)christmas|weihnacht|xmas|santa|jingle|stille nacht|white christmas')
    for c in ch: c['unsicher'] = bool((SPAET.search(c.get('anmerkung') or '') and not c.get('jahr_de')) or (WEIH.search(c['titel']) and not c.get('jahr_de')))
    if any(not c['unsicher'] for c in ch): ch = [c for c in ch if not c['unsicher']]
    ch_sorted = sorted(ch, key=lambda c: c['cj'])  # stabil: Reihenfolge im Artikel bei gleichem Jahr
    erster = None
    if ch_sorted:
        c = ch_sorted[0]
        erster = {'titel': c['titel'], 'jahr': c['cj'], 'hoechster_platz': c['pos_de'], 'beleg': 'de-Wiki, Charttabelle (Singles)'}
    e1 = nr1_frueh(namen)
    if e1:
        j1 = int(e1['woche_ab'][:4])
        if not erster or j1 < erster['jahr'] or (j1 == erster['jahr'] and gleich(e1['titel'], erster['titel'])):
            neu = {'titel': e1['titel'], 'jahr': j1, 'hoechster_platz': 1, 'beleg': 'Liste der Nummer-eins-Hits in Deutschland',
                   'datum_platz_1': e1['woche_ab'], 'quelle': e1.get('quelle')}
            if erster and gleich(e1['titel'], erster['titel']): erster.update({k: v for k, v in neu.items() if k not in ('beleg',)})
            else: erster = neu
        elif erster and gleich(e1['titel'], erster['titel']):
            erster['datum_platz_1'] = e1['woche_ab']
    ad = archiv_de(x)
    for e in f.get('en_lied_de', []):
        if not any(gleich(e['titel'], t[1]) for t in ad):
            ad.append((e['jahr'], e['titel'], e['platz'], dict(lied_zu(x, e['titel']) or {}, _en_url=e.get('url')), None))
    ad = sorted(ad, key=lambda t: t[0])
    if ad and (not erster or ad[0][0] < erster['jahr']):
        j, t, p, l, jp = ad[0]
        erster = {'titel': t, 'jahr': j, 'hoechster_platz': p,
                  'beleg': ('en-Wiki-Liedartikel (Chart-Tabelle, Höchstplatz Deutschland)' if l.get('_en_url') else 'Hit-Archiv') + ' – frühere deutsche Chart-Einträge nicht ausgeschlossen'}
        if l.get('_en_url'): erster['quelle'] = l['_en_url']
        if (l.get('chart') or {}).get('erstmals_platz_1'): erster['datum_platz_1'] = l['chart']['erstmals_platz_1']
        if jp: erster['jahreshitparade_platz'] = jp
        if p is None: erster['hinweis'] = 'Höchstplatz nicht belegt – belegt ist der Platz in der Jahreshitparade.'
    elif ad and erster:
        for t_ in ad:
            if t_[4] and gleich(t_[1], erster['titel']): erster['jahreshitparade_platz'] = t_[4]
    if erster: erster['titel'] = kurz_titel(erster['titel'])
    if erster:
        erster.setdefault('datum_einstieg', None)
        erster['datum_einstieg'] = h.get('datum_einstieg', erster['datum_einstieg'])
    if erster and aktiv_seit and aktiv_seit > erster['jahr']:
        aq = f"Näherung: erstes deutsches Chartjahr (Quelle nannte {aktiv_seit})"; aktiv_seit = erster['jahr']
    if not aktiv_seit and x['lieder']:
        pass
    # Durchbruch-Lied: erster Top-10-Hit DE
    top10 = None
    pool = [(c['cj'], c['titel'], c['pos_de'], None) for c in ch_sorted if c['pos_de'] <= 10] + [(t[0], t[1], t[2], t[4]) for t in ad if (t[2] and t[2] <= 10) or (not t[2] and t[4] and t[4] <= 10)]
    if e1: pool.append((int(e1['woche_ab'][:4]), e1['titel'], 1, None))
    if erster: pool = [t_ for t_ in pool if not (gleich(t_[1], erster['titel']) and t_[0] - erster['jahr'] > 5)]
    if pool:
        top10 = sorted(pool, key=lambda t: t[0])[0]
        top10 = (top10[0], kurz_titel(top10[1]), top10[2], top10[3])
    # Archiv-Hits
    hits = [{'id': l['id'], 'titel': l['titel'], 'jahr': l['jahr'], 'als': l['gutschrift'] if l['gutschrift'] != name else None} for l in x['lieder']]
    hits = [{k: v for k, v in hh.items() if v is not None} for hh in hits]
    erster_archiv = x['lieder'][0]
    # Stil
    stil = []; stil_q = None
    if db.get('genre'): stil = [genre_de(g) for g in liste(db['genre'])]
    if not stil and ei.get('genre'): stil = [genre_de(g) for g in liste(ei['genre'])]
    if not stil:
        kb = ' '.join([pd.get('kurzbeschreibung') or '', (f.get('de_lead') or '')[:400]])
        for muster, g in [(r'Schlager', 'Schlager'), (r'Popsänger|Popmusiker|Popgruppe|Popband|Pop-', 'Pop'), (r'Rocksänger|Rockmusiker|Rockband|Rockgruppe', 'Rock'),
                          (r'Jazz', 'Jazz'), (r'Country', 'Country'), (r'Chanson', 'Chanson'), (r'Soul', 'Soul'), (r'Liedermacher', 'Liedermacher'),
                          (r'Volksmusik|volkstümlich', 'Volkstümliche Musik'), (r'Disco', 'Disco'), (r'Operette|Opernsänger', 'Operette/Oper'),
                          (r'Gospel', 'Gospel'), (r'Blues', 'Blues'), (r'Beat', 'Beat'), (r'Folk', 'Folk'), (r'Trompeter', 'Instrumental (Trompete)'),
                          (r'Orchesterleiter|Bandleader|Dirigent', 'Orchestermusik'), (r'Filmkomponist|Filmmusik', 'Filmmusik'), (r'Rock ’n’ Roll|Rock ’n’ Roll|Rock-’n’-Roll|Rock’n’Roll', 'Rock ’n’ Roll')]:
            if re.search(muster, kb) and g not in stil: stil.append(g)
        if stil: stil_q = 'de-Kurzbeschreibung/Einleitung'
    if not stil:
        el = ' '.join(re.split(r'(?<=[.!?])\s+', f.get('en_lead') or '')[:1]) + ' ' + (f.get('en_kurz') or '')
        for muster, g in [(r'(?i)rock and roll|rock-and-roll|rock ?n ?roll', 'Rock ’n’ Roll'), (r'(?i)schlager', 'Schlager'), (r'(?i)chanson', 'Chanson'),
                          (r'(?i)doo-wop', 'Doo-Wop'), (r'(?i)girl group', 'Girlgroup-Pop'), (r'(?i)\bfolk', 'Folk'), (r'(?i)country', 'Country'),
                          (r'(?i)\bsoul\b', 'Soul'), (r'(?i)disco', 'Disco'), (r'(?i)\bjazz', 'Jazz'), (r'(?i)instrumental', 'Instrumental'),
                          (r'(?i)orchestra leader|bandleader|conductor', 'Orchestermusik'), (r'(?i)\bpop\b', 'Pop'), (r'(?i)\brock\b', 'Rock')]:
            if re.search(muster, el) and g not in stil: stil.append(g)
        if stil: stil_q = 'en-Einleitung (erster Satz)'
    if not stil and f.get('de_genre_zahl'):
        z = sorted([(v, g) for g, v in f['de_genre_zahl'].items() if v >= 3], reverse=True)[:2]
        stil = [g for v, g in z]
        if stil: stil_q = 'Häufigkeit im de-Artikel (Näherung)'
    stil = [s for s in stil if s][:6]
    # vorher
    singles = [s for s in f.get('de_singles', []) if s.get('jahr')] + [{'jahr': c.get('jahr'), 'titel': c['titel']} for c in f.get('de_charts', []) if c.get('jahr')]
    singles = sorted(singles, key=lambda s: s['jahr'])
    ersthit_j = erster['jahr'] if erster else erster_archiv['jahr']
    erste_v = singles[0] if singles and singles[0]['jahr'] <= ersthit_j else None
    vorher = {'schon_vorher_aktiv': (aktiv_seit < ersthit_j) if aktiv_seit else None,
              'jahre_bis_erster_hit': (ersthit_j - aktiv_seit) if aktiv_seit and aktiv_seit <= ersthit_j else None,
              'fruehere_namen': f.get('frueher_namen') or [],
              'erste_veroeffentlichung': ({'titel': erste_v['titel'], 'jahr': erste_v['jahr'], 'beleg': 'de-Wiki-Diskografie (früheste aufgeführte Single)'} if erste_v else None)}
    def umdrehen(a):
        m = re.match(r'^([^,()]+),\s*([^()]+?)\s*(\(.*\))?$', a.strip())
        return (m.group(2) + ' ' + m.group(1) + (' ' + m.group(3) if m.group(3) else '')).strip() if m else a.strip()
    alias = []
    for a in re.split(r'\s+/\s+', ei.get('alias') or ei.get('also_known_as') or ''):
        for a2 in a.split('|'):
            alias += [a2.strip().strip('"')] if '&' in a2 else [t.strip().strip('"') for t in a2.split(', ')]
    alias += [umdrehen(a) for a in re.split(r'\s*;\s*', pd.get('alternativnamen') or '') if a.strip()]
    alias = [a for i_, a in enumerate(alias) if a and a not in alias[:i_] and n(a) != n(name)]
    if alias: vorher['andere_namen'] = alias[:5]
    # Durchbruch-Satz
    eu = ''
    if top10:
        lz = lied_zu(x, top10[1])
        kx = (f.get('lied_kontext') or {}).get((lz or {}).get('id'))
        eu = {'esc_sieg': 'Siegerlied beim Eurovision Song Contest', 'esc': 'Beitrag zum Eurovision Song Contest',
              'film': 'aus einem Film'}.get(kx, '')
    def pt(p_, jp_=None):
        return f"Platz {p_}" if p_ else (f"Platz {jp_} der Jahreshitparade" if jp_ else 'Platz nicht belegt')
    if erster: erster_pt = pt(erster.get('hoechster_platz'), erster.get('jahreshitparade_platz'))
    if h.get('durchbruch'): durch = h['durchbruch']
    elif erster and erster['hoechster_platz'] == 1:
        durch = f"Gleich der erste deutsche Chart-Hit „{erster['titel']}“ ({erster['jahr']}) ging bis auf Platz 1" + (
            f" – nach {vorher['jahre_bis_erster_hit']} Jahren Anlauf." if (vorher['jahre_bis_erster_hit'] or 0) >= 3 else '.')
    elif erster and top10 and gleich(top10[1], erster['titel']) and ((erster.get('hoechster_platz') or 99) <= 10 or (not erster.get('hoechster_platz') and (erster.get('jahreshitparade_platz') or 99) <= 10)):
        durch = (f"Mit „{erster['titel']}“ kam {erster['jahr']} der erste deutsche Chart-Hit, gleich in die Top 10 ({erster_pt})" if erster.get('hoechster_platz') else
                 f"Mit „{erster['titel']}“ kam {erster['jahr']} der erste große Erfolg in Deutschland ({erster_pt})") + (
            f", nach {vorher['jahre_bis_erster_hit']} Jahren Anlauf." if (vorher['jahre_bis_erster_hit'] or 0) >= 3 else '.')
    elif erster and top10:
        if gleich(top10[1], erster['titel']):
            durch = f"Der erste deutsche Chart-Eintrag war {erster['jahr']} „{erster['titel']}“ ({erster_pt}); in die Top 10 kam das Lied {top10[0]} ({pt(top10[2], top10[3])})."
        else:
            durch = f"Der erste deutsche Chart-Eintrag war {erster['jahr']} „{erster['titel']}“ ({erster_pt}); den Sprung in die Top 10 brachte {top10[0]} „{top10[1]}“ ({pt(top10[2], top10[3])})."
    elif erster:
        durch = f"In Deutschland kam {erster['jahr']} „{erster['titel']}“ in die Charts ({erster_pt}); ein Top-10-Hit ist hier nicht belegt."
    else:
        c = erster_archiv['chart'] or {}
        if c.get('land') == 'US':
            durch = f"Der große Erfolg kam in den USA: „{erster_archiv['titel']}“ ({erster_archiv['jahr']}) erreichte Platz {c.get('platz')} der Billboard Hot 100; ein Platz in den deutschen Charts ist hier nicht belegt."
        else:
            durch = f"„{erster_archiv['titel']}“ ({erster_archiv['jahr']}) wurde ein bekannter Titel; ein offizieller Chartplatz ist hier nicht belegt."
    if eu and not h.get('durchbruch'):
        for tt in [top10[1], erster['titel'] if erster else '']:
            if tt and f'„{tt}“' in durch and gleich(tt, top10[1]):
                m_ = re.search(re.escape(f'„{tt}“') + r' \(([^()]*)\)', durch)
                if m_: durch = durch.replace(m_.group(0), f'„{tt}“ ({m_.group(1)}, {eu})', 1)
                else: durch = durch.replace(f'„{tt}“', f'„{tt}“ ({eu})', 1)
                break
    # Video zum ersten Hit (sonst zum ersten Archiv-Titel)
    vt = erster['titel'] if erster else erster_archiv['titel']
    video = video_fuer(x, vt)
    # Quellen
    q = [u for u in [f.get('de_url'), f.get('disko_url'), f.get('en_url')] if u]
    if erster and erster.get('quelle') and erster['quelle'] not in q: q.append(erster.pop('quelle'))
    elif erster: erster.pop('quelle', None)
    if not erster or 'Archiv' in erster.get('beleg', ''):
        for u in (erster_archiv.get('quellen') or [])[:2]:
            if u not in q: q.append(u)
    q += [u for u in h.get('quellen', []) if u not in q]
    # Sicherheit
    luecken = [k for k, v in [('art', art), ('herkunft', herkunft), ('aktiv_seit', aktiv_seit), ('erster_hit_de', erster), ('stil', stil)] if not v]
    eintrag = {
        'id': re.sub(r'[^a-z0-9]+', '-', n(name)).strip('-') or 'x',
        'name': name, 'auch_als': x['auch_als'] or None,
        'art': h.get('art', art), 'art_genauer': h.get('art_genauer', art_genauer),
        'herkunft': h.get('herkunft', herkunft),
        'geboren': (pd.get('geburtsdatum') or None) if art == 'Solo' else None,
        'gestorben': (pd.get('sterbedatum') or None) if art == 'Solo' else None,
        'aktiv_seit': h.get('aktiv_seit', aktiv_seit),
        'vorher': dict(vorher, **h.get('vorher', {})),
        'erster_hit_de': h.get('erster_hit_de', erster),
        'erster_titel_im_archiv': {'id': erster_archiv['id'], 'titel': erster_archiv['titel'], 'jahr': erster_archiv['jahr']},
        'durchbruch': durch,
        'stil': h.get('stil', stil),
        'video': video,
        'hits_im_archiv': hits,
        'quellen': q,
        'sicherheit': h.get('sicherheit', 'geprüft' if not luecken or set(luecken) <= {'stil'} else 'geprüft'),
        '_herkunft_quelle': hq, '_aktiv_quelle': aq, '_stil_quelle': stil_q or ('de-Infobox' if db.get('genre') else ('en-Infobox' if stil else None)), '_luecken': luecken,
    }
    if h.get('hinweis'): eintrag['hinweis'] = h['hinweis']
    if h.get('erster_hit_de'): eintrag['video'] = video_fuer(x, h['erster_hit_de']['titel'])
    if not eintrag['aktiv_seit']:
        eintrag['aktiv_spaetestens'] = (erster['jahr'] if erster else erster_archiv['jahr'])
    if h:
        eintrag['_hand'] = h.get('_beleg') or 'von Hand ergänzt'
        if h.get('_aus_wissen'): eintrag['sicherheit'] = 'aus_wissen'
    for k_ in list(eintrag['_luecken']):
        if eintrag.get(k_): eintrag['_luecken'].remove(k_)
    if eintrag['art_genauer'] is None: eintrag.pop('art_genauer')
    if eintrag['auch_als'] is None: eintrag.pop('auch_als')
    if not eintrag['geboren']: eintrag.pop('geboren')
    if not eintrag['gestorben']: eintrag.pop('gestorben')
    out.append(eintrag)
json.dump(out, open('steckbriefe_roh.json', 'w'), ensure_ascii=False, indent=1)
c = collections.Counter(l for e in out for l in e['_luecken'])
print(len(out), dict(c))
