import json,os,re,sys,glob
sys.path.insert(0,'.')
from infobox import finde_vorlage
def lade(pfade):
    r={}
    for p in pfade:
        if os.path.exists(p): r.update(json.load(open(p)))
    return r
DE=lade(sorted(glob.glob('art/de*.json'))); EN=lade(sorted(glob.glob('art/en*.json')))
def ok(a,lang):
    if not a or a.get('fehlt') or not a.get('wikitext'): return False
    return True
def ist_lied(a,lang):
    w=a.get('wikitext','')
    if lang=='de': return bool(finde_vorlage(w,['Infobox Song','Infobox Single']))
    return bool(finde_vorlage(w,['Infobox song','Infobox single','Infobox Song']))
b=json.load(open('lieder_basis.json'))
hand=json.load(open('hand_artikel.json')) if os.path.exists('hand_artikel.json') else {}
need_en=[];need_de=[];raten=[]
for x in b:
    t=x['titel']
    dl=x.get('de_link') or (x.get('de_nr1_auch') or {}).get('de_link')
    de_t=dl.split('#')[0] if dl else None; anker=dl.split('#')[1] if dl and '#' in dl else None
    en_t=x.get('en_link')
    h=hand.get(t+'|'+x['interpret'],{})
    if 'de' in h: de_t=h['de']; anker=None
    if 'en' in h: en_t=h['en']
    da=DE.get(de_t) if de_t else None
    if da and not ok(da,'de'): da=None
    if da and not en_t and not anker and ist_lied(da,'de') and da.get('ll'): en_t=da['ll']
    ea=EN.get(en_t) if en_t else None
    if en_t and ea is None: need_en.append(en_t)
    if ea and not ok(ea,'en'): ea=None
    if ea and not de_t and ea.get('ll'):
        de_t=ea['ll']; 
        if de_t not in DE: need_de.append(de_t)
    x['_de']=de_t if da or (de_t and de_t not in DE) else None; x['_anker']=anker; x['_en']=en_t if (ea or (en_t and en_t not in EN)) else None
    x['_de_lied']=bool(da and ist_lied(da,'de') and not anker); x['_en_lied']=bool(ea and ist_lied(ea,'en'))
    if not x['_en_lied'] and not h.get('en') and not en_t:
        ip=re.split(r' feat\.| featuring | & | and | x | vs\. |, ',x['interpret'])[0].strip()
        ip=re.sub(r'\s*\(.*?\)','',ip)
        tt=t.replace('’',"'").replace('…','...')
        tt=re.sub(r'\s*\((?:.*?Remix|.*?Mix|Laxed.*?)\)','',tt)
        raten.append([x['nr'],[f"{tt} ({ip} song)",f"{tt} (song)",tt]])
json.dump(b,open('lieder_verkn.json','w'),ensure_ascii=False,indent=0)
open('listen/en2.txt','w').write('\n'.join(dict.fromkeys(need_en)))
open('listen/de2.txt','w').write('\n'.join(dict.fromkeys(need_de)))
json.dump(raten,open('listen/raten.json','w'),ensure_ascii=False)
open('listen/en_raten.txt','w').write('\n'.join(dict.fromkeys(k for _,r in raten for k in r if k not in EN)))
print('en2',len(set(need_en)),'de2',len(set(need_de)),'raten',len(raten))
print('de_lied',sum(x['_de_lied'] for x in b),'en_lied',sum(x['_en_lied'] for x in b),'keins',sum(not x['_de_lied'] and not x['_en_lied'] for x in b))
