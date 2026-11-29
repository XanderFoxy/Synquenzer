# s4_baue.py -> ../daten/kuenstler-ab-2000.json  (Steckbriefe aller Interpreten mit erstem Archiv-Titel ab 2000)
import json, os, re, sys, glob, urllib.parse
B = os.path.dirname(os.path.abspath(__file__)); M = os.path.join(B, '..'); os.chdir(B); sys.path.insert(0, B)
import hilfen80 as H
from hilfen80 import norm, titel_sauber, herkunft_en, stil_en, stil_de, canon, jahr1, yt

I = json.load(open('interpreten.json')); F = json.load(open('fakten.json'))
FIX = json.load(open('fix.json')) if os.path.exists('fix.json') else {}
# --- eigene Texte
T = {}
for f in sorted(glob.glob('texte/t*.txt')):
    for l in open(f, encoding='utf-8'):
        if l.startswith('#') or not l.strip(): continue
        p = [x.strip() for x in l.rstrip('\n').split(' | ')]
        T[p[0]] = dict(zip(['name', 'art', 'frueher', 'erste', 'vorher', 'durchbruch'], p))
nn = lambda s: None if s in ('-', '', None) else s
# Wikipedia-Artikel beschreibt eine andere Person/Gruppe oder einen Film -> erster Hit nur aus Archivdaten/Liedartikeln
NUR_DATEN = set(FIX.get('nur_daten', []))
ERSTER_FIX = FIX.get('erster_fix', {})
HERKUNFT_FIX = FIX.get('herkunft', {})
STIL_FIX = FIX.get('stil', {})
AKTIV_FIX = FIX.get('aktiv_seit', {})
VOR2000 = set(FIX.get('vor2000', []))
H.GENRE.update({'trap': 'Trap', 'cloud rap': 'Cloud-Rap', 'emo rap': 'Emo-Rap', 'afrobeats': 'Afrobeats', 'afroswing': 'Afroswing', 'reggaeton': 'Reggaeton',
                'latin trap': 'Latin Trap', 'edm': 'EDM', 'tropical house': 'Tropical House', 'progressive house': 'Progressive House', 'electro house': 'Electro House',
                'big room house': 'Big Room House', 'future bass': 'Future Bass', 'k-pop': 'K-Pop', 'j-pop': 'J-Pop', 'bachata': 'Bachata', 'sertanejo': 'Sertanejo',
                'drill': 'Drill', 'uk drill': 'UK Drill', 'grime': 'Grime', 'mumble rap': 'Mumble Rap', 'crunk': 'Crunk', 'snap': 'Snap', 'pop punk': 'Pop-Punk',
                'post-grunge': 'Post-Grunge', 'alternative metal': 'Alternative Metal', 'emo': 'Emo', 'indie folk': 'Indie-Folk', 'folk pop': 'Folk-Pop',
                'electropop': 'Elektropop', 'synth-pop': 'Synthiepop', 'country pop': 'Country-Pop', 'bro-country': 'Bro-Country', 'americana': 'Americana',
                'soul': 'Soul', 'neo-soul': 'Neo Soul', 'retro soul': 'Retro-Soul', 'pop soul': 'Pop-Soul', 'hyperpop': 'Hyperpop', 'bedroom pop': 'Bedroom-Pop',
                'psychedelic pop': 'Psychedelic Pop', 'neo-psychedelia': 'Neo-Psychedelia', 'dance': 'Dance', 'hardstyle': 'Hardstyle', 'hard dance': 'Hard Dance',
                'melodic house': 'Melodic House', 'deep house': 'Deep House', 'future house': 'Future House', 'eurodance': 'Eurodance', 'latin': 'Latin',
                'urbano': 'Urbano', 'moombahton': 'Moombahton', 'dancehall': 'Dancehall', 'country rap': 'Country-Rap', 'hip hop': 'Hip-Hop', 'r&b': 'R&B',
                'alternative r&b': 'Alternative R&B', 'pop rap': 'Pop-Rap', 'gangsta rap': 'Gangsta-Rap', 'conscious hip hop': 'Conscious Hip-Hop',
                'west coast hip hop': 'West-Coast-Hip-Hop', 'east coast hip hop': 'East-Coast-Hip-Hop', 'southern hip hop': 'Southern Hip-Hop',
                'midwest hip hop': 'Midwest-Hip-Hop', 'atlanta hip hop': 'Atlanta-Hip-Hop', 'dirty south': 'Dirty South', 'nu-disco': 'Nu-Disco',
                'disco-pop': 'Disco-Pop', 'post-disco': 'Post-Disco', 'boogie': 'Boogie', 'baroque pop': 'Barockpop', 'chamber pop': 'Kammerpop',
                'sadcore': 'Sadcore', 'dream pop': 'Dream Pop', 'trip hop': 'Trip-Hop', 'chillwave': 'Chillwave', 'shoegaze': 'Shoegaze',
                'garage rock revival': 'Garage-Rock-Revival', 'post-punk revival': 'Post-Punk-Revival', 'indie rock': 'Indie-Rock', 'dance-punk': 'Dance-Punk',
                'gothic metal': 'Gothic Metal', 'love metal': 'Love Metal', 'thrash metal': 'Thrash Metal', 'neue deutsche härte': 'Neue Deutsche Härte'})

