#!/usr/bin/env python3
"""Prüfrunde: Sicherheits- und Sachkorrekturen in Quelle (daten/) und App (app/daten/). Idempotent."""
import json,glob,os,sys
B=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ERSATZ=[
 ('Videos zeigen, wie Pulver aus Knallern gesammelt, in Rohre gestopft oder wie Kugelbomben aus dem Ausland mitgebracht werden.',
  'Videos zeigen selbst gebaute oder umgebaute Knaller und Kugelbomben aus dem Ausland.'),
 ('Videos zeigen „Gefängnis-Tricks“, bei denen Metallteile direkt an ein Stromkabel gehängt und ins Wasser getaucht werden.',
  'Videos zeigen „Gefängnis-Tricks“, bei denen Wasser mit blankem Metall direkt am Netzstrom erhitzt wird.'),
 (' Früher gab es Tauchsieder, die genau nach diesem Prinzip mit zwei Elektroden arbeiteten; sie hatten deshalb Schutzkäfige, damit niemand die Elektroden berührt oder einen Kurzschluss auslöst.',''),
 ('Rost und Aluminiumpulver mischen und anzünden, wie es im Netz gezeigt wird.','Die glühende Metall-Reaktion aus Videos zu Hause nachstellen.'),
 ('Zum Zünden braucht man pyrotechnische Anzündmittel – damit ist man mitten in verbotenen Sprengstoff-Basteleien.','Wer so etwas nachbaut, ist mitten in verbotenen Sprengstoff-Basteleien.'),
 ('Keine Metallpulver mit Metalloxiden mischen oder erhitzen.','Keine Metallpulver-Mischungen aus dem Netz nachmachen.'),
 ('Videos zeigen Abflussreiniger-Granulat mit Alufolie in einer Flasche.','Videos zeigen Abflussreiniger, der in einer Flasche zum Reagieren gebracht wird.'),
 ('Gas aus Abflussreiniger und Alufolie','Gas aus Abflussreiniger'),
 ('Trockeneis in eine Plastikflasche stecken und zuschrauben – im Netz als „Trockeneisbombe“ bekannt.','Trockeneis in einem verschlossenen Behälter knallen lassen, wie es im Netz gezeigt wird.'),
 ('250 ml Wasser mit etwa 500 g Zucker','250 ml Wasser mit etwa 750 g Zucker (3 Teile Zucker auf 1 Teil Wasser)'),
 ('Ein halbes Kilo Zucker (Richtwert','Ein Dreiviertelkilo Zucker (Richtwert'),
 ('Cashback-Portale (z. B. Shoop, TopCashback) werden','Cashback-Portale werden'),
]
SH={'h13':'Wichtige Anrufe von unbekannten Nummern können hängen bleiben – erwartete Nummern (Arztpraxis, Behörde, Lieferdienst) vorher als Kontakt speichern.',
    'h26':'Prepaid allein schützt nicht immer vor Nachforderungen: zusätzlich die Drittanbietersperre einrichten und mobile Daten im Ausland abschalten.'}
treffer={a:0 for a,_ in ERSATZ}
def walk(o):
  if isinstance(o,str):
    for a,b in ERSATZ:
      if a in o: treffer[a]+=1; o=o.replace(a,b)
    return o
  if isinstance(o,list): return [walk(x) for x in o]
  if isinstance(o,dict):
    if o.get('id') in SH:
      if 'kn' not in o and 'gf' in o and not o.get('sh'): o['sh']=SH[o['id']]
      if 'gefahr' in o and not o.get('sicherheitshinweis'): o['sicherheitshinweis']=SH[o['id']]
    return {k:walk(v) for k,v in o.items()}
  return o
for f in sorted(glob.glob(B+'/app/daten/*.json'))+sorted(glob.glob(B+'/daten/*.json')):
  t=open(f,encoding='utf-8').read(); d=json.loads(t); n=walk(d)
  if n!=json.loads(t):
    app='/app/' in f
    s=json.dumps(n,ensure_ascii=False,separators=(',',':')) if app else json.dumps(n,ensure_ascii=False,indent=1)
    open(f,'w',encoding='utf-8').write(s+('' if app else '\n')); print('geändert',f.replace(B+'/',''))
for a,c in treffer.items(): print(c,a[:60])
