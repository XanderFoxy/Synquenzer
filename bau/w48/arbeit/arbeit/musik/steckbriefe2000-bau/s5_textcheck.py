# s5_textcheck.py: Aussagen "Nummer-eins-Hit"/"Platz 1"/"Chartspitze" in den eigenen Texten gegen die DE-Chartdaten prüfen
import json, re, sys, os
B = os.path.dirname(os.path.abspath(__file__)); os.chdir(B); sys.path.insert(0, B)
import importlib.util
from hilfen80 import norm, titel_sauber
F = json.load(open('fakten.json')); I = {x['name']: x for x in json.load(open('interpreten.json'))}
S = json.load(open('steckbriefe_roh.json'))
def de_plaetze(name):
    f = F.get(name, {}); P = {}
    for c in f.get('de_charts', []):
        if c.get('pos_de'): P.setdefault(norm(titel_sauber(c['titel'])), []).append(c['pos_de'])
    for c in f.get('de_lied', []):
        if c.get('platz'): P.setdefault(norm(titel_sauber(c['titel'])), []).append(c['platz'])
    for c in f.get('en_lied_de', []): P.setdefault(norm(titel_sauber(c['titel'])), []).append(c['platz'])
    for l in I[name]['lieder']:
        ch = l.get('chart') or {}
        if ch.get('land') == 'DE' and ch.get('platz'): P.setdefault(norm(titel_sauber(l['titel'])), []).append(ch['platz'])
        for w in l.get('weitere_charts') or []:
            if w.get('land') == 'DE' and w.get('platz'): P.setdefault(norm(titel_sauber(l['titel'])), []).append(w['platz'])
    return P
NR1 = re.compile(r'(?<!US-)(?<!britischen )Nummer-eins-Hit(?!s? in (?:Großbritannien|den USA))|(?<!der US-Charts )Platz 1(?! der US| in Großbritannien| in den USA| der britischen)|Chartspitze|an die Spitze|ganz oben|wochenlang Platz 1|Platz 1 hielt')
QUAL = re.compile(r'US-|in den USA|Großbritannien|weltweit|europaweit|in vielen Ländern|in mehreren Ländern|Schweden|Österreich|Norwegen|Island|Bulgarien')
out = []
for s in S:
    t = s['durchbruch']; P = de_plaetze(s['name'])
    for teil in re.split(r';\s*|(?<=\.)\s', t):
        if not NR1.search(teil) or (QUAL.search(teil) and 'Deutschland' not in teil): continue
        titel = re.findall(r'„([^“]+)“', teil)
        if not titel: out.append((s['name'], 'OHNE TITEL', teil)); continue
        ti = titel[-1]; k = norm(titel_sauber(ti))
        pl = next((v for kk, v in P.items() if kk == k or (len(k) > 4 and (kk.startswith(k) or k.startswith(kk)))), None)
        if not pl: out.append((s['name'], 'KEIN BELEG', ti, teil[:90]))
        elif min(pl) != 1: out.append((s['name'], f'PLATZ {min(pl)}', ti, teil[:90]))
for o in out: print(' | '.join(map(str, o)))
print(len(out))
