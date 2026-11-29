import json, re, sys
# um.py lang "Seite" "Suchwort" : Textstellen um ein Suchwort in einer geholten Seite (Handprüfung)
lang, seite, wort = sys.argv[1], sys.argv[2], sys.argv[3]
fs = {'de': ['art/de.json', 'art/de2.json', 'art/de3.json', 'art/de4.json', 'art/disko.json'], 'en': ['art/en.json', 'art/en2.json', 'art/en3.json', 'art/en4.json']}[lang]
d = {}
for f in fs:
    try: d.update(json.load(open(f)))
    except Exception: pass
v = d.get(seite)
if not v: print('nicht da', seite); sys.exit()
w = v['wikitext']; w = re.sub(r'<ref[^>]*/>', '', w); w = re.sub(r'<ref.*?</ref>', '', w, flags=re.S)
print('##', v['url'])
for m in list(re.finditer(re.escape(wort), w))[:4]:
    print('  >', re.sub(r'\s+', ' ', w[max(0, m.start() - 250): m.start() + 250]))
