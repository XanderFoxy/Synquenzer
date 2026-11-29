import json,re,sys,os,urllib.parse
sys.path.insert(0,'.'); import wtparse as W
# baue_json.py -> stufe1.json
roh=json.load(open('roh.json'))
def lade(f):
    D=json.load(open(f)) if os.path.exists(f) else {}
    for k,v in list(D.items()):
        if v and v.get('titel') and v['titel'] not in D: D[v['titel']]=v
    return D
ALB=lade('alben_en.json'); ALBDE=lade('alben_de.json')
NOT=json.load(open('notizen/hintergrund.json'))
MAN=json.load(open('manuell.json')) if os.path.exists('manuell.json') else {}
MON={'january':1,'february':2,'march':3,'april':4,'may':5,'june':6,'july':7,'august':8,'september':9,'october':10,'november':11,'december':12,
     'januar':1,'jänner':1,'februar':2,'märz':3,'mai':5,'juni':6,'juli':7,'oktober':10,'dezember':12}
def pdate(s):
    if not s: return None
    s=s.replace('\xa0',' ')
    cands=[]
    m=re.search(r'\b(19[4-9]\d|20[0-2]\d)-(\d{1,2})(?:-(\d{1,2}))?\b',s)
    if m: cands.append((m.start(),(int(m.group(1)),int(m.group(2)),int(m.group(3)) if m.group(3) else None)))
    for m in re.finditer(r'(?:(\d{1,2})\.?\s+)?([A-Za-zäÄ]+)\.?\s+(\d{1,2},\s*)?(19[4-9]\d|20[0-2]\d)',s):
        mo=MON.get(m.group(2).lower())
        if mo:
            d=m.group(1) or (m.group(3) and m.group(3).strip(', '))
            cands.append((m.start(),(int(m.group(4)),mo,int(d) if d else None)))
    m=re.search(r'\b(19[4-9]\d|20[0-2]\d)\b',s)
    if m: cands.append((m.start()+0.5,(int(m.group(1)),None,None)))
    if not cands: return None
    cands.sort(key=lambda x:x[0]); return cands[0][1]
def dkey(t): return (t[0], t[1] or 13, t[2] or 32) if t else (9999,13,32)
def iso(t):
    if not t: return None
    return f"{t[0]}" + (f"-{t[1]:02d}" if t[1] else '') + (f"-{t[2]:02d}" if t[1] and t[2] else '')
def first_label(s):
    s=W.plain(s or '')
    if not s: return None
    parts=[p.strip() for p in re.split(r'\s*/\s*|\||,',s) if p.strip()]
    return parts[0] if parts else None
def album_info(link):
    p=ALB.get(link) if link else None
    if not p or p.get('fehlt') or not p.get('wikitext'): return None
    for s,b in W.find_templates(p['wikitext'],'Infobox album'):
        n,named,pos=W.split_params(b)
        return {'titel':W.plain(named.get('name','')) or p['titel'],'typ':W.plain(named.get('type','')).lower(),'datum':pdate(W.plain(named.get('released',''))),'label':first_label(named.get('label','')),'url':p['url'],'artist':W.plain(named.get('artist',''))}
    return None
def album_info_de(link):
    p=ALBDE.get(link) if link else None
    if not p or p.get('fehlt') or not p.get('wikitext'): return None
    for s,b in W.find_templates(p['wikitext'],'Infobox Musikalbum|Infobox Album'):
        n,named,pos=W.split_params(b)
        typ=W.plain(named.get('typ','') or named.get('art','')).lower()
        return {'titel':W.plain(named.get('titel','')) or re.sub(r'\s*\(.*?\)$','',p['titel']),'typ':typ,'datum':pdate(W.plain(named.get('veröffentlichung','') or named.get('erschienen',''))),'label':first_label(named.get('label','')),'url':p['url'],'artist':W.plain(named.get('künstler','') or named.get('interpret',''))}
    return None
