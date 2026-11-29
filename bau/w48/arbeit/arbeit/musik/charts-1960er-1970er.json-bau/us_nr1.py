import json, re
# us_nr1.py : Hot-100-Nummer-1-Listen 1960-79 (en.wikipedia) -> us_nr1.json [{jahr, titel, interpret, wochen_im_jahr}]
A = json.load(open('art/us_nr1.json'))
def klar(s):
    s = re.sub(r'<ref[^>]*/>', '', s); s = re.sub(r'<ref.*?</ref>', '', s, flags=re.S); s = re.sub(r'<ref.*$', '', s)
    s = re.sub(r'\{\{\s*sortname\s*\|([^|}]*)\|([^|}]*)(?:\|[^}]*)?\}\}', r'\1 \2', s, flags=re.I)
    s = re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]', r'\1', s)
    s = re.sub(r'\{\{\s*sort\s*\|[^|}]*\|([^}]*)\}\}', r'\1', s, flags=re.I)
    s = re.sub(r'\{\{[^{}]*\}\}', '', s)
    s = re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]', r'\1', s); s = re.sub(r"''+", '', s)
    return s.strip().strip('"').strip()
out = []
for k, v in A.items():
    jahr = int(k[-4:]); w = v['wikitext']
    i = w.find('{| class="wikitable'); j = w.find('\n|}', i); tab = w[i:j]
    zeilen = tab.split('\n')
    for n, z in enumerate(zeilen):
        m = re.match(r'\|(?:([^|\[{]*?)\|)?\s*(".*)$', z)
        if not m or '[[' not in z and "''" not in z: continue
        rsm = re.search(r'rowspan\s*=\s*"?(\d+)', m.group(1) or '')
        rs = int(rsm.group(1)) if rsm else 1; titel = klar(m.group(2))
        if n + 1 < len(zeilen):
            a = zeilen[n + 1][1:] if zeilen[n + 1].startswith('|') else ''
            a = re.sub(r'^[^|\[{]*=[^|\[{]*\|', '', a)
            interpret = klar(a)
        else: interpret = ''
        out.append(dict(jahr=jahr, titel=titel, interpret=interpret, wochen_im_jahr=rs))
json.dump(out, open('us_nr1.json', 'w'), ensure_ascii=False, indent=0)
from collections import Counter
print(len(out), Counter(o['jahr'] for o in out))
for o in out[:6] + out[-4:]: print(o)
print(sum(o['wochen_im_jahr'] for o in out if o['jahr'] == 1965), 'Wochen 1965 (soll 52)')
