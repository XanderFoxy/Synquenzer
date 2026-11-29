# Vollscan v2: Einträge nach Rolle (eigen / gast / autor) trennen, Neuauflagen markieren
import json, os, re, sys, urllib.parse, unicodedata
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import vollscan_k as V  # lädt SEITE (Cache) beim Import – Ausgabe von V wird ignoriert
from pruef_k import entl
P = V.P; D = V.D
def rolle_von(kopf):
    k = (kopf or '').lower()
    if re.search(r'autor|produ|kompon|songwriter|remix|schreib', k): return 'autor'
    if re.search(r'gast|feature|beteiligung|kollabo|zusammenarbeit|mitwirk', k): return 'gast'
    return 'eigen'
def tabellen(t):
    out = []
    teile = re.split(r'(\{\{Charttabelle)', t)
    vor = teile[0]
    for i in range(1, len(teile), 2):
        st = teile[i + 1] if i + 1 < len(teile) else ''
        hs = re.findall(r'\n=+\s*([^=\n]+?)\s*=+', vor)
        kopf = hs[-1] if hs else ''
        cap = re.search(r'\|\+\s*([^\n]+)', st[:400])
        art = re.search(r'\|\s*Art\s*=\s*([^\n|]*)', st)
        if not (art and 'Single' not in art.group(1) and 'Lied' not in art.group(1)):
            r = rolle_von(kopf + ' ' + (cap.group(1) if cap else ''))
            for x in V.eintraege('{{Charttabelle' + st.split('{{Charttabelle')[0]) if False else __import__('pruef_k')._eintraege(st):
                out.append(x + (r,))
        vor = st
    return out
def rolle_fein(name, titel, anm, r):
    if r != 'eigen': return r
    if re.search(r'\s(A|P|A, P|P, A)\s*$', titel): return 'autor'
    a = anm or ''
    if 'Begleitgesang' in a: return 'autor'
    nm = V.norm(name).split()
    m = re.search(r'feat\.?\s+(.*)', a)
    if m and nm and nm[0] in V.norm(m.group(1)) and not V.norm(a.split('feat')[0]).strip().endswith(nm[-1]): return 'gast'
    m2 = re.search(r'feat\.?\s+(.*)', titel)
    if m2 and nm and nm[0] in V.norm(m2.group(1)): return 'gast'
    if re.search(r'^\s*\S.*\bmit\s', a) and nm and nm[0] not in V.norm(a.split(' mit ')[0]): pass
    return 'eigen'
A, B = [], []
for f, k in (('kuenstler-bis-1979.json', 'kuenstler'), ('kuenstler-1980-1999.json', 'interpreten'), ('kuenstler-ab-2000.json', 'interpreten')):
    for a in json.load(open(D + f))[k]:
        de = [q for q in a.get('quellen', []) if 'de.wikipedia.org/wiki/' in q and '/Diskografie' not in q]
        if not de: continue
        tt = urllib.parse.unquote(de[0].split('/wiki/')[1]).replace('_', ' ').split('#')[0]
        texte = [V.SEITE.get(tt), V.SEITE.get(tt + '/Diskografie')]
        for x in (tt, tt + '/Diskografie'):
            fn = P + '/roh-k/' + re.sub(r'[^\w.-]+', '_', x) + '.txt'
            if os.path.exists(fn): texte.append(open(fn, errors='replace').read())
        texte = [x for x in texte if x]
        if not texte: continue
        e = []
        for x in texte:
            e += tabellen(x) + [y + ('gast' if re.search(r'feat\.', y[1]) and V.norm(a['name']).split()[0] in V.norm(y[1].split('feat')[-1]) else 'eigen',) for y in V.infobox(x)]
        w = []
        for jde, titel, pos, jahr, anm, r in set(e):
            if not pos or not re.match(r'\d', pos.strip()): continue
            r = rolle_fein(a['name'], titel, anm, r)
            if r == 'autor': continue
            anm = anm or ''
            neu = bool(re.search(r'Neuauflage|Wiederveröffentlich|Re-Release', anm)) and not re.search(r'(Neuauflage|Wiederveröffentlich\w*)[^.;]{0,20}\b(in|im) (UK|US|Großbritannien)', anm)
            fnj = re.search(r'FN:.*?\b(erst|zuerst|erstmals)\b.*?\b(19\d\d|20\d\d)\b', anm)
            if fnj and jahr != 'Einstieg': jde = fnj.group(2)
            if jahr == 'Einstieg': dd = jde; j = int(jde[:4])
            else:
                try: j = int(jde[:4])
                except ValueError: continue
                dd, _ = V.datum(anm, j)
                if not dd or int(dd[:4]) != j: dd = '%d-00-00' % j
            pz = int(re.match(r'\d+', pos.strip()).group(0))
            if (j < 1980 and pz > 50) or (j < 1989 and pz > 75): continue  # so lange Listen gab es damals nicht -> späterer Einstieg
            if 'Begleitgesang' in anm: continue
            w.append({'d': dd, 'j': j, 't': entl(re.sub(r'\s+(A|P|A, P)\s*$', '', titel)).replace('[[', '').split('#')[0].split('|')[-1].strip(), 'p': pos.strip().split()[0].split('{')[0], 'r': r, 'neu': neu, 'anm': anm[:300]})
        if not w: continue
        w.sort(key=lambda x: x['d'])
        eh = a.get('erster_hit_de') or {}
        dj, dt = eh.get('jahr'), eh.get('titel')
        eig = [x for x in w if x['r'] == 'eigen' and not x['neu']]
        gst = [x for x in w if x['r'] == 'gast']
        if eig and dj and eig[0]['j'] < dj and V.norm(eig[0]['t']) != V.norm(dt or ''):
            A.append({'datei': f, 'name': a['name'], 'daten': [dt, dj, eh.get('hoechster_platz'), eh.get('jahr_art')], 'wiki': eig[:3]})
        elif eig and not dt:
            A.append({'datei': f, 'name': a['name'], 'daten': [None, None, None, None], 'wiki': eig[:3]})
        if gst and dj and gst[0]['j'] < dj:
            B.append({'datei': f, 'name': a['name'], 'daten': [dt, dj], 'gast': gst[:2]})
json.dump({'A_eigen_frueher': A, 'B_gast_frueher': B}, open(P + '/vollscan2-ergebnis.json', 'w'), ensure_ascii=False, indent=1)
print('A (eigener früherer Hit):', len(A), ' B (früher als Gast):', len(B))
for x in A:
    w = x['wiki'][0]
    print(x['datei'][10:14], '|', x['name'][:24].ljust(24), '|', str(x['daten'][0])[:26].ljust(26), x['daten'][1], x['daten'][2], '|| W:', w['d'], w['t'][:30], 'P', w['p'], '|', w['anm'][:50])
