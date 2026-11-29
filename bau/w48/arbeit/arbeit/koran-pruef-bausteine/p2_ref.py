# Unabhängige Referenz aus quran-data.xml: je Vers Juzʾ, Viertel, Ḥizb, Rubʿ, Seite, Sajda (eigener Parser, nicht bau_arabisch.py)
import re, json, sys
from pathlib import Path
x = Path(sys.argv[1]).read_text(encoding='utf-8')
suren = [int(m.group(1)) for m in re.finditer(r'<sura index="\d+" ayas="(\d+)"', x)]
def liste(tag):
    return [(int(m.group(1)), int(m.group(2))) for m in re.finditer(r'<%s index="\d+" sura="(\d+)" aya="(\d+)"' % tag, x)]
J, Qt, Pg = liste('juz'), liste('quarter'), liste('page')
Sj = set(liste('sajda'))
assert (len(J), len(Qt), len(Pg)) == (30, 240, 604)
alle = [(s, a) for s, n in enumerate(suren, 1) for a in range(1, n + 1)]
ref = {}
ji = qi = pi = 0
for s, a in alle:
    while ji + 1 < 30 and (s, a) >= J[ji + 1]: ji += 1
    while qi + 1 < 240 and (s, a) >= Qt[qi + 1]: qi += 1
    while pi + 1 < 604 and (s, a) >= Pg[pi + 1]: pi += 1
    ref[f'{s}:{a}'] = [ji + 1, qi + 1, qi // 4 + 1, qi % 4, pi + 1, (s, a) in Sj]
json.dump(ref, open(Path(__file__).parent / 'ref_lage.json', 'w'))
for k in ['2:142', '2:255', '18:1', '67:1', '112:1', '114:6', '36:1', '1:1']:
    print(k, dict(zip(['juz', 'viertel', 'hizb', 'rub', 'seite', 'sajda'], ref[k])))
print('Seite 604 beginnt bei', Pg[603], '; Seite 1:', Pg[0], '; Seite 2:', Pg[1])
