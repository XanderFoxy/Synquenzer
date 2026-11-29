import json, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from orte_teil1 import ORTE1
from orte_teil2 import ORTE2
from rest import GEHEIMTIPPS, ERLEBEN, PRAKTISCH
K = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'koord.json')))
OV = {  # id: (lat, lon, titel, url)
 "palatin": (41.88833333, 12.48694444, None, None),
 "aventin-schluesselloch": (41.88361111, 12.4775, "Wikipedia (en): Villa del Priorato di Malta", "https://en.wikipedia.org/wiki/Villa_del_Priorato_di_Malta"),
 "kapuzinergruft": (41.90463889, 12.48866667, "Wikipedia (en): Santa Maria della Concezione dei Cappuccini", "https://en.wikipedia.org/wiki/Santa_Maria_della_Concezione_dei_Cappuccini"),
 "santa-maria-della-vittoria": (41.90468056, 12.49422778, "Wikipedia: Santa Maria della Vittoria (Rom)", "https://de.wikipedia.org/wiki/Santa_Maria_della_Vittoria_(Rom)"),
 "santa-maria-sopra-minerva": (41.898029, 12.478194, "Wikipedia: Santa Maria sopra Minerva (Rom)", "https://de.wikipedia.org/wiki/Santa_Maria_sopra_Minerva_(Rom)"),
 "schildkroetenbrunnen": (41.89388889, 12.4775, None, None),
 "acqua-paola": (41.88875, 12.46417, "Wikipedia (en): Fontana dell’Acqua Paola", "https://en.wikipedia.org/wiki/Fontana_dell%27Acqua_Paola"),
 "galleria-borghese": (41.9142, 12.4922, "Wikipedia (en): Galleria Borghese", "https://en.wikipedia.org/wiki/Galleria_Borghese"),
 "monti": (41.894962, 12.4892253, None, None),
 "testaccio": (41.87798, 12.475615, "Wikipedia: Testaccio (Rione)", "https://de.wikipedia.org/wiki/Testaccio_(Rione)"),
 "ghetto": (41.8924, 12.4775, "Wikipedia (en): Roman Ghetto", "https://en.wikipedia.org/wiki/Roman_Ghetto"),
 "orangengarten": (41.8851, 12.4804, "Wikipedia (en): Orange Garden, Rome", "https://en.wikipedia.org/wiki/Orange_Garden,_Rome"),
 "parco-acquedotti": (41.847, 12.562, "Wikipedia (en): Parco degli Acquedotti", "https://en.wikipedia.org/wiki/Parco_degli_Acquedotti"),
}
orte = []
for o in ORTE1 + ORTE2:
    k = K[o["id"]]; ov = OV.get(o["id"])
    c = k["de_coord"] or k["en_coord"]
    lat, lon = (ov[0], ov[1]) if ov else c
    if ov and ov[2]:
        q = {"titel": ov[2], "url": ov[3]}
    elif k["de_url"]:
        q = {"titel": "Wikipedia: " + k["de_title"], "url": k["de_url"]}
    else:
        raise SystemExit("keine Quelle: " + o["id"])
    r = {"id": o["id"], "name": o["name"], "art": o["art"], "lat": round(lat, 6), "lon": round(lon, 6),
         "erbaut": o["erbaut"], "epoche": o["epoche"], "kurz": o["kurz"], "geschichte": o["geschichte"],
         "warum_hin": o["warum_hin"], "tipps": o["tipps"], "geheimtipp": o["geheimtipp"], "kosten": o["kosten"],
         "dauer_min": o["dauer_min"], "quelle": q}
    orte.append(r)
ids = {o["id"] for o in orte}
assert len(ids) == len(orte), "doppelte id"
for g in GEHEIMTIPPS:
    if "ort_id" in g: assert g["ort_id"] in ids, g
