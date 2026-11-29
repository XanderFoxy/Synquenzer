p='s3_fakten.py'; s=open(p).read()
a=s.index('def en_artist(w):'); b=s.index('def kurzbeschr(w):')
new='''def en_artist(w):
    from auswerten_hilfe import alle_vorlagen as av
    out = {}
    namen = ['Infobox person', 'Infobox musical artist', 'Infobox Musical artist', 'Infobox band', 'Infobox musician', 'Infobox Musical Artist', 'Infobox comedian', 'Infobox actor']
    vs = av(w[:60000], [re.escape(x) for x in namen])
    for v in vs:
        f = felder(v)
        for k, val in f.items():
            k2 = k.replace(' ', '_')
            if k2 == 'yearsactive': k2 = 'years_active'
            c = klar(val)
            if c and not out.get(k2): out[k2] = c
        if '_vorlage' not in out: out['_vorlage'] = re.match(r'\\{\\{\\s*([^|\\n]+)', v).group(1).strip()
    return out

'''
s=s[:a]+new+s[b:]; open(p,'w').write(s)

p='s4_baue.py'; s=open(p).read()
s=s.replace("""    ch = [c for c in ch if c['cj']]""","""    ch = [c for c in ch if c['cj']]
    SPAET = re.compile(r'(?i)chartrück|wiedereinstieg|wiederveröffentlich|neuauflage|erneut|erreichte erst|erst (19|20)\\d\\d|ab den (19|20)\\d0ern|\\b20\\d\\d\\b')
    WEIH = re.compile(r'(?i)christmas|weihnacht|xmas|santa|jingle|stille nacht|white christmas')
    for c in ch: c['unsicher'] = bool((SPAET.search(c.get('anmerkung') or '') and not c.get('jahr_de')) or (WEIH.search(c['titel']) and not c.get('jahr_de')))
    if any(not c['unsicher'] for c in ch): ch = [c for c in ch if not c['unsicher']]""")
s=s.replace("""    def genauer(de_wert, en_wert):
        # de bevorzugt; en nur, wenn es Stadt + Land nennt und de nur einen kurzen Ort ohne Komma
        if de_wert and en_wert and ',' not in de_wert and ',' in en_wert and len(de_wert.split()) <= 3:
            return land_de(en_wert), 'en'""","""    def genauer(de_wert, en_wert):
        # de bevorzugt; en nur, wenn es denselben Ort mit Region/Land nennt und de nur den Ort ohne Komma
        if de_wert and en_wert and ',' not in de_wert and ',' in en_wert:
            e0 = n(en_wert.split(',')[0]); d0 = n(de_wert)
            if e0 and (e0 == d0 or e0 in d0 or d0 in e0): return land_de(en_wert), 'en'""")
s=s.replace("""        'Cuba': 'Kuba',""","""        'British occupation zone in Germany': 'Deutschland (britische Besatzungszone)', 'American occupation zone in Germany': 'Deutschland (amerikanische Besatzungszone)',
        'Kingdom of Serbs, Croats and Slovenes': 'Jugoslawien', 'Kingdom of the Netherlands': 'Niederlande', 'Dutch East Indies': 'Niederländisch-Indien',
        'Austria-Hungary': 'Österreich-Ungarn', 'German Empire': 'Deutsches Reich', 'Soviet Union': 'Sowjetunion', 'Russia': 'Russland',
        'California': 'Kalifornien', 'U.S.A.': 'USA', 'United States of America': 'USA', 'Great Britain': 'Großbritannien',
        'Cuba': 'Kuba',""")
# Länder-Nachbearbeitung
s=s.replace("""def jahr(s):""","""def land_schoen(h):
    if not h: return h
    h = h.replace('Vereinigte Staaten von Amerika', 'USA').replace('Vereinigte Staaten', 'USA')
    h = re.sub(r'\\b(England|Schottland|Wales|Nordirland), (Vereinigtes Königreich|Großbritannien|UK)\\b', r'\\1', h)
    h = h.replace('Vereinigtes Königreich', 'Großbritannien')
    return h

def jahr(s):""")
s=s.replace("""    if herkunft: herkunft = re.sub(r'\\s*\\(heute[^)]*\\)', lambda m: m.group(0), herkunft).strip(' ,')""","""    if herkunft: herkunft = land_schoen(herkunft).strip(' ,')""")
open(p,'w').write(s)
