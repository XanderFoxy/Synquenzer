import sys, re; sys.path.insert(0,'.')
from quellen import score, block, lesen
from ly2 import stimme, name
def takte(ev, L=16):
    bars, acc, cur = [], 0, []
    for e in ev:
        cur.append(('+'.join(name(p) for p in e['p']) or 'r') + '/' + str(e['d'])); acc += e['d']
        if acc % L == 0: bars.append(' '.join(cur)); cur = []
    return bars
sc = score('en__Hark!_The_Herald_Angels_Sing.wiki')
mu = lesen('mendelssohn.ly')
paare = [('soprano','Soprano'),('alto','Alto'),('tenor','Tenor'),('bass','Bass')]
for a, b in paare:
    i1, r1 = block(sc, a)
    i2, _ = block(mu, b)
    i2 = re.sub(r'<<\s*([^>]*?)\s*>>', lambda m: '<' + m.group(1).replace('4','') + '>4' if m.group(1).strip().endswith('4') or '4' in m.group(1) else '<'+m.group(1)+'>', i2)
    t1 = takte(stimme(i1, 'relative', r1)); t2 = takte(stimme(i2, 'absolute'))
    print('==', a, len(t1), len(t2))
    for k in range(max(len(t1), len(t2))):
        x = t1[k] if k < len(t1) else '-'; y = t2[k] if k < len(t2) else '-'
        print(f'  {k+1:2d} {"  " if x==y else "<>"} wiki: {x}' + ('' if x==y else f'\n            mutopia: {y}'))
