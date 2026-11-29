import json, sys, urllib.request, urllib.parse, urllib.error
ITEMS = [
("kolosseum","Kolosseum","Colosseum"),
("forum-romanum","Forum Romanum","Roman Forum"),
("palatin","Palatin","Palatine Hill"),
("kapitol","Piazza del Campidoglio","Piazza del Campidoglio"),
("pantheon","Pantheon (Rom)","Pantheon, Rome"),
("circus-maximus","Circus Maximus","Circus Maximus"),
("caracalla-thermen","Caracalla-Thermen","Baths of Caracalla"),
("via-appia","Grabmal der Caecilia Metella","Tomb of Caecilia Metella"),
("katakomben","Calixtus-Katakombe","Catacomb of Callixtus"),
("engelsburg","Engelsburg","Castel Sant'Angelo"),
("petersdom","Petersdom","St. Peter's Basilica"),
("vatikanische-museen","Vatikanische Museen","Vatican Museums"),
("sixtinische-kapelle","Sixtinische Kapelle","Sistine Chapel"),
("trevi-brunnen","Trevi-Brunnen","Trevi Fountain"),
("spanische-treppe","Spanische Treppe","Spanish Steps"),
("piazza-navona","Piazza Navona","Piazza Navona"),
("ara-pacis","Ara Pacis Augustae","Ara Pacis"),
("augustus-mausoleum","Augustusmausoleum","Mausoleum of Augustus"),
("trajansmaerkte","Trajansmärkte","Trajan's Market"),
("bocca-della-verita","Santa Maria in Cosmedin","Santa Maria in Cosmedin"),
("trastevere","Trastevere","Trastevere"),
("aventin-schluesselloch","Piazza dei Cavalieri di Malta","Piazza dei Cavalieri di Malta"),
("san-clemente","San Clemente (Rom)","Basilica of San Clemente"),
("ostia-antica","Ostia Antica","Ostia Antica (archaeological site)"),
("tivoli-villa-hadriana","Hadriansvilla","Hadrian's Villa"),
("tivoli-villa-d-este","Villa d’Este","Villa d'Este"),
("konstantinsbogen","Konstantinsbogen","Arch of Constantine"),
("domus-aurea","Domus Aurea","Domus Aurea"),
("marcellustheater","Marcellustheater","Theatre of Marcellus"),
("largo-argentina","Largo di Torre Argentina","Largo di Torre Argentina"),
("cestius-pyramide","Cestius-Pyramide","Pyramid of Cestius"),
("monte-testaccio","Monte Testaccio","Monte Testaccio"),
("parco-acquedotti","Parco degli Acquedotti","Parco degli Acquedotti"),
("santa-maria-maggiore","Santa Maria Maggiore","Santa Maria Maggiore"),
("lateran","Lateranbasilika","Archbasilica of Saint John Lateran"),
("san-paolo","Sankt Paul vor den Mauern","Basilica of Saint Paul Outside the Walls"),
("santa-maria-in-trastevere","Santa Maria in Trastevere","Santa Maria in Trastevere"),
("san-luigi-dei-francesi","San Luigi dei Francesi","San Luigi dei Francesi"),
("santa-maria-sopra-minerva","Santa Maria sopra Minerva","Santa Maria sopra Minerva"),
("sant-ignazio","Sant’Ignazio (Rom)","Sant'Ignazio, Rome"),
("san-pietro-in-vincoli","San Pietro in Vincoli","San Pietro in Vincoli"),
("kapuzinergruft","Santa Maria della Concezione dei Cappuccini","Santa Maria della Concezione dei Cappuccini"),
("santa-maria-della-vittoria","Santa Maria della Vittoria","Santa Maria della Vittoria"),
("santa-sabina","Santa Sabina","Santa Sabina"),
("santi-quattro-coronati","Santi Quattro Coronati","Santi Quattro Coronati"),
("petersplatz","Petersplatz","St. Peter's Square"),
("campo-de-fiori","Campo de’ Fiori","Campo de' Fiori"),
("piazza-del-popolo","Piazza del Popolo","Piazza del Popolo"),
("vierstroemebrunnen","Vierströmebrunnen","Fontana dei Quattro Fiumi"),
("schildkroetenbrunnen","Schildkrötenbrunnen","Fontana delle Tartarughe"),
("acqua-paola","Fontana dell’Acqua Paola","Fontana dell'Acqua Paola"),
("kapitolinische-museen","Kapitolinische Museen","Capitoline Museums"),
("galleria-borghese","Galleria Borghese","Galleria Borghese"),
("palazzo-massimo","Palazzo Massimo alle Terme","Palazzo Massimo alle Terme"),
("centrale-montemartini","Centrale Montemartini","Centrale Montemartini"),
("galleria-doria-pamphilj","Galleria Doria Pamphilj","Doria Pamphilj Gallery"),
("monti","Monti (Rione)","Monti (rione of Rome)"),
("testaccio","Testaccio","Testaccio"),
("ghetto","Jüdisches Ghetto (Rom)","Roman Ghetto"),
("quartiere-coppede","Quartiere Coppedè","Coppedè"),
("tiberinsel","Tiberinsel","Tiber Island"),
("gianicolo","Gianicolo","Janiculum"),
("orangengarten","Giardino degli Aranci","Giardino degli Aranci"),
("pincio","Pincio","Pincian Hill"),
("vittoriano","Monumento a Vittorio Emanuele II","Victor Emmanuel II Monument"),
("santa-prassede","Santa Prassede","Santa Prassede"),
("palazzo-spada","Palazzo Spada","Palazzo Spada"),
("santa-maria-degli-angeli","Santa Maria degli Angeli e dei Martiri","Santa Maria degli Angeli e dei Martiri"),
("cimitero-acattolico","Protestantischer Friedhof (Rom)","Protestant Cemetery, Rome"),
("santa-costanza","Santa Costanza","Santa Costanza"),
("palazzo-valentini","Palazzo Valentini","Palazzo Valentini"),
("galleria-sciarra","Galleria Sciarra","Galleria Sciarra"),
]
def q(lang, titles):
    url = f"https://{lang}.wikipedia.org/w/api.php?" + urllib.parse.urlencode({"action":"query","prop":"coordinates|info","inprop":"url","colimit":"max","coprimary":"primary","titles":"|".join(titles),"format":"json","redirects":1})
    req = urllib.request.Request(url, headers={"User-Agent":"research-client/1.0 (educational offline app data)"})
    import time
    for a in range(6):
        try:
            d = json.load(urllib.request.urlopen(req, timeout=30)); break
        except urllib.error.HTTPError as e:
            if e.code!=429: raise
            time.sleep(5*(a+1))
    m = {}
    norm = {x["from"]:x["to"] for x in d["query"].get("normalized",[])}
    red = {x["from"]:x["to"] for x in d["query"].get("redirects",[])}
    pages = {p["title"]:p for p in d["query"]["pages"].values()}
    for t in titles:
        t2 = norm.get(t,t); t3 = red.get(t2,t2)
        p = pages.get(t3)
        m[t] = p
    return m
