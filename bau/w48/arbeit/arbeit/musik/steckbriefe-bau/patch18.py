p='s4_baue.py'; s=open(p).read()
def rep(a,b):
    global s
    assert a in s, a[:70]; s=s.replace(a,b)
rep("""                m_ = re.search(re.escape(f'„{tt}“') + r' \\((\\d{4})\\)', durch)""","""                m_ = re.search(re.escape(f'„{tt}“') + r' \\(([^()]*)\\)', durch)""")
rep("""    if pool: top10 = sorted(pool, key=lambda t: t[0])[0]""","""    if erster: pool = [t_ for t_ in pool if not (gleich(t_[1], erster['titel']) and t_[0] - erster['jahr'] > 5)]
    if pool:
        top10 = sorted(pool, key=lambda t: t[0])[0]
        top10 = (top10[0], kurz_titel(top10[1]), top10[2], top10[3])""")
# kurz_titel muss vor top10 definiert sein -> Definition nach oben ziehen
a=s.index("    def kurz_titel(t_):"); b=s.index("    if erster: erster['titel'] = kurz_titel(erster['titel'])")
kt=s[a:b]; s=s[:a]+s[b:]
s=s.replace("    # Charteinträge DE (de-Wiki)\n", kt+"    # Charteinträge DE (de-Wiki)\n",1)
rep("""        if ' / ' in t_:
            l_ = lied_zu(x, t_.split(' / ')[0])
            if l_: return l_['titel']
        return t_""","""        if ' / ' in t_:
            l_ = lied_zu(x, t_.split(' / ')[0])
            if l_: return l_['titel']
            t_ = re.sub(r'\\s*/\\s*/\\s*', ' / ', t_)
            t_ = re.sub(r'\\s*/\\s*[^/]*\\((?:[Ee]nglische|[Ee]nglischsprachige|[Dd]eutsche|[Ff]ranzösische|[Ii]talienische) (?:Version|Fassung)\\)', '', t_).strip(' /')
        return t_""")
open(p,'w').write(s)
