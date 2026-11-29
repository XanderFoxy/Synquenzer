import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from infobox import felder, klar
from auswerten_hilfe import alle_vorlagen
# alben.py -> alb_fakten.json : Album-Infoboxen (Titel, Typ, Jahr, Datum, Label) aus art/alb_en.json + art/alb_de.json
MON = {m: i + 1 for i, m in enumerate(['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'])}
MON.update({m: i + 1 for i, m in enumerate(['januar', 'februar', 'märz', 'april', 'mai', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'dezember'])})
def datum(s):
    s = (s or '').lower()
    m = re.search(r'(19[4-9]\d)-(\d{1,2})(?:-(\d{1,2}))?', s)
    if m: return (int(m.group(1)), int(m.group(2)), int(m.group(3) or 0))
    m = re.search(r'(\d{1,2})\.?\s+([a-zä]+)\s+(19[4-9]\d)', s)
    if m and m.group(2) in MON: return (int(m.group(3)), MON[m.group(2)], int(m.group(1)))
    m = re.search(r'([a-zä]+)\s+(\d{1,2}),\s*(19[4-9]\d)', s)
    if m and m.group(1) in MON: return (int(m.group(3)), MON[m.group(1)], int(m.group(2)))
    m = re.search(r'([a-zä]+)\s+(19[4-9]\d)', s)
    if m and m.group(1) in MON: return (int(m.group(2)), MON[m.group(1)], 0)
    m = re.search(r'\b(19[4-9]\d)\b', s)
    if m: return (int(m.group(1)), 0, 0)
    return None
if __name__ == '__main__':
    out = {}
    for f, sprache in [('art/alb_en.json', 'en'), ('art/alb_en2.json', 'en'), ('art/alb_de.json', 'de'), ('art/alb_de2.json', 'de'), ('art/alb_en3.json', 'en'), ('art/alb_de3.json', 'de')]:
        if not os.path.exists(f): continue
        for k, v in json.load(open(f)).items():
            w = v['wikitext']
            if not w or v['fehlt']: continue
            boxen = [felder(b) for b in alle_vorlagen(w, ['Infobox album', 'Infobox Musikalbum', 'Infobox Album'])]
            boxen = [b for b in boxen if b]
            if not boxen: continue
            b = boxen[0]
            g = lambda *ns: next((klar(b.get(n, '')) for n in ns if klar(b.get(n, ''))), '')
            rel = g('released', 'veröffentlichung', 'veröffentlicht')
            out[sprache + ':' + k] = dict(titel=g('name', 'titel') or v['titel'], typ=g('type', 'typ', 'albumtyp'), interpret=g('artist', 'interpret', 'künstler'), released=rel,
                                          datum=datum(rel), label=g('label'), url=v['url'], artikel=v['titel'])
    json.dump(out, open('alb_fakten.json', 'w'), ensure_ascii=False, indent=1)
    print('Alben', len(out), 'mit Datum', sum(1 for x in out.values() if x['datum']))
