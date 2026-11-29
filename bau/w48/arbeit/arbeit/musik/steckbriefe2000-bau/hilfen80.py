# hilfen80.py: Hilfsfunktionen aus steckbriefe80-bau/baue.py (Herkunft, Stil, Titel-Normierung)
import re, unicodedata, urllib.parse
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
