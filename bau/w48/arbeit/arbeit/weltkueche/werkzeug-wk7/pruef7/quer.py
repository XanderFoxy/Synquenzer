import json, glob, re
probleme=[]
for f in sorted(glob.glob('daten/app/l-*.json')):
    L=json.load(open(f))
    namen={}
    for gid,g in L['g'].items():
        if g.get('weltberuehmt') and not g.get('weltberuehmt_grund'): probleme.append((gid,'welt ohne Grund'))
        if not (1<=g.get('portionen',0)<=40): probleme.append((gid,'portionen',g.get('portionen')))
        if not (5<=g.get('zeit_min',0)<=4320): probleme.append((gid,'zeit',g.get('zeit_min')))
        for z in g.get('zutaten',[]):
            m=z.get('menge')
            if not isinstance(m,(int,float)) or m<=0: probleme.append((gid,'menge',z))
            e=z.get('einheit')
            if e=='g' and m>5000 or e=='ml' and m>8000 or e=='kg' and m>8 or e=='l' and m>10: probleme.append((gid,'viel',z))
            if e in('EL','TL') and m>20: probleme.append((gid,'viele Löffel',z))
        txt=' '.join(str(g.get(k,'')) for k in ('kurz','herkunft','urrezept','heute'))
        for pat in (r'jetzt ergänzt',r'die App',r'\bTODO\b',r'vorhanden\b',r'\?\?',r'Recherche',r'Agent',r'siehe oben'):
            if re.search(pat,txt): probleme.append((gid,'notiz',pat))
        n=g['name'].lower()
        if n in namen: probleme.append((gid,'doppelter Name',namen[n]))
        namen[n]=gid
    w=L['land'].get('warum','')
    for pat in (r'jetzt ergänzt',r'Die App',r'die App',r'TODO',r'Agent'):
        if re.search(pat,w): probleme.append((f,'warum-notiz',pat, w[max(0,re.search(pat,w).start()-80):re.search(pat,w).end()+80]))
for p in probleme: print(p)
print(len(probleme),'Auffälligkeiten')
