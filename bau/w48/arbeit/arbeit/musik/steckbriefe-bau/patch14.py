p='s3_fakten.py'; s=open(p).read()
def rep(a,b):
    global s
    assert a in s, a[:60]; s=s.replace(a,b)
rep("""    vs = av(w[:60000], [re.escape(x) for x in namen])""","""    w = re.sub(r'(?s)<!--.*?-->', '', w[:80000])
    vs = av(w, [re.escape(x) for x in namen])""")
rep("""def de_band(w):
    v = finde_vorlage(w,""","""def de_band(w):
    w = re.sub(r'(?s)<!--.*?-->', '', w)
    v = finde_vorlage(w,""")
rep("""def personendaten(w):
    v = finde_vorlage(w,""","""def personendaten(w):
    w = re.sub(r'(?s)<!--.*?-->', '', w)
    v = finde_vorlage(w,""")
open(p,'w').write(s)
