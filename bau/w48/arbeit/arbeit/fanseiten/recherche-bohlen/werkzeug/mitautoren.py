#!/usr/bin/env python3
"""Mitautoren aus Titellisten der Albumartikel (Wikipedia) -> teil-mitautoren.json
Schlüssel: normierter Titel; Wert: Liste {album, interpret, autoren}"""
import re, json, sys, unicodedata
d = json.load(open(sys.argv[1], encoding='utf-8'))
def clean(s):
    s = re.sub(r'<ref[^>]*/>', '', s); s = re.sub(r'<ref[^>]*>.*?</ref>', '', s, flags=re.S)
    s = re.sub(r'\[\[(?:[^\]|]*\|)?([^\]]*)\]\]', r'\1', s); s = re.sub(r"'''?", '', s)
    s = re.sub(r'<br\s*/?>', ', ', s); s = re.sub(r'<small>.*?</small>', '', s); s = re.sub(r'<[^>]+>', '', s)
    s = re.sub(r'\{\{[^}]*\}\}', '', s)
    return re.sub(r'\s+', ' ', s).strip(' ,')
def norm(s):
    s = unicodedata.normalize('NFKD', s.lower()); s = ''.join(c for c in s if not unicodedata.combining(c))
    s = re.sub(r'\(.*?\)', '', s); s = s.replace('&', 'and')
    return re.sub(r'[^a-z0-9]', '', s)
def names(cell):
    parts = re.split(r'\s*(?:,|•|/|;|\bund\b|&| and )\s*', cell)
    return [p.strip() for p in parts if p.strip()]
res = {}
def add(title, album, interp, autoren):
    if not any('Bohlen' in a for a in autoren): return
    andere = [a for a in autoren if 'Bohlen' not in a and len(a) > 2 and not re.match(r'^[\d:]+$', a)]
    k = norm(title)
    if not k: return
    res.setdefault(k, []).append(dict(titel=title, album=album, interpret=interp, mitautoren=sorted(set(andere))))
for art, t in d.items():
    m = re.search(r'\|\s*(?:Interpret|Künstler)\s*=\s*(.*)', t); interp = clean(m.group(1)) if m else ''
    # 1) Vorlage Titelliste
    for tl in re.findall(r'\{\{Titelliste(.*?)\n\}\}', t, flags=re.S):
        kv = {}
        for line in tl.split('\n'):
            mm = re.match(r'\s*\|\s*([A-Za-zäöü ]+?)(\d+)\s*=\s*(.*)', line)
            if mm: kv.setdefault(mm.group(2), {})[mm.group(1).strip()] = mm.group(3)
        for n, f in kv.items():
            if 'Titel' not in f: continue
            aut = []
            for key in ('Writer', 'Text', 'Musik'):
                if f.get(key): aut += names(clean(f[key]))
            add(clean(f['Titel']), art, interp, aut)
    # 2) Wikitabellen – nur Spalten mit Autoren-Kopf (Autor/Text/Musik/Komponist/Writer), nie Produzent
    for tab in re.findall(r'\{\|(.*?)\n\|\}', t, flags=re.S):
        heads = []
        for line in tab.split('\n'):
            line = line.strip()
            if line.startswith('!'):
                for h in line[1:].split('!!'):
                    h = re.sub(r'^\s*(?:style|align|class|rowspan|colspan|width)[^|]*\|', '', h)
                    heads.append(clean(h).lower())
        if not heads: continue
        aut_idx = [i for i, h in enumerate(heads) if re.search(r'autor|text|musik|kompon|writer|schreib', h) and not re.search(r'produ', h)]
        tit_idx = next((i for i, h in enumerate(heads) if re.search(r'titel|title|lied|song', h)), None)
        if not aut_idx or tit_idx is None: continue
        for row in re.split(r'\n\|-[^\n]*', tab):
            cells = []
            for line in row.split('\n'):
                line = line.strip()
                if not line.startswith('|') or line.startswith('|+') or line.startswith('|}'): continue
                for c in line[1:].split('||'):
                    c = re.sub(r'^\s*(?:style|align|class|rowspan|colspan|algin)[^|]*\|', '', c)
                    cells.append(clean(c))
            if len(cells) != len(heads):
                raw = ' | '.join(l.strip()[1:] for l in row.split('\n') if l.strip().startswith('|') and not l.strip().startswith(('|+', '|}')))
                segs = [x for x in re.split(r'\|\|?', raw) if not re.search(r'(style|align|class|colspan|rowspan)\s*=', x)]
                cells = [clean(x) for x in segs]
                if len(cells) != len(heads): cells = [clean(re.sub(r'^\s*(?:style|align|class|rowspan|colspan)[^|]*\|', '', l.strip()[1:])) for l in row.split('\n') if l.strip().startswith('|') and not l.strip().startswith(('|+', '|}'))]
            if max(aut_idx + [tit_idx]) >= len(cells) or 'Bohlen' in cells[tit_idx]: continue
            aut = []
            for i in aut_idx: aut += names(cells[i])
            add(cells[tit_idx], art, interp, aut)
    # 3) Nummerierte Listen: # ''Titel'' (Autor, Autor) – 3:33
    for mm in re.finditer(r"^#\s*''(.+?)''\s*(?:–|-)?\s*\(([^)]*Bohlen[^)]*)\)", t, flags=re.M):
        add(clean(mm.group(1)), art, interp, names(clean(mm.group(2))))
json.dump(res, open(sys.argv[2], 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
mit = sum(1 for v in res.values() for e in v if e['mitautoren'])
print(len(res), 'Titel mit Bohlen-Autorenangabe,', mit, 'davon mit Mitautoren')
for k, v in list(res.items())[:400]:
    for e in v:
        if e['mitautoren']: print(' ', e['interpret'], '|', e['titel'], '|', e['mitautoren'])