H.LAND.update({'Guyana': 'Guyana', 'Saint Vincent and the Grenadines': 'St. Vincent und die Grenadinen', 'Iceland': 'Island', 'Colombia': 'Kolumbien', 'Romania': 'Rumänien',
    'Lithuania': 'Litauen', 'Somalia': 'Somalia', 'Morocco': 'Marokko', 'Cuba': 'Kuba', 'Mexico': 'Mexiko', 'New Zealand': 'Neuseeland', 'Kosovo': 'Kosovo', 'Albania': 'Albanien',
    'Russia': 'Russland', 'Ukraine': 'Ukraine', 'Turkey': 'Türkei', 'Iran': 'Iran', 'Bulgaria': 'Bulgarien', 'Moldova': 'Moldau', 'Portugal': 'Portugal', 'Croatia': 'Kroatien',
    'Barbados': 'Barbados', 'South Africa': 'Südafrika', 'Ghana': 'Ghana', 'Samoa': 'Samoa', 'Kazakhstan': 'Kasachstan', 'Japan': 'Japan', 'United States': 'USA', 'U.S': 'USA'})
H.US_STAAT.update({'North Carolina', 'Kentucky', 'Wisconsin', 'Arizona', 'Nevada', 'Colorado', 'Utah', 'North Dakota', 'Oregon', 'Louisiana', 'Kansas', 'Iowa', 'Nebraska',
    'Arkansas', 'New Mexico', 'Hawaii', 'Alaska', 'Delaware', 'Idaho', 'Maine', 'Montana', 'New Hampshire', 'Rhode Island', 'South Dakota', 'Vermont', 'West Virginia', 'Wyoming', 'Washington, D.C.'})
def wurl(lang, t): return f"https://{lang}.wikipedia.org/wiki/" + urllib.parse.quote(t.replace(' ', '_'), safe="()_,'!-.:&")
def gleicher_titel(a, b):
    a, b = norm(titel_sauber(a)), norm(titel_sauber(b))
    return bool(a) and (a == b or (len(a) > 4 and len(b) > 4 and (a.startswith(b) or b.startswith(a))))

