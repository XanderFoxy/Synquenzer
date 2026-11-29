import json, sys
from api import api, STAT
from kandidaten import SCHLECHT
Q = json.load(open(sys.argv[1]))
extra = json.load(open('extra.json'))
for gid, terms in Q.items():
    L = extra.setdefault(gid, [])
    for t in terms:
        for lang in ('de', 'en'):
            d = api(lang, {'action': 'query', 'list': 'search', 'srnamespace': '6', 'srsearch': t, 'srlimit': '20', 'srprop': ''})
            for r in d.get('query', {}).get('search', []):
                f = r['title'].replace('Datei:', 'File:')
                f = 'Datei:' + f[5:]
                if not SCHLECHT.search(f) and f not in L:
                    L.append(f)
    print(gid, len(L), STAT, flush=True)
json.dump(extra, open('extra.json', 'w'), ensure_ascii=False, indent=0)
json.dump(sorted({f for v in extra.values() for f in v}), open('_extra_dateien.json', 'w'), ensure_ascii=False)
