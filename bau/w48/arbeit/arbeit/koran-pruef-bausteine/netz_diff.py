import json, sys, collections
alt_d, neu_d = sys.argv[1], sys.argv[2]
def lade(d):
    out = {}
    for s in range(1, 115):
        N = json.load(open(f'{d}/{s:03d}.json'))
        for a, l in N['v'].items():
            for e in l:
                if e[0] in 'awg':
                    out.setdefault(f'{s}:{a}>{e[1]}', set()).add((e[0], (e[3] if len(e) > 3 else '-')[:150]))
    return out
A, B = lade(alt_d), lade(neu_d)
gruppen = collections.defaultdict(list)
for k in sorted(set(A) | set(B)):
    a = {x[0] for x in A.get(k, ())}; b = {x[0] for x in B.get(k, ())}
    if a != b:
        satz = (B.get(k) or A.get(k)).copy().pop()[1]
        gruppen[satz].append(f"{k} {''.join(sorted(a)) or '-'}→{''.join(sorted(b)) or '-'}")
for s, ks in gruppen.items():
    print(' '.join(ks), '|', s); print()