import de_charts
def kandidaten(x, f):
    """Alle DE-Chartplatzierungen des Interpreten: Wikipedia (de-Artikel/Diskografie, Liedartikel de/en) und Archivdaten."""
    K = []
    arch = {}
    for l in x['lieder']: arch.setdefault(norm(titel_sauber(l['titel'])), l['jahr'])
    def archjahr(t):
        for k, j in arch.items():
            if gleicher_titel(t, k) or norm(titel_sauber(t)) == k: return j
        return None
    if x['name'] not in NUR_DATEN:
        for i, c in enumerate(f.get('de_charts', [])):
            if not c.get('pos_de') or not c.get('titel'): continue
            q = 'de_disko' if 'Diskografie' in (c.get('url') or '') else 'de'
            anm = c.get('anmerkung') or ''
            ev = c.get('erstveroeff')
            if not ev:
                m0 = re.search(r'Erstveröffentlichung:?\s*([^/;]+)', anm)
                ev = de_charts.ev_datum(m0.group(1).strip()) if m0 else None
            j = c.get('jahr_de') or c.get('jahr'); chartjahr = bool(c.get('jahr_de') or c.get('einstieg')); sortdatum = c.get('einstieg') or ev
            m = re.search(r'Charteinstieg (?:in )?(?:DE|Deutschland)[^:/;\d]*?(\d{4})', anm)
            m2 = re.search(r'Charteinstieg:\s*([^/;]+)', anm)
            if c.get('einstieg'): j = int(c['einstieg'][:4])
            elif m: j = int(m.group(1)); chartjahr = True; sortdatum = None
            elif m2 and de_charts.ev_datum(m2.group(1).strip()):
                sortdatum = de_charts.ev_datum(m2.group(1).strip()); j = int(sortdatum[:4]); chartjahr = True
            if not j: j = archjahr(c['titel'])
            namen = [x['name']] + x.get('auch_als', [])
            if ' ' in x['name']: namen.append(x['name'][0] + '. ' + x['name'].split(' ', 1)[1])
            gast = any(re.search(r'(?:feat\.?|featuring|with)\s+(?:[^/;]*?[,&]\s*)?' + re.escape(nm) + r'(?![\w])', anm) for nm in namen)
            K.append({'titel': titel_sauber(c['titel']), 'jahr': j, 'jahr_ersch': c.get('jahr'), 'platz': c['pos_de'], 'einstieg': c.get('einstieg'),
                      'erstveroeff': sortdatum, 'quelle': q, 'url': c.get('url'), 'pos': i, 'chartjahr': chartjahr, 'gast': gast})
    ids = {l['id']: l for l in x['lieder']}
    for i, c in enumerate(f.get('de_lied', [])):
        if 'platz' not in c or not c.get('platz'): continue
        if not gleicher_titel(c['titel'], c.get('archiv_titel', '')) and not gleicher_titel(c['titel'], ids.get(c['id'], {}).get('titel', '')): continue
        K.append({'titel': ids[c['id']]['titel'], 'jahr': c.get('jahr') or ids[c['id']]['jahr'], 'platz': c['platz'], 'einstieg': c.get('einstieg'),
                  'quelle': 'de_lied', 'url': c.get('url'), 'pos': i, 'chartjahr': bool(c.get('einstieg')), 'id': c['id']})
    for i, c in enumerate(f.get('en_lied_de', [])):
        K.append({'titel': c['titel'], 'jahr': c['jahr'], 'platz': c['platz'], 'einstieg': None, 'quelle': 'en_lied', 'url': c.get('url'), 'pos': i,
                  'chartjahr': True, 'id': c['id']})
    for l in x['lieder']:
        ch = l.get('chart') or {}
        pl = None
        if ch.get('land') == 'DE': pl = ch.get('platz')
        for w in l.get('weitere_charts') or []:
            if w.get('land') == 'DE' and w.get('platz') and not pl: pl = w['platz']
        if ch.get('land') == 'DE' or pl:
            K.append({'titel': l['titel'], 'jahr': l['jahr'], 'platz': pl, 'einstieg': None, 'quelle': 'daten', 'nr1_ab': l.get('nr1_ab') or ch.get('erstmals_platz_1'),
                      'chartjahr': True, 'id': l['id'], 'url': None, 'quellen': l.get('quellen', [])})
    return [k for k in K if k.get('jahr') and k.get('titel') and norm(k['titel'])], arch

