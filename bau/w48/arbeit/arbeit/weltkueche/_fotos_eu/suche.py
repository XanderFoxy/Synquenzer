#!/usr/bin/env python3
"""Dateisuche (Commons über de-API, Namensraum Datei) für SUCHE-Zeilen in wahl.tsv -> extra.json, Bildinfos -> bildinfo.json"""
import json, os, sys, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from api import api, STAT, W
from kandidaten import SCHLECHT


def main():
    nur = set(sys.argv[1:])
    fn = os.path.join(W, 'extra.json')
    extra = json.load(open(fn)) if os.path.exists(fn) else {}
    for z in open(os.path.join(W, 'wahl.tsv'), encoding='utf-8'):
        t = z.rstrip('\n').split('\t')
        if len(t) < 3 or t[1] != 'SUCHE':
            continue
        gid = t[0]
        if nur and gid not in nur:
            continue
        gefunden = list(extra.get(gid, []))
        for begriff in t[2].split('|'):
            d = api('de', {'action': 'query', 'list': 'search', 'srnamespace': '6', 'srsearch': begriff,
                           'srlimit': '20', 'srprop': ''})
            for r in d.get('query', {}).get('search', []):
                f = r['title']
                if SCHLECHT.search(f) or f in gefunden:
                    continue
                gefunden.append(f)
        extra[gid] = gefunden
        print(gid, len(gefunden), STAT, flush=True)
        json.dump(extra, open(fn, 'w'), ensure_ascii=False, indent=0)
    alle = sorted({f for v in extra.values() for f in v})
    json.dump(alle, open(os.path.join(W, '_extra_dateien.json'), 'w'), ensure_ascii=False)
    print('Dateien', len(alle))


main()
