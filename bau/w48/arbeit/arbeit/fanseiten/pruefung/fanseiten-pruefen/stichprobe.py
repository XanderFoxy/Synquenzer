import json, random, sys, os
F = sys.argv[1]
random.seed(20261129)
def posten(thema, fn):
    d = json.load(open(os.path.join(F, thema, 'daten', fn)))
    out = []
    for b in d['bloecke']:
        out += b.get('posten', [])
    return out
bd = posten('bohlen', 'diskografie.json')
bp = posten('bohlen', 'produktionen.json')
ad = posten('alphaville', 'diskografie.json')
def wahl(lst, n, bed=lambda p: True):
    c = [p for p in lst if bed(p)]
    return random.sample(c, min(n, len(c)))
probe = []
probe += [('bohlen-disko', p) for p in wahl(bd, 8, lambda p: p.get('a') == 'Single')]
probe += [('bohlen-disko', p) for p in wahl(bd, 4, lambda p: p.get('a') not in ('Single', 'Albumtitel', 'Titel'))]
probe += [('bohlen-disko', p) for p in wahl(bd, 2, lambda p: p.get('a') in ('Albumtitel', 'Titel'))]
probe += [('bohlen-prod', p) for p in wahl(bp, 10, lambda p: p.get('c'))]
probe += [('bohlen-prod', p) for p in wahl(bp, 6, lambda p: not p.get('c'))]
probe += [('alpha-disko', p) for p in wahl(ad, 7, lambda p: 'Single' in (p.get('a') or ''))]
probe += [('alpha-disko', p) for p in wahl(ad, 3, lambda p: 'Single' not in (p.get('a') or ''))]
json.dump(probe, open(os.path.join(F, 'pruefung/fanseiten-pruefen/stichprobe.json'), 'w'), ensure_ascii=False, indent=1)
for n, (k, p) in enumerate(probe, 1):
    d = {x[0]: x[1] for x in p.get('d', [])}
    keep = {kk: (v if isinstance(v, str) else '; '.join(v)[:120]) for kk, v in d.items() if kk not in ('Formate & Versionen', 'Video', 'Titel')}
    print('%02d %s | %s | %s | %s | j=%s z=%s a=%s c=%s | %s' % (n, k, p['id'], p['i'], p['t'], p.get('j'), p.get('z'), p.get('a'), p.get('c'), json.dumps(keep, ensure_ascii=False)[:600]))
from collections import Counter
print(Counter(p.get('a') for p in bd)); print(Counter(p.get('a') for p in ad))