LAB = {'de': 'Wikipedia (de), Chartangaben im Artikel', 'de_disko': 'Wikipedia (de), Diskografie', 'de_lied': 'Wikipedia (de), Liedartikel (Chartplatzierungen)',
       'en_lied': 'Wikipedia (en), Liedartikel (Chart Germany)', 'daten': 'Hit-Archiv-Chartdaten'}
PRIO = {'de': 0, 'de_disko': 0, 'de_lied': 1, 'en_lied': 2, 'daten': 3}

def erster_hit(x, f):
    K, arch = kandidaten(x, f)
    if x['name'] in ERSTER_FIX:
        fx = ERSTER_FIX[x['name']]; KK = [k for k in K if gleicher_titel(k['titel'], fx)]
        if KK: K = KK
    if not K: return None, []
    KG = [k for k in K if not k.get('gast')]
    if KG: K = KG
    imarch = lambda k: 0 if any(gleicher_titel(k['titel'], a) for a in arch) else 1
    K.sort(key=lambda k: (k['jahr'], k.get('einstieg') or k.get('erstveroeff') or '9999', imarch(k), PRIO[k['quelle']], k.get('pos', 0)))
    best = K[0]
    gleich = [k for k in K if gleicher_titel(k['titel'], best['titel'])]
    ein = next((k['einstieg'] for k in gleich if k.get('einstieg')), None)
    de_k = [k for k in gleich if k['quelle'] in ('de', 'de_disko', 'de_lied') and k.get('platz')]
    PP = {'de': 0, 'de_disko': 0, 'de_lied': 1, 'daten': 2, 'en_lied': 3}
    pl = de_k[0]['platz'] if de_k else next((k['platz'] for k in sorted(gleich, key=lambda k: PP[k['quelle']]) if k.get('platz')), None)
    dat = [k for k in gleich if k['quelle'] == 'daten']
    titel = dat[0]['titel'] if dat else best['titel']
    if ein: jahr = int(ein[:4]); jart = 'Charteinstieg'
    elif any(k['quelle'] in ('daten', 'en_lied', 'de_lied') for k in gleich): jahr = min(k['jahr'] for k in gleich if k['quelle'] in ('daten', 'en_lied', 'de_lied')); jart = 'Chartjahr laut Hit-Archiv bzw. Liedartikel'
    elif any(k.get('chartjahr') for k in gleich): jahr = min(k['jahr'] for k in gleich if k.get('chartjahr')); jart = 'Chartjahr laut Diskografie'
    else: jahr = min(k['jahr'] for k in gleich); jart = 'Erscheinungsjahr laut Diskografie'
    eh = {'titel': titel, 'jahr': jahr, 'jahr_art': jart, 'datum_einstieg': ein, 'hoechster_platz': pl}
    ersch = next((k.get('jahr_ersch') for k in gleich if k.get('jahr_ersch')), None)
    if ersch and ersch < jahr: eh['erstmals_erschienen'] = ersch
    n1 = next((k.get('nr1_ab') for k in dat if k.get('nr1_ab')), None)
    if n1: eh['erstmals_platz_1'] = n1
    if not pl: eh['hinweis'] = 'Höchstplatz in den Quellen nicht angegeben (Titel stand in den Jahrescharts).'
    eh['beleg'] = '; '.join(dict.fromkeys(LAB[k['quelle']] for k in sorted(gleich, key=lambda k: PRIO[k['quelle']])))
    urls = []
    for k in sorted(gleich, key=lambda k: PRIO[k['quelle']]):
        for u in ([k['url']] if k.get('url') else []) + (k.get('quellen', [])[:2] if k['quelle'] == 'daten' else []):
            if u and u not in urls: urls.append(u)
    return eh, urls

