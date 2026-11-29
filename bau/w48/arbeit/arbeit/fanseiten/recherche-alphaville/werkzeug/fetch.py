# Holt Wikipedia-Seiten (Wikitext) einzeln per action=raw (API ist ratenbegrenzt), folgt #REDIRECT
import json, sys, urllib.parse, subprocess, time, re, os
lang, out = sys.argv[1], sys.argv[2]
titles = [t.strip() for t in open(sys.argv[3], encoding='utf-8') if t.strip()]
res = json.load(open(out, encoding='utf-8')) if os.path.exists(out) else {}
def get(t):
    url = f'https://{lang}.wikipedia.org/w/index.php?title={urllib.parse.quote(t.replace(" ","_"))}&action=raw'
    r = subprocess.run(['curl','-s','-m','40','-A','research-script/1.0','-w','\n%{http_code}',url], capture_output=True, text=True).stdout
    body, code = r.rsplit('\n',1)
    return body if code == '200' else None
for t in titles:
    if res.get(t): continue
    b = get(t)
    if b:
        m = re.match(r'#(?:REDIRECT|WEITERLEITUNG)\s*\[\[([^\]#|]+)', b, re.I)
        if m: time.sleep(0.7); b = get(m.group(1))
    res[t] = b
    time.sleep(0.7)
    json.dump(res, open(out,'w',encoding='utf-8'), ensure_ascii=False)
print(len(res), 'Seiten;', sum(1 for v in res.values() if v), 'mit Inhalt')
for t,v in res.items():
    if not v: print('fehlt:', t)
