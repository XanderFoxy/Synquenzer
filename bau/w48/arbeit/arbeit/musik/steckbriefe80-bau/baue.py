# baue.py -> ../daten/kuenstler-1980-1999.json
import json, os, re, sys, glob, urllib.parse, unicodedata
B=os.path.dirname(os.path.abspath(__file__)); M=os.path.join(B,'..')
sys.path.insert(0,B); sys.path.insert(0,os.path.join(M,'charts80-bau'))
import ger, de_charts
from infobox import finde_vorlage, felder, klar
J=lambda f: json.load(open(os.path.join(B,f))) if os.path.exists(os.path.join(B,f)) else {}
acts=J('interpreten.json'); en=J('en_info.json'); en_art=J('en_art.json'); en_t=J('en_titel.json')
de_art=J('de_art.json'); de_disko=J('de_disko.json'); en_disko=J('en_disko_roh.json'); hits=J('daten_hits.json'); de_rate=J('de_rate.json')
de_art.update(J('de_art3.json'))
# --- Texte
T={}
for f in sorted(glob.glob(os.path.join(B,'texte','t*.txt'))):
    for l in open(f,encoding='utf-8'):
        if l.startswith('#') or not l.strip(): continue
        p=[x.strip() for x in l.rstrip('\n').split(' | ')]
        T[p[0]]=dict(zip(['name','art','frueher','erste','vorher','durchbruch'],p))
nn=lambda s: None if s in ('-','',None) else s
# Acts, deren Wikipedia-Seite eine Person/andere Gruppe beschreibt -> erster Hit nur aus eigenen Daten
NUR_DATEN={'Masquerade','Fred Sonnenschein und seine Freunde','Adiemus','Baddiel, Skinner & The Lightning Seeds','Technohead','Wamdue Project','Joe Dolce Music Theatre'}
ERSTER_FIX={'Captain Hollywood Project':'More and More','Pras Michel':'Ghetto Supastar','Lauryn Hill':'Doo Wop','Frank Zappa':'Bobby Brown','Run-D.M.C.':'Walk This Way','Roxette':'The Look','Harold Faltermeyer':'Axel F'}
HERKUNFT_FIX={'Band Aid':'London, England','Bruce & Bongo':'England (lebten in Deutschland)','Electronica’s':'Niederlande','Gottlieb Wendehals':'Hamburg, Deutschland','Off':'Frankfurt am Main, Deutschland','Okay':'Frankfurt am Main, Deutschland','Tauchen-Prokopetz (DÖF)':'Wien, Österreich','The Catch':'Großbritannien','USA for Africa':'Los Angeles, USA','Ö la Palöma Boys':'Hannover und Freiburg, Deutschland','Werner Wichtig':'Deutschland','Fred Sonnenschein und seine Freunde':'Berlin, Deutschland','Masquerade':'Berlin, Deutschland'}
EN_DISKO_MAP=J('en_disko_map.json')
HERKUNFT_FIX.update({'Blackstreet':'Virginia Beach, USA','Das Modul':'Deutschland','Round One':'Köln, Deutschland'})
STIL_FIX={'Adiemus':['New Age','Weltmusik','Klassik-Crossover'],'Masquerade':['Pop'],'Technohead':['Techno','Happy Hardcore'],'Andy Borg':['Schlager'],'Band Aid':['Pop','Benefizlied'],'Bernie Paul':['Pop','Schlager'],'Bonnie Bianco':['Pop'],'Bruce & Bongo':['Pop','Spaßmusik'],'Christian Franke':['Schlager'],'Das Modul':['Eurodance'],'Diether Krebs':['Comedy'],'Electronica’s':['Instrumentalmusik','Stimmungsmusik'],'Fred Sonnenschein und seine Freunde':['Schlager','Stimmungsmusik'],'Gottlieb Wendehals':['Stimmungsmusik'],'Guillermo Marchena':['Pop'],'Hanne Haller':['Schlager'],'Joe Dolce Music Theatre':['Spaßmusik'],'Jürgen von der Lippe':['Schlager','Comedy'],'Kate Yanai':['Pop'],'Markus':['Neue Deutsche Welle'],'Mike Krüger':['Comedy','Schlager'],'Nino de Angelo':['Schlager','Pop'],'Off':['Electro','House'],'Okay':['Pop'],'Oli.P':['Pop'],'P.M. Sampson & Double Key':['Dance'],'Pia Zadora':['Pop'],'Pierre Cosso':['Pop'],'Roland Kaiser':['Schlager'],'Round One':['Disco'],'Stefan Raab':['Comedy','Pop'],'Stéphanie':['Pop'],'Tauchen-Prokopetz (DÖF)':['Neue Deutsche Welle','Parodie'],'The Catch':['Pop','Synthiepop'],'USA for Africa':['Pop','Benefizlied'],'Werner Wichtig':['Spaßmusik'],'Wolfgang Petry':['Schlager'],'Ö la Palöma Boys':['Spaßmusik']}
DE_FIX={'Christian Franke':'Christian Franke (Schlagersänger)','Markus':'Markus Mörl','Off':'OFF (Band)','Das Modul':'Das Modul (Band)','Round One':'Round One'}
# Wer vor 1980 schon (auch mit anderer Band oder im Ausland) Erfolg hatte
VOR80={'Aerosmith','Al Bano & Romina Power','Ashford & Simpson','Barclay James Harvest','Bill Medley','Billy Joel','Billy Ocean','Bruce Springsteen','Captain Sensible','Cher','Chris Norman','Dire Straits','Dr. Hook','Dusty Springfield','Earth & Fire','Eddy Grant','Electric Light Orchestra','Foreigner','Frank Duval','Frank Zappa','Fred Sonnenschein und seine Freunde','Freddie Mercury','Garland Jeffreys','Gene Pitney','Gibson Brothers','Giorgio Moroder','Goombay Dance Band','Inner Circle','Jermaine Jackson','John Lennon','Kenny Loggins','Kim Carnes','Lionel Richie','Lipps, Inc.','Marianne Faithfull','Masquerade','Matchbox','Michael Jackson','Mike Krüger','Mike Oldfield','Olivia Newton-John','Ottawan','Paul McCartney','Peter Gabriel','Phil Collins','Pink Floyd','Queen','Robert Palmer','Robin Gibb','Roland Kaiser','Sam Cooke','Santana','Scorpions','Secret Service','Status Quo','Stevie Wonder','Styx','Sugarhill Gang','The Police','Tina Turner','Toto','Truck Stop','Wolfgang Petry','Bernie Paul','Hanne Haller','Jona Lewie','Ray Parker Jr.','Village People','Earth & Fire','Van Halen','Evelyn Thomas','Frank Duval','Jürgen von der Lippe','Joachim Witt','Herbert Grönemeyer','Spider Murphy Gang','Torfrock','Erste Allgemeine Verunsicherung','Vangelis','Meat Loaf','Pat Benatar','Shakin’ Stevens','Sting','Peabo Bryson','Ofra Haza','John Farnham','Jennifer Warnes','Diether Krebs','Gibson Brothers','Patti Smith','Saragossa Band','Bernie Paul','Dr. Hook'}
# --- Hilfen
def norm(s):
    s=unicodedata.normalize('NFKD',s or '').encode('ascii','ignore').decode().lower()
    s=re.sub(r'["“”„].*?\(.*$','',s); s=re.sub(r'\(.*?\)|\[.*?\]','',s); s=re.sub(r'^the ','',s.strip())
    return re.sub(r'[^a-z0-9]','',s)
