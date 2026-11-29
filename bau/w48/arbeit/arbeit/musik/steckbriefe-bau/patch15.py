p='s3_fakten.py'; s=open(p).read()
a="""    f['frueher_namen'] = frueher_name(texte)"""
assert a in s
s=s.replace(a, a+"""
    if de:
        voll = klar(ohne_refs(de['wikitext']))
        f['de_genre_zahl'] = {g: len(re.findall(m, voll)) for g, m in [('Schlager', r'Schlager'), ('Rock ’n’ Roll', r'Rock ’n’ Roll|Rock ’n’ Roll|Rock-’n’-Roll|Rock’n’Roll|Rock and Roll'),
            ('Chanson', r'Chanson'), ('Jazz', r'Jazz'), ('Country', r'Country'), ('Soul', r'\\bSoul'), ('Disco', r'Disco'), ('Beat', r'\\bBeat(?:musik|band|gruppe)?\\b'),
            ('Volkstümliche Musik', r'[Vv]olkstümlich|Volksmusik'), ('Operette', r'Operette'), ('Folk', r'\\bFolk'), ('Pop', r'\\bPop(?:musik|song|sänger|gruppe)?\\b')]}""")
open(p,'w').write(s)

p='s4_baue.py'; s=open(p).read()
def rep(a,b):
    global s
    assert a in s, a[:60]; s=s.replace(a,b)
rep("""        if stil: stil_q = 'de-Kurzbeschreibung/Einleitung'""","""        if stil: stil_q = 'de-Kurzbeschreibung/Einleitung'
    if not stil:
        el = ' '.join(re.split(r'(?<=[.!?])\\s+', f.get('en_lead') or '')[:1]) + ' ' + (f.get('en_kurz') or '')
        for muster, g in [(r'(?i)rock and roll|rock-and-roll|rock ?n ?roll', 'Rock ’n’ Roll'), (r'(?i)schlager', 'Schlager'), (r'(?i)chanson', 'Chanson'),
                          (r'(?i)doo-wop', 'Doo-Wop'), (r'(?i)girl group', 'Girlgroup-Pop'), (r'(?i)\\bfolk', 'Folk'), (r'(?i)country', 'Country'),
                          (r'(?i)\\bsoul\\b', 'Soul'), (r'(?i)disco', 'Disco'), (r'(?i)\\bjazz', 'Jazz'), (r'(?i)instrumental', 'Instrumental'),
                          (r'(?i)orchestra leader|bandleader|conductor', 'Orchestermusik'), (r'(?i)\\bpop\\b', 'Pop'), (r'(?i)\\brock\\b', 'Rock')]:
            if re.search(muster, el) and g not in stil: stil.append(g)
        if stil: stil_q = 'en-Einleitung (erster Satz)'
    if not stil and f.get('de_genre_zahl'):
        z = sorted([(v, g) for g, v in f['de_genre_zahl'].items() if v >= 3], reverse=True)[:2]
        stil = [g for v, g in z]
        if stil: stil_q = 'Häufigkeit im de-Artikel (Näherung)'""")
rep("""    if eintrag['art_genauer'] is None: eintrag.pop('art_genauer')""","""    if not eintrag['aktiv_seit']:
        eintrag['aktiv_spaetestens'] = (erster['jahr'] if erster else erster_archiv['jahr'])
    if h:
        eintrag['_hand'] = h.get('_beleg') or 'von Hand ergänzt'
        if h.get('_aus_wissen'): eintrag['sicherheit'] = 'aus_wissen'
    for k_ in list(eintrag['_luecken']):
        if eintrag.get(k_): eintrag['_luecken'].remove(k_)
    if eintrag['art_genauer'] is None: eintrag.pop('art_genauer')""")
rep("""'Wum': 'Zeichentrickfigur (Stimme: Loriot)'""","""'Wum': 'Zeichentrickfigur von Loriot'""")
open(p,'w').write(s)
