p='s4_baue.py'; s=open(p).read()
a="""    # Durchbruch-Lied: erster Top-10-Hit DE"""
assert a in s
s=s.replace(a,"""    if erster and aktiv_seit and aktiv_seit > erster['jahr']:
        aq = f"Näherung: erstes deutsches Chartjahr (Quelle nannte {aktiv_seit})"; aktiv_seit = erster['jahr']
    if not aktiv_seit and x['lieder']:
        pass
"""+a)
open(p,'w').write(s)
