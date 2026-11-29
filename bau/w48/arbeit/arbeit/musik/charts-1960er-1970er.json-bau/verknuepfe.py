import json, os
# verknuepfe.py: ordnet jedem Lied de_art/en_art zu (über Links, langlinks, Suchtreffer); schreibt Nachlade-Listen
L = json.load(open('lieder_basis.json'))
DE = json.load(open('art/de.json')); EN = json.load(open('art/en.json'))
for f, ziel in [('art/de2.json', DE), ('art/en2.json', EN), ('art/de3.json', DE), ('art/en3.json', EN), ('art/de4.json', DE), ('art/en4.json', EN)]:
    if os.path.exists(f): ziel.update(json.load(open(f)))
SU = json.load(open('such/treffer.json')) if os.path.exists('such/treffer.json') else {}
def strip_anchor(t): return t.split('#')[0] if t else t
fehl_en, fehl_de = set(), set(); ohne = []
for l in L:
    k = str(l['nr'])
    de_t = strip_anchor(l['de_link']) if l['de_link'] else SU.get(k, {}).get('de')
    en_t = strip_anchor(l.get('en_link')) if l.get('en_link') else SU.get(k, {}).get('en')
    if de_t and de_t in DE and not en_t: en_t = DE[de_t]['ll']
    if en_t and en_t in EN and not de_t: de_t = EN[en_t]['ll']
    if en_t and en_t not in EN: fehl_en.add(en_t)
    if de_t and de_t not in DE: fehl_de.add(de_t)
    l['de_t'] = de_t; l['en_t'] = en_t
    if not de_t and not en_t: ohne.append(l)
json.dump(L, open('lieder_verkn.json', 'w'), ensure_ascii=False, indent=1)
open('listen/en2_titel.txt', 'w').write('\n'.join(sorted(fehl_en))); open('listen/de2_titel.txt', 'w').write('\n'.join(sorted(fehl_de)))
json.dump([dict(key=str(l['nr']), titel=l['titel'], interpret=l['interpret']) for l in ohne], open('such/ohne.json', 'w'), ensure_ascii=False, indent=0)
print('nachladen en', len(fehl_en), 'de', len(fehl_de), 'ohne Artikel', len(ohne))
print('mit en', sum(1 for l in L if l['en_t']), 'mit de', sum(1 for l in L if l['de_t']))