def am(term): return 'https://music.apple.com/de/search?term='+urllib.parse.quote(term)
def yt(term): return 'https://www.youtube.com/results?search_query='+urllib.parse.quote(term)
def haupt(a): return re.split(r'\s+(?:feat\.|featuring|ft\.|vs\.|with|x|&|und|presents)\s+|,\s+',a)[0]
LISTE='https://de.wikipedia.org/wiki/Liste_der_Nummer-eins-Hits_in_Deutschland_({})'
KOMP=('compilation','greatest','remix','box','best of','best-of','kompilation','sampler')
out=[]; log=[]
for nr,v in sorted(roh.items(), key=lambda x:int(x[0])):
    b=v['basis']; de=v['de']; en=v['en']; M=MAN.get(nr,{})
    deb=de.get('box') if de else None; enb=en.get('box') if en else None
    y=int(b['nr1_ab'][:4]) if b.get('nr1_ab') else b['jahrescharts'][0]['jahr']
    # ---- Chart
    platz=None; wochen=None
    if de:
        lines=[c for c in de['charts'] if len(c['nums'])>=2]
        toks=[x for x in W.norm(haupt(b['interpret'])).split() if len(x)>2]
        sm=[c for c in lines if toks and any(x in W.norm(c.get('sec','')) for x in toks)]
        if sm: lines=sm+[c for c in lines if c not in sm]
        pick=None
        for c in lines:
            jy=W.year(c['jahr'] or '')
            if jy and abs(jy-y)<=1: pick=c; break
        if not pick and sm and not W.year(sm[0]['jahr'] or ''): pick=sm[0]
        if not pick and deb and lines and not any(W.year(c['jahr'] or '') for c in lines): pick=lines[0]
        if pick: platz,wochen=pick['nums'][0],pick['nums'][1]
    if b.get('nr1_ab'):
        if platz not in (None,1): log.append(f'{nr} Platzkonflikt {platz}'); wochen=None
        platz=1
    elif platz and platz>10:
        log.append(f'{nr} Platz {platz} verworfen'); platz,wochen=None,None
    pq=None
    if platz is None and en and en.get('de_peak_en'):
        pe=en['de_peak_en'][0]
        if pe<=10: platz=pe; pq='en.wikipedia (Charttabelle)'; log.append(f'{nr} Platz aus en {pe}')
    chart={'land':'DE','platz':platz,'wochen':wochen,'liste':'GfK Entertainment / Media Control (offizielle deutsche Single-Charts)'}
    if pq: chart['platz_quelle']=pq
    if b.get('nr1_ab'): chart.update({'wochen_platz_1':b['wochen_nr1'],'erstmals_platz_1':b['nr1_ab']})
    chart['jahrescharts']=[{'jahr':j['jahr'],'platz':j['platz']} for j in b.get('jahrescharts',[])]
    chart['wochen_bedeutung']='wochen = Wochen in den Top 100 insgesamt (laut Wikipedia-Liedartikel oder Diskografie, siehe wochen_quelle); wochen_platz_1 = Wochen auf Platz 1'
    if M.get('chart'): chart.update(M['chart'])
    # ---- Veröffentlichung
    single_d=None; label=None; album=None; alb_link=None; alb_link_de=None
    if enb:
        single_d=pdate(enb.get('released')); label=first_label(enb.get('label')); album=enb.get('album') or None; alb_link=enb.get('album_link')
    de_album_d=None
    if deb:
        vv=deb.get('veröffentlichung','')
        ms=re.search(r'([^/]*)\(Single\)',vv); ma=re.search(r'([^/]*)\(Album\)',vv)
        ds=pdate(ms.group(1)) if ms else (pdate(vv) if not ma else None)
        if not single_d: single_d=ds
        elif ds and ds[0]==single_d[0] and single_d[1] is None and ds[1]: single_d=ds
        if not album and deb.get('album'): album=deb['album']
        if not label and deb.get('label'): label=first_label(deb['label'])
        alb_link_de=deb.get('album_link')
        de_album_d=pdate(ma.group(1)) if ma else None
    ai=album_info(alb_link) if alb_link else None
    if not ai and alb_link_de: ai=album_info_de(alb_link_de)
    album_roh=album
    album_d=de_album_d or (ai['datum'] if ai else None)
    name_ok=True
    if ai and album and not de_album_d:
        na=W.norm(album.replace('&nbsp;',' ')); nt=W.norm(ai['titel'].replace('&nbsp;',' '))
        rem=na[len(nt):].strip() if na.startswith(nt) else None
        if rem and re.match(r'^(\d+\b|ii\b|iii\b|deluxe|the encore|encore|edition|\d{4} edition|super deluxe|platinum|reloaded|repackage|special|over you)',rem): name_ok=False
        if rem is None and nt.startswith(na)==False and not re.search(r'[a-z]',na): name_ok=True
        if not name_ok: log.append(f"{nr} Neuauflage statt Originalalbum: {album} / {ai['titel']}")
    if album and album.strip() in ('–','-','—'): album=None
    if album: album=re.split(r'\s+•\s+',re.sub(r'\s*/.*$','',album))[0].strip() if (not ai or not name_ok) else ai['titel']
    if not name_ok: album_d=None; ai=None
    typ=(ai or {}).get('typ','') or ''
    kompil=any(x in typ for x in KOMP)
    sound='soundtrack' in typ
    if album and album_d and single_d and dkey(album_d)<dkey(single_d) and not kompil and (single_d[1] or album_d[0]<single_d[0]):
        erst={'art':'Album','titel':album,'jahr':album_d[0],'label':(ai or {}).get('label') or label,'datum':iso(album_d)}
    elif single_d:
        erst={'art':'Single','titel':re.sub(r'\s*\((?:[^)]*(?:Remix|Mix|Edit)[^)]*)\)','',b['titel']).strip(),'jahr':single_d[0],'label':label,'datum':iso(single_d)}
    else: erst=None
    oa={'titel':album,'jahr':album_d[0] if album_d else None} if album else None
    if oa and ai and typ: oa['typ']=typ
    if 'erstveroeffentlichung' in M: erst=M['erstveroeffentlichung']
    if 'original_album' in M: oa=M['original_album']
    if oa and oa.get('typ') and any(x in oa['typ'] for x in KOMP): kompil=True
    elif oa: kompil=bool(M.get('album_ist_compilation',False)) or kompil
    if M.get('compilation_ist_original'): kompil=False
    # ---- Kaufen
    ia=M.get('interpret_kauf') or haupt(b['interpret'])
    tt=M.get('suchtitel') or re.sub(r'\s*\((?:[^)]*(?:Remix|Mix|Version|Edit)[^)]*)\)','',b['titel']).strip()
    kaufen=[]
    if erst and erst['art']=='Single':
        kaufen.append({'shop':'iTunes/Apple Music','art':'original','link':am(f'{ia} {tt}'),'hinweis':M.get('hinweis_single') or f"Original-Single ({erst.get('jahr') or '?'}{(', '+erst['label']) if erst.get('label') else ''}). Suchlink – im Shop die Single des Hit-Interpreten aus dem Erscheinungsjahr wählen, keine Sampler."})
    if oa and oa.get('titel'):
        art='compilation' if kompil else ('original' if erst and erst['art'] in ('Album','EP') else 'naechstes_original')
        jt=f" ({oa['jahr']})" if oa.get('jahr') else ''
        if kompil: hint=f"„{oa['titel']}“{jt} ist eine Zusammenstellung – nur nehmen, wenn Single und Studioalbum fehlen."
        elif sound: hint=f"Soundtrack „{oa['titel']}“{jt} – originale Quelle zum Film."
        elif erst and erst['art'] in ('Album','EP') and 'ep' in typ.split(): hint=f"Ursprüngliche EP „{oa['titel']}“{jt} – hier erschien das Lied zuerst."
        elif erst and erst['art'] in ('Album','EP'): hint=f"Ursprüngliche{'s Album' if erst['art']=='Album' else ' EP'} „{oa['titel']}“{jt} – hier erschien das Lied zuerst."
        elif typ.strip()=='ep' or typ.startswith('ep'): hint=f"EP „{oa['titel']}“{jt}: nächster Original-Weg, falls die Single digital fehlt."
        else: hint=f"Ursprüngliches Album „{oa['titel']}“{jt}: nächster Original-Weg, falls die Single digital fehlt."
        kaufen.append({'shop':'iTunes/Apple Music','art':art,'link':am(f"{ia} {oa['titel']}"),'hinweis':M.get('hinweis_album') or hint})
    if erst and erst['art'] in ('Album','EP') and M.get('single_spaeter'):
        sp=M['single_spaeter']; kaufen.append({'shop':'iTunes/Apple Music','art':'naechstes_original','link':am(f'{ia} {tt}'),'hinweis':f"Single-Fassung ({sp['jahr']}) – erschien erst nach {'der EP' if erst['art']=='EP' else 'dem Album'}."})
    elif erst and erst['art']=='Album' and single_d and not M.get('erstveroeffentlichung'):
        kaufen.append({'shop':'iTunes/Apple Music','art':'naechstes_original','link':am(f'{ia} {tt}'),'hinweis':f"Single-Fassung ({single_d[0]}{(', '+label) if label else ''}) – erschien nach dem Album."})
    rm=re.search(r'\(([^)]*(?:Remix|Mix|Re-Edit|Edit|Rework)[^)]*)\)',b['titel'])
    if rm and not (erst and rm.group(1) in (erst.get('titel') or '')):
        kaufen.insert(0,{'shop':'iTunes/Apple Music','art':'original','link':am(f"{ia} {tt} {rm.group(1)}"),'hinweis':f"Hit-Fassung: „{b['titel']}“ – im Shop gezielt diese Fassung wählen; die Urfassung" + (f" ({erst['jahr']})" if erst and erst.get('jahr') else '') + " klingt anders."})
        for k in kaufen[1:]:
            if k['art']=='original' and 'Original-Single' in k['hinweis']: k['hinweis']=k['hinweis'].replace('Original-Single','Urfassung als Single',1)
    elif rm and erst:
        kaufen[0]['hinweis']=f"Hit-Fassung: „{b['titel']}“ ({erst.get('jahr')}) – im Shop gezielt diese Fassung wählen."
        if not M.get('suchtitel'): kaufen[0]['link']=am(f"{ia} {tt} {rm.group(1)}")
    extra=[dict({'shop':'iTunes/Apple Music'},**z) for z in M.get('kaufen_extra',[])]
    if not kaufen or all(k['art']=='compilation' for k in kaufen):
        kaufen.append({'shop':'iTunes/Apple Music','art':'naechstes_original','link':am(f'{ia} {tt}'),'hinweis':'Suchlink zum Lied beim Hit-Interpreten: Single oder Studioalbum des Interpreten selbst nehmen – Fremd-Sampler nur als letzter Ausweg.'})
    kaufen+=extra
    order={'original':0,'naechstes_original':1,'compilation':2}
    kaufen.sort(key=lambda k:(order[k['art']], 0 if k['hinweis'].startswith('Hit-Fassung') else 1))
    # ---- Video
    ids=(en or {}).get('youtube') or []
    video={'offiziell_url':('https://www.youtube.com/watch?v='+ids[0]) if ids else None,'suchlink':yt(f"{ia} {tt} official video"),
           'hinweis':'Musikvideo laut englischem Wikipedia-Artikel (Infobox „External music video“); der Link wurde nicht abgerufen – ob der Kanal offiziell ist, im Zweifel prüfen.' if ids else 'Kein geprüfter Video-Link – Suchlink; am besten den Kanal des Interpreten bzw. seines Labels wählen.'}
    if rm:
        video['suchlink']=yt(f"{ia} {tt} {rm.group(1)}")
        if ids: video['hinweis']+=' Bei Remix-Hits kann das verlinkte Video zur Urfassung gehören.'
    if M.get('video'): video.update(M['video'])
    # ---- Quellen
    q=[]
    if b.get('nr1_ab'):
        for a,_ in b['laeufe']: q.append(LISTE.format(int(a[:4])))
    for j in b.get('jahrescharts',[]): q.append(LISTE.format(j['jahr']))
    if de and (deb or platz): q.append(de['url'])
    if en and enb: q.append(en['url'])
    if ai: q.append(ai['url'])
    q+=M.get('quellen',[])
    q=list(dict.fromkeys([x for x in q if x]))
    sicher='geprüft' if (enb or deb) and erst and not M.get('aus_wissen') else 'aus_wissen'
    if M.get('geprueft'): sicher='geprüft'
    hg=M.get('hintergrund') or NOT.get(nr) or ''
    if not hg: log.append(f'{nr} ohne hintergrund')
    item={'id':f"h{y}-{int(nr):03d}",'titel':M.get('titel',b['titel']),'interpret':M.get('interpret',b['interpret']),'jahr':y,
          'kategorie':'nr1' if b.get('nr1_ab') else 'jahres_top10',
          'chart':chart,'erstveroeffentlichung':erst,'original_album':oa,'kaufen':kaufen,'video':video,'hintergrund':hg,'quellen':q,'sicherheit':sicher}
    if M.get('beleg'): item['beleg']=M['beleg']
    for k in ('vorlage','hinweis'):
        if M.get(k): item[k]=M[k]
    out.append(item)
jahre={}
for o in out:
    a=o['original_album']
    if a and a.get('jahr'): jahre[(W.norm(o['interpret'])[:6],W.norm(a['titel']))]=a['jahr']
for o in out:
    a=o['original_album']
    if a and not a.get('jahr'):
        j=jahre.get((W.norm(o['interpret'])[:6],W.norm(a['titel'])))
        if j:
            a['jahr']=j; log.append(f"{o['id']} Albumjahr ergänzt {j}")
            for k in o['kaufen']: k['hinweis']=k['hinweis'].replace(f"„{a['titel']}“",f"„{a['titel']}“ ({j})",1) if f"„{a['titel']}“ (" not in k['hinweis'] else k['hinweis']
json.dump(out,open('stufe1.json','w'),ensure_ascii=False,indent=1)
print(len(out),'geprüft',sum(1 for o in out if o['sicherheit']=='geprüft'))
open('baue.log','w').write('\n'.join(log)); print(len(log),'Logzeilen')
