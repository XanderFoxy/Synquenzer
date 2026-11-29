import json,re,sys,os,glob
sys.path.insert(0,'.')
from infobox import finde_vorlage,felder,klar,en_info,de_info,de_charts
MON={'januar':1,'februar':2,'märz':3,'april':4,'mai':5,'juni':6,'juli':7,'august':8,'september':9,'oktober':10,'november':11,'dezember':12,
     'january':1,'february':2,'march':3,'may':5,'june':6,'july':7,'october':10,'december':12}
def datum(s):
    """erstes Datum/Jahr aus Freitext -> (jahr, 'JJJJ-MM-TT'|'JJJJ-MM'|None)"""
    if not s: return None,None
    m=re.search(r'(\d{4})-(\d{1,2})-(\d{1,2})',s)
    if m: return int(m.group(1)),f"{m.group(1)}-{int(m.group(2)):02d}-{int(m.group(3)):02d}"
    m=re.search(r'(\d{1,2})\.?\s+([A-Za-zäöüÄÖÜ]+)\s+(\d{4})',s)
    if m and m.group(2).lower() in MON: return int(m.group(3)),f"{m.group(3)}-{MON[m.group(2).lower()]:02d}-{int(m.group(1)):02d}"
    m=re.search(r'([A-Za-z]+)\s+(\d{1,2}),?\s+(\d{4})',s)
    if m and m.group(1).lower() in MON: return int(m.group(3)),f"{m.group(3)}-{MON[m.group(1).lower()]:02d}-{int(m.group(2)):02d}"
    m=re.search(r'([A-Za-zäöü]+)\s+(\d{4})',s)
    if m and m.group(1).lower() in MON: return int(m.group(2)),f"{m.group(2)}-{MON[m.group(1).lower()]:02d}"
    m=re.search(r'\b(19\d\d|20\d\d)\b',s)
    if m: return int(m.group(1)),None
    return None,None
def alle_daten(s):
    """bei mehreren Daten das frueheste"""
    if not s: return None,None
    teile=re.split(r' / |;|\(|\)|,(?=\s*[A-Z])',s)
    best=(None,None)
    for t in teile:
        j,d=datum(t)
        if j and (best[0] is None or (d or str(j))<(best[1] or str(best[0]))): best=(j,d)
    return best
def video(w):
    if not w: return None
    m=re.search(r'\{\{\s*External music video\s*\|(.*?)\n\s*[|}]',w,re.I|re.S)
    s=m.group(1) if m else ''
    y=re.search(r'\{\{\s*YouTube\s*\|\s*(?:id\s*=\s*)?([A-Za-z0-9_-]{11})',s,re.I)
    if y: return 'https://www.youtube.com/watch?v='+y.group(1)
    y=re.search(r'youtube\.com/watch\?v=([A-Za-z0-9_-]{11})',s)
    if y: return 'https://www.youtube.com/watch?v='+y.group(1)
    return None
def en_alb_link(w):
    v=finde_vorlage(w,['Infobox song','Infobox single','Infobox Song'])
    f=felder(v) if v else {}
    a=f.get('album','') or f.get('from album','')
    m=re.search(r'\[\[([^|\]]+)',a)
    return m.group(1) if m else None
def de_alb_link(w):
    v=finde_vorlage(w,['Infobox Song','Infobox Single'])
    f=felder(v) if v else {}
    m=re.search(r'\[\[([^|\]]+)',f.get('album',''))
    return m.group(1) if m else None
def en_peak_de(w):
    m=re.findall(r'\{\{\s*single ?chart\s*\|\s*(?:West )?Germany\d?\s*\|\s*(\d+)',w or '',re.I)
    return int(m[0]) if m else None
def alb_info(w,lang):
    if lang=='en':
        v=finde_vorlage(w,['Infobox album'])
        f=felder(v) if v else {}
        return dict(name=klar(f.get('name','')),typ=klar(f.get('type','')),released=klar(f.get('released','')),label=klar(f.get('label','')),artist=klar(f.get('artist','')))
    v=finde_vorlage(w,['Infobox Musikalbum'])
    f=felder(v) if v else {}
    return dict(name=klar(f.get('titel','')),typ=klar(f.get('typ','')),released=klar(f.get('veröffentlichung','')),label=klar(f.get('label','')),artist=klar(f.get('interpret','')))
