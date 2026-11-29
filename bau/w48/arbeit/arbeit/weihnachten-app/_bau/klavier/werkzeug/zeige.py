import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from klavier_bau import melodie, in_takte, TAKTFUELLE
from ly_lesen import silben
from lieder_klavier import LIEDER
N='C C# D D# E F F# G G# A Bb H'.split()
for l in LIEDER:
    if len(sys.argv)>1 and l['id'] not in sys.argv[1:]: continue
    tk = in_takte(melodie(l), TAKTFUELLE[l['takt']], l.get('auftakt',0))
    sil = silben(l['text']) if l.get('text') else None
    si=0; out=[]
    for t in tk:
        s=[]
        for x in t:
            if x['m'] is None: s.append('r'+str(x['d'])); continue
            w=''
            if x['neu'] and sil: w='('+sil[si]+')'; si+=1
            s.append(N[x['m']%12]+str(x['m']//12-1)+':'+str(x['d'])+('~' if x['ts'] else '')+w)
        out.append(' '.join(s))
    print('==', l['id']); print(' | '.join(out))