def titel_sauber(t):
    t=re.sub(r'["“”]\s*\(.*$','',t or ''); t=re.sub(r'\[[A-Za-z0-9]\]$','',t)
    t=re.split(r'\s/\s',t)[0]
    return t.strip(' "“”„')
LAND={'West Germany':'Deutschland','Germany':'Deutschland','East Germany':'DDR','England':'England','Scotland':'Schottland','Wales':'Wales','Northern Ireland':'Nordirland','Ireland':'Irland','United Kingdom':'Großbritannien','UK':'Großbritannien','U.S.':'USA','US':'USA','USA':'USA','United States':'USA','Canada':'Kanada','Sweden':'Schweden','Norway':'Norwegen','Denmark':'Dänemark','Netherlands':'Niederlande','Belgium':'Belgien','France':'Frankreich','Italy':'Italien','Spain':'Spanien','Austria':'Österreich','Switzerland':'Schweiz','Australia':'Australien','Jamaica':'Jamaika','Greece':'Griechenland','Israel':'Israel','Senegal':'Senegal','Cameroon':'Kamerun','Trinidad and Tobago':'Trinidad und Tobago','Puerto Rico':'Puerto Rico','South Korea':'Südkorea','Czechoslovakia':'Tschechoslowakei','Lebanon':'Libanon','Monaco':'Monaco','Guinea':'Guinea','French Guinea':'Guinea','Nigeria':'Nigeria','Finland':'Finnland','Poland':'Polen','Dominica':'Dominica','Martinique':'Martinique','Brazil':'Brasilien'}
STADT={'Vienna':'Wien','Munich':'München','Cologne':'Köln','Hanover':'Hannover','Nuremberg':'Nürnberg','Gothenburg':'Göteborg','Copenhagen':'Kopenhagen','Rome':'Rom','Milan':'Mailand','Turin':'Turin','Antwerp':'Antwerpen','New York City':'New York','Brussels':'Brüssel','Zürich':'Zürich','Prague':'Prag','West Berlin':'West-Berlin','Frankfurt':'Frankfurt am Main','Frankfurt am Main':'Frankfurt am Main','Bern':'Bern','Lisbon':'Lissabon','Warsaw':'Warschau','Moscow':'Moskau','Athens':'Athen','Kingston':'Kingston','Dublin':'Dublin','Seoul':'Seoul','Oslo':'Oslo','Stockholm':'Stockholm','Hamburg':'Hamburg','Berlin':'Berlin','Paris':'Paris','London':'London'}
US_STAAT={'California','New York','New Jersey','Illinois','Michigan','Texas','Florida','Georgia','Pennsylvania','Minnesota','Ohio','Massachusetts','Washington','Indiana','Oklahoma','Virginia','Maryland','Connecticut','Alabama','Missouri','Mississippi','Tennessee','South Carolina'}
def herkunft_en(s):
    if not s: return None
    s=re.sub(r'\(.*?\)','',s).replace('&nbsp;',' ')
    teile=[x.strip(' .') for x in re.split(r',',s) if x.strip(' .')]
    if not teile: return None
    land=None
    for x in reversed(teile):
        x2=re.sub(r'^(Allied-occupied |British occupation zone in |now )','',x).strip()
        if x2 in LAND: land=LAND[x2]; break
        if x2 in US_STAAT: land='USA'; break
    stadt=STADT.get(teile[0],teile[0])
    if land and stadt not in (land,) and teile[0] not in LAND: return f"{stadt}, {land}"
    return land or stadt
