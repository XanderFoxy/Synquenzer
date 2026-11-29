#!/usr/bin/env python3
"""Parst 'Dieter Bohlen als Autor und Produzent in den Charts' (Diskografie-Wikitext) -> teil-charts.json"""
import re, json, sys
txt = open(sys.argv[1], encoding='utf-8').read()
a = txt.index('== Autorenbeteiligungen und Produktionen ==')
b = txt.index('== Hörbücher ==')
sec = txt[a:b]
def clean(s):
    s = re.sub(r'<ref[^>]*/>', '', s); s = re.sub(r'<ref[^>]*>.*?</ref>', '', s, flags=re.S)
    s = re.sub(r'\[\[(?:[^\]|]*\|)?([^\]]*)\]\]', r'\1', s); s = re.sub(r"'''?", '', s)
    s = re.sub(r'<br\s*/?>', ' | ', s); s = re.sub(r'<[^>]+>', '', s)
    return re.sub(r'\s+', ' ', s).strip()
out = []
for blk in re.findall(r'\{\{Charteintrag(.*?)\n\}\}', sec, flags=re.S):
    kv = {}
    for m in re.finditer(r'\|\s*([A-Za-z_]+\d*)\s*=\s*([^|\n]*(?:\|\|[^|\n]*)*)', blk):
        kv[m.group(1)] = m.group(2).strip()
    # Felder können auf einer Zeile mit ' | ' getrennt stehen -> zweiter Durchlauf zeilenweise
    kv = {}
    for line in blk.split('\n'):
        for part in re.split(r'\s\|\s(?=[A-Za-z_]+\d*\s*=)', line.lstrip('| ')):
            m = re.match(r'\s*([A-Za-z_]+?)(\d*)\s*=\s*(.*)', part)
            if m: kv[(m.group(1), m.group(2) or '1')] = m.group(3).strip()
    jahr = kv.get(('Jahr', '1'))
    idx = sorted({k[1] for k in kv if k[0] == 'Titel'}, key=int)
    last_interp = None
    for i in idx:
        interp = clean(kv.get(('TitelErg', i), '')) or last_interp
        last_interp = interp
        e = dict(jahr=int(jahr) if jahr and jahr.isdigit() else jahr, titel=clean(kv[('Titel', i)]), interpret=interp)
        for land in ('DE', 'AT', 'CH', 'UK'):
            p = kv.get(('POS_' + land, i)); w = kv.get(('WO_' + land, i))
            if p: e['pos_' + land.lower()] = p; e['wochen_' + land.lower()] = w
        an = kv.get(('Anmerkung', i))
        if an: e['anmerkung'] = clean(an)
        out.append(e)
json.dump(out, open(sys.argv[2], 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print(len(out), 'Charteinträge')
