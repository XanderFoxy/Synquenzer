# Probelauf: Netz aus den fertigen Ausgabedaten (ohne ganzen Bau)
import json, glob, sys, types
from pathlib import Path
B = Path(__file__).resolve().parent
src = (B.parent / 'koran' / 'werkzeug' / 'bau.py').read_text()
g = {'__name__': 'bau_probe', '__file__': str(B.parent / 'koran' / 'werkzeug' / 'bau.py')}
exec(compile(src, 'bau.py', 'exec'), g)
exec(compile((B / 'netz_teil.py').read_text(), 'netz_teil.py', 'exec'), g)
g['AUS'] = B / 'probe-aus'
D = B.parent / 'koran' / 'daten'
idx = json.load(open(D / 'index.json'))
vz = {s['nr']: s['v'] for s in idx['suren']}
notizen = []
for f in sorted(glob.glob(str(D / 's' / '*.json'))):
    d = json.load(open(f))
    for n in d['notizen']:
        n = dict(n)
        n['teile'] = g['refs_lesen'](n['ref'], vz, n['id'])
        for k in ('text', 'psy', 'wiss', 'vgl', 'frage'):
            n.setdefault(k, '')
        n.setdefault('qv', []); n.setdefault('kat', [])
        notizen.append(n)
themen_obj = {}
for f in sorted(glob.glob(str(D / 'themen' / '*.json'))):
    d = json.load(open(f)); themen_obj[d['key']] = d
th = json.load(open(D / 'thesen.json'))
kanten, gruppen = g['netz_bauen'](notizen, themen_obj, th['vers'], vz)
print(dict(g['NETZ_Z']))
# Leit-Arten
from collections import Counter
basis = Counter()
for k in idx['kat']:
    if g['LEIT_VON'].get(k['k']): basis[g['LEIT_VON'][k['k']]] += k['z']
print('basis', dict(basis))
ls = Counter(g['leit_sure'](s['k'], basis) for s in idx['suren'])
print('Suren-Leit (hervortretend):', ls)
lmax = Counter(g['leit_von_kat']([k for k, c in s['k'].items() for _ in range(c)]) for s in idx['suren'])
print('Suren-Leit (max):', lmax)
ln = Counter(g['leit_von_kat'](n['kat']) for n in notizen)
print('Notizen-Leit:', ln)
if '-v' in sys.argv:
    import random
    random.seed(4)
    for (su, a), ks in random.sample(sorted(kanten.items()), 6):
        print('==', f'{su}:{a}')
        for (zr, qi), (art, satz) in list(ks.items())[:6]:
            print('  ', art, zr, satz[:160])
if '-t' in sys.argv:
    import random
    random.seed(7)
    for art in 'awg':
        alle = [(k, zr, qi, s) for k, ks in kanten.items() for (zr, qi), (a2, s) in ks.items() if a2 == art]
        print('#####', art, len(alle))
        for k, zr, qi, s in random.sample(alle, 7):
            print(f'  {k[0]}:{k[1]} -> {zr}: {s[:200]}')