GENRE={'synth-pop':'Synthpop','synthpop':'Synthpop','new wave':'New Wave','pop':'Pop','rock':'Rock','hard rock':'Hardrock','heavy metal':'Heavy Metal','dance-pop':'Dance-Pop','dance':'Dance','eurodance':'Eurodance','euro disco':'Eurodisco','eurodisco':'Eurodisco','italo disco':'Italo Disco','disco':'Disco','hip-hop':'Hip-Hop','hip hop':'Hip-Hop','r&b':'R&B','soul':'Soul','funk':'Funk','reggae':'Reggae','country':'Country','schlager':'Schlager','alternative rock':'Alternative Rock','pop rock':'Pop-Rock','soft rock':'Soft Rock','house':'House','techno':'Techno','trance':'Trance','new-age':'New Age','punk rock':'Punkrock','post-punk':'Post-Punk','britpop':'Britpop','grunge':'Grunge','hi-nrg':'Hi-NRG','europop':'Europop','euro-pop':'Europop','blue-eyed soul':'Blue-Eyed Soul','progressive rock':'Progressive Rock','art rock':'Art Rock','arena rock':'Arena Rock','glam metal':'Glam Metal','neue deutsche welle':'Neue Deutsche Welle','ndw':'Neue Deutsche Welle','electronic':'Elektronische Musik','electronica':'Electronica','folk':'Folk','folk rock':'Folk-Rock','blues rock':'Bluesrock','blues':'Blues','jazz':'Jazz','gospel':'Gospel','rap':'Rap','pop rap':'Pop-Rap','gangsta rap':'Gangsta-Rap','new jack swing':'New Jack Swing','dancehall':'Dancehall','big beat':'Big Beat','acid house':'Acid House','happy hardcore':'Happy Hardcore','industrial metal':'Industrial Metal','neue deutsche härte':'Neue Deutsche Härte','latin pop':'Latin Pop','teen pop':'Teen-Pop','bubblegum pop':'Bubblegum-Pop','sophisti-pop':'Sophisti-Pop','reggae fusion':'Reggae Fusion','gothic rock':'Gothic Rock','rockabilly':'Rockabilly','rock and roll':'Rock ’n’ Roll',"rock 'n' roll":'Rock ’n’ Roll','comedy':'Comedy','comedy music':'Musikkomik','novelty':'Spaßmusik','austropop':'Austropop','classical crossover':'Klassik-Crossover','opera':'Oper','operatic pop':'Pop-Oper','worldbeat':'Weltmusik','world':'Weltmusik','ambient':'Ambient','mbalax':'Mbalax','afro-pop':'Afropop','a cappella':'A cappella','old-school hip-hop':'Old-School-Hip-Hop','east coast hip-hop':'East-Coast-Hip-Hop','west coast hip-hop':'West-Coast-Hip-Hop','southern hip-hop':'Southern Hip-Hop','hip house':'Hip-House','ska':'Ska','ska punk':'Ska-Punk','pop-punk':'Pop-Punk','skate punk':'Skatepunk','indie rock':'Indie-Rock','indie pop':'Indie-Pop','trip hop':'Trip-Hop','breakbeat':'Breakbeat','lambada':'Lambada','sevillanas':'Sevillanas','adult contemporary':'Adult Contemporary','neo soul':'Neo Soul','vocal':'Vokalmusik','experimental':'Experimentelle Musik','psychedelic rock':'Psychedelic Rock','latin rock':'Latin Rock','calypso':'Calypso','soca':'Soca','roots rock':'Roots Rock','pub rock':'Pub Rock','country rock':'Country-Rock','country pop':'Country-Pop','boogie rock':'Boogie Rock','jazz fusion':'Jazz-Fusion','jazz-funk':'Jazz-Funk','post-disco':'Post-Disco','dream trance':'Dream Trance','acid trance':'Acid Trance','electro':'Electro','electro-funk':'Electro-Funk','french house':'French House','alternative dance':'Alternative Dance','dance-rock':'Dance-Rock','new pop':'New Pop','celtic':'Keltische Musik','griot':'Griot-Musik','scat':'Scat','idm':'IDM','downtempo':'Downtempo','deutschrock':'Deutschrock','volkstümliche musik':'Volkstümliche Musik','power pop':'Power-Pop','rap rock':'Rap-Rock','nu metal':'Nu Metal','dark wave':'Dark Wave','industrial rock':'Industrial Rock','pop-rap':'Pop-Rap','progressive pop':'Progressive Pop','orchestral pop':'Orchestral Pop','glam rock':'Glam Rock','heartland rock':'Heartland Rock','minneapolis sound':'Minneapolis Sound','contemporary r&b':'Contemporary R&B'}
CANON={'synthpop':'Synthiepop','synthiepop':'Synthiepop','synthpop':'Synthiepop','hardrock':'Hard Rock','eurodance':'Eurodance','eurodisco':'Eurodisco','artrock':'Art Rock','elektropop':'Elektropop','electropop':'Elektropop','synthrock':'Synthrock','powerpop':'Power Pop','hiphouse':'Hip-House','popmusik':'Pop','popmusic':'Pop','popsinger':'Pop','schlagermusic':'Schlager','rockpop':'Pop-Rock','poprock':'Pop-Rock','adultorientedrockaor':'AOR','adultorientedrock':'AOR','classical':'Klassik','politicalhiphop':'Politischer Hip-Hop','electronicrock':'Elektronischer Rock','comedyrock':'Comedy-Rock','germanhiphop':'Deutscher Hip-Hop','italodance':'Italo Dance','hiphopsoul':'Hip-Hop-Soul','childrensmusic':'Kindermusik','latindance':'Latin Dance','latinhiphop':'Latin-Hip-Hop','artpop':'Art-Pop','musicaltheatre':'Musical','dutchhiphop':'Niederländischer Hip-Hop','reggaerock':'Reggae-Rock','electronicdancemusic':'Elektronische Tanzmusik','dancemusic':'Dance','experimentalrock':'Experimental Rock','acidrock':'Acid Rock','alternativehiphop':'Alternative Hip-Hop','janglepop':'Jangle Pop','hardcorehiphop':'Hardcore-Hip-Hop','indiedance':'Indie Dance','acousticrock':'Akustik-Rock','hiphop':'Hip-Hop','dancepop':'Dance-Pop','folkrock':'Folk-Rock','popjazz':'Pop-Jazz','italodisco':'Italo Disco','happyhardcoreetc':'Happy Hardcore','hardtrance':'Hard Trance','ndw':'Neue Deutsche Welle','parody':'Parodie','novelty':'Spaßmusik','celticfolk':'Keltischer Folk','deephouse':'Deep House','desertblues':'Wüstenblues','dirtyrap':'Dirty Rap','ethnicelectronica':'Ethno-Electronica','medleys':'Medley','minimalism':'Minimal Music','paisleyunderground':'Paisley Underground','progressiverap':'Progressive Rap','progressivesoul':'Progressive Soul','psychedelia':'Psychedelische Musik','rapmetal':'Rap-Metal','rhythmandblues':'R&B','smoothjazz':'Smooth Jazz','jazzfunk':'Jazz-Funk','islamic':None,'senegalese':None}
def canon(g):
    g=re.sub(r'\s*\(.*?\)','',g).strip()
    k=re.sub(r'[^a-zäöü]','',g.lower())
    return CANON[k] if k in CANON else g
