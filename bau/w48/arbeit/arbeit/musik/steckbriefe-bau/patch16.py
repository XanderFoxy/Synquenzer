p='s4_baue.py'; s=open(p).read()
a="""    if not eintrag['aktiv_seit']:"""
assert a in s
s=s.replace(a,"""    if h.get('hinweis'): eintrag['hinweis'] = h['hinweis']
    if h.get('erster_hit_de'): eintrag['video'] = video_fuer(x, h['erster_hit_de']['titel'])
"""+a)
open(p,'w').write(s)
