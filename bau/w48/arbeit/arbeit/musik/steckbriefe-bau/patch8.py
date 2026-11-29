p='s2_titel.py'; s=open(p).read()
s=s.replace("""    treffer = any(len(n(l['titel'])) > 3 and n(l['titel'])[:18] in wn for l in x['lieder'])
    if treffer: return r['titel']""","""    kopf = n(w[:4000])
    namen = [x['name']] + x.get('auch_als', [])
    if not any(n(nm) and (n(nm) in kopf or n(nm) in n(r['titel'])) for nm in namen): return None
    treffer = any(len(n(l['titel'])) > 3 and n(l['titel'])[:18] in wn for l in x['lieder'])
    if treffer: return r['titel']""")
open(p,'w').write(s)