def stil_en(gs):
    out=[]
    for g in gs:
        g2=g.strip().replace('&nbsp;',' ')
        k=g2.lower()
        v=GENRE.get(k)
        if not v:
            v=g2[0].upper()+g2[1:] if g2 else ''
        if v and v not in out and len(v)<40: out.append(v)
    return out[:4]
def stil_de(s):
    out=[]
    for g in re.split(r',|/|;| und ',s or ''):
        g=g.strip(' .')
        if g and len(g)<40 and g not in out: out.append(g)
    return out[:4]
def jahr1(s):
    m=re.search(r'(?<!\d)(19\d\d|20\d\d)',s or ''); return int(m.group(1)) if m else None
def wurl(lang,t): return f"https://{lang}.wikipedia.org/wiki/"+urllib.parse.quote(t.replace(' ','_'),safe="()_,'!-.:&")
def yt(q): return "https://www.youtube.com/results?search_query="+urllib.parse.quote_plus(q)
# --- de-Artikel je Act
def de_von(act):
    kand=[]
    if act in DE_FIX: kand.append(DE_FIX[act])
    if en.get(act,{}).get('de'): kand.append(en[act]['de'])
    kand+=de_rate.get(act,[])
    for k in kand:
        v=de_art.get(k)
        if v and v.get('wikitext') and not re.search(r'ist der Name folgender|\{\{\s*Begriffsklärung\s*\}\}',v['wikitext'][:4000]): return v
    return None
