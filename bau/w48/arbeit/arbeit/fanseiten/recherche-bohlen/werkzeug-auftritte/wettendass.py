import re, json, sys
src, out = sys.argv[1], sys.argv[2]
pat = re.compile(r'Modern Talking|Blue System|Bohlen')
def clean(s):
    s = re.sub(r"\[\[(?:[^\]|]*\|)?([^\]]*)\]\]", r"\1", s)
    s = re.sub(r"<[^>]+>", " ", s); s = s.replace('&nbsp;', ' ')
    s = s.replace("'''", "").replace("''", "")
    return re.sub(r"\s+", " ", s).strip(' *')
cur = None; res = []; sec = None; spalte = None
for ln in open(src, encoding='utf-8'):
    if ln.startswith('==='): sec = ln.strip('= \n')
    m = re.match(r'\|\s*([^|]+?)\s*\|\|\s*\{\{DatumZelle\|(\d{4}-\d{2}-\d{2})[^}]*\}\}\s*\|\|\s*(.*)', ln)
    if m:
        cur = {'folge': m.group(1), 'datum': m.group(2), 'ort': clean(m.group(3)), 'reihe': sec}; spalte = 0; continue
    if ln.strip() == '|': spalte = (spalte or 0) + 1; continue
    if cur and pat.search(ln):
        res.append(dict(cur, rolle=('Wettpate' if spalte == 1 else 'Künstler' if spalte == 2 else '?'), eintrag=clean(ln)))
json.dump(res, open(out, 'w'), ensure_ascii=False, indent=1)
for r in res: print(r)
