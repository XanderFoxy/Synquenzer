import json, re
# parse_bb.py -> bb_top10.json : Billboard Year-End Hot 100, Plätze 1-12 je Jahr 1960-1979
def clean(s):
    s = re.sub(r'(?:data-sort-value|rowspan|style)="[^"]*"\s*\|', '', s)
    s = re.sub(r'<ref[^>]*/>', '', s); s = re.sub(r'<ref.*?</ref>', '', s, flags=re.S)
    s = re.sub(r'\{\{[^{}]*\}\}', '', s)
    s = re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]', r'\1', s); s = re.sub(r"''+", "", s)
    return re.sub(r'\s+', ' ', s).strip().strip('"').strip()
L = json.load(open('listen/bb_listen.json')); out = {}
for y in range(1960, 1980):
    w = L[f'Billboard Year-End Hot 100 singles of {y}']['wikitext']
    rows = re.split(r'\n\|-[^\n]*\n', w)
    for r in rows:
        r = r.strip()
        m = re.match(r'^[|!]\s*(?:scope="row"[^|]*\|\s*)?(\d+)\s*(?:\|\||\n\|)(.*)$', r, re.S)
        if not m: continue
        pos = int(m.group(1))
        if pos > 12: continue
        rest = re.split(r'\s*\|\|\s*|\n\|\s*', m.group(2))
        if len(rest) < 2: continue
        rest = [re.sub(r'^(?:data-sort-value|rowspan|style)="[^"]*"\s*\|\s*', '', x) for x in rest]
        ti, ar = rest[0], rest[1]
        lk = re.search(r'\[\[([^|\]]*)', ti); al = re.findall(r'\[\[([^|\]]*)', ar)
        out.setdefault(y, []).append(dict(pos=pos, titel=clean(ti), titel_link=lk.group(1) if lk else None, interpret=clean(ar), interpret_links=al))
# 1964 Platz 2: Zeile ohne Interpretenzelle (rowspan)
if not any(e['pos'] == 2 for e in out[1964]):
    out[1964].insert(1, dict(pos=2, titel='She Loves You', titel_link='She Loves You', interpret='The Beatles', interpret_links=['The Beatles'], hinweis='Interpretenzelle per rowspan, von Hand ergänzt'))
json.dump(out, open('bb_top12.json', 'w'), ensure_ascii=False, indent=1)
for y, v in out.items():
    print(y, len(v)); [print('  ', e['pos'], e['titel'], '|', e['interpret'], '|', e['titel_link']) for e in v[:12]]
