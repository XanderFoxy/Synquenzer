p='s4_baue.py'; s=open(p).read()
s=s.replace("""    ad = sorted(archiv_de(x), key=lambda t: t[0])
    if ad and (not erster or ad[0][0] < erster['jahr']):
        j, t, p, l = ad[0]
        erster = {'titel': t, 'jahr': j, 'hoechster_platz': p, 'beleg': 'Hit-Archiv (Chartjahr; frühere Platzierungen nicht ausgeschlossen)'}""","""    ad = archiv_de(x)
    for e in f.get('en_lied_de', []):
        if not any(gleich(e['titel'], t[1]) for t in ad):
            ad.append((e['jahr'], e['titel'], e['platz'], dict(lied_zu(x, e['titel']) or {}, _en_url=e.get('url'))))
    ad = sorted(ad, key=lambda t: t[0])
    if ad and (not erster or ad[0][0] < erster['jahr']):
        j, t, p, l = ad[0]
        erster = {'titel': t, 'jahr': j, 'hoechster_platz': p,
                  'beleg': ('en-Wiki-Liedartikel (Chart-Tabelle, Höchstplatz Deutschland)' if l.get('_en_url') else 'Hit-Archiv') + ' – frühere deutsche Chart-Einträge nicht ausgeschlossen'}
        if l.get('_en_url'): erster['quelle'] = l['_en_url']""")
s=s.replace("""        '_herkunft_quelle': hq, '_aktiv_quelle': aq, '_luecken': luecken,""","""        '_herkunft_quelle': hq, '_aktiv_quelle': aq, '_stil_quelle': stil_q or ('de-Infobox' if db.get('genre') else ('en-Infobox' if stil else None)), '_luecken': luecken,""")
open(p,'w').write(s)
