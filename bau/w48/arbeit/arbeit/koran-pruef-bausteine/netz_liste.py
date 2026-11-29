import json, glob, sys, collections
d = sys.argv[1]
out = collections.defaultdict(set)
for f in sorted(glob.glob(d + '/*.json')):
    N = json.load(open(f))
    for a, l in N['v'].items():
        for e in l:
            if e[0] in 'awg': out[f"{N['s']}:{a}>{e[1]}"].add(e[0])
for k in sorted(out): print(k, ''.join(sorted(out[k])))
