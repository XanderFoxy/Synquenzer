# daten_hits.py -> daten_hits.json: je Act die Hits aus unseren Chartdateien (Platz, Nr.1-Datum, Video)
import json, os
B=os.path.dirname(os.path.abspath(__file__)); D=os.path.join(B,'..','daten')
lied={}
for f in ['charts-1980er.json','charts-1990er.json','charts-andere.json','charts-2000er-2020er.json']:
    for l in json.load(open(os.path.join(D,f)))['lieder']:
        lied[(f,l.get('id',l.get('nr')))]=l
out={}
for a in json.load(open(os.path.join(B,'interpreten.json'))):
    hs=[]
    for x in a['auftritte']:
        l=lied[(x['datei'],x['id'])]; c=l.get('chart') or {}
        v=l.get('video') or {}
        hs.append({'titel':l['titel'],'jahr':l['jahr'],'credit':l['interpret'],'land':c.get('land'),'platz':c.get('platz'),
          'nr1_ab':c.get('nr1_ab') or c.get('erstmals_platz_1'),'wochen':c.get('wochen'),
          'erst':(l.get('erstveroeffentlichung') or {}),'video_off':v.get('offiziell_url'),'video_such':v.get('suchlink'),
          'quellen':l.get('quellen',[]),'hg':l.get('hintergrund',''),'sich':l.get('sicherheit'),'datei':x['datei'],'id':x['id'],
          'ergaenzung':l.get('ergaenzung'),'vorlage':l.get('vorlage')})
    out[a['name']]=hs
json.dump(out,open(os.path.join(B,'daten_hits.json'),'w'),ensure_ascii=False,indent=1)
import collections
print(collections.Counter(h['land'] for v in out.values() for h in v))
print('Acts deren erster Daten-Hit nicht DE ist:',[k for k,v in out.items() if v[0]['land']!='DE'][:80])
