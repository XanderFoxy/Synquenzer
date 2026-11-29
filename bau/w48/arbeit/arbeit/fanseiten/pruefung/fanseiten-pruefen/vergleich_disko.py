import sys, json, re, unicodedata
sys.path.insert(0, sys.argv[1]); import charteintrag as c
F = sys.argv[2]
def n(s): s = unicodedata.normalize('NFKD', (s or '').lower()); return re.sub(r'[^a-z0-9]', '', s)
E = []
for fn in ['de_Modern_Talking_Diskografie.wiki', 'de_Blue_System_Diskografie.wiki']:
    E += [dict(e, q=fn) for e in c.parse(open(F + '/recherche-bohlen/roh/' + fn).read())]
idx = {}
for e in E: idx.setdefault(n(e['titel']), []).append(e)
d = json.load(open(F + '/bohlen/daten/diskografie.json'))
P = [p for b in d['bloecke'] for p in b.get('posten', []) if p.get('a') not in ('Albumtitel',)]
ok = 0; prob = []
for p in P:
    cands = idx.get(n(p['t']), [])
    if not cands: prob.append(('NICHT_IN_DE', p['id'], p['t'], p.get('a'), p.get('z'), p.get('c'))); continue
    e = min(cands, key=lambda e: abs(int((e['datum'] or e['jahr'] or '0')[:4]) - (p.get('j') or 0)))
    dz = e['datum']; pz = p.get('z') or ''
    fehler = []
    if e['pos_de'] != p.get('c'): fehler.append('platz site=%s de=%s' % (p.get('c'), e['pos_de']))
    if dz and not pz.startswith(dz[:len(dz)]) and not dz.startswith(pz[:7]): fehler.append('datum site=%s de=%s' % (pz, dz))
    if fehler: prob.append(('ABW', p['id'], p['t'], p.get('a'), fehler))
    else: ok += 1
print('Posten (ohne Albumtitel):', len(P), 'gleich:', ok)
for x in prob: print(x)
