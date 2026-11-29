import json, re, sys
# kontext.py "Artikel" ... : Sätze mit Erscheinungs-/Label-Angaben aus geholten de/en-Artikeln zeigen (für Handprüfung)
d = {}
for f in ['art/de.json', 'art/de2.json', 'art/de3.json', 'art/de4.json', 'art/en.json', 'art/en2.json', 'art/en3.json', 'art/en4.json', 'art/disko.json']:
    try: d.update(json.load(open(f)))
    except Exception: pass
for t in sys.argv[1:]:
    v = d.get(t); w = v['wikitext'] if v else ''
    w = re.sub(r'<ref[^>]*/>', '', w); w = re.sub(r'<ref.*?</ref>', '', w, flags=re.S); w = re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]', r'\1', w); w = re.sub(r"''+", '', w)
    print('=====', t, v['url'] if v else '')
    n = 0
    for m in re.finditer(r'[^.\n]{0,200}(?:erschien|veröffentlich|Plattenfirma|Label|Single|released|label|B-Seite|Langspielplatte|LP|Album)[^.\n]{0,200}\.', w[:14000]):
        s = re.sub(r'\s+', ' ', m.group(0)).strip()
        if re.search(r'19[5-8]\d|Polydor|Ariola|Electrola|Philips|Decca|Columbia|Telefunken|Metronome|Vogue|CBS|RCA|Hansa|Bellaphon|Jupiter|Teldec|EMI', s):
            print('  >', s[:330]); n += 1
        if n > 7: break
