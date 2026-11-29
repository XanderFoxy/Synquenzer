p='s4_baue.py'; s=open(p).read()
s=s.replace("""    aktiv_seit, aq = (kand[0] if kand else (None, None))""","""    aktiv_seit, aq = (kand[0] if kand else (None, None))
    if not aktiv_seit:
        js = [s_['jahr'] for s_ in f.get('de_singles', []) if s_.get('jahr')] + [c['jahr'] for c in f.get('de_charts', []) if c.get('jahr')]
        js = [j for j in js if 1900 < j < 2030]
        if js: aktiv_seit, aq = min(js), 'Näherung: früheste in der de-Diskografie genannte Veröffentlichung'""")
open(p,'w').write(s)
