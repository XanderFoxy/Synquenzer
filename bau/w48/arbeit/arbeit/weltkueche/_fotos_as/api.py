"""Langsamer, gecachter Zugriff auf die Wikipedia-API (en/de). 1 Anfrage pro >=1,2 s, 429 -> warten."""
import hashlib, json, os, sys, time, urllib.parse, urllib.request, urllib.error

W = os.path.dirname(os.path.abspath(__file__))
CACHE = os.path.join(W, 'cache')
os.makedirs(CACHE, exist_ok=True)
UA = 'Weltkueche-Fotoliste/0.1 (recipe reference photo research; low volume)'
_last = [0.0]
STAT = {'netz': 0, 'cache': 0, 'r429': 0}


def api(lang, params, pause=1.2):
    p = dict(params)
    p.setdefault('format', 'json')
    p.setdefault('formatversion', '2')
    key = hashlib.sha1((lang + '|' + json.dumps(sorted(p.items()), ensure_ascii=False)).encode()).hexdigest()
    fn = os.path.join(CACHE, key + '.json')
    if os.path.exists(fn):
        STAT['cache'] += 1
        return json.load(open(fn))
    url = f'https://{lang}.wikipedia.org/w/api.php'
    body = urllib.parse.urlencode(p).encode()
    for versuch in range(12):
        warte = _last[0] + pause - time.time()
        if warte > 0:
            time.sleep(warte)
        _last[0] = time.time()
        try:
            req = urllib.request.Request(url, data=body, headers={'User-Agent': UA,
                                                                  'Content-Type': 'application/x-www-form-urlencoded'})
            with urllib.request.urlopen(req, timeout=60) as r:
                d = json.loads(r.read().decode())
            STAT['netz'] += 1
            if 'error' in d and d['error'].get('code') in ('ratelimited', 'maxlag'):
                time.sleep(20)
                continue
            json.dump(d, open(fn, 'w'), ensure_ascii=False)
            return d
        except urllib.error.HTTPError as e:
            if e.code == 429 or e.code >= 500:
                STAT['r429'] += 1
                ra = e.headers.get('Retry-After')
                t = int(ra) if ra and ra.isdigit() else 20
                t = min(max(t, 5), 90) + versuch * 3
                print(f'  [{lang} HTTP {e.code}] warte {t}s', file=sys.stderr, flush=True)
                time.sleep(t)
                continue
            raise
        except (urllib.error.URLError, TimeoutError, ConnectionError) as e:
            print(f'  [{lang} Netz {e}] warte 15s', file=sys.stderr, flush=True)
            time.sleep(15)
    raise RuntimeError('API nicht erreichbar: ' + lang + ' ' + str(p)[:200])


def api_alle(lang, params, cont_key=None):
    """Mit continue alle Seiten holen; gibt Liste der Antworten zurück."""
    out = []
    p = dict(params)
    for _ in range(30):
        d = api(lang, p)
        out.append(d)
        if 'continue' in d:
            p = dict(params)
            p.update(d['continue'])
        else:
            break
    return out