OHNE_ORIGIN = {'Band Aid 30 Germany', 'French Affair', 'Huntr/x', 'Haiducii', 'Camila Cabello', 'The Avener'}
LAENDER = ('Vereinigtes Königreich', 'Vereinigte Staaten', 'USA', 'Deutschland', 'Großbritannien', 'England', 'Schweden', 'Italien', 'Frankreich', 'Kanada',
           'Niederlande', 'Belgien', 'Österreich', 'Schweiz', 'Australien', 'Dänemark', 'Norwegen', 'Irland', 'Schottland', 'Spanien', 'Finnland', 'Polen')
def herkunft(x, f):
    b = f.get('de_band') or {}; p = f.get('de_person') or {}; e = f.get('en_info') or {}
    hk = b.get('herkunft') or p.get('geburtsort') or herkunft_en(e.get('origin')) or herkunft_en(e.get('birth_place'))
    he = herkunft_en(e.get('origin')) or herkunft_en(e.get('birth_place'))
    if hk in LAENDER and he and he not in LAENDER and ',' not in he: he = f"{he}, {hk}"
    if hk and ',' not in hk and he and ',' in he and hk in LAENDER: hk = he
    if hk:
        hk = hk.replace('Vereinigte Staaten von Amerika', 'USA').replace('Vereinigte Staaten', 'USA').replace('Vereinigtes Königreich', 'Großbritannien')
        hk = re.sub(r'\[.*?\]', '', hk); hk = re.sub(r'\((?:[^()]*(?:heute|damals|now|formerly|\d)[^()]*)\)', '', hk)
        hk = re.sub(r'\s+,', ',', re.sub(r'\s+', ' ', hk)).strip(' ,;/')
        hk = re.sub(r',\s*(England|Schottland|Wales), Großbritannien$', r', \1', hk)
    if hk:
        for m in re.findall(r'\(([^()]+)\)', hk):
            if hk.replace('(' + m + ')', '').count(m) >= 1: hk = re.sub(r'\s*\(' + re.escape(m) + r'\)', '', hk)
    # Solokuenstler: Ort, an dem die Karriere begann (en-Infobox "origin"), wenn er vom Geburtsort abweicht
    o = e.get('origin')
    if hk and o and not b.get('herkunft') and x['name'] not in OHNE_ORIGIN:
        ho = herkunft_en(o)
        if ho and ',' in ho and ho.split(',')[0].strip() not in hk:
            hk = f"{hk} (aufgewachsen bzw. Karrierebeginn: {ho})"
    if hk and ' / ' in hk:
        hk = ' / '.join(H.LAND.get(p.strip(), p.strip()) for p in hk.split(' / '))
    return HERKUNFT_FIX.get(x['name'], hk or None)

def aktiv(x, f):
    b = f.get('de_band') or {}; e = f.get('en_info') or {}
    return AKTIV_FIX.get(x['name']) or jahr1(e.get('years_active')) or jahr1(b.get('aktive jahre')) or jahr1(b.get('gründung')) or f.get('de_gruendung')

