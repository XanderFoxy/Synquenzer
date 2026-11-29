#!/usr/bin/env python3
"""Nachprüfung: en-Wiki-URLs mit ERR in urls.txt erneut (kleine Pakete, Pausen); urls.txt wird aktualisiert.
Zusätzlich: Langlinks en->de/es/pt für Titel, deren de/es/pt-Seite fehlt oder gesperrt ist."""
import json, time, urllib.request, urllib.parse, re, os, sys
H = os.path.dirname(os.path.abspath(__file__))
UA = {'User-Agent': 'recipe-research-script/1.0'}
zeilen = [l.split('\t', 1) for l in open(os.path.join(H, 'urls.txt')).read().splitlines() if l]
res = {u: s for s, u in zeilen}
def api(q):
    for k in range(6):
        try:
            return json.load(urllib.request.urlopen(urllib.request.Request(
                'https://en.wikipedia.org/w/api.php?' + q, headers=UA), timeout=30))
        except urllib.error.HTTPError as e:
            if e.code == 429: time.sleep(15 * (k + 1)); continue
            raise
    return None
offen = [u for u, s in res.items() if s.startswith('ERR 429') and 'en.wikipedia' in u]
print('offen', len(offen), flush=True)
for i in range(0, len(offen), 15):
    part = offen[i:i+15]
    tt = [urllib.parse.unquote(u.split('/wiki/')[1]).replace('_', ' ') for u in part]
    time.sleep(6)
    d = api('action=query&format=json&formatversion=2&redirects=1&titles=' + urllib.parse.quote('|'.join(tt)))
    if not d:
        print('weiter 429', part[0], flush=True); continue
    q = d['query']
    norm = {n['from']: n['to'] for n in q.get('normalized', [])}
    red = {n['from']: n['to'] for n in q.get('redirects', [])}
    pages = {p['title']: p for p in q['pages']}
    for u, t in zip(part, tt):
        t2 = norm.get(t, t); t3 = red.get(t2, t2); p = pages.get(t3, {})
        r = 'FEHLT' if (not p or p.get('missing') or p.get('invalid')) else ('OK->' + t3 if t3 != t2 else 'OK')
        res[u] = r; print(r, u, flush=True)
    open(os.path.join(H, 'urls.txt'), 'w').write(''.join(f'{s}\t{u}\n' for u, s in res.items()))
# Langlinks
ll = {'Apple pie': 'de', 'Milanesa': 'de', 'Chiles en nogada': 'es', 'Cochinita pibil': 'es', 'Pozole': 'es',
      'Acarajé': 'pt', 'Brigadeiro': 'pt', 'Coxinha': 'pt', 'Pão de queijo': 'pt'}
for t, lang in ll.items():
    time.sleep(4)
    d = api('action=query&format=json&formatversion=2&redirects=1&prop=langlinks&lllang=' + lang + '&titles=' + urllib.parse.quote(t))
    try:
        p = d['query']['pages'][0]; x = p.get('langlinks', [{}])[0].get('title', 'KEIN')
    except Exception as e:
        x = 'ERR'
    print('LANGLINK', t, lang, '->', x, flush=True)
