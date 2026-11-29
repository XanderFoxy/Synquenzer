# Holt über die Wikipedia-API (en.wikipedia.org) Vorschau-URLs (500 px) und Maße der Commons-Bilder.
import json, sys, urllib.parse, urllib.request
F = sys.argv[1]
g = json.load(open(F + '/daten/garfield.json')); a = json.load(open(F + '/daten/alf.json'))
namen = []
for b in g['bilder']:
    namen.append(urllib.parse.unquote(b['datei_url'].split('/')[-1]))
for b in a['bilder']:
    namen.append(b['datei'])
erg = {}
for i in range(0, len(namen), 40):
    teil = namen[i:i+40]
    q = urllib.parse.urlencode({'action': 'query', 'format': 'json', 'prop': 'imageinfo', 'iiprop': 'size|url|extmetadata',
                                'iiextmetadatafilter': 'LicenseShortName|Artist', 'iiurlwidth': '500',
                                'titles': '|'.join('File:' + n for n in teil)})
    req = urllib.request.Request('https://en.wikipedia.org/w/api.php?' + q, headers={'User-Agent': 'fanseiten-bau/1.0'})
    d = json.load(urllib.request.urlopen(req, timeout=30))
    norm = {x['to']: x['from'] for x in d['query'].get('normalized', [])}
    for p in d['query']['pages'].values():
        t = p['title']; t0 = norm.get(t, t)
        ii = (p.get('imageinfo') or [{}])[0]
        em = ii.get('extmetadata', {})
        erg[t0[5:]] = {'breite': ii.get('width'), 'hoehe': ii.get('height'), 'thumb': ii.get('thumburl'),
                        'tb': ii.get('thumbwidth'), 'th': ii.get('thumbheight'),
                        'lizenz_api': em.get('LicenseShortName', {}).get('value'), 'fehlt': 'missing' in p}
json.dump(erg, open(F + '/bau-werkzeug/bilder-info.json', 'w'), ensure_ascii=False, indent=1)
for k, v in erg.items(): print(k[:45].ljust(46), v['breite'], v['hoehe'], v['tb'], v['th'], v['lizenz_api'], v['fehlt'])
