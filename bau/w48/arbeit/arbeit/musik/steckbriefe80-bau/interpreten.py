# interpreten.py -> interpreten.json : Acts mit erstem Auftauchen in den Chartdaten 1980-1999
import json, collections, os
B=os.path.dirname(os.path.abspath(__file__)); D=os.path.join(B,'..','daten')
fs=['charts-1960er-1970er.json','charts-1980er.json','charts-1990er.json','charts-andere.json','charts-2000er-2020er.json']
# Credit -> Liste (act, rolle)  rolle: haupt | duett   ; Gäste (feat./with/vs.) nur als "beteiligt"
SPLIT={
 "Bill Medley & Jennifer Warnes":["Bill Medley","Jennifer Warnes"],
 "Brandy & Monica":["Brandy","Monica"],
 "Diana Ross & Lionel Richie":["Diana Ross","Lionel Richie"],
 "DNA & Suzanne Vega":["DNA","Suzanne Vega"],
 "Eros Ramazzotti & Tina Turner":["Eros Ramazzotti","Tina Turner"],
 "Jermaine Jackson & Pia Zadora":["Jermaine Jackson","Pia Zadora"],
 "Marc Almond & Gene Pitney":["Marc Almond","Gene Pitney"],
 "Olivia Newton-John & ELO":["Olivia Newton-John","Electric Light Orchestra"],
 "Paul McCartney & Stevie Wonder":["Paul McCartney","Stevie Wonder"],
 "Peabo Bryson & Regina Belle":["Peabo Bryson","Regina Belle"],
 "Pierre Cosso & Bonnie Bianco":["Pierre Cosso","Bonnie Bianco"],
 "Sarah Brightman & Andrea Bocelli":["Sarah Brightman","Andrea Bocelli"],
 "Stefan Raab & Truck Stop":["Stefan Raab","Truck Stop"],
 "The Fat Boys & Chubby Checker":["The Fat Boys","Chubby Checker"],
 "Witt / Heppner":["Joachim Witt","Peter Heppner"],
 "Youssou N'Dour & Neneh Cherry":["Youssou N’Dour","Neneh Cherry"],
 "Zucchero & Paul Young":["Zucchero","Paul Young"],
 "Bryan Adams, Rod Stewart & Sting":["Bryan Adams","Rod Stewart","Sting"],
 "Queen & David Bowie":["Queen","David Bowie"],
 "Mariah Carey & Boyz II Men":["Mariah Carey","Boyz II Men"],
}
HAUPT={ # Credit mit Gast -> Haupt-Act
 "Blackstreet feat. Dr. Dre":"Blackstreet","C+C Music Factory feat. Freedom Williams":"C+C Music Factory",
 "Coolio feat. L. V.":"Coolio","Céline Dion with the Bee Gees":"Céline Dion","Dr. Alban feat. Leila K.":"Dr. Alban",
 "Pras Michel feat. ODB & introducing Mýa":"Pras Michel","Puff Daddy feat. Faith Evans und 112":"Puff Daddy",
 "Puff Daddy feat. Jimmy Page":"Puff Daddy","Reel 2 Real feat. The Mad Stuntman":"Reel 2 Real",
 "Run-D.M.C. vs. Jason Nevins":"Run-D.M.C.","Santana feat. Rob Thomas":"Santana",
 "The Notorious B.I.G. feat. Puff Daddy & Mase":"The Notorious B.I.G.","Twenty 4 Seven feat. Captain Hollywood":"Twenty 4 Seven",
 "Will Smith feat. Dru Hill & Kool Moe Dee":"Will Smith","Frank Duval & Orchestra":"Frank Duval",
 "Guns N’ Roses":"Guns N’ Roses","Guns N' Roses":"Guns N’ Roses","Bangles":"The Bangles",
 "OMD (Orchestral Manoeuvres in the Dark)":"Orchestral Manoeuvres in the Dark",
 "Tauchen-Prokopetz (DÖF)":"Tauchen-Prokopetz (DÖF)","Shakin' Stevens":"Shakin’ Stevens",
 "Salt ’n’ Pepa":"Salt-N-Pepa","Olivia Newton-John":"Olivia Newton-John",
}
def acts(credit):
    if credit in SPLIT: return [(a,'duett') for a in SPLIT[credit]]
    return [(HAUPT.get(credit,credit),'haupt')]
auftritte=collections.defaultdict(list)
for f in fs:
    for l in json.load(open(os.path.join(D,f)))['lieder']:
        for a,r in acts(l['interpret']):
            auftritte[a].append({"jahr":l['jahr'],"titel":l['titel'],"credit":l['interpret'],"datei":f,"id":l.get('id',l.get('nr')),
              "platz":(l.get('chart') or {}).get('platz'),"land":(l.get('chart') or {}).get('land'),"rolle":r})
out=[]; vor=[]
for a,v in auftritte.items():
    jahre=[x['jahr'] for x in v]
    if not any(1980<=j<=1999 for j in jahre): continue
    if min(jahre)<1980: vor.append((a,min(jahre))); continue
    v.sort(key=lambda x:(x['jahr'],x['titel']))
    # Duplikate (gleicher Titel in 2 Dateien) entfernen
    seen=set(); vv=[]
    for x in v:
        k=(x['titel'].lower(),x['jahr'])
        if k in seen: continue
        seen.add(k); vv.append(x)
    out.append({"name":a,"credits":sorted(set(x['credit'] for x in vv)),"auftritte":vv})
out.sort(key=lambda x:x['name'].lower())
json.dump(out,open(os.path.join(B,'interpreten.json'),'w'),ensure_ascii=False,indent=1)
print(len(out),'Acts; vor 1980 schon in Daten (ausgeschlossen):',sorted(vor))
