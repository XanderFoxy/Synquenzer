import json, re, collections, os
# s1_interpreten.py -> interpreten.json : kanonische Interpreten mit erstem Archiv-Erfolg bis 1979
S = '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/'
D = S + 'daten/'; B = S + 'charts-1960er-1970er.json-bau/'
os.chdir(os.path.dirname(os.path.abspath(__file__)))

# Gutschrift im Archiv -> kanonische Interpreten (Kollaborationen aufgeteilt, Schreibvarianten zusammengelegt)
KANON = {
    'Club Honolulu (Caterina Valente & Silvio Francesco)': ['Caterina Valente'],
    'Caterina & Silvio': ['Caterina Valente'],
    'Gitte und Rex Gildo': ['Gitte', 'Rex Gildo'],
    'Elton John & Kiki Dee': ['Elton John', 'Kiki Dee'],
    'Paul McCartney & Wings': ['Wings'],
    'Little Stevie Wonder': ['Stevie Wonder'],
    "Gilbert O'Sullivan": ['Gilbert O’Sullivan'],
    "Herman's Hermits": ['Herman’s Hermits'],
    'The Mamas and the Papas': ['The Mamas & the Papas'],
    'The Young Rascals': ['The Rascals'],
    'Raiders': ['Paul Revere & the Raiders'],
    'The Beatles & Billy Preston': ['The Beatles', 'Billy Preston'],
    'Earth, Wind & Fire with The Emotions': ['Earth, Wind & Fire', 'The Emotions'],
    'Frank & Nancy Sinatra': ['Frank Sinatra', 'Nancy Sinatra'],
    'John Travolta & Olivia Newton-John': ['John Travolta', 'Olivia Newton-John'],
    'MFSB feat. The Three Degrees': ['MFSB', 'The Three Degrees'],
    'Eruption feat. Precious Wilson': ['Eruption'],
    'Santa Esmeralda starring Leroy Gomez': ['Santa Esmeralda'],
    'Walter Murphy & The Big Apple Band': ['Walter Murphy'],
    'Billy Vaughn & Orchestra': ['Billy Vaughn'],
    'Maurice Jarre Orchester': ['Maurice Jarre'],
    'Oliver Onions': ['Guido & Maurizio De Angelis'],
    'Freddy': ['Freddy Quinn'],
    'Conny': ['Conny Froboess'],
    'Adamo': ['Salvatore Adamo'],
    'Wums Gesang': ['Wum'],
    'Peter Lauch & die Regenpfeifer': ['Peter Lauch'],
    'Kincade': ['Kincade'],
    'Dan the Banjo Man': ['Phil Cordell'],
}

def lade(f):
    return json.load(open(D + f))['lieder']

A = lade('charts-1960er-1970er.json')
alle = {}
for f in ['charts-1960er-1970er.json', 'charts-andere.json', 'charts-1980er.json', 'charts-1990er.json', 'charts-2000er-2020er.json']:
    for l in lade(f):
        if 'id' not in l: l = dict(l, id='80er-%03d' % l['nr'])
        alle.setdefault(l['id'], dict(l, _datei=f))
V = json.load(open(B + 'lieder_verkn.json'))
vm = {(v['titel'], v['interpret']): v for v in V}

def kanon(i):
    return KANON.get(i, [i])

# Archiv-Lieder je kanonischem Interpreten
lieder = collections.defaultdict(list)
for l in alle.values():
    for k in kanon(l['interpret']):
        lieder[k].append(l)

out = []
for k, L in lieder.items():
    if min(l['jahr'] for l in L) > 1979: continue
    L.sort(key=lambda l: (l['jahr'], l['id']))
    links_de, links_en = [], []
    for l in L:
        v = vm.get((l['titel'], l['interpret']))
        if not v: continue
        for x in v.get('interpret_links') or []:
            if x not in links_de: links_de.append(x)
        for x in v.get('interpret_links_en') or []:
            if x not in links_en: links_en.append(x)
    lied = []
    for l in L:
        v = vm.get((l['titel'], l['interpret'])) or {}
        lied.append({'id': l['id'], 'titel': l['titel'], 'jahr': l['jahr'], 'gutschrift': l['interpret'],
                     'chart': l['chart'], 'weitere_charts': l.get('weitere_charts'), 'auswahl': l.get('auswahl'),
                     'video': l.get('video'), 'erstveroeffentlichung': l.get('erstveroeffentlichung'),
                     'de_t': v.get('de_t'), 'en_t': v.get('en_t'), 'de_nr1': v.get('de_nr1'), 'de_jahr': v.get('de_jahr'),
                     'quellen': l.get('quellen'), 'hintergrund': l.get('hintergrund'), 'vorlage': l.get('vorlage')})
    out.append({'name': k, 'auch_als': sorted({l['interpret'] for l in L if l['interpret'] != k}),
                'links_de': links_de, 'links_en': links_en, 'lieder': lied})
out.sort(key=lambda x: x['name'].lower())
json.dump(out, open('interpreten.json', 'w'), ensure_ascii=False, indent=0)
print(len(out))
print(sum(1 for x in out if x['links_de']), 'mit de-Link', sum(1 for x in out if x['links_en']), 'mit en-Link', sum(1 for x in out if not x['links_en'] and not x['links_de']), 'ohne')
