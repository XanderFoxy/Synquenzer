import json, sys, time, urllib.parse, subprocess, os
UA = 'Mozilla/5.0 (compatible; GralDatenCheck/1.0)'
def api(host, params):
    url = f'https://{host}/w/api.php?' + urllib.parse.urlencode(dict(params, format='json', formatversion=2))
    for v in range(7):
        r = subprocess.run(['curl', '-s', '-m', '40', '-A', UA, url], capture_output=True, text=True)
        try:
            return json.loads(r.stdout)
        except Exception:
            time.sleep(8 + v * 8)
    raise SystemExit('API-Fehler')
host = sys.argv[1]; titel = sys.argv[2].split('|'); extr = len(sys.argv) > 3
p = {'action': 'query', 'titles': '|'.join(titel), 'redirects': 1}
if extr:
    p.update(prop='extracts', explaintext=1, exintro=0, exchars=int(sys.argv[3]))
d = api(host, p)
q = d['query']
for x in q.get('redirects', []): print('REDIR', x['from'], '->', x['to'])
for pg in q['pages']:
    print(('FEHLT ' if pg.get('missing') else 'OK ') + pg['title'])
    if extr and pg.get('extract'): print('   ', pg['extract'].replace('\n', ' ')[:int(sys.argv[3])])