out=[]; stat={'geprueft':0,'aus_wissen':0,'mit_datum':0,'ohne_chartbeleg':0,'vor80':0}
for a in acts:
    name=a['name']; t=T[name]; e=en.get(name,{}); hs=hits.get(name,[])
    enw='' if e.get('fehlt') or e.get('disambig') else (en_art.get(en_t.get(name),{}) or {}).get('wikitext','')
    dv=de_von(name); dew=dv['wikitext'] if dv else ''
    # Diskografie-Unterseiten
    ddisk=None; m=re.search(r'\{\{\s*(?:Eingebundene Diskografie|Hauptartikel)\s*\|\s*([^|}]*Diskografie[^|}]*)',dew)
    if m and de_disko.get(m.group(1).strip(),{}).get('wikitext'): ddisk=de_disko[m.group(1).strip()]
    edisk=None
    if e.get('disko_titel') and en_disko.get(e['disko_titel'].strip(),{}).get('wikitext'): edisk=en_disko[e['disko_titel'].strip()]
    # Kandidaten erster DE-Hit
    K=[]
    extra=[en_disko[x] for x in EN_DISKO_MAP.get(name,[]) if en_disko.get(x,{}).get('wikitext')]
    if name not in NUR_DATEN:
        for w,q in [(dew,'de'),((ddisk or {}).get('wikitext',''),'de_disko')]:
            for i,x in enumerate(de_charts.alle(w)):
                x['quelle']=q; x['pos']=i; x['titel']=titel_sauber(x['titel'])
                if x.get('chartjahr'): x['erschienen']=x['jahr']; x['jahr']=x['chartjahr']; x['erstveroeff']=None
                K.append(x)
        for w,q in [(enw,'en'),((edisk or {}).get('wikitext',''),'en_disko')]+[(x['wikitext'],'en_disko') for x in extra]:
            for i,(j,ti,p) in enumerate(ger.singles(w)): K.append({'titel':titel_sauber(ti),'jahr':j,'platz':p,'einstieg':None,'quelle':q,'pos':i})
    for h in hs:
        if h['land']=='DE' and h['platz'] and h['platz']<=100:
            K.append({'titel':h['titel'],'jahr':h['jahr'],'platz':h['platz'],'einstieg':None,'quelle':'daten','nr1_ab':h.get('nr1_ab')})
    K=[k for k in K if k.get('jahr') and k.get('titel') and norm(k['titel'])]
    # Charttabelle/GER-Jahr = oft Erscheinungsjahr: bei gleichem Titel das Chartjahr aus den Archivdaten nehmen
    dj={norm(h['titel']):h['jahr'] for h in hs if h['land']=='DE'}
    for k in K:
        k['jahr_orig']=k['jahr']
        if k['quelle']!='daten' and not k.get('einstieg') and norm(k['titel']) in dj: k['jahr']=max(k['jahr'],dj[norm(k['titel'])]) if dj[norm(k['titel'])]-k['jahr']>1 else k['jahr']
    fnt=set(norm(k['titel']) for k in K if k.get('fn'))
    KF=[k for k in K if not k.get('fn')]
    if KF and len(KF)<len(K): K=KF   # Diskografie-Plätze mit Fußnote (oft spätere Wiederveröffentlichung) nicht als ersten Hit werten
    if name in ERSTER_FIX:
        f=norm(ERSTER_FIX[name]); KK=[k for k in K if norm(k['titel']).startswith(f)]
        if KK: K=KK
    eh=None
    if K:
        prio={'de':0,'de_disko':0,'daten':1,'en':2,'en_disko':2}
        dtit=set(norm(h['titel']) for h in hs)
        K.sort(key=lambda k:(k['jahr'],k.get('einstieg') or de_charts.ev_datum(k.get('erstveroeff')) or '9999',0 if norm(k['titel']) in dtit else 1,prio[k['quelle']],k.get('pos',0)))
        best=K[0]; nt=norm(best['titel'])
        gleich=[k for k in K if norm(k['titel'])==nt or (len(nt)>5 and (nt in norm(k['titel']) or norm(k['titel']) in nt))]
        de_k=[k for k in gleich if k['quelle'] in ('de','de_disko')]
        dat=[k for k in gleich if k['quelle']=='daten']
        ein=next((k['einstieg'] for k in gleich if k.get('einstieg')),None)
        pl=(de_k[0]['platz'] if de_k else best['platz'])
        titel=(dat[0]['titel'] if dat else (de_k[0]['titel'] if de_k else best['titel']))
        tab=[k for k in gleich if k['quelle']!='daten']
        if ein: jahr=int(ein[:4]); jart='Charteinstieg'
        elif tab and any(k.get('chartjahr') for k in tab): jahr=min(k['jahr'] for k in tab if k.get('chartjahr')); jart='Chartjahr (Wiederveröffentlichung) laut Diskografie'
        elif tab: jahr=min(k['jahr_orig'] for k in tab); jart='Erscheinungsjahr laut Diskografie'
        else: jahr=min(k['jahr'] for k in gleich); jart='Chartjahr im Hit-Archiv'
        dat_j=[k['jahr'] for k in dat]
        if dat_j and jart=='Erscheinungsjahr laut Diskografie' and min(dat_j)-jahr>1:
            ersch=jahr; jahr=min(dat_j); jart='Chartjahr im Hit-Archiv'
        else: ersch=next((k.get('erschienen') for k in tab if k.get('erschienen')),None)
        qs=sorted(set(k['quelle'] for k in gleich))
        eh={'titel':titel,'jahr':jahr,'jahr_art':jart,'datum_einstieg':ein,'hoechster_platz':pl}
        if ersch and ersch!=jahr: eh['erstmals_erschienen']=ersch
        if nt in fnt or any(k.get('fn') for k in de_k): eh['hinweis']='Platz in der Diskografie mit Fußnote – kann sich auf eine spätere Wiederveröffentlichung beziehen.'
        n1=next((k.get('nr1_ab') for k in dat if k.get('nr1_ab')),None)
        if n1: eh['erstmals_platz_1']=n1
        LAB={'de':'Wikipedia (de), Chartangaben','de_disko':'Wikipedia (de), Diskografie','en':'Wikipedia (en), Spalte GER','en_disko':'Wikipedia (en), Diskografie, Spalte GER','daten':'Hit-Archiv-Chartdaten'}
        eh['beleg']='; '.join(dict.fromkeys(LAB[k['quelle']] for k in sorted(gleich,key=lambda k:{'de':0,'de_disko':1,'en':2,'en_disko':3,'daten':4}[k['quelle']])))
        if ein: stat['mit_datum']+=1
    else:
        dde=[h for h in hs if h['land']=='DE']
        if dde:
            eh={'titel':dde[0]['titel'],'jahr':dde[0]['jahr'],'jahr_art':'Chartjahr im Hit-Archiv','datum_einstieg':None,'hoechster_platz':None,'beleg':'Hit-Archiv-Chartdaten (Höchstplatz nicht geprüft)','unsicher':True}
        stat['ohne_chartbeleg']+=1
    # Herkunft / aktiv seit / Stil
    dib={}
    for nm in ['Infobox Band','Infobox Musiker']:
        v=finde_vorlage(dew,[nm]) if dew else None
        if v: dib={k:klar(x) for k,x in felder(v).items()}; break
    pd=finde_vorlage(dew,['Personendaten']) if dew else None
    gort=klar(felder(pd).get('geburtsort','')) if pd else ''
    herkunft=dib.get('herkunft') or (gort if gort else None) or herkunft_en(e.get('origin'))
    he=herkunft_en(e.get('origin'))
    LAENDER=('Vereinigtes Königreich','Vereinigte Staaten','USA','Deutschland','Großbritannien','England','Schweden','Italien','Frankreich','Kanada','Niederlande','Belgien','Österreich','Schweiz','Australien','Dänemark','Norwegen','Irland','Schottland')
    if herkunft in LAENDER and he and he not in LAENDER and ',' not in he: he=f"{he}, {herkunft}"
    if herkunft and ',' not in herkunft and he and ',' in he and herkunft in ('Vereinigtes Königreich','Vereinigte Staaten','USA','Deutschland','Großbritannien','England','Schweden','Italien','Frankreich','Kanada','Niederlande','Belgien','Österreich','Schweiz','Australien','Dänemark','Norwegen','Irland','Schottland'): herkunft=he
    if herkunft: herkunft=herkunft.replace('Vereinigte Staaten','USA').replace('Vereinigtes Königreich','Großbritannien').replace('Vereinigte Staaten von Amerika','USA')
    herkunft=HERKUNFT_FIX.get(name,herkunft)
    if herkunft: herkunft=re.sub(r'\s+',' ',herkunft).strip(' ,')
    aktiv=jahr1(e.get('years')) or jahr1(dib.get('aktive jahre')) or jahr1(dib.get('gründung'))
    sd=stil_de(dib.get('genre')); se=stil_en(e.get('genre',[]))
    stil=list(sd)
    for g in se:
        if len(stil)>=4: break
        kg=re.sub(r'[^a-z]','',g.lower().replace('synthpop','synthiepop'))
        if not any(re.sub(r'[^a-z]','',x.lower().replace('synthpop','synthiepop'))==kg for x in stil): stil.append(g)
    if not stil or name in ('Adiemus','Masquerade','Fred Sonnenschein und seine Freunde','Technohead'): stil=STIL_FIX.get(name,stil)
    st2=[]
    for g in stil:
        c=canon(g)
        if c and c not in st2: st2.append(c)
    stil=st2[:4]
    aktiv_geschaetzt=False
    if not aktiv:
        js=[x for x in [jahr1(t['erste']), eh['jahr'] if eh else None, hs[0]['jahr'] if hs else None] if x]
        if js: aktiv=min(js); aktiv_geschaetzt=True
    # Video
    video={'offiziell_url':None,'suchlink':None}
    if eh:
        for h in hs:
            if norm(h['titel'])==norm(eh['titel']) and h.get('video_off'): video['offiziell_url']=h['video_off']
        video['suchlink']=yt(f"{name} {eh['titel']} official video")
    elif hs:
        video['suchlink']=yt(f"{name} {hs[0]['titel']} official video")
    video['hinweis']='Offizielles Video laut Wikipedia-Liedartikel; ob der Kanal offiziell ist, im Zweifel prüfen.' if video['offiziell_url'] else 'Suchlink – ein offizielles Video konnte von hier aus nicht geprüft werden (Videoplattform nicht erreichbar); auf den Kanal des Künstlers oder der Plattenfirma achten.'
    # Quellen
    Q=[]
    if enw and e.get('url'): Q.append(e['url'])
    if dv and dv.get('url'): Q.append(dv['url'])
    if ddisk and ddisk.get('url'): Q.append(ddisk['url'])
    if edisk and edisk.get('url'): Q.append(edisk['url'])
    for x in extra:
        if x.get('url') and eh and any(k['quelle']=='en_disko' for k in K[:1]): Q.append(x['url'])
    if not Q:
        for h in hs:
            for q in h['quellen'][:2]:
                if q not in Q: Q.append(q)
    # vorher
    ej=eh['jahr'] if eh else (hs[0]['jahr'] if hs else None)
    schon=bool(nn(t['vorher']) or nn(t['frueher'])) or bool(aktiv and ej and aktiv<ej)
    vorher={'schon_vorher_aktiv':schon,'frueherer_name':nn(t['frueher']),'erste_veroeffentlichung':nn(t['erste']),'notiz':nn(t['vorher'])}
    vor80=(name in VOR80) or bool(eh and eh['jahr']<1980)
    if vor80: stat['vor80']+=1
    belegt=bool((enw or dew) and eh and 'Wikipedia' in eh['beleg']) or bool(eh and any(h['sich']=='geprüft' for h in hs if norm(h['titel'])==norm(eh['titel'])) and (enw or dew))
    sich='geprüft' if belegt and herkunft else 'aus_wissen'
    stat['geprueft' if sich=='geprüft' else 'aus_wissen']+=1
    out.append({'name':name,'art':t['art'],'herkunft':herkunft,'aktiv_seit':aktiv,**({'aktiv_seit_geschaetzt':True} if aktiv_geschaetzt else {}),'vorher':vorher,
        'erster_hit_de':eh,'durchbruch':t['durchbruch'],'stil':stil,'video':video,
        'schon_vor_1980_erfolgreich':vor80,
        'hits_im_archiv':[{'titel':h['titel'],'jahr':h['jahr'],'credit':h['credit']} for h in hs],
        'quellen':Q,'sicherheit':sich})
