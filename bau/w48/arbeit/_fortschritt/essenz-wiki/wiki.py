#!/usr/bin/env python3
"""Sammelabfrage en.wikipedia API mit Backoff. Aufruf: wiki.py <ausgabe.json> key=value ..."""
import sys, json, time, urllib.parse, urllib.request
out = sys.argv[1]
params = dict(a.split('=', 1) for a in sys.argv[2:])
params.update({'format': 'json', 'formatversion': '2'})
url = 'https://en.wikipedia.org/w/api.php?' + urllib.parse.urlencode(params)
for versuch in range(6):
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'GralRecherche/1.0 (offline research script)'})
        with urllib.request.urlopen(req, timeout=30) as r:
            data = json.loads(r.read().decode())
        json.dump(data, open(out, 'w'), ensure_ascii=False, indent=1)
        print('ok', out); break
    except Exception as e:
        w = 20 * (versuch + 1)
        print('fehler', e, 'warte', w, file=sys.stderr); time.sleep(w)
