# Ergänzt bau-werkzeug/bilder-info.json um Maße/Vorschau der Bim-Bam-Bino-Fotos (Commons-API).
# Aufruf: python3 -I bilder_info_bino.py <fanseiten-ordner>
import json, sys, urllib.parse, urllib.request
F = sys.argv[1]
d = json.load(open(F + '/daten/bimbambino.json'))
namen = [b['datei'] for b in d['bilder'] if 'Markenzeichen' not in b.get('hinweis', '')]
q = urllib.parse.urlencode({'action': 'query', 'format': 'json', 'prop': 'imageinfo', 'iiprop': 'size|url|extmetadata',
                            'iiextmetadatafilter': 'LicenseShortName|Artist', 'iiurlwidth': '500',
                            'titles': '|'.join('File:' + n for n in namen)})
req = urllib.request.Request('https://commons.wikimedia.org/w/api.php?' + q, headers={'User-Agent': 'fanseiten-bau/1.0'})
r = json.load(urllib.request.urlopen(req, timeout=30))
norm = {x['to']: x['from'] for x in r['query'].get('normalized', [])}
p_info = F + '/bau-werkzeug/bilder-info.json'
info = json.load(open(p_info))
for p in r['query']['pages'].values():
    t = p['title']; t0 = norm.get(t, t)
    ii = (p.get('imageinfo') or [{}])[0]
    em = ii.get('extmetadata', {})
    info[t0[5:]] = {'breite': ii.get('width'), 'hoehe': ii.get('height'), 'thumb': ii.get('thumburl'),
                    'tb': ii.get('thumbwidth'), 'th': ii.get('thumbheight'),
                    'lizenz_api': em.get('LicenseShortName', {}).get('value'), 'fehlt': 'missing' in p}
    print(t0[5:], info[t0[5:]])
json.dump(info, open(p_info, 'w'), ensure_ascii=False, indent=1)
