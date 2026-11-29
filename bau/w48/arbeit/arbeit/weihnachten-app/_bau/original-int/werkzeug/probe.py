import sys; sys.path.insert(0,'.')
from quellen import score, block
from ly2 import stimme, name, midi
def zeig(datei, namen, sprache='nederlands', nr=0, takt=8):
    sc = score(datei, nr)
    for n in namen:
        inh, ref = block(sc, n)
        ev = stimme(inh, 'relative' if ref else 'absolute', ref or "c'", sprache)
        tot = sum(e['d'] for e in ev)
        ms = [midi(p) for e in ev for p in e['p']]
        # Takte
        bars, acc, cur = [], 0, []
        for e in ev:
            cur.append(('+'.join(name(p) for p in e['p']) or 'r') + str(e['d']))
            acc += e['d']
            if acc % takt == 0: bars.append(' '.join(cur)); cur=[]
        print(f'== {n} ref={ref} total16={tot} takte={tot/takt} range={name_m(min(ms))}-{name_m(max(ms))}')
        for i,b in enumerate(bars): print(f'  {i+1:2d}: {b}')
        if cur: print('  REST:', cur)
N=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B']
def name_m(m): return N[m%12]+str(m//12-1)
if __name__=='__main__':
    zeig(sys.argv[1], sys.argv[2].split(','), sys.argv[3] if len(sys.argv)>3 else 'nederlands', 0, int(sys.argv[4]) if len(sys.argv)>4 else 8)
