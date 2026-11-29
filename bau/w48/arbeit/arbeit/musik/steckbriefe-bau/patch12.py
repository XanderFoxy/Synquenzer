p='s4_baue.py'; s=open(p).read()
def rep(a,b):
    global s
    assert a in s, a[:70]
    s=s.replace(a,b)
rep("""    if re.search(r'\\b(Band|Gruppe|Duo|Trio|Formation|Gesangsgruppe|Orchester)\\b', lead): return 'Band', None""",
    """    if re.search(r'(Band|[Gg]ruppe|[Dd]uo|Trio|Formation|Orchester|Quartett|Quintett|Ensemble|Chor)\\b', lead): return 'Band', None""")
rep("""def land_de(s):
    if not s: return s""","""def land_de(s):
    if not s: return s
    if ' / ' in s: return ' / '.join(land_de(t) for t in s.split(' / '))""")
rep("""        if js: aktiv_seit, aq = min(js), 'Näherung: früheste in der de-Diskografie genannte Veröffentlichung'""","""        if js: aktiv_seit, aq = min(js), 'Näherung: früheste in der de-Diskografie genannte Veröffentlichung'
    else:
        js = [s_['jahr'] for s_ in f.get('de_singles', []) if s_.get('jahr')] + [c['jahr'] for c in f.get('de_charts', []) if c.get('jahr')]
        js = [j for j in js if 1900 < j < 2030]
        if js and min(js) < aktiv_seit:
            aq = f'früheste belegte Veröffentlichung laut de-Diskografie (Infobox: {aktiv_seit})'; aktiv_seit = min(js)""")
open(p,'w').write(s)
