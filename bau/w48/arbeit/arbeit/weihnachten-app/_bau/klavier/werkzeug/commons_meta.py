import sys, json, time, urllib.request, urllib.parse
UA = 'Mozilla/5.0 (compatible; generic-research-client/1.0)'
namen = [l.strip() for l in open(sys.argv[1], encoding='utf-8') if l.strip()]
aus = {}
for i in range(0, len(namen), 10):
    teil = namen[i:i+10]
    q = urllib.parse.urlencode({'action': 'query', 'titles': '|'.join('File:' + n for n in teil), 'prop': 'imageinfo',
        'iiprop': 'extmetadata|url', 'iiextmetadatafilter': 'LicenseShortName|Artist|DateTimeOriginal|ImageDescription',
        'format': 'json', 'formatversion': '2'})
    req = urllib.request.Request('https://de.wikipedia.org/w/api.php?' + q, headers={'User-Agent': UA})
    for versuch in range(4):
        try:
            d = json.load(urllib.request.urlopen(req, timeout=30)); break
        except Exception as e:
            print('warte', e); time.sleep(5 * (versuch + 1))
    else:
        continue
    norm = {x['to']: x['from'] for x in d['query'].get('normalized', [])}
    for p in d['query']['pages']:
        ii = (p.get('imageinfo') or [{}])[0]
        em = ii.get('extmetadata', {})
        g = lambda k: (em.get(k) or {}).get('value')
        aus[p['title']] = {'url': ii.get('descriptionurl'), 'lizenz': g('LicenseShortName'), 'urheber': g('Artist'), 'datum': g('DateTimeOriginal'), 'beschreibung': (g('ImageDescription') or '')[:300], 'fehlt': 'imageinfo' not in p}
    time.sleep(2)
json.dump(aus, open(sys.argv[2], 'w'), ensure_ascii=False, indent=1)
for k, v in aus.items():
    print(('FEHLT ' if v['fehlt'] else 'ok ') + k, '|', v['lizenz'], '|', (v['datum'] or '')[:30])
