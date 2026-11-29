import json, os, sys, time, re, urllib.request, urllib.parse, urllib.error, hashlib
# hole.py: Wikitext per action=raw holen (API ist gedrosselt), Cache roh/<lang>/<hash>.json, Weiterleitungen folgen
HIER = os.path.dirname(os.path.abspath(__file__))
UA = {"User-Agent": "musik-recherche/1.0 (research script)"}
_letzt = [0.0]

def _pfad(lang, titel):
    h = hashlib.md5(titel.encode('utf-8')).hexdigest()[:16]
    d = os.path.join(HIER, 'roh', lang); os.makedirs(d, exist_ok=True)
    return os.path.join(d, h + '.json')

def _get(url, versuche=8, pause=5):
    for v in range(versuche):
        dt = time.time() - _letzt[0]
        if dt < 0.35: time.sleep(0.35 - dt)
        _letzt[0] = time.time()
        try:
            r = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40)
            return 200, r.read().decode('utf-8', 'ignore')
        except urllib.error.HTTPError as e:
            if e.code == 404: return 404, ''
            print('warte', e.code, url[:90], file=sys.stderr)
            if v + 1 < versuche: time.sleep(pause * (v + 1))
        except Exception as e:
            print('warte', e, url[:90], file=sys.stderr); time.sleep(5 * (v + 1))
    return 0, ''

RED = re.compile(r'^\s*#(?:REDIRECT|WEITERLEITUNG)\s*\[\[([^\]|#]+)', re.I)

def seite(lang, titel, nur_cache=False):
    """-> {'titel','url','wikitext','fehlt'}  (folgt bis zu 3 Weiterleitungen)"""
    p = _pfad(lang, titel)
    if os.path.exists(p): return json.load(open(p))
    if nur_cache: return None
    t = titel; wt = ''; code = 0
    for _ in range(4):
        url = f"https://{lang}.wikipedia.org/w/index.php?" + urllib.parse.urlencode({"title": t, "action": "raw"})
        code, wt = _get(url)
        m = RED.match(wt or '')
        if code == 200 and m:
            t = m.group(1).strip(); continue
        break
    res = {'frage': titel, 'titel': t, 'url': f"https://{lang}.wikipedia.org/wiki/" + urllib.parse.quote(t.replace(' ', '_')),
           'wikitext': wt if code == 200 else '', 'fehlt': code == 404, 'code': code}
    if code in (200, 404): json.dump(res, open(p, 'w'), ensure_ascii=False)
    return res

def suche(lang, q, n=5):
    p = _pfad(lang + '_suche', q)
    if os.path.exists(p): return json.load(open(p))
    url = f"https://{lang}.wikipedia.org/w/rest.php/v1/search/page?" + urllib.parse.urlencode({"q": q, "limit": n})
    code, t = _get(url, versuche=2, pause=2)
    try: r = [x['title'] for x in json.loads(t).get('pages', [])]
    except Exception: r = None
    if r is not None: json.dump(r, open(p, 'w'), ensure_ascii=False)
    return r or []

if __name__ == '__main__':
    r = seite(sys.argv[1], sys.argv[2]); print(r['titel'], r['code'], len(r['wikitext']))