doc={'bereich':'Steckbriefe aller Interpreten, die in den Hit-Archiv-Chartdaten zum ersten Mal zwischen 1980 und 1999 auftauchen (Nummer-eins-Hits, Jahres-Top-20 Deutschland, UK/US-Ergänzungen)',
 'stand':'2026-11-29',
 'hinweise':[
  'Abgrenzung: Ein Interpret steht hier, wenn sein frühester Titel in allen Chartdateien des Hit-Archivs (1960er bis 2020er) zwischen 1980 und 1999 liegt. Wer schon vorher in den Daten steht (z. B. ABBA, Bee Gees, Elton John), steht bei den Steckbriefen bis 1979.',
  'Duett-Credits zweier eigenständiger Künstler sind getrennt (z. B. „Paul McCartney & Stevie Wonder“), Gäste mit „feat.“, „with“ oder „vs.“ gehören zum Haupt-Act. „hits_im_archiv“ nennt die Titel und die Schreibweise in den Chartdateien.',
  '„schon_vor_1980_erfolgreich“ = true: Der Interpret hatte schon vor 1980 Erfolg (auch mit einer früheren Band oder im Ausland); dann ist der erste Hit im Archiv nicht der Karrierebeginn.',
  'erster_hit_de: früheste Platzierung in den deutschen Single-Charts laut Wikipedia (Chart-Infobox oder Diskografie der deutschen Wikipedia, Spalte GER der englischen) bzw. laut Hit-Archiv-Daten. jahr_art sagt, was „jahr“ bedeutet: Charteinstieg (Datum bekannt), Erscheinungsjahr laut Diskografie oder Chartjahr im Hit-Archiv. datum_einstieg = Datum des Charteinstiegs, nur wenn die deutsche Wikipedia es angibt; sonst null. erstmals_platz_1 = erste Woche auf Platz 1 (nur bei Nummer-eins-Hits). unsicher = true: kein Chartbeleg gefunden, Titel nur aus den Archivdaten. hinweis: Die Diskografie markiert den Platz mit Fußnote (oft spätere Wiederveröffentlichung); solche Plätze zählen nur, wenn es keinen anderen Beleg gibt. erstmals_erschienen: Erscheinungsjahr, wenn die Chartplatzierung erst später kam.',
  'Herkunft, Aktivitätsbeginn und Stil stammen aus den Infoboxen der deutschen bzw. englischen Wikipedia. „vorher“ und „durchbruch“ sind eigene, kurze Texte nach den verlinkten Artikeln und allgemeinem Musikwissen.',
  'Videolinks: offizielle Videos nur, wenn ein Wikipedia-Liedartikel sie nennt; sonst YouTube-Suchlinks (die Videoplattform war von der Recherche-Umgebung aus nicht erreichbar).',
  'sicherheit: „geprüft“ = Herkunft und erster DE-Hit sind durch die abgerufenen Wikipedia-Seiten bzw. geprüfte Archivdaten belegt; „aus_wissen“ = mindestens eines davon nur aus allgemeinem Wissen oder nicht ermittelbar.'],
 'zahlen':{'interpreten':len(out),**stat},
 'interpreten':out}
json.dump(doc,open(os.path.join(M,'daten','kuenstler-1980-1999.json'),'w',encoding='utf-8'),ensure_ascii=False,indent=1)
print(json.dumps(doc['zahlen'],ensure_ascii=False))
