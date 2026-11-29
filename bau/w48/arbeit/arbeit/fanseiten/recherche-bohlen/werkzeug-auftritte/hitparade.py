import re, json, sys
src = sys.argv[1]; out = sys.argv[2]
pat = re.compile(r'Modern Talking|Blue System|Bohlen|\[\[Sunday')
def clean(s):
    s = re.sub(r"\[\[(?:[^\]|]*\|)?([^\]]*)\]\]", r"\1", s)
    s = re.sub(r"<[^>]+>", " ", s)
    s = s.replace("'''", "").replace("''", "")
    return re.sub(r"\s+", " ", s).strip()
res = []
for ln in open(src, encoding='utf-8'):
    if not pat.search(ln): continue
    cells = ln.split('||')
    head = clean(re.sub(r'^\|style="[^"]*"\|', '', cells[0]))
    m = re.search(r'-\s*(\d+)\s*-', head)
    nr = m.group(1) if m else None
    dm = re.search(r'(\d{1,2})\. (Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember) (\d{4})', head)
    mon = ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember']
    datum = '%s-%02d-%02d' % (dm.group(3), mon.index(dm.group(2))+1, int(dm.group(1))) if dm else None
    for c in cells[1:]:
        if pat.search(c):
            res.append({'folge': nr, 'datum': datum, 'kopf': head, 'eintrag': clean(c)})
json.dump(res, open(out,'w'), ensure_ascii=False, indent=1)
for r in res: print(r['folge'], r['datum'], '|', r['eintrag'][:160], '|', r['kopf'][:80])
