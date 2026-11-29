import json,re,sys,os,urllib.parse
sys.path.insert(0,'.'); import wtparse as W
roh=json.load(open('roh.json')); ALB=json.load(open('alben_en.json'))
for _k,_v in list(ALB.items()):
    if _v.get('titel') and _v['titel'] not in ALB: ALB[_v['titel']]=_v
NOT={**json.load(open('notizen/notizen_a.json')),**json.load(open('notizen/notizen_b.json')),**(json.load(open('notizen/notizen_erg.json')) if os.path.exists('notizen/notizen_erg.json') else {})}
MAN=json.load(open('manuell.json')) if os.path.exists('manuell.json') else {}
MON={'january':1,'february':2,'march':3,'april':4,'may':5,'june':6,'july':7,'august':8,'september':9,'october':10,'november':11,'december':12,
     'januar':1,'februar':2,'märz':3,'mai':5,'juni':6,'juli':7,'oktober':10,'dezember':12}
def pdate(s):
    """erstes Datum im Text -> (j,m,t) oder None"""
    if not s: return None
    s=s.replace(' ',' ')
    m=re.search(r'\b(19[4-9]\d|20[0-2]\d)-(\d{1,2})(?:-(\d{1,2}))?\b',s)
    cands=[]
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
def am(term): return 'https://music.apple.com/de/search?term='+urllib.parse.quote(term)
def yt(term): return 'https://www.youtube.com/results?search_query='+urllib.parse.quote(term)
def haupt(a): return re.split(r'\s+(?:feat\.|featuring|vs\.|with|&|und)\s+',a)[0]
LISTE='https://de.wikipedia.org/wiki/Liste_der_Nummer-eins-Hits_in_Deutschland_({})'
JAHR='https://www.offiziellecharts.de/charts/single-jahr/for-date-{}'
out=[]; log=[]
for nr,v in sorted(roh.items(), key=lambda x:int(x[0])):
    b=v['basis']; de=v['de']; en=v['en']; M=MAN.get(nr,{})
    deb=de.get('box') if de else None; enb=en.get('box') if en else None
    y=int(b['nr1_ab'][:4]) if b.get('nr1_ab') else (b['jahrescharts'][0]['jahr'] if b.get('jahrescharts') else b.get('jahr'))
    gruppe=b.get('gruppe','de')
    # ---- Chart
    chart={'land':b.get('land','DE') if gruppe=='uk_us' else 'DE'}
    platz=None; wochen=None
    if de:
        lines=[c for c in de['charts'] if len(c['nums'])>=2]
        pick=None
        for c in lines:
            jy=W.year(c['jahr'] or '')
            if jy and abs(jy-y)<=1: pick=c; break
        if not pick and deb and lines and not any(W.year(c['jahr'] or '') for c in lines): pick=lines[0]
        if pick: platz,wochen=pick['nums'][0],pick['nums'][1]
    if b.get('nr1_ab'):
        if platz not in (None,1): log.append(f'{nr} Platzkonflikt {platz}'); platz,wochen=1,None
        platz=1
    elif gruppe=='de' and platz and platz>20:
        log.append(f'{nr} Platz {platz} verworfen'); platz,wochen=None,None
    if platz is None and en and en.get('de_peak_en'):
        pe=en['de_peak_en'][0]
        if gruppe!='de' or pe<=20: platz=pe; log.append(f'{nr} Platz aus en {pe}')
    if gruppe=='uk_us':
        chart={'land':b['land'],'platz':1,'wochen':None,'de_platz':platz,'de_wochen':wochen}
    else:
        chart.update({'platz':platz,'wochen':wochen})
        if b.get('nr1_ab'): chart.update({'wochen_platz1':b['wochen_nr1'],'nr1_ab':b['nr1_ab']})
        jc={}
        if de:
            for c in de['charts']:
                if len(c['nums'])==1:
                    mm=re.findall(r'Jahr = (\d{4})',c['ctx'])
                    if c['jahr'] and re.match(r'\d{4}',c['jahr']): jc.setdefault(int(c['jahr']),c['nums'][0])
                    elif mm: jc.setdefault(int(mm[-1]),c['nums'][0])
        js=[]
        for j in b.get('jahrescharts',[]):
            j=dict(j)
            if j['platz']<=10: j['beleg']='de.wikipedia Jahreshitparade'
            elif jc.get(j['jahr'])==j['platz']: j['beleg']='offiziellecharts.de (Websuche) + Liedartikel'
            elif j['jahr'] in jc: j['beleg']=f"Widerspruch: Websuche Platz {j['platz']}, Liedartikel Platz {jc[j['jahr']]}"; log.append(f"{nr} Jahrescharts-Widerspruch")
            else: j['beleg']='offiziellecharts.de (Websuche)'
            js.append(j)
        chart['jahrescharts']=js
    if M.get('chart'): chart.update(M['chart'])
    # ---- Veröffentlichung
    single_d=None; label=None; album=None; alb_link=None
    if enb:
        single_d=pdate(enb.get('released')); label=first_label(enb.get('label')); album=enb.get('album') or None; alb_link=enb.get('album_link')
    if deb:
        vv=deb.get('veröffentlichung','')
        ms=re.search(r'([^/]*)\(Single\)',vv); ma=re.search(r'([^/]*)\(Album\)',vv)
        ds=pdate(ms.group(1)) if ms else (pdate(vv) if not ma else None)
        if ds and (not single_d or dkey(ds)<dkey(single_d) and ds[0]==single_d[0]): single_d=single_d or ds
        if not single_d: single_d=ds
        if not album and deb.get('album'): album=deb['album']
        if not label and deb.get('label'): label=first_label(deb['label'])
        de_album_d=pdate(ma.group(1)) if ma else None
    else: de_album_d=None
    ai=album_info(alb_link) if alb_link else None
    album_d=(ai['datum'] if ai else None) or de_album_d
    if album and album.strip() in ('–','-','—'): album=None
    if album: album=re.sub(r'\s*/.*$','',album).strip() if not ai else ai['titel']
    typ=(ai or {}).get('typ','')
    kompil=any(x in typ for x in ('compilation','greatest','soundtrack compilation','remix','box')) 
    sound='soundtrack' in typ
    if album and album_d and single_d and dkey(album_d)<dkey(single_d) and not kompil:
        erst={'art':'Album','titel':album,'jahr':album_d[0],'datum':iso(album_d),'label':(ai or {}).get('label') or label}
    elif single_d:
        erst={'art':'Single','titel':re.sub(r'\s*\((?:[^)]*(?:Remix|Mix)[^)]*)\)','',b['titel']).strip(),'jahr':single_d[0],'datum':iso(single_d),'label':label}
    else:
        erst=None
    oa={'titel':album,'jahr':album_d[0] if album_d else None} if album else None
    if oa and ai: oa['typ']=typ or None
    # ---- Overrides
    if 'erstveroeffentlichung' in M: erst=M['erstveroeffentlichung']
    if 'original_album' in M: oa=M['original_album']
    if oa and oa.get('typ') and any(x in oa['typ'] for x in ('compilation','greatest','remix','box')): kompil=True
    elif oa: kompil=bool(M.get('album_ist_compilation',False)) or kompil
    if M.get('compilation_ist_original'): kompil=False
    # ---- Kaufen
    ia=M.get('interpret_kauf') or haupt(b['interpret'])
    tt=M.get('suchtitel') or re.sub(r'\s*\((?:[^)]*(?:Remix|Mix|Version)[^)]*)\)','',b['titel']).strip()
    kaufen=[]
    hs=M.get('hinweis_single')
    if erst and erst['art'] in ('Single','EP'):
        kaufen.append({'shop':'iTunes/Apple Music','art':'original','link':am(f'{ia} {tt}'),'hinweis':hs or f"Erstveröffentlichung: Single {erst.get('jahr') or ''}{(' bei '+erst['label']) if erst.get('label') else ''}. Im Shop die Single bzw. Maxi-Single des Interpreten wählen (nicht einen Sampler)."})
    if oa and oa.get('titel'):
        art='compilation' if kompil else 'original'
        hint=(f"Lied steht auf dem Album „{oa['titel']}“" + (f" ({oa['jahr']})" if oa.get('jahr') else '') + 
              (" – das ist eine Zusammenstellung, daher nur, wenn die Single fehlt." if kompil else (" – das Originalalbum des Interpreten; Albumfassung kann länger sein als die Single." if erst and erst['art']=='Single' else " – hier erschien das Lied zuerst.")))
        if sound and not kompil: hint=f"Lied erschien auf dem Soundtrack „{oa['titel']}“" + (f" ({oa['jahr']})" if oa.get('jahr') else '') + " – originale Quelle zum Film."
        kaufen.append({'shop':'iTunes/Apple Music','art':art,'link':am(f"{ia} {oa['titel']}"),'hinweis':M.get('hinweis_album') or hint})
    if erst and erst['art']=='Album' and single_d and not M.get('erstveroeffentlichung') and dkey(single_d)>dkey(album_d or single_d):
        kaufen.append({'shop':'iTunes/Apple Music','art':'original','link':am(f'{ia} {tt}'),'hinweis':f"Single-Fassung ({single_d[0]}{(', '+label) if label else ''}) – erschien nach dem Album; gut, wenn das Album fehlt."})
    extra=[dict({'shop':'iTunes/Apple Music'},**z) for z in M.get('kaufen_extra',[])]
    if (not kaufen or all(k['art']=='compilation' for k in kaufen) or not oa) and not any(z['art']=='naechstes_original' for z in extra):
        kaufen.append({'shop':'iTunes/Apple Music','art':'naechstes_original','link':am(f'{ia} {tt}'),'hinweis':'Falls die Originalsingle digital fehlt: ein Album oder Best-of des Interpreten selbst nehmen – Fremd-Sampler nur als letzter Ausweg.'})
    kaufen+=extra
    # erster Eintrag ist der Kauf-Tipp
    order={'original':0,'naechstes_original':1,'compilation':2}
    if erst and erst['art']=='Album':
        kaufen.sort(key=lambda k:(order[k['art']], 0 if 'Album' in k['hinweis'] or 'zuerst' in k['hinweis'] else 1))
    else:
        kaufen.sort(key=lambda k:order[k['art']])
    # ---- Video
    ids=(en or {}).get('youtube') or []
    video={'offiziell_url':('https://www.youtube.com/watch?v='+ids[0]) if ids else None,'suchlink':yt(f"{ia} {tt} official video"),
           'hinweis':'Video-Link aus der Infobox der englischen Wikipedia (dort als Musikvideo verlinkt); der Link selbst konnte nicht geprüft werden (YouTube ist von hier aus gesperrt).' if ids else 'Kein geprüfter Video-Link – Suchlink; am besten den Kanal des Interpreten bzw. seines Labels wählen.'}
    if M.get('video'): video.update(M['video'])
    # ---- Quellen
    q=[]
    if gruppe=='de':
        if b.get('nr1_ab'): q.append(LISTE.format(int(b['nr1_ab'][:4])))
        for j in b.get('jahrescharts',[]):
            q.append(LISTE.format(j['jahr']) if j['platz']<=10 else JAHR.format(j['jahr']))
    if de and (deb or platz): q.append(de['url'])
    if en and enb: q.append(en['url'])
    if ai: q.append(ai['url'])
    q+=M.get('quellen',[])
    q=list(dict.fromkeys([x for x in q if x]))
    sicher='geprüft' if (enb or deb) and erst and not M.get('aus_wissen') else 'aus_wissen'
    if M.get('geprueft'): sicher='geprüft'
    hg=M.get('hintergrund') or NOT.get(b['titel']) or NOT.get(re.sub(r'\s*\((?:[^)]*(?:Remix|Mix)[^)]*)\)','',b['titel']).strip()) or ''
    if not hg: log.append(f'{nr} ohne hintergrund')
    item={'nr':int(nr),'titel':M.get('titel',b['titel']),'interpret':M.get('interpret',b['interpret']),'jahr':y,
          'kategorie':{'de':'nr1' if b.get('nr1_ab') else 'top20','eurodance':'eurodance_ergaenzung','uk_us':'uk_us_ergaenzung'}[gruppe],
          'chart':chart,'erstveroeffentlichung':erst,'original_album':oa,'kaufen':kaufen,'video':video,'hintergrund':hg,'quellen':q,'sicherheit':sicher}
    if M.get('vorlage'): item['vorlage']=M['vorlage']
    if M.get('hinweis'): item['hinweis']=M['hinweis']
    out.append(item)
# Albumjahre aus anderen Einträgen ergänzen (gleicher Interpret + Albumtitel)
jahre={}
for o in out:
    a=o['original_album']
    if a and a.get('jahr'): jahre[(W.norm(o['interpret'])[:6],W.norm(a['titel']))]=a['jahr']
for o in out:
    a=o['original_album']
    if a and not a.get('jahr'):
        j=jahre.get((W.norm(o['interpret'])[:6],W.norm(a['titel'])))
        if j:
            a['jahr']=j; log.append(f"{o['nr']} Albumjahr ergänzt {j}")
            for k in o['kaufen']:
                k['hinweis']=k['hinweis'].replace(f"„{a['titel']}“ –",f"„{a['titel']}“ ({j}) –",1)
json.dump(out,open('stufe1.json','w'),ensure_ascii=False,indent=1)
print(len(out),'geprüft',sum(1 for o in out if o['sicherheit']=='geprüft'))
print('\n'.join(log))
