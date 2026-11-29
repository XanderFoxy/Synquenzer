# Prüft: stammt ein DE-Höchstplatz (aus en-Artikel) wirklich von der Fassung DIESES Interpreten?
import json, glob, re, urllib.parse, unicodedata
art = {}
for f in glob.glob('charts-andere-bau/art/en*.json') + glob.glob('charts-1960er-1970er.json-bau/art/en*.json'):
    try:
        d = json.load(open(f))
    except Exception:
        continue
    if isinstance(d, dict):
        for k, v in d.items():
            if isinstance(v, dict): v = v.get('wikitext') or v.get('wt') or ''
            if isinstance(v, str): art[k] = v
def n(s):
    s = unicodedata.normalize('NFKD', s or ''); s = ''.join(c for c in s if not unicodedata.combining(c)).lower()
    return re.sub(r'[^a-z0-9]+', '', re.sub(r'^the\s+', '', s))
print('Artikel im Cache:', len(art))
for fn in ('daten/charts-andere.json', 'daten/charts-1960er-1970er.json'):
    L = json.load(open(fn))['lieder']
    for i, s in enumerate(L):
        de = [w for w in (s.get('weitere_charts') or []) if w.get('land') == 'DE' and w.get('platz')]
        if s['chart'].get('land') == 'DE': continue
        if not de: continue
        titel = [urllib.parse.unquote(q.split('/wiki/')[1]).replace('_', ' ') for q in s.get('quellen') or [] if 'en.wikipedia.org/wiki/' in q]
        wt = None
        for t in titel:
            if t in art: wt = art[t]; break
        if wt is None:
            print('KEIN CACHE', fn, i, s['titel'], s['interpret'], titel[:3]); continue
        treffer = re.findall(r'\{\{\s*single ?chart\s*\|\s*(?:West )?Germany\d?\s*\|\s*(\d+)([^}]*)\}\}', wt, re.I)
        if not treffer: print('KEIN TREFFER', fn, i, s['titel']); continue
        p, rest = treffer[0]
        m = re.search(r'artist\s*=\s*([^|}]+)', rest)
        a = m.group(1).strip() if m else ''
        ok = (not a) or n(a)[:6] in n(s['interpret']) or n(s['interpret'])[:6] in n(a)
        if not ok or len(set(x[0] for x in treffer)) > 1:
            print('PRUEFEN' if not ok else 'mehrere', fn, i, '|', s['titel'], '|', s['interpret'], '| DE', de[0]['platz'], '| erster:', p, a, '| alle:', [(x[0], (re.search(r'artist\s*=\s*([^|}]+)', x[1]) or [None, ''])[1][:25]) for x in treffer])
