import json, re, sys, time, urllib.parse, subprocess, os
sys.path.insert(0, os.path.dirname(__file__))
from titel import TITEL
HIER = os.path.dirname(__file__)
UA = 'Mozilla/5.0 (compatible; GralDatenCheck/1.0)'
def api(host, params):
    url = f'https://{host}/w/api.php?' + urllib.parse.urlencode(dict(params, format='json', formatversion=2))
    for v in range(4):
        r = subprocess.run(['curl', '-s', '-m', '40', '-A', UA, url], capture_output=True, text=True)
        try:
            return json.loads(r.stdout)
        except Exception:
            time.sleep(3 + v * 3)
    raise SystemExit('API-Fehler ' + r.stdout[:200])
en = [t[2] for t in TITEL]
erg = {}
for i in range(0, len(en), 40):
    teil = en[i:i+40]
    d = api('en.wikipedia.org', {'action': 'query', 'titles': '|'.join(teil), 'redirects': 1, 'prop': 'langlinks|pageprops', 'lllang': 'de', 'lllimit': 'max', 'ppprop': 'wikibase_item'})
    q = d['query']
    norm = {x['from']: x['to'] for x in q.get('normalized', [])}
    redir = {x['from']: x['to'] for x in q.get('redirects', [])}
    seiten = {p['title']: p for p in q['pages']}
    for t in teil:
        z = norm.get(t, t); z = redir.get(z, z)
        p = seiten.get(z, {})
        erg[t] = {'en': z, 'fehlt': bool(p.get('missing')), 'de': (p.get('langlinks') or [{}])[0].get('title'), 'wd': (p.get('pageprops') or {}).get('wikibase_item')}
    time.sleep(1.5)
de = [v['de'] for v in erg.values() if v['de']]
inhalt = {}
for i in range(0, len(de), 20):
    teil = de[i:i+20]
    d = api('de.wikipedia.org', {'action': 'query', 'titles': '|'.join(teil), 'redirects': 1, 'prop': 'revisions', 'rvprop': 'content', 'rvslots': 'main'})
    q = d['query']
    redir = {x['from']: x['to'] for x in q.get('redirects', [])}
    for p in q['pages']:
        if p.get('missing'):
            continue
        inhalt[p['title']] = p['revisions'][0]['slots']['main']['content']
    for a, b in redir.items():
        if b in inhalt:
            inhalt[a] = inhalt[b]
    time.sleep(1.5)
def feld(txt, name):
    m = re.search(r'\|\s*' + name + r'\s*=\s*([^\n]*)', txt)
    if not m:
        return None
    v = m.group(1).strip()
    v = re.sub(r'<ref[^>]*/>|<ref.*?</ref>|<ref[^>]*>.*', '', v)
    v = re.sub(r'\[\[(?:[^\]|]*\|)?([^\]]*)\]\]', r'\1', v)
    v = re.sub(r"'''?|\{\{[^}]*\}\}", '', v).strip()
    return v or None
for t, v in erg.items():
    txt = inhalt.get(v['de'] or '', '')
    v['fsk'] = feld(txt, 'FSK')
    v['laenge'] = feld(txt, 'Länge')
    v['regie'] = feld(txt, 'Regie')
    v['jahr'] = feld(txt, 'Erscheinungsjahr') or feld(txt, 'Produktionsjahr') or feld(txt, 'Jahr')
    v['jugend'] = feld(txt, 'JMK') or feld(txt, 'Altersfreigabe')
    v['staffeln'] = feld(txt, 'Staffeln'); v['folgen'] = feld(txt, 'Episoden')
    v['de_titel_film'] = feld(txt, 'Deutscher Titel') or feld(txt, 'DT')
json.dump(erg, open(os.path.join(HIER, 'wiki.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
for t, v in erg.items():
    print(('FEHLT ' if v['fehlt'] else '') + t, '|', v['de'], '|', v['fsk'], '|', v['laenge'], '|', v['regie'], '|', v['jahr'], '|', v.get('staffeln'), v.get('folgen'))
