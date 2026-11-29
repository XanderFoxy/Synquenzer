import json, re, sys, os, unicodedata
# s2b_pruefe_titel.py: Plausibilität titel.json – kommt der Interpretenname im Artikelkopf vor?
HIER = os.path.dirname(os.path.abspath(__file__)); os.chdir(HIER); sys.path.insert(0, HIER)
from hole import seite
def n(s):
    s = (s or '').replace('’', "'").replace('&', ' and ')
    s = unicodedata.normalize('NFKD', s.lower()).encode('ascii', 'ignore').decode()
    s = re.sub(r'\(.*?\)', '', s); s = re.sub(r"'", '', s); s = re.sub(r'[^a-z0-9]+', ' ', s).strip()
    return re.sub(r'^the ', '', s)
T = json.load(open('titel.json')); I = {x['name']: x for x in json.load(open('interpreten.json'))}
for name, v in T.items():
    for lang in ('de', 'en'):
        t = v.get(lang)
        if not t: continue
        r = seite(lang, t, nur_cache=True)
        kopf = n((r or {}).get('wikitext', '')[:4000])
        namen = [name] + I[name]['auch_als']
        ok = any(n(nm) and (n(nm) in kopf or n(nm) in n(t)) for nm in namen)
        if not ok: print('PRUEFEN', lang, name, '->', t)
