import json,re,collections
# endfassung.py: stufe1.json -> daten/charts-2000er-2020er.json
L=json.load(open('stufe1.json'))
ziel='/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/daten/charts-2000er-2020er.json'
letzte=max(a for o in json.load(open('lieder_basis_v1.json')) for a,b in o['laeufe'])
for o in L:
    k=o['kategorie']; js=o['chart'].get('jahrescharts',[])
    o['auswahl']=('DE Nr. 1' if k=='nr1' else 'DE Jahres-Top-10') + (' + Jahres-Top-10' if k=='nr1' and js else '')
    e=o['erstveroeffentlichung'] or {}
    luecken=[]
    if e and not e.get('label'): luecken.append('Label')
    if e and not e.get('datum'): luecken.append('genaues Datum')
    elif e and e.get('datum') and len(e['datum'])<10: luecken.append('genauer Tag')
    if o['chart'].get('wochen') is None: luecken.append('Chartwochen')
    if luecken: o['nicht_belegt']=luecken
doc={
 "bereich":"Chartsongs 2000–2026 in Deutschland: alle Nummer-eins-Singles der offiziellen deutschen Single-Charts (Media Control, später GfK Entertainment) von Januar 2000 bis "+letzte[8:10]+"."+letzte[5:7]+"."+letzte[:4]+" und die Single-Jahrescharts Top 10 der Jahre 2000–2025 (die Jahrescharts 2026 sind noch nicht erschienen).",
 "stand":"Nov 2026",
 "regeln_original_finder":"Zuerst die früheste Veröffentlichung beim Interpreten, der das Lied bekannt gemacht hat (Single oder ursprüngliches Album/EP – je nachdem, was zuerst erschien). Ist das digital nicht zu haben, die nächstliegende originale Quelle des Interpreten (Studioalbum, EP). Compilations/Sampler nur als letzter Ausweg und dann markiert (art = compilation).",
 "hinweise":[
  "„interpret“ ist die Fassung, die das Lied in Deutschland bekannt gemacht hat (Schreibweise wie in der Wikipedia-Liste der Nummer-eins-Hits bzw. Jahreshitparade). Bei Coverversionen und Remix-Hits steht die ältere Urfassung unter „vorlage“.",
  "Remix-Hits (z. B. „Waves (Robin Schulz Remix)“): Der erste Kauf-Eintrag ist die Hit-Fassung; die Urfassung des Interpreten folgt als zweiter Eintrag, weil sie anders klingt.",
  "Ist erstveroeffentlichung.art = „Album“ oder „EP“, erschien das Lied nachweislich dort vor der Single. Neuauflagen (Deluxe, „+5“, „II“, „The Encore“) zählen nicht als ursprüngliches Album.",
  "Alle Kauf-Links sind Suchlinks im deutschen Apple-Music-/iTunes-Angebot: Die Shop-Schnittstelle war während der Recherche gesperrt, daher ist nicht geprüft, ob die Originalausgabe digital angeboten wird. Im Shop auf Interpret und Erscheinungsjahr achten.",
  "chart.platz = höchste Platzierung in Deutschland; chart.wochen = Wochen in den deutschen Single-Charts laut Wikipedia-Liedartikel oder Diskografie des Interpreten (Quelle in wochen_quelle, falls nicht der Liedartikel). Wo keine Zahl belegt war: null.",
  "chart.jahrescharts: Plätze 1–10 der Single-Jahrescharts aus den Wikipedia-Listen der Nummer-eins-Hits in Deutschland.",
  "sicherheit „geprüft“: Erscheinungsjahr/Album aus der Infobox des Wikipedia-Liedartikels (de/en) oder aus der Diskografie des Interpreten in der deutschen Wikipedia. Was dabei offen blieb, steht im Feld nicht_belegt (z. B. Label). „aus_wissen“: keine belegende Seite gefunden.",
  "label: das in der Quelle zuerst genannte Label der Single bzw. des Albums; null = nicht belegt.",
  "Video: offiziell_url stammt aus der Infobox der englischen Wikipedia (dort verlinktes Musikvideo) und wurde nicht abgerufen; sonst nur ein YouTube-Suchlink.",
  "Hintergrundtexte sind eigene kurze Zusammenfassungen, keine Songtexte. Behauptungen zu Rekorden wurden nur übernommen, wo ein Wikipedia-Artikel sie stützt."
 ],
 "zaehlung":{},
 "lieder":L
}
c=collections.Counter(o['kategorie'] for o in L)
doc['zaehlung']={'lieder':len(L),'nr1':c['nr1'],'nur_jahres_top10':c['jahres_top10'],'nr1_und_jahres_top10':sum(1 for o in L if o['kategorie']=='nr1' and o['chart'].get('jahrescharts')),
  'geprueft':sum(1 for o in L if o['sicherheit']=='geprüft'),'aus_wissen':sum(1 for o in L if o['sicherheit']=='aus_wissen'),
  'erstveroeffentlichung':dict(collections.Counter((o['erstveroeffentlichung'] or {}).get('art') for o in L)),
  'mit_video_link':sum(1 for o in L if o['video'].get('offiziell_url')),'compilation_hinweise':sum(1 for o in L for k in o['kaufen'] if k['art']=='compilation')}
json.dump(doc,open(ziel,'w'),ensure_ascii=False,indent=1)
print(doc['zaehlung'])
