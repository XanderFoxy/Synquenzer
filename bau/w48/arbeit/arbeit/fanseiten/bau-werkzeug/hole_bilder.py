# Lädt die freien Commons-Fotos (500 px) nach bilder-lokal/<thema>/ – danach baue.py erneut starten,
# dann liegen die Fotos im App-Ordner und gehen auch offline. Aus der Bau-Sitzung war der Bildserver gesperrt.
# Aufruf: python3 -I bau-werkzeug/hole_bilder.py <fanseiten-ordner>
import json, os, sys, urllib.request
F = sys.argv[1]
for thema in ('garfield', 'alf'):
    d = json.load(open(os.path.join(F, 'normiert', thema + '.json')))
    ziel = os.path.join(F, 'bilder-lokal', thema)
    os.makedirs(ziel, exist_ok=True)
    for bid, b in d['bilder'].items():
        ext = 'png' if b['src'].lower().endswith('.png') else 'jpg'
        p = os.path.join(ziel, bid + '.' + ext)
        if os.path.exists(p):
            continue
        for url in (b['src'], b.get('alt_src')):
            if not url:
                continue
            try:
                req = urllib.request.Request(url, headers={'User-Agent': 'fanseiten-bau/1.0'})
                data = urllib.request.urlopen(req, timeout=30).read()
                open(p, 'wb').write(data)
                print('ok', thema, bid, len(data) // 1024, 'KB')
                break
            except Exception as e:
                print('fehlt', thema, bid, e)
