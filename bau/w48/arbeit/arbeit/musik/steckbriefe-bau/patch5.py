p='s3_fakten.py'; s=open(p).read()
s=s.replace("""LIED_EN = {}
for _f in""","""LIED_DE = {}
for _f in ['de', 'de2', 'de3', 'de4', 'erg_de', 'erg_de2']:
    try: LIED_DE.update(json.load(open(B + f'art/{_f}.json')))
    except Exception: pass
LIED_EN = {}
for _f in""")
s=s.replace("""    f['en_lied_de'] = eld""","""    f['en_lied_de'] = eld
    # Kontext des Liedes aus der Einleitung des de-Liedartikels (ESC, Film)
    kx = {}
    for l in x['lieder']:
        v = LIED_DE.get(l.get('de_t') or '')
        if not v or not v.get('wikitext'): continue
        le = einleitung(v['wikitext'])
        zwei = ' '.join(re.split(r'(?<=[.!?])\\s+', le)[:2])
        if re.search(r'Eurovision[^.]{0,120}(gewann|gewonnen|Sieg)|(gewann|gewonnen|Sieg)[^.]{0,120}(Eurovision|Grand Prix)', zwei): kx[l['id']] = 'esc_sieg'
        elif re.search(r'Eurovision|Grand Prix', zwei): kx[l['id']] = 'esc'
        elif re.search(r'(Titellied|Titelsong|Filmmusik|Soundtrack|Titelmelodie|Titelmusik)[^.]{0,40}\\bFilm', zwei): kx[l['id']] = 'film'
    f['lied_kontext'] = kx""")
open(p,'w').write(s)