GFIX = {'Independent': 'Indie', 'Christian': 'Christliche Popmusik', 'Folk-pop': 'Folk-Pop', 'Comedy hip-hop': 'Comedy-Hip-Hop', 'Bass': 'Bass Music',
        'Psychedelic soul': 'Psychedelic Soul', 'Electro swing': 'Electro-Swing', 'Bubblegum': 'Bubblegum-Pop', 'Bubblegum pop': 'Bubblegum-Pop', 'German hip hop': 'Deutscher Hip-Hop',
        'Hip-pop': 'Hip-Pop', 'Pop-rap': 'Pop-Rap', 'Hardcore rap': 'Hardcore-Rap', 'Dirty rap': 'Dirty Rap', 'Electronic': 'Elektronische Musik', 'Hip hop': 'Hip-Hop',
        'Elektronische Popmusik': 'Elektropop', 'Electronica': 'Electronica', 'Pop rock': 'Pop-Rock', 'Folk rock': 'Folk-Rock', 'Soft rock': 'Soft Rock', 'Indie pop': 'Indie-Pop',
        'Contemporary R&B': 'R&B', 'Deutschrap': 'Deutscher Hip-Hop', 'Rap': 'Rap', 'Popmusik': 'Pop', 'Electro-House': 'Electro House', 'Elektro': 'Electro',
        'Electro hop': 'Electro-Hop', 'Sunshine pop': 'Sunshine Pop', 'Heavy metal music': 'Heavy Metal', 'Sea shanty': 'Shanty', 'Acoustic': 'Akustik', 'German rap': 'Deutscher Hip-Hop',
        'Neo blues': 'Neo-Blues', 'Garage rock': 'Garage Rock', 'Chipmunk soul': 'Chipmunk Soul', 'Film score': 'Filmmusik', 'Hawaiian': 'Hawaiische Musik', 'Siren jam': 'Siren Jam',
        'Brazilian bass': 'Brazilian Bass', 'Lithuania bass': None, 'Future rave': 'Future Rave', 'Progressive trance': 'Progressive Trance', 'Tech house': 'Tech House',
        'Funk metal': 'Funk Metal', 'Chopper rap': 'Chopper-Rap', 'Conscious hip-hop': 'Conscious Hip-Hop', 'Alternative pop': 'Alternative Pop', 'Australian hip-hop': 'Australischer Hip-Hop',
        'Spoken word': 'Spoken Word', 'Carnival': 'Karnevalsmusik', 'Kölsch': None, 'Jazz rap': 'Jazz-Rap', 'Rock en español': 'Rock en español', 'Comedy rap': 'Comedy-Rap',
        'Abstract hip hop': 'Abstract Hip-Hop', 'UK garage': 'UK Garage', 'Electronic music': 'Elektronische Musik', 'Psychedelic rap': 'Psychedelic Rap',
        'Electronic dance': 'Elektronische Tanzmusik', 'German rock': 'Deutschrock', 'Hip pop': 'Hip-Pop',
        'R ’n’ B': 'R&B', 'RnB': 'R&B', 'Midwestern hip-hop': 'Midwest-Hip-Hop', 'Dancehall-pop': 'Dancehall-Pop', 'Alt-pop': 'Alt-Pop', 'African hip-hop': 'Afrikanischer Hip-Hop',
        'Pop-folk': 'Pop-Folk', 'G-funk': 'G-Funk', 'Future-Bass': 'Future Bass', 'Alternative': 'Alternative Rock', 'Afro-rave': 'Afro-Rave', 'Funk': 'Funk'}
def stil(x, f):
    if x['name'] in STIL_FIX: return STIL_FIX[x['name']]
    b = f.get('de_band') or {}; e = f.get('en_info') or {}
    sd = []
    for g in re.split(r'\s*\|\s*|,\s*|\s*/\s*|;\s*', b.get('genre') or ''):
        g = g.strip(' .*')
        if g and len(g) < 40: sd.append(H.GENRE.get(g.lower(), g[0].upper() + g[1:]))
    ge = [g.strip(' .*') for g in re.split(r'\s*\|\s*|\s*/\s*|,\s*', e.get('genre') or '') if g.strip(' .*')]
    out = list(sd)
    for g in stil_en(ge) if ge else []:
        if len(out) >= 4: break
        kg = re.sub(r'[^a-z]', '', g.lower().replace('synthpop', 'synthiepop'))
        if not any(re.sub(r'[^a-z]', '', y.lower().replace('synthpop', 'synthiepop')) == kg for y in out): out.append(g)
    st = []
    for g in out:
        c = canon(g)
        c = GFIX.get(c, c) if c else c
        c = re.sub(r'&nbsp;?', '', c).strip(' *;') if c else c
        if c and (c.startswith('-') or len(c) < 2): c = None
        if c and c not in st and not re.search(r'(?i)list|discograph|^\W*$', c): st.append(c)
    return st[:4]

