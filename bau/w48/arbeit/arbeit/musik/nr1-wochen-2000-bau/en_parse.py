import json,re,datetime
B='/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/nr1-wochen-2000-bau/'
M='/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/'
MON={m:i+1 for i,m in enumerate(['January','February','March','April','May','June','July','August','September','October','November','December'])}
def split0(s,sep):
    out=[];d1=d2=0;cur='';i=0
    while i<len(s):
        if s.startswith('[[',i): d1+=1;cur+='[[';i+=2;continue
        if s.startswith(']]',i): d1-=1;cur+=']]';i+=2;continue
        if s.startswith('{{',i): d2+=1;cur+='{{';i+=2;continue
        if s.startswith('}}',i): d2-=1;cur+='}}';i+=2;continue
        if s.startswith('<ref',i):
            j=s.find('</ref>',i); k=s.find('/>',i)
            if k!=-1 and (j==-1 or k<j) and '>' not in s[i:k]: j=k+2
            else: j=j+6 if j!=-1 else len(s)
            cur+=s[i:j];i=j;continue
        if d1==0 and d2==0 and s.startswith(sep,i): out.append(cur);cur='';i+=len(sep);continue
        cur+=s[i];i+=1
    out.append(cur);return out
def cell(c):
    p=split0(c,'|')
    attrs='';txt=c
    if len(p)>1 and re.fullmatch(r'\s*(\w+\s*=\s*("[^"]*"|[^\s"]+)\s*)*',p[0]):
        attrs=p[0];txt='|'.join(p[1:])
    m=re.search(r'rowspan\s*=\s*"?(\d+)',attrs); rs=int(m.group(1)) if m else 1
    return rs,txt.strip(),attrs
def clean(s):
    refs=re.findall(r'url=(https?://[^\s|}]+)',s)
    s=re.sub(r'<ref[^>]*/>','',s); s=re.sub(r'<ref.*?</ref>','',s,flags=re.S)
    s=re.sub(r'<span[^>]*display:\s*none[^>]*>.*?</span>','',s,flags=re.S); s=re.sub(r'<!--.*?-->','',s,flags=re.S)
    s=re.sub(r'</?(span|small|nowiki|sup|div|center)[^>]*>','',s); s=s.replace('&nbsp;',' ').replace('&amp;','&')
    dag='{{Dagger' in s or '{{dagger' in s
    s=re.sub(r'\{\{[^{}]*\}\}','',s)
    s=re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]',r'\1',s); s=re.sub(r"''+","",s); s=re.sub(r'<br\s*/?>',' ',s)
    return re.sub(r'\s+',' ',s).strip().strip('"').strip(), refs, dag
res={}
for y in range(2000,2027):
    w=open(M+f'charts-2000er-2020er.json-bau/listen_en/en_nr1_{y}.txt').read()
    # Haupttabelle: die mit "Issue date"
    i=w.find('Issue date'); a=w.rfind('{|',0,i); b=w.find('\n|}',i)
    t=w[a:b]
    rows=re.split(r'\n\|-[^\n]*',t)
    hi=[k for k,r in enumerate(rows) if '\n!' in '\n'+r][0]
    head=rows[hi]; rows=rows[hi:]; hcells=[x.strip() for x in re.split(r'!!|\|\||\n!',('\n'+head).split('\n!',1)[1])]
    hcells=[h for h in hcells if h]
    ncol=len(hcells)
    occ=[0]*ncol; val=[None]*ncol
    wochen=[]
    for r in rows[1:]:
        cells=[]
        for line in r.strip('\n').split('\n'):
            line=line.strip()
            if not line or not line.startswith('|') or line.startswith('|}') or line.startswith('|+'): 
                if cells and line and not line.startswith('|'): cells[-1]+=' '+line
                continue
            cells+=split0(line[1:],'||')
        cur=[None]*ncol; ci=0; nr=False
        if any('No release' in c for c in cells): nr=True
        col=0
        while col<ncol:
            if occ[col]>0:
                cur[col]=val[col]; occ[col]-=1; col+=1; continue
            if ci<len(cells):
                rs,txt,at=cell(cells[ci]); ci+=1
                m2=re.search(r'colspan\s*=\s*"?(\d+)',cells[ci-1]); cs=int(m2.group(1)) if m2 else 1
                for k in range(cs):
                    if col<ncol: cur[col]=(txt,at); val[col]=(txt,at); occ[col]=rs-1; col+=1
                continue
            col+=1
        if cur[0] is None: continue
        d,_,_=clean(cur[0][0])
        m=re.match(r'(\d+)\s+(\w+)',d)
        if not m: print('??',y,d); continue
        dt=datetime.date(y,MON[m.group(2)],int(m.group(1)))
        if nr:
            wochen.append(dict(woche_ab=dt.isoformat(),keine_ausgabe=True,notiz=clean(cells[1] if len(cells)>1 else '')[0])); continue
        if cur[1] is None or cur[2] is None:
            print("LEER",y,dt,repr(r[:300])); continue
        song,_,dag=clean(cur[1][0]); art,_,_=clean(cur[2][0])
        ocl=None
        if ncol>=7:
            _,refs,_=clean(cur[3][0]) if cur[3] else ('',[],False)
            ocl=[u for u in refs if '/charts/single/' in u]
            ocl=ocl[0] if ocl else None
        wochen.append(dict(woche_ab=dt.isoformat(),titel=song,interpret=art,dagger=dag or ('FFFF99' in (cur[1][1] or '')),oc=ocl,
                           ))
    res[y]=dict(kopf=hcells,wochen=wochen)
    print(y,ncol,len(wochen),wochen[0]['woche_ab'],wochen[-1]['woche_ab'],sum(1 for x in wochen if x.get('oc')),sum(1 for x in wochen if x.get('keine_ausgabe')))
json.dump(res,open(B+'en_wochen.json','w'),ensure_ascii=False,indent=1)
