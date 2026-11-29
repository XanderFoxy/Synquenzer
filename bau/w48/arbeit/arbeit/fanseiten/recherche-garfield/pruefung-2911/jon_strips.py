# Prüft, welche Jon-/frühen Garfield-Strips (Pendleton Times 1976-78, gemeinfrei: ohne Copyright-Vermerk) auf Commons liegen
import json, sys, time, datetime, urllib.parse, urllib.request
out = sys.argv[1]
d = datetime.date(1976, 1, 1); ende = datetime.date(1978, 3, 31)
titel = []
while d <= ende:
    for p in ('Jon', 'Garfield'):
        titel.append('File:%s - %s.png' % (p, d.isoformat()))
    d += datetime.timedelta(days=1)
gef = {}
for i in range(0, len(titel), 50):
    teil = titel[i:i+50]
    q = urllib.parse.urlencode({'action': 'query', 'format': 'json', 'prop': 'imageinfo', 'iiprop': 'size|url|extmetadata',
         'iiurlwidth': '960', 'iiextmetadatafilter': 'LicenseShortName|Artist|Categories|DateTimeOriginal|Credit', 'titles': '|'.join(teil)})
    for v in range(4):
        try:
            req = urllib.request.Request('https://en.wikipedia.org/w/api.php?' + q, headers={'User-Agent': 'FanLexikonCheck/1.0 (research; low volume)'})
            r = json.load(urllib.request.urlopen(req, timeout=30)); break
        except Exception as e:
            print('warte', e); time.sleep(10 * (v + 1)); r = None
    if not r: continue
    for p in r['query']['pages'].values():
        if p.get('imagerepository') == 'shared':
            ii = p['imageinfo'][0]
            gef[p['title']] = {'url': ii['url'].split('?')[0], 'thumb': ii.get('thumburl'), 'tb': ii.get('thumbwidth'), 'th': ii.get('thumbheight'),
                               'w': ii['width'], 'h': ii['height'], 'seite': ii['descriptionurl'],
                               'meta': {k: v.get('value') for k, v in ii.get('extmetadata', {}).items()}}
    time.sleep(1.5)
json.dump(gef, open(out, 'w'), ensure_ascii=False, indent=1)
print(len(gef), 'gefunden')
for k in sorted(gef): print(k, gef[k]['meta'].get('LicenseShortName'), gef[k]['meta'].get('Categories'))
