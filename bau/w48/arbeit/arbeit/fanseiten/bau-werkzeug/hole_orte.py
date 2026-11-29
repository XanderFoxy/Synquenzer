# Holt die Koordinaten aller Orte aus musik_orte.ORTE über die Wikipedia-Schnittstelle (de, prop=coordinates).
# Aufruf: python3 -I hole_orte.py   -> orte-koordinaten.json  {Artikel: [Breite, Länge]}
import json, os, sys, time, urllib.parse, urllib.request
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from musik_orte import ORTE
UA = {'User-Agent': 'Fanseiten-Baukasten/1.0 (nichtkommerzielle Fanseite)'}
ZIEL = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'orte-koordinaten.json')
out = json.load(open(ZIEL)) if os.path.isfile(ZIEL) else {}
titel = sorted({w for _, w in ORTE.values()} - set(out))  # nur fehlende holen
for i in range(0, len(titel), 20):
    teil = titel[i:i + 20]
    url = 'https://de.wikipedia.org/w/api.php?' + urllib.parse.urlencode({'action': 'query', 'prop': 'coordinates', 'titles': '|'.join(teil),
                                                                          'redirects': 1, 'colimit': 'max', 'format': 'json', 'formatversion': 2})
    for versuch in range(10):
        try:
            d = json.load(urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30))
            break
        except Exception as e:
            print('warte', e); time.sleep(45 + 15 * versuch)
    else:
        raise SystemExit('Wikipedia nicht erreichbar')
    um = {}
    for r in d['query'].get('normalized', []) + d['query'].get('redirects', []):
        um[r['to']] = um.get(r['from'], r['from'])
    for p in d['query']['pages']:
        c = (p.get('coordinates') or [None])[0]
        t = um.get(p['title'], p['title'])
        if c:
            out[t] = [round(c['lat'], 4), round(c['lon'], 4)]
        else:
            print('ohne Koordinaten:', p['title'])
    time.sleep(2)
json.dump(out, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'orte-koordinaten.json'), 'w'), ensure_ascii=False, indent=0, sort_keys=True)
titel = sorted({w for _, w in ORTE.values()})
print(len(out), 'von', len(titel), 'Orten mit Koordinaten; fehlt:', [t for t in titel if t not in out])
