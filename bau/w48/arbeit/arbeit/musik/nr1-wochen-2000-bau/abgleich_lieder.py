# Abgleich mit daten/charts-2000er-2020er.json: Wochen auf Platz 1 je Lied, erstmals_platz_1, Zuordnung lied_id
import json,re,unicodedata,collections
M='/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/'
B=M+'nr1-wochen-2000-bau/'
def norm2(s):
    s=unicodedata.normalize('NFKD',s).encode('ascii','ignore').decode().lower(); s=s.replace('&','and'); return re.sub(r'[^a-z0-9]','',s)
W=json.load(open(B+'roh_ergebnis.json'))['wochen']
L=[l for l in json.load(open(M+'daten/charts-2000er-2020er.json'))['lieder'] if l.get('kategorie')=='nr1' or (l.get('chart') or {}).get('wochen_platz_1')]
idx={}
for l in L: idx.setdefault(norm2(l['titel'])+'|'+norm2(l['interpret'])[:5],[]).append(l)
cnt=collections.Counter(); first={}; key_w={}
for w in W:
    k=norm2(w['titel'])+'|'+norm2(w['interpret'])[:5]; cnt[k]+=1; first.setdefault(k,w['woche_ab']); key_w[k]=(w['titel'],w['interpret'])
zuord={}; ohne=[]; abw=[]
for k,(t,i) in key_w.items():
    c=idx.get(k)
    if not c:
        # zweiter Versuch: nur Titel
        c=[l for l in L if norm2(l['titel'])==norm2(t)]
        if len(c)!=1: ohne.append((t,i,len(c))); continue
    l=c[0]; zuord[k]=l['id']
    ch=l.get('chart') or {}
    wp=ch.get('wochen_platz_1'); ep=ch.get('erstmals_platz_1')
    if wp is not None and wp!=cnt[k]: abw.append(('wochen',t,i,'hier',cnt[k],'dort',wp))
    if ep and ep[:4]>='2000' and ep!=first[k]: abw.append(('erstmals',t,i,'hier',first[k],'dort',ep))
json.dump(zuord,open(B+'lied_ids.json','w'),ensure_ascii=False,indent=1)
print('Lieder hier',len(key_w),'zugeordnet',len(zuord),'ohne',ohne)
print('Abweichungen',len(abw))
for a in abw: print(*a)