out = []; stat = {'geprueft': 0, 'aus_wissen': 0, 'mit_datum': 0, 'ohne_chartbeleg': 0, 'vor2000': 0}
for x in I:
    name = x['name']; t = T[name]; f = F.get(name, {})
    eh, eh_urls = erster_hit(x, f)
    if eh and eh.get('datum_einstieg'): stat['mit_datum'] += 1
    if not eh:
        l0 = x['lieder'][0]; ch = l0.get('chart') or {}
        eh = {'titel': l0['titel'], 'jahr': l0['jahr'], 'jahr_art': 'Jahr im Hit-Archiv', 'datum_einstieg': None, 'hoechster_platz': None,
              'beleg': 'keine Platzierung in den deutschen Single-Charts gefunden', 'unsicher': True, 'in_de_charts_belegt': False,
              'hinweis': f"In den abgerufenen Quellen keine deutsche Chartplatzierung; der Titel steht im Hit-Archiv über die {ch.get('land') or 'US'}-Liste (dort Platz {ch.get('platz')})."}
        stat['ohne_chartbeleg'] += 1
    hk = herkunft(x, f); ak = aktiv(x, f); geschaetzt = False
    if not ak:
        js = [y for y in [jahr1(t['erste']), eh['jahr'] if eh else None, x['lieder'][0]['jahr']] if y]
        if js: ak = min(js); geschaetzt = True
    st = stil(x, f)
    stq = 'eigene Einordnung nach den verlinkten Artikeln' if name in STIL_FIX else 'Wikipedia-Infobox (de/en)'
    # Video: offizielles Video aus den Archivdaten, wenn der erste Hit ein Archivtitel ist
    video = {'offiziell_url': None, 'suchlink': yt(f"{name} {titel_sauber(eh['titel'])} official video")}
    for l in x['lieder']:
        if gleicher_titel(l['titel'], eh['titel']) and (l.get('video') or {}).get('offiziell_url'):
            video['offiziell_url'] = l['video']['offiziell_url']; break
    video['hinweis'] = ('Offizielles Video laut Wikipedia-Liedartikel (Link von dort übernommen); ob der Kanal offiziell ist, im Zweifel prüfen.' if video['offiziell_url'] else
                        'Suchlink – ein offizielles Video konnte von hier aus nicht geprüft werden; auf den Kanal des Künstlers oder der Plattenfirma achten.')
    Q = []
    for u in [f.get('de_url'), f.get('disko_url'), f.get('en_url')] + eh_urls:
        if u and u not in Q: Q.append(u)
    if not Q:
        for l in x['lieder']:
            for u in l.get('quellen', [])[:2]:
                if u not in Q: Q.append(u)
    schon = bool(nn(t['vorher']) or nn(t['frueher'])) or bool(ak and eh and ak < eh['jahr'])
    vorher = {'schon_vorher_aktiv': schon, 'frueherer_name': nn(t['frueher']), 'erste_veroeffentlichung': nn(t['erste']), 'notiz': nn(t['vorher'])}
    vor2000 = name in VOR2000 or bool(eh and not eh.get('unsicher') and (eh['jahr'] <= 1998 or (eh['jahr'] == 1999 and eh['jahr_art'] != 'Erscheinungsjahr laut Diskografie')))
    if vor2000: stat['vor2000'] += 1
    belegt = bool((f.get('de_titel') or f.get('en_titel')) and eh and not eh.get('unsicher'))
    sich = 'geprüft' if belegt and hk and name not in FIX.get('aus_wissen', []) else 'aus_wissen'
    stat['geprueft' if sich == 'geprüft' else 'aus_wissen'] += 1
    e = {'name': name, 'art': t['art'], 'herkunft': hk, 'aktiv_seit': ak}
    if geschaetzt: e['aktiv_seit_geschaetzt'] = True
    e.update({'vorher': vorher, 'erster_hit_de': eh, 'durchbruch': t['durchbruch'], 'stil': st, 'stil_quelle': stq if st else None, 'video': video, 'schon_vor_2000_erfolgreich': vor2000,
              'hits_im_archiv': [{'titel': l['titel'], 'jahr': l['jahr'], 'credit': l['gutschrift']} for l in x['lieder']],
              'quellen': Q, 'sicherheit': sich})
    out.append(e)

