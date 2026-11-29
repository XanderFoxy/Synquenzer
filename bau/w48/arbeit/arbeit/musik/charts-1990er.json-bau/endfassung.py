import json,re
L=json.load(open('stufe1.json'))
ziel='/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/daten/charts-1990er.json'
doc={
 "bereich":"Chartsongs der 1990er: alle deutschen Nummer-eins-Singles 1990–1999 (Media Control) und die Single-Jahrescharts Top 20 je Jahr; dazu einige Eurodance-Hits, die dort fehlen, und wenige sehr bekannte UK-/US-Nummer-eins-Hits ohne deutsche Top-20-Platzierung.",
 "stand":"Nov 2026",
 "regeln_original_finder":"Zuerst die früheste Veröffentlichung beim Interpreten, der das Lied bekannt gemacht hat (Single oder ursprüngliches Album – je nachdem, was zuerst erschien). Ist das digital nicht zu haben, die nächstliegende originale Quelle des Interpreten. Compilations/Sampler nur als letzter Ausweg und dann markiert (art = compilation).",
 "hinweise":[
  "Kauf-Links sind Suchlinks im deutschen Apple-Music-/iTunes-Angebot. Ob ein Titel dort wirklich erhältlich ist, konnte nicht geprüft werden (Shop-Abfrage von hier aus gesperrt).",
  "Video: offiziell_url stammt aus der Infobox der englischen Wikipedia (dort verlinktes Musikvideo); der Link selbst wurde nicht abgerufen. Sonst nur Suchlink.",
  "chart.platz = höchste Platzierung in Deutschland, chart.wochen = Wochen in den deutschen Single-Charts (laut Wikipedia/offizielle Charts); bei Ergänzungen aus UK/US steht dort Platz 1 im jeweiligen Land, die deutsche Platzierung in de_platz.",
  "chart.jahrescharts: Plätze 1–10 aus de.wikipedia (Listen der Nummer-eins-Hits), Plätze 11–20 aus den offiziellen Jahrescharts (offiziellecharts.de, über eine Websuche gelesen); 63 dieser Plätze stimmen mit den Wikipedia-Artikeln der Lieder überein, der Rest ist nur so belegt (Feld beleg). Ein Widerspruch: Computerliebe 1995 (17 oder 27).",
  "sicherheit = geprüft: Veröffentlichung/Album mit Wikipedia belegt. aus_wissen: keine belegende Seite gefunden, Angaben aus Wissen – bitte selbst prüfen.",
  "vorlage: bei Coverversionen der ursprüngliche Interpret. Gekauft wird trotzdem die Fassung des Chart-Interpreten, weil die den Hit gemacht hat."
 ],
 "zaehlung":{},
 "lieder":L
}
k={}
for o in L: k[o['kategorie']]=k.get(o['kategorie'],0)+1
doc['zaehlung']={'lieder':len(L),**k,'geprueft':sum(1 for o in L if o['sicherheit']=='geprüft'),'aus_wissen':sum(1 for o in L if o['sicherheit']=='aus_wissen')}
json.dump(doc,open(ziel,'w'),ensure_ascii=False,indent=1)
print(doc['zaehlung'])
