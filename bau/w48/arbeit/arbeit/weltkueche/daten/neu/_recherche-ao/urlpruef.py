#!/usr/bin/env python3
"""Prüft Wikipedia-URLs per API (Seite existiert? Weiterleitung?) und andere URLs per GET. Ergebnis: urls.txt"""
import json, sys, time, urllib.request, urllib.parse, re, os
H = os.path.dirname(os.path.abspath(__file__))
urls = open(os.path.join(H, 'urls-alle.txt')).read().split()
UA = {'User-Agent': 'recipe-research-script/1.0'}
out = []
def get(u, timeout=30):
    err = '429'
    for k in range(4):
        try:
            r = urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=timeout)
            return r.status, r.read(200000)
        except urllib.error.HTTPError as e:
            if e.code == 429: time.sleep(5*(k+1)); continue
            return e.code, b''
        except Exception as e:
            err = str(e)[:80]; time.sleep(2)
    return 'ERR ' + err, b''
wiki = {}
for u in urls:
    m = re.match(r'https://(\w+)\.wikipedia\.org/wiki/(.+)$', u)
    if m:
        t = urllib.parse.unquote(m.group(2)).split('#')[0].replace('_', ' ')
        wiki.setdefault(m.group(1), []).append((u, t))
    elif '--nurwiki' in sys.argv:
        continue
    else:
        st, body = get(u)
        out.append(f'{st}\t{u}')
        print(st, u, flush=True)
for lang, lst in wiki.items():
    for i in range(0, len(lst), 40):
        part = lst[i:i+40]
        api = f'https://{lang}.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&redirects=1&titles=' + urllib.parse.quote('|'.join(t for _, t in part))
        time.sleep(1.5)
        st, body = get(api)
        if st != 200:
            for u, t in part: out.append(f'{st}\t{u}'); print(st, u)
            continue
        q = json.loads(body)['query']
        norm = {n['from']: n['to'] for n in q.get('normalized', [])}
        red = {n['from']: n['to'] for n in q.get('redirects', [])}
        pages = {p['title']: p for p in q['pages']}
        for u, t in part:
            t2 = norm.get(t, t); t3 = red.get(t2, t2)
            p = pages.get(t3, {})
            if p.get('missing') or p.get('invalid') or not p:
                res = 'FEHLT'
            elif t3 != t2:
                res = 'OK->' + t3
            else:
                res = 'OK'
            out.append(f'{res}\t{u}'); print(res, u, flush=True)
open(os.path.join(H, 'urls.txt'), 'w').write('\n'.join(out) + '\n')
