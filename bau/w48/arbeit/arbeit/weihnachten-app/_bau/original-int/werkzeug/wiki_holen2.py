import sys, os, time, urllib.request, urllib.parse
ziel = sys.argv[1]; os.makedirs(ziel, exist_ok=True)
UA = 'Mozilla/5.0 (compatible; generic-research-client/1.0)'
for arg in sys.argv[2:]:
    lang, titel = arg.split(':', 1)
    fn = os.path.join(ziel, lang + '__' + titel.replace('/', '_').replace(' ', '_') + '.wiki')
    if os.path.exists(fn) and os.path.getsize(fn) > 0:
        continue
    url = f'https://{lang}.wikipedia.org/w/index.php?title={urllib.parse.quote(titel.replace(" ", "_"))}&action=raw'
    for versuch in range(5):
        try:
            data = urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': UA}), timeout=25).read()
            # Weiterleitung folgen
            s = data.decode('utf-8', 'replace')
            if s.lstrip().upper().startswith('#REDIRECT') or s.lstrip().upper().startswith('#WEITERLEITUNG'):
                import re
                m = re.search(r'\[\[([^\]|#]+)', s)
                if m:
                    url = f'https://{lang}.wikipedia.org/w/index.php?title={urllib.parse.quote(m.group(1).replace(" ", "_"))}&action=raw'
                    print('  weiter ->', m.group(1)); time.sleep(3); continue
            open(fn, 'wb').write(data); print('ok', arg, len(data), 'score:', s.count('<score'))
            break
        except urllib.error.HTTPError as e:
            if e.code == 404:
                open(fn, 'w').write(''); print('404', arg); break
            print('  warte', e.code); time.sleep(10 * (versuch + 1))
        except Exception as e:
            print('  fehler', e); time.sleep(5)
    time.sleep(3)
