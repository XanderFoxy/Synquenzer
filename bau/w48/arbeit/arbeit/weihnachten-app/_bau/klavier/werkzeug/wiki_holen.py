import sys, os, time, urllib.request, urllib.parse
ziel = sys.argv[1]
UA = 'Mozilla/5.0 (compatible; generic-research-client/1.0)'
for arg in sys.argv[2:]:
    lang, titel = arg.split(':', 1)
    fn = os.path.join(ziel, lang + '__' + titel.replace('/', '_') + '.wiki')
    if os.path.exists(fn) and os.path.getsize(fn) > 100:
        continue
    url = f'https://{lang}.wikipedia.org/w/index.php?title={urllib.parse.quote(titel)}&action=raw'
    try:
        req = urllib.request.Request(url, headers={'User-Agent': UA})
        data = urllib.request.urlopen(req, timeout=20).read()
        open(fn, 'wb').write(data)
        print('ok', arg, len(data))
    except Exception as e:
        print('fehler', arg, e)
    time.sleep(1.2)