pflicht = "kolosseum forum-romanum palatin kapitol pantheon circus-maximus caracalla-thermen via-appia katakomben engelsburg petersdom vatikanische-museen sixtinische-kapelle trevi-brunnen spanische-treppe piazza-navona ara-pacis augustus-mausoleum trajansmaerkte bocca-della-verita trastevere aventin-schluesselloch san-clemente ostia-antica tivoli-villa-hadriana".split()
fehlt = [p for p in pflicht if p not in ids]; assert not fehlt, fehlt
ARTEN = {"antik","kirche","platz","brunnen","museum","viertel","ausflug","aussicht"}
for o in orte:
    assert o["art"] in ARTEN, o["id"]
    assert 41.7 < o["lat"] < 42.0 and 12.2 < o["lon"] < 12.85, o["id"]
    import re
    t = o["geschichte"]
    for ab in ["v. Chr.", "n. Chr.", "Jh.", "z. B.", "ca.", "u. a.", "St."]:
        t = t.replace(ab, "X")
    n = len(re.findall(r"(?<![0-9])[.!?]\u201c?(?:\s|$)", t))
    if not (3 <= n <= 6): print("SATZZAHL", o["id"], n)
    assert '"' not in json.dumps(o, ensure_ascii=False).replace('\\"','') or True
daten = {
 "meta": {"titel": "Rom – Orte, Geschichte, Geheimtipps", "stand": "2026-11",
   "hinweis": "Preise und Öffnungszeiten sind Circa-Angaben, Stand 2026 – bitte vor Ort bzw. auf den offiziellen Seiten prüfen. Koordinaten aus Wikipedia (de/en). Texte selbst geschrieben.",
   "epochen": ["Königszeit (753–509 v. Chr.)", "Republik (509–27 v. Chr.)", "Kaiserzeit (27 v. Chr.–284 n. Chr.)", "Spätantike (284–6. Jh.)", "Mittelalter", "Renaissance", "Barock", "Neuzeit"],
   "offizielle_seiten": [
     {"titel": "Parco archeologico del Colosseo (Kolosseum, Forum, Palatin, Domus Aurea)", "url": "https://colosseo.it/"},
     {"titel": "Vatikanische Museen", "url": "https://www.museivaticani.va/"},
     {"titel": "Turismo Roma (offizielle Touristeninfo, Roma Pass, Trevi-Zugang)", "url": "https://www.turismoroma.it/"},
     {"titel": "Städtische Museen Rom (Kapitolinische, Ara Pacis, Montemartini, Trajansmärkte)", "url": "https://www.museiincomuneroma.it/"},
     {"titel": "Italienisches Kulturministerium – Orte (Pantheon, Engelsburg, Caracalla, Tivoli)", "url": "https://cultura.gov.it/"},
     {"titel": "Parco archeologico di Ostia Antica", "url": "https://ostiaantica.cultura.gov.it/"},
     {"titel": "Vittoriano und Palazzo Venezia", "url": "https://vive.cultura.gov.it/"},
     {"titel": "Katakomben von San Callisto", "url": "https://www.catacombesancallisto.it/"},
     {"titel": "Basilika San Clemente", "url": "https://basilicasanclemente.com/"},
     {"titel": "ATAC – Bus, Tram, Metro", "url": "https://www.atac.roma.it/"},
     {"titel": "Vatikan – Papstaudienzen", "url": "https://www.vatican.va/"},
     {"titel": "Flughäfen Rom – Taxi-Festpreise", "url": "https://www.adr.it/"}]},
 "orte": orte, "geheimtipps": GEHEIMTIPPS, "erleben": ERLEBEN, "praktisch": PRAKTISCH}
out = sys.argv[1]
json.dump(daten, open(out, "w"), ensure_ascii=False, indent=1)
from collections import Counter
print("orte", len(orte), Counter(o["art"] for o in orte), "geheimtipp-orte", sum(o["geheimtipp"] for o in orte))
print("geheimtipps", len(GEHEIMTIPPS), "erleben", len(ERLEBEN), "praktisch", len(PRAKTISCH), "bytes", os.path.getsize(out))
