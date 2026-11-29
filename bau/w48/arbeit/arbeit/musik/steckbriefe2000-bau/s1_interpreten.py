import json, re, collections, os
# s1_interpreten.py -> interpreten.json : kanonische Interpreten, deren erster Archiv-Titel ab 2000 liegt
S = '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/'
D = S + 'daten/'; B = S + 'charts-2000er-2020er.json-bau/'
os.chdir(os.path.dirname(os.path.abspath(__file__)))

# Gutschriften, die nicht mechanisch zerlegt werden (Bandnamen mit &/and, Präsentationen, Kurzformen)
KANON = {
    'Anton feat. DJ Ötzi': ['DJ Ötzi'],
    'Alexander': ['Alexander Klaws'],
    'Daniel K.': ['Daniel Küblböck'],
    'Max': ['Max Mutzke'],
    'Janet': ['Janet Jackson'],
    'Pink': ['P!nk'],
    'Zlatko & Jürgen': ['Zlatko', 'Jürgen Milski'],
    'Asaf Avidan & the Mojos': ['Asaf Avidan & the Mojos'],
    'Lilly Wood & the Prick and Robin Schulz': ['Lilly Wood and the Prick', 'Robin Schulz'],
    'Silk Sonic (Bruno Mars and Anderson .Paak)': ['Silk Sonic'],
    'Faul & Wad Ad vs. Pnau': ['Faul & Wad Ad'],
    'WizTheMc x Bees & Honey': ['WizTheMc', 'Bees & Honey'],
    'Timbaland presents OneRepublic': ['OneRepublic'],
    'Bob Sinclar presents Goleo VI feat. Gary „Nesta“ Pine': ['Bob Sinclar'],
    'Mark Medlock & Dieter Bohlen': ['Mark Medlock'],
    'DJ Robin & Schürze': ['DJ Robin & Schürze'],
    'Will.i.am & Britney Spears': ['will.i.am', 'Britney Spears'],
    'Christina Aguilera, Lil’ Kim, Mýa, Pink & Missy Elliott': ['Christina Aguilera', 'Lil’ Kim', 'Mýa', 'P!nk', 'Missy Elliott'],
    'Pussycat Dolls feat. Busta Rhymes': ['The Pussycat Dolls'],
    'Fun featuring Janelle Monáe': ['fun.'],
    'Lady Antebellum': ['Lady A'],
    'Destiny\'s Child': ['Destiny’s Child'],
    'Metro Boomin, the Weeknd and 21 Savage': ['Metro Boomin', 'The Weeknd', '21 Savage'],
    'Snoop Dogg vs. David Guetta': ['Snoop Dogg'],
    'Schnappi, das kleine Krokodil': ['Schnappi, das kleine Krokodil'],
    'Santana feat. The Product G&B': ['Santana'],
    'Tones and I': ['Tones and I'],
    'Macklemore & Ryan Lewis': ['Macklemore & Ryan Lewis'],
}
GAST = re.compile(r'\s+(?:feat\.|featuring|ft\.|with|vs\.|presents|starring|und Freunde)\s+.*$', re.I)

def zerlege(i):
    if i in KANON: return KANON[i]
    h = GAST.sub('', i).strip()
    if h in KANON: return KANON[h]
    teile = re.split(r'\s*(?:,|\s&\s|\sand\s|\sx\s|\sund\s)\s*', h)
    return [KANON.get(t, [t])[0] for t in teile if t]

def lade(f):
    return json.load(open(D + f))['lieder']

alle = {}
for f in ['charts-1960er-1970er.json', 'charts-andere.json', 'charts-1980er.json', 'charts-1990er.json', 'charts-2000er-2020er.json']:
    for l in lade(f):
        if 'id' not in l: l = dict(l, id='80er-%03d' % l['nr'])
        alle.setdefault((l['titel'], l['interpret'], l['jahr']), dict(l, _datei=f))

FRUEHER = set()
for f, k in [('kuenstler-bis-1979.json', 'kuenstler'), ('kuenstler-1980-1999.json', 'interpreten')]:
    for x in json.load(open(D + f))[k]: FRUEHER.add(x['name'].lower())

basis = {(b['titel'], b['interpret']): b for b in json.load(open(B + 'lieder_basis.json'))}
de_t = json.load(open(B + 'de_titel_je_lied.json'))
en_t = json.load(open(B + 'en_titel_je_lied.json'))
L2000 = json.load(open(D + 'charts-2000er-2020er.json'))['lieder']
nr_von = {(l['titel'], l['interpret']): str(i + 1) for i, l in enumerate(L2000)}
ID2000 = {l['id']: l for l in L2000}
AND = {(v['titel'], v['interpret']): v for v in json.load(open(S + 'charts-andere-bau/lieder_verkn.json'))}

lieder = collections.defaultdict(list)
for l in alle.values():
    for k in zerlege(l['interpret']):
        lieder[k].append(l)

out = []; raus = []
for k, L in lieder.items():
    if min(l['jahr'] for l in L) < 2000: continue
    if k.lower() in FRUEHER: raus.append(k); continue
    L.sort(key=lambda l: (l['jahr'], l['id']))
    lied = []; links_de = []
    for l in L:
        b = basis.get((l['titel'], l['interpret'])) or {}
        nr = nr_von.get((l['titel'], l['interpret']))
        a = AND.get((l['titel'], l['interpret'])) or {}
        for il in [b.get('interpret_link'), a.get('ip_link')]:
            if il and il not in links_de: links_de.append(il)
        lied.append({'id': l['id'], 'titel': l['titel'], 'jahr': l['jahr'], 'gutschrift': l['interpret'], 'datei': l['_datei'],
                     'chart': l['chart'], 'weitere_charts': l.get('weitere_charts'), 'auswahl': l.get('auswahl'),
                     'video': l.get('video'), 'erstveroeffentlichung': l.get('erstveroeffentlichung'),
                     'de_t': (de_t.get(nr) if nr else None) or a.get('_de'), 'en_t': (en_t.get(nr) if nr else None) or a.get('_en'),
                     'de_link_lied': b.get('de_link'), 'nr1_ab': b.get('nr1_ab'),
                     'quellen': l.get('quellen'), 'hintergrund': l.get('hintergrund'), 'vorlage': l.get('vorlage')})
    out.append({'name': k, 'auch_als': sorted({l['interpret'] for l in L if l['interpret'] != k}),
                'links_de': links_de, 'lieder': lied})
out.sort(key=lambda x: x['name'].lower())
json.dump(out, open('interpreten.json', 'w'), ensure_ascii=False, indent=0)
print(len(out), 'Interpreten;', len(raus), 'schon in früheren Steckbriefen:', ', '.join(sorted(raus)))
print(sum(1 for x in out if x['links_de']), 'mit de-Link aus Nr.-1-Liste')
