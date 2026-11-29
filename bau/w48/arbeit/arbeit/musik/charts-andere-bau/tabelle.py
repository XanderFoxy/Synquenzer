import json,os,re,sys,glob
sys.path.insert(0,'.')
from infobox import en_info,de_info,de_charts,finde_vorlage,felder,klar
from fakten import alle_daten,video,en_alb_link,de_alb_link,en_peak_de,alb_info
from intro import intro
def lade(m):
    r={}
    for p in sorted(glob.glob(m)): r.update(json.load(open(p)))
    return r
DE=lade('art/de*.json'); EN=lade('art/en*.json'); ALB=lade('art/alb_*.json')
b=json.load(open('lieder_verkn.json'))
hand=json.load(open('hand_artikel.json')) if os.path.exists('hand_artikel.json') else {}
def us_peak(w):
    m=re.findall(r'\{\{\s*single ?chart\s*\|\s*Billboardhot100\s*\|\s*(\d+)',w or '',re.I)
    if m: return int(m[0])
    i=re.search(r'==\s*(?:Weekly )?charts?\s*==|===\s*Weekly charts\s*===',w or '',re.I)
    if not i: return None
    s=w[i.end():i.end()+15000]
    for row in s.split('|-'):
        r=re.sub(r'<ref[^>]*/>','',row); r=re.sub(r'<ref.*?</ref>','',r,flags=re.S)
        if re.search(r"US.{0,40}Billboard\]?\]?'*\s*Hot 100|Billboard Hot 100",r) and not re.search(r'year|Bubbling|Airplay|Digital|Pop|R&B|Adult|Rock|Dance|Rap|Country|Hot 100 Recurrent',r,re.I):
            n=re.findall(r'(?:\|\||\n\|)\s*(?:style="[^"]*"\s*\|\s*|align="?\w+"?\s*\|\s*)?(\d{1,3})\s*(?=\n|\|\||$)',r)
            if n: return int(n[0])
    return None
tab=[]
for x in b:
    da=DE.get(x['_de']) if x['_de'] else None; ea=EN.get(x['_en']) if x['_en'] else None
    if da and (da.get('fehlt') or not da.get('wikitext')): da=None
    if ea and (ea.get('fehlt') or not ea.get('wikitext')): ea=None
    dw=da['wikitext'] if da else ''; ew=ea['wikitext'] if ea else ''
    di=de_info(dw) if da and x['_de_lied'] else {}
    ei=en_info(ew) if ea and x['_en_lied'] else {}
    r=dict(nr=x['nr'],jahr=x['jahr'],titel=x['titel'],interpret=x['interpret'],liste=x['quelle_liste'],
           de_url=da['url'] if da else None,en_url=ea['url'] if ea else None,de_lied=x['_de_lied'],en_lied=x['_en_lied'],anker=x['_anker'],
           de_rel=di.get('veröffentlichung'),de_label=di.get('label'),de_album=di.get('album'),de_ep=di.get('ep'),
           en_rel=ei.get('released'),en_type=ei.get('type'),en_label=ei.get('label'),en_album=ei.get('album') or ei.get('from album'),en_ep=ei.get('ep'),
           en_artist=ei.get('artist'),
           video=video(ew),de_peak_en=en_peak_de(ew),us_peak=us_peak(ew),de_charts=de_charts(dw) if x['_de_lied'] else None,
           en_alb=en_alb_link(ew) if ei else None,de_alb=de_alb_link(dw) if di else None,
           intro_de=intro(dw,450) if da else '',intro_en=intro(ew,450) if ea else '')
    for k in ('erst_nr1','wochen_nr1','info','us_jahresplatz','us_wochen_nr1','de_nr1_auch','handtausch','rang_im_jahr','nr1_anzahl_jahr','laeufe','autor'):
        if x.get(k) is not None: r[k]=x[k]
    r['rel_jahr'],r['rel_datum']=alle_daten(' / '.join(s for s in (r['en_rel'],r['de_rel']) if s))
    tab.append(r)
json.dump(tab,open('tabelle.json','w'),ensure_ascii=False,indent=0)
print(len(tab),'mit de',sum(1 for r in tab if r['de_url']),'mit en',sum(1 for r in tab if r['en_url']),'ohne Lied-Artikel',sum(1 for r in tab if not r['de_lied'] and not r['en_lied']),'video',sum(1 for r in tab if r['video']))
