import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from infobox import finde_vorlage, felder, klar
# auswerten.py -> fakten.json : je Lied die aus Wikipedia gelesenen Fakten (Infobox, Charts, Video, Album-Links)
def lade(*fs):
    d = {}
    for f in fs:
        if os.path.exists(f): d.update(json.load(open(f)))
    return d
DE = lade('art/de.json', 'art/de2.json', 'art/de3.json'); EN = lade('art/en.json', 'art/en2.json', 'art/en3.json')
ALB_EN = lade('art/alb_en.json'); ALB_DE = lade('art/alb_de.json')
L = json.load(open('lieder_verkn.json'))
def art(db, t):
    if not t: return None
    for k in (t, t.split('#')[0]):
        if k in db and db[k]['wikitext'] and not db[k]['fehlt']: return db[k]
    return None
def jahr(s):
    m = re.search(r'\b(19[4-9]\d)\b', s or ''); return int(m.group(1)) if m else None
def link_ziel(raw):
    m = re.search(r'\[\[([^|\]#]+)', raw or ''); return m.group(1).strip() if m else None
def en_box(w):
    v = finde_vorlage(w, ['Infobox song', 'Infobox single', 'Infobox Song'])
    f = felder(v)
    if not f: return None
    r = {k: klar(f.get(k, '')) for k in ['name', 'type', 'artist', 'album', 'from album', 'ep', 'released', 'label', 'b-side', 'format', 'a-side']}
    raw_alb = f.get('album') or f.get('from album') or ''
    r['album_link'] = link_ziel(raw_alb)
    r['misc_raw'] = f.get('misc', '')
    return r
def de_box(w):
    v = finde_vorlage(w, ['Infobox Song', 'Infobox Single'])
    f = felder(v)
    if not f: return None
    r = {k: klar(f.get(k, '')) for k in ['titel', 'interpret', 'veröffentlichung', 'label', 'album', 'autor', 'musik', 'text']}
    r['album_link'] = link_ziel(f.get('album', ''))
    return r
def video(w):
    for m in re.finditer(r'External music video', w or '', re.I):
        seg = w[m.start(): m.start() + 600]
        y = re.search(r'\{\{\s*YouTube\s*\|\s*(?:id\s*=\s*)?([A-Za-z0-9_-]{11})\b', seg, re.I)
        if y: return y.group(1)
    return None
def charts_de_art(w, land='DEU-S'):
    # erster {{Charts|DEU-S|...}} = Singlecharts (Jahrescharts kommen danach)
    for m in re.finditer(r'\{\{\s*Charts\s*\|\s*' + land + r'\s*\|([^{}\n]*?)(?:\|\s*Q\s*=|\}\})', w or ''):
        teile = [t.strip() for t in m.group(1).split('|') if t.strip()]
        jahr_ = None; rest = []
        for t in teile:
            if t.lower().startswith('jahr='): jahr_ = t.split('=')[1]
            elif '=' in t: continue
            else: rest.append(t)
        if rest and re.fullmatch(r'\d+', rest[0]):
            return {'platz': int(rest[0]), 'dauer': rest[1] if len(rest) > 1 else None, 'jahr': jahr_}
    return None
def charts_en_art(w):
    out = {}
    for land, muster in [('DE', r'(?:West ?Germany|Germany)'), ('US', r'Billboard ?(?:hot ?100|100)'), ('UK', r'UK(?:singles)?')]:
        m = re.search(r'\{\{\s*single chart\s*\|\s*' + muster + r'\s*\|\s*(\d+)', w or '', re.I)
        if m: out[land] = int(m.group(1)); continue
        if land == 'DE':
            m = re.search(r'West Germany[^\n]*\n?\s*\|\|?\s*(?:style="[^"]*"\s*\|\s*)?(\d{1,3})\b', w or '')
            if m: out[land] = int(m.group(1))
        if land == 'US':
            m = re.search(r"US ''Billboard'' Hot 100[^\n]*\n?\s*\|\|?\s*(?:style=\"[^\"]*\"\s*\|\s*)?(\d{1,3})\b", w or '')
            if m: out[land] = int(m.group(1))
    return out
def de_label_text(w):
    # Label aus dem Fließtext: "(Polydor #52 475)" o. ä. – nur wenn eindeutig
    labs = ['Polydor', 'Ariola', 'Electrola', 'Philips', 'Decca', 'DECCA', 'Columbia', 'RCA', 'CBS', 'Metronome', 'Telefunken', 'Hansa', 'Bellaphon', 'Teldec', 'Vogue', 'Brunswick', 'Parlophone', 'Odeon', 'Amiga', 'Cornet', 'Hit-Ton', 'Jupiter', 'Barclay', 'Fontana', 'United Artists', 'Atlantic', 'Capitol', 'Reprise', 'Liberty', 'London', 'Imperial', 'Warner']
    gef = set()
    for lab in labs:
        if re.search(r'\(\s*\[?\[?' + re.escape(lab) + r'[^)\n]{0,25}?(?:#|Nr\.|\d{3})', w or ''): gef.add(lab)
    return sorted(gef)[0] if len(gef) == 1 else None
alben = {'en': set(), 'de': set()}
res = {}
for l in L:
    k = str(l['nr']); d = art(DE, l['de_t']); e = art(EN, l['en_t'])
    r = {'de_titel': d['titel'] if d else None, 'de_url': d['url'] if d else None, 'en_titel': e['titel'] if e else None, 'en_url': e['url'] if e else None}
    if e:
        b = en_box(e['wikitext']); r['en_box'] = b; r['video'] = video(e['wikitext']); r['en_charts'] = charts_en_art(e['wikitext'])
        if b and b.get('album_link'): alben['en'].add(b['album_link'])
    if d:
        b = de_box(d['wikitext']); r['de_box'] = b; r['de_charts'] = charts_de_art(d['wikitext']); r['de_charts_us'] = charts_de_art(d['wikitext'], 'USA-S')
        r['de_label_text'] = de_label_text(d['wikitext'])
        r['de_lead'] = re.sub(r'\s+', ' ', klar(d['wikitext'][d['wikitext'].find("'''"):][:900]))[:500] if "'''" in d['wikitext'] else ''
        if b and b.get('album_link'): alben['de'].add(b['album_link'])
    if e: r['en_lead'] = re.sub(r'\s+', ' ', klar(e['wikitext'][e['wikitext'].find("'''"):][:900]))[:500] if "'''" in e['wikitext'] else ''
    res[k] = r
json.dump(res, open('fakten.json', 'w'), ensure_ascii=False, indent=1)
open('listen/alb_en.txt', 'w').write('\n'.join(sorted(alben['en']))); open('listen/alb_de.txt', 'w').write('\n'.join(sorted(alben['de'])))
print('Lieder', len(res), 'mit en', sum(1 for r in res.values() if r['en_titel']), 'mit de', sum(1 for r in res.values() if r['de_titel']),
      'en_box', sum(1 for r in res.values() if r.get('en_box')), 'de_box', sum(1 for r in res.values() if r.get('de_box')), 'video', sum(1 for r in res.values() if r.get('video')),
      'alben en/de', len(alben['en']), len(alben['de']))