doc = {'bereich': 'Steckbriefe aller Interpreten, die in den Hit-Archiv-Chartdaten zum ersten Mal ab 2000 auftauchen (Nummer-eins-Hits, Jahres-Top-Listen Deutschland, UK/US-Ergänzungen)',
 'stand': '2026-11-29',
 'hinweise': [
  'Abgrenzung: Ein Interpret steht hier, wenn sein frühester Titel in allen Chartdateien des Hit-Archivs (1960er bis 2020er) im Jahr 2000 oder später liegt. Wer schon vorher in den Daten steht, steht bei den Steckbriefen bis 1979 bzw. 1980–1999.',
  'Duett-Credits zweier eigenständiger Künstler sind getrennt (z. B. „Shawn Mendes & Camila Cabello“), Gäste mit „feat.“, „with“, „vs.“ oder „presents“ gehören zum Haupt-Act. „hits_im_archiv“ nennt die Titel und die Schreibweise in den Chartdateien.',
  '„schon_vor_2000_erfolgreich“ = true: Der Interpret hatte schon vor 2000 Erfolg (auch mit einer früheren Band, als Produzent oder im Ausland); dann ist der erste Hit im Archiv nicht der Karrierebeginn.',
  'erster_hit_de: früheste Platzierung in den deutschen Single-Charts als Haupt- oder Duettpartner laut deutscher Wikipedia (Chart-Infobox, Charttabelle im Artikel oder in der Diskografie, Liedartikel), englischer Wikipedia (Liedartikel, Chart „Germany“) bzw. Hit-Archiv-Daten. jahr_art sagt, was „jahr“ bedeutet. datum_einstieg = Datum des Charteinstiegs, nur wenn die deutsche Wikipedia es angibt; sonst null. erstmals_platz_1 = erste Woche auf Platz 1 (nur bei Nummer-eins-Hits). unsicher = true mit in_de_charts_belegt = false: keine deutsche Chartplatzierung gefunden (Titel nur über die US-Liste im Archiv). erstmals_erschienen: Erscheinungsjahr, wenn die Chartplatzierung erst später kam. Gastauftritte, die die Diskografie ausdrücklich als „X feat. Name“ kennzeichnet, zählen nicht; was Wikipedia ohne diese Kennzeichnung in der Single-Liste des Interpreten führt, zählt.',
  'Herkunft, Aktivitätsbeginn und Stil stammen aus den Infoboxen und Personendaten der deutschen bzw. englischen Wikipedia (Herkunft bei Solokünstlern meist der Geburtsort; „aufgewachsen bzw. Karrierebeginn“ = Feld „origin“ der englischen Infobox, wenn es abweicht). stil_quelle sagt, ob der Stil aus einer Infobox stammt oder eine eigene Einordnung ist. aktiv_seit_geschaetzt = true: kein Jahr in den Infoboxen, geschätzt aus erster Veröffentlichung bzw. erstem Hit. „vorher“ und „durchbruch“ sind eigene, kurze Texte nach den verlinkten Artikeln und allgemeinem Musikwissen.',
  'Videolinks: offizielle Videos nur, wenn die Hit-Archiv-Daten sie aus einem Wikipedia-Liedartikel übernommen haben; sonst YouTube-Suchlinks (Videoplattform von der Recherche-Umgebung aus nicht prüfbar).',
  'sicherheit: „geprüft“ = Herkunft und erster DE-Hit sind durch die abgerufenen Wikipedia-Seiten bzw. Archivdaten belegt; „aus_wissen“ = mindestens eines davon nur aus allgemeinem Wissen oder nicht ermittelbar.'],
 'zahlen': {'interpreten': len(out), **stat},
 'interpreten': out}
json.dump(doc, open(os.path.join(M, 'daten', 'kuenstler-ab-2000.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
json.dump(out, open('steckbriefe_roh.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print(json.dumps(doc['zahlen'], ensure_ascii=False))
