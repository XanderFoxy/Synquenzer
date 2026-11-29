p='s4_baue.py'; s=open(p).read()
def rep(a,b):
    global s
    assert a in s, a[:60]
    s=s.replace(a,b)
rep("""        if m and not p: p = int(m.group(1))
        if p: out.append((l['jahr'], l['titel'], p, l))""","""        if m and not p: p = int(m.group(1))
        jp = c.get('jahresplatz') if c.get('land') == 'DE' else None
        for w in l.get('weitere_charts') or []:
            if w.get('land') == 'DE' and w.get('jahresplatz'): jp = jp or w['jahresplatz']
        if p or jp: out.append((l['jahr'], l['titel'], p, l, jp))""")
rep("""            ad.append((e['jahr'], e['titel'], e['platz'], dict(lied_zu(x, e['titel']) or {}, _en_url=e.get('url'))))""","""            ad.append((e['jahr'], e['titel'], e['platz'], dict(lied_zu(x, e['titel']) or {}, _en_url=e.get('url')), None))""")
rep("""        j, t, p, l = ad[0]
        erster = {'titel': t, 'jahr': j, 'hoechster_platz': p,""","""        j, t, p, l, jp = ad[0]
        erster = {'titel': t, 'jahr': j, 'hoechster_platz': p,""")
rep("""        if (l.get('chart') or {}).get('erstmals_platz_1'): erster['datum_platz_1'] = l['chart']['erstmals_platz_1']""","""        if (l.get('chart') or {}).get('erstmals_platz_1'): erster['datum_platz_1'] = l['chart']['erstmals_platz_1']
        if jp: erster['jahreshitparade_platz'] = jp
        if p is None: erster['hinweis'] = 'Höchstplatz nicht belegt – belegt ist der Platz in der Jahreshitparade.'
    elif ad and erster:
        for t_ in ad:
            if t_[4] and gleich(t_[1], erster['titel']): erster['jahreshitparade_platz'] = t_[4]""")
rep("""    pool = [(c['cj'], c['titel'], c['pos_de']) for c in ch_sorted if c['pos_de'] <= 10] + [(t[0], t[1], t[2]) for t in ad if t[2] <= 10]
    if e1: pool.append((int(e1['woche_ab'][:4]), e1['titel'], 1))""","""    pool = [(c['cj'], c['titel'], c['pos_de'], None) for c in ch_sorted if c['pos_de'] <= 10] + [(t[0], t[1], t[2], t[4]) for t in ad if (t[2] and t[2] <= 10) or (not t[2] and t[4] and t[4] <= 10)]
    if e1: pool.append((int(e1['woche_ab'][:4]), e1['titel'], 1, None))""")
rep("""    if h.get('durchbruch'): durch = h['durchbruch']""","""    def pt(p_, jp_=None):
        return f"Platz {p_}" if p_ else (f"Platz {jp_} der Jahreshitparade" if jp_ else 'Platz nicht belegt')
    if erster: erster_pt = pt(erster.get('hoechster_platz'), erster.get('jahreshitparade_platz'))
    if h.get('durchbruch'): durch = h['durchbruch']""")
rep("""        durch = f"Mit „{erster['titel']}“ kam {erster['jahr']} der erste deutsche Chart-Hit, gleich in die Top 10 (Platz {erster['hoechster_platz']})" + (""","""        durch = (f"Mit „{erster['titel']}“ kam {erster['jahr']} der erste deutsche Chart-Hit, gleich in die Top 10 ({erster_pt})" if erster.get('hoechster_platz') else
                 f"Mit „{erster['titel']}“ kam {erster['jahr']} der erste große Erfolg in Deutschland ({erster_pt})") + (""")
rep("""        durch = f"Der erste deutsche Chart-Eintrag war {erster['jahr']} „{erster['titel']}“ (Platz {erster['hoechster_platz']}); den Sprung in die Top 10 brachte {top10[0]} „{top10[1]}“ (Platz {top10[2]}).\"""","""        durch = f"Der erste deutsche Chart-Eintrag war {erster['jahr']} „{erster['titel']}“ ({erster_pt}); den Sprung in die Top 10 brachte {top10[0]} „{top10[1]}“ ({pt(top10[2], top10[3])}).\"""")
rep("""        durch = f"In Deutschland kam {erster['jahr']} „{erster['titel']}“ in die Charts (Platz {erster['hoechster_platz']}); ein Top-10-Hit ist hier nicht belegt.\"""","""        durch = f"In Deutschland kam {erster['jahr']} „{erster['titel']}“ in die Charts ({erster_pt}); ein Top-10-Hit ist hier nicht belegt.\"""")
open(p,'w').write(s)
