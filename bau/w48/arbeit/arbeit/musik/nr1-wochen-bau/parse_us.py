import json, re, datetime, sys
sys.path.insert(0, '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/nr1-wochen-bau')
from wikitab import tabelle
B = '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/nr1-wochen-bau/'
E = json.load(open(B + 'roh/en.json', encoding='utf-8'))
MON = {m: i for i, m in enumerate(['January','February','March','April','May','June','July','August','September','October','November','December'], 1)}
def clean(s):
    s = re.sub(r'<ref[^>]*/>', '', s); s = re.sub(r'<ref.*?</ref>', '', s, flags=re.S); s = re.sub(r'\{\{efn.*?\}\}', '', s, flags=re.S)
    s = re.sub(r'\{\{small\|([^{}]*)\}\}', r'\1', s)
    s = re.sub(r'\{\{sortname\|([^|}]*)\|([^|}]*)(?:\|[^}]*)?\}\}', lambda m: (m.group(1) + ' ' + m.group(2)).strip(), s)
    s = re.sub(r'\{\{sort\|[^|}]*\|((?:\[\[[^\]]*\]\]|[^}])*)\}\}', r'\1', s); s = re.sub(r'\{\{[^{}]*\}\}', '', s)
    s = re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]', r'\1', s); s = s.replace("''", '').replace('&nbsp;', ' ')
    return re.sub(r'\s+', ' ', s).strip()
def song_einzeln(c):
    c = re.sub(r'\{\{small\|((?:\[\[[^\]]*\]\]|[^{}])*)\}\}', r'<small>\1</small>', c)
    teile = re.split(r'<br\s*/?>', c, maxsplit=1)
    titel = clean(re.sub(r'</?(?:sup|sub|span)[^>]*>', '', teile[0])).strip('"“” ')
    titel = re.sub(r'"\s*/\s*"', ' / ', titel)
    artist = clean(re.sub(r'</?(?:small|sup|sub|span)[^>]*>', '', teile[1])) if len(teile) > 1 else ''
    if not artist:
        m = re.match(r'^(.*?)\s*–\s*$', titel)
    return titel, artist
def songs(cell):
    # mehrere Titel in einer Zelle (Gleichstand) sind durch <hr> getrennt
    c = re.sub(r'<ref[^>]*/>', '', cell); c = re.sub(r'<ref.*?</ref>', '', c, flags=re.S)
    return [song_einzeln(x) for x in re.split(r'<hr\s*/?>', c) if x.strip()]
def song(cell):
    s = songs(cell)
    return s[0] if s else ('', '')
if __name__ == '__main__':
    erg = {}
    for y in range(1950, 1960):
        seiten = []
        if y <= 1958: seiten.append(('alt', f'List of Billboard number-one singles of {y}'))
        if y >= 1958: seiten.append(('hot', f'List of Billboard Hot 100 number ones of {y}'))
        for art, t in seiten:
            if t not in E or not E[t]['wikitext']: print('FEHLT', t); continue
            w = E[t]['wikitext']; url = E[t]['url']
            for m in re.finditer(r'\{\|\s*class="wikitable[^\n]*\n(.*?)\n\|\}', w, re.S):
                kopf, daten = tabelle(m.group(0))
                if not kopf: continue
                kopf = [clean(re.sub(r'\{\{[Ee]fn.*', '', k)) for k in kopf]
                if not any('Issue date' in k or 'Chart date' in k for k in kopf): continue
                di = [i for i, k in enumerate(kopf) if 'Issue date' in k or 'Chart date' in k][0]
                print(t, kopf, len(daten))
                for z in daten:
                    if len(z) <= di: print('KURZ', t, z); continue
                    dat = clean(re.sub(r'\{\{dts\|([^}]*)\}\}', lambda m: m.group(1).replace('|', ' '), z[di])); md = re.search(r'([A-Z][a-z]+)\s+(\d+)', dat)
                    if not md: print('DATUM?', t, z[0][:80]); continue
                    dt = datetime.date(y, MON[md.group(1)], int(md.group(2))).isoformat()
                    eintrag = erg.setdefault(dt, {})
                    for k, v in zip(kopf, z):
                        if 'Issue date' in k or 'Chart date' in k or 'Ref' in k or k.startswith('No'): continue
                        eintrag.setdefault('_url_' + art, url)
                        eintrag[(art + ':' + k) if art == 'hot' or k in ('Song', 'Title', 'Artist(s)') else k] = v
    json.dump(erg, open(B + 'us_roh.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(len(erg))
