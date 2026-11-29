import json, urllib.request, urllib.parse, time
def api(params, host='de.wikipedia.org'):
    params = dict(params); params.setdefault('format', 'json')
    data = urllib.parse.urlencode(params).encode()
    for i in range(6):
        try:
            req = urllib.request.Request('https://%s/w/api.php' % host, data=data, headers={'User-Agent': 'recherche-skript/1.0 (privat, einmalig)'})
            return json.load(urllib.request.urlopen(req, timeout=60))
        except urllib.error.HTTPError as e:
            if e.code == 429: time.sleep(5 * (i + 1)); continue
            raise
    raise RuntimeError('429 dauerhaft')
