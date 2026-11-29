#!/usr/bin/env python3
"""Parst die Wikipedia-Liste der Autorenbeteiligungen/Produktionen von Dieter Bohlen (Wikitext) -> teil-liste.json"""
import re, json, sys
src, out = sys.argv[1], sys.argv[2]
txt = open(src, encoding='utf-8').read()
txt = txt.split('== Weblinks ==')[0]

def clean(s):
    s = re.sub(r'<ref[^>]*/>', '', s)
    s = re.sub(r'<ref[^>]*>.*?</ref>', '', s, flags=re.S)
    s = re.sub(r'\[\[(?:[^\]|]*\|)?([^\]]*)\]\]', r'\1', s)
    s = re.sub(r"'''?", '', s)
    s = re.sub(r'<br\s*/?>', ' ', s)
    s = re.sub(r'<[^>]+>', '', s)
    s = re.sub(r'\{\{[^}]*\}\}', '', s)
    return re.sub(r'\s+', ' ', s).strip()

rows = []
cur_title = None; remaining = 0; group = 0; pos_in_group = 0
for line in txt.split('\n'):
    if not re.match(r'^\|\s*\d{4}\s*\|\|', line):
        continue
    cells = [c for c in line[1:].split('||')]
    year = int(cells[0].strip())
    rest = cells[1:]
    first = rest[0]
    m = re.match(r'\s*rowspan="(\d+)"\s*\|(.*)', first)
    has_title = bool(m) or re.match(r"\s*'''", first)
    if has_title:
        if m:
            span = int(m.group(1)); title_raw = m.group(2)
        else:
            span = 1; title_raw = first
        cur_title = clean(title_raw); remaining = span; group += 1; pos_in_group = 0
        rest = rest[1:]
    if remaining <= 0:
        print('WARN ohne Titel:', line[:120], file=sys.stderr); continue
    remaining -= 1; pos_in_group += 1
    interp_raw = rest[0] if rest else ''
    liedtitel = None
    mm = re.search(r"<small>\(Liedtitel:\s*(.*?)\)</small>", interp_raw)
    if mm:
        liedtitel = clean(mm.group(1)); interp_raw = interp_raw.replace(mm.group(0), '')
    bohlen_selbst = bool(re.search(r'\[\[Dieter Bohlen(\|[^\]]*)?\]\]', interp_raw))
    interp = clean(interp_raw)
    autor = 'Häkchen' in (rest[1] if len(rest) > 1 else '')
    prod = 'Häkchen' in (rest[2] if len(rest) > 2 else '')
    pseudo = clean(rest[3]) if len(rest) > 3 else ''
    rows.append(dict(jahr=year, titel=liedtitel or cur_title, werk=cur_title, interpret=interp,
                     autor=autor, produzent=prod, pseudonym=pseudo or None,
                     gruppe=group, pos=pos_in_group, bohlen_selbst=bohlen_selbst))
json.dump(rows, open(out, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print(len(rows), 'Zeilen,', group, 'Werke')