out = {}
def chunks(l,n):
    for i in range(0,len(l),n): yield l[i:i+n]
IT = {"kapitol":"Piazza del Campidoglio","caracalla-thermen":"Terme di Caracalla","via-appia":"Mausoleo di Cecilia Metella","katakomben":"Catacombe di San Callisto","augustus-mausoleum":"Mausoleo di Augusto","trajansmaerkte":"Mercati di Traiano","bocca-della-verita":"Bocca della Verità","aventin-schluesselloch":"Piazza dei Cavalieri di Malta","largo-argentina":"Area sacra di largo di Torre Argentina","monte-testaccio":"Monte Testaccio","parco-acquedotti":"Parco degli Acquedotti","san-luigi-dei-francesi":"Chiesa di San Luigi dei Francesi","kapuzinergruft":"Chiesa di Santa Maria della Concezione dei Cappuccini","santa-maria-della-vittoria":"Chiesa di Santa Maria della Vittoria","schildkroetenbrunnen":"Fontana delle Tartarughe","acqua-paola":"Fontana dell'Acqua Paola","galleria-borghese":"Galleria Borghese","palazzo-massimo":"Palazzo Massimo alle Terme","centrale-montemartini":"Centrale Montemartini","testaccio":"Testaccio","ghetto":"Ghetto di Roma","quartiere-coppede":"Quartiere Coppedè","orangengarten":"Giardino degli Aranci","galleria-sciarra":"Galleria Sciarra","sixtinische-kapelle":"Cappella Sistina","palatin":"Palatino","sant-ignazio":"Chiesa di Sant'Ignazio di Loyola in Campo Marzio","galleria-doria-pamphilj":"Galleria Doria Pamphilj","monti":"Monti (rione di Roma)","konstantinsbogen":"Arco di Costantino","lateran":"Basilica di San Giovanni in Laterano","san-clemente":"Basilica di San Clemente al Laterano","ara-pacis":"Ara Pacis","santa-maria-sopra-minerva":"Basilica di Santa Maria sopra Minerva","spanische-treppe":"Scalinata di Trinità dei Monti","pantheon":"Pantheon (Roma)","piazza-navona":"Piazza Navona","tivoli-villa-hadriana":"Villa Adriana","tivoli-villa-d-este":"Villa d'Este","marcellustheater":"Teatro di Marcello","trastevere":"Trastevere","vierstroemebrunnen":"Fontana dei Quattro Fiumi","santa-maria-in-trastevere":"Basilica di Santa Maria in Trastevere","piazza-del-popolo":"Piazza del Popolo","santi-quattro-coronati":"Basilica dei Santi Quattro Coronati"}
itd = {}
pass
de = {}; en = {}
for c in chunks([i[1] for i in ITEMS],20): de.update(q("de",c))
for c in chunks([i[2] for i in ITEMS],20): en.update(q("en",c))
for id_, dt, et in ITEMS:
    p = de.get(dt); pe = en.get(et)
    r = {"de_title": p.get("title") if p and "missing" not in p else None,
         "de_url": p.get("fullurl") if p and "missing" not in p else None,
         "de_coord": (p["coordinates"][0]["lat"], p["coordinates"][0]["lon"]) if p and p.get("coordinates") else None,
         "en_url": pe.get("fullurl") if pe and "missing" not in pe else None,
         "en_coord": (pe["coordinates"][0]["lat"], pe["coordinates"][0]["lon"]) if pe and pe.get("coordinates") else None}
    pi = itd.get(IT.get(id_)) if id_ in IT else None
    r["it_url"] = pi.get("fullurl") if pi and "missing" not in pi else None
    r["it_coord"] = (pi["coordinates"][0]["lat"], pi["coordinates"][0]["lon"]) if pi and pi.get("coordinates") else None
    out[id_] = r
json.dump(out, open(sys.argv[1],"w"), ensure_ascii=False, indent=1)
for k,v in out.items():
    print(k, "|", v["de_title"], v["de_coord"], v["en_coord"], v.get("it_coord"))
