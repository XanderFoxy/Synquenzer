import json, datetime as dt
G=json.load(open("gedichte.json"))
R=json.load(open("rezepte_teil1.json"))+json.load(open("rezepte_teil2.json"))
A=json.load(open("advent.json"))
# Adventssonntage 2026 berechnen und pruefen
x=dt.date(2026,12,25); s4=x-dt.timedelta(days=(x.weekday()+1)%7 or 7)
so=[str(s4-dt.timedelta(weeks=i)) for i in (3,2,1,0)]
assert so==["2026-11-29","2026-12-06","2026-12-13","2026-12-20"], so
ids={g["id"] for g in G}|{r["id"] for r in R}
for t in A:
    for k in ("verweis","verweis_2"):
        if t.get(k): assert t[k] in ids, (t["tag"],t[k])
out={
 "bereich":"Weihnachten – Gedichte, Rezepte, Adventskalender",
 "stand":"2026-11-29",
 "hinweise":{
  "gedichte":"Nur gemeinfreie Gedichte (Verfasser vor mehr als 70 Jahren gestorben). Feld 'pruefung' sagt ehrlich, ob der Wortlaut mit einer Quelle abgeglichen wurde. Wikisource und Projekt Gutenberg waren im Netz dieser Sitzung gesperrt; Texte ohne Wikipedia-Abgleich bitte einmal über den Wikisource-Link gegenlesen, bevor sie veröffentlicht werden.",
  "rezepte":"Alle Rezepte in eigenen Worten geschrieben (keine Abschrift aus Kochbüchern oder Webseiten); Mengen sind übliche Haushaltsmengen. Ofentemperaturen für Ober-/Unterhitze; Umluft etwa 20 °C weniger. Getränke mit 'nur_erwachsene' enthalten Alkohol.",
  "adventskalender":"24 Türchen für den 1.–24. Dezember 2026. 'verweis' zeigt auf eine Gedicht- oder Rezept-ID in dieser Datei; Lieder werden nur mit Titel genannt ('lied_titel') – die Lieder selbst liefert die Liederdatei.",
  "adventssonntage":"Mit Python nachgerechnet: 4. Advent = letzter Sonntag vor dem 25.12.2026 (Freitag). 2026 fallen Nikolaus (6.12.) und Luciatag (13.12.) auf den 2. und 3. Advent."
 },
 "gedichte":G,
 "rezepte":R,
 "adventskalender":A,
 "adventssonntage_2026":so,
 "quellen":[
  {"titel":"Wikipedia (deutsch) – Artikel zu Gedichten, Gebäck und Bräuchen (je Eintrag verlinkt)","url":"https://de.wikipedia.org/"},
  {"titel":"Wikipedia (englisch) – A Visit from St. Nicholas, In the Bleak Midwinter, I Heard the Bells on Christmas Day, Christmas pudding, Eggnog, Gingerbread man, King cake, Saint Lucy's Day","url":"https://en.wikipedia.org/"},
  {"titel":"Wikisource – gemeinfreie Gedichttexte zum Gegenlesen (in dieser Sitzung nicht erreichbar)","url":"https://de.wikisource.org/"},
  {"titel":"Projekt Gutenberg (USA) – „’Twas the Night before Christmas“, illustrierte Ausgabe 1912, eText 17135","url":"https://www.gutenberg.org/ebooks/17135"}
 ]
}
json.dump(out,open("/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/daten/weihnachten-extras.json","w"),ensure_ascii=False,indent=1)
print("gedichte",len(G),"rezepte",len(R),"tuerchen",len(A),"sonntage",so)
