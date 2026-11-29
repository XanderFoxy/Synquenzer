# Baut daten-roh/noten-geschuetzt.json aus ng_teil1 + ng_teil2 und prueft es
import json, sys, os, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ng_teil1, ng_teil2
ZIEL = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "daten-roh", "noten-geschuetzt.json")
lieder = ng_teil1.LIEDER + ng_teil2.LIEDER
meta = {
  "stand": "2026-11-29",
  "art": "Recherche (Rohdaten) für den Bereich „Klaviernoten“ – geschützte Weihnachtslieder",
  "regel": "Keine Noten, Texte oder Bilder kopiert – nur beschrieben und offiziell verlinkt.",
  "schutz_hinweis": "schutz_bis = Schätzung nach deutscher/EU-Regel: Ende des 70. Kalenderjahres nach dem Tod des letzten Urhebers (bei Liedern mit Text: Komponist und Texter zusammen, § 65 UrhG). schutz_usa_bis = für Werke vor 1978: 95 Jahre ab Veröffentlichung. Ob in Deutschland für US-Werke ein Schutzfristenvergleich gilt (Abkommen von 1892), ist rechtlich umstritten. Keine Rechtsberatung. Bearbeitungen (Arrangements, Transkriptionen) haben eigenen Schutz – auch bei freien Melodien.",
  "link_arten": "produktseite = konkrete Händler-/Verlagsseite aus der Recherche; suchlink = Suche beim Händler (Format nicht live geprüft, da diese Seiten aus der Arbeitsumgebung gesperrt waren). Keine Affiliate-Links.",
  "schwierigkeit": "leicht / mittel / schwer – grobe eigene Einschätzung des Originals bzw. der Ausgabe",
  "anzahl": len(lieder),
  "anzahl_geschuetzt_de": sum(1 for l in lieder if l["geschuetzt_de"]),
}
out = {"meta": meta, "lieder": lieder}

# Pruefung
fehler = []
ids = [l["id"] for l in lieder]
if len(ids) != len(set(ids)): fehler.append("doppelte id")
PFLICHT = ["id","titel","komponist","texter","jahr","rechteinhaber_verlag","schutz_bis","original_noten",
           "beruehmteste_arrangements","schwierigkeit_original","hinweis","quellen"]
url_re = re.compile(r"^https://[^\s]+$")
for l in lieder:
    for k in PFLICHT:
        if k not in l: fehler.append(l["id"]+": fehlt "+k)
    if l["schwierigkeit_original"] not in ("leicht","mittel","schwer"): fehler.append(l["id"]+": schwierigkeit")
    for a in l["beruehmteste_arrangements"]:
        if a["fuer_wen"] not in ("leicht","mittel","schwer"): fehler.append(l["id"]+": fuer_wen")
        if not url_re.match(a["link"]["url"]): fehler.append(l["id"]+": arr-url")
    ol = l["original_noten"]["link"]
    if ol is not None and not url_re.match(ol["url"]): fehler.append(l["id"]+": orig-url")
    for q in l["quellen"]:
        if not url_re.match(q): fehler.append(l["id"]+": quelle "+q)
    if not l["quellen"]: fehler.append(l["id"]+": keine quellen")
    if l["geschuetzt_de"] and l["schutz_bis"] is not None and l["schutz_bis"] < 2026: fehler.append(l["id"]+": schutz_bis < 2026 aber geschuetzt")
    if not l["geschuetzt_de"] and (l["schutz_bis"] is None or l["schutz_bis"] >= 2026): fehler.append(l["id"]+": frei aber schutz_bis")
    if l["geschuetzt_de"] and not l["beruehmteste_arrangements"]: fehler.append(l["id"]+": keine arrangements")
    txt = json.dumps(l, ensure_ascii=False)
    if "xander" in txt.lower(): fehler.append(l["id"]+": Name in Daten")
if len(lieder) < 25: fehler.append("weniger als 25")
if fehler:
    print("FEHLER:", *fehler, sep="\n  "); sys.exit(1)
os.makedirs(os.path.dirname(ZIEL), exist_ok=True)
with open(ZIEL, "w", encoding="utf-8") as f:
    json.dump(out, f, ensure_ascii=False, indent=1)
# Rueck-Lesen
d = json.load(open(ZIEL, encoding="utf-8"))
print("OK", os.path.abspath(ZIEL), "Lieder:", len(d["lieder"]), "geschuetzt_de:", meta["anzahl_geschuetzt_de"], "Bytes:", os.path.getsize(ZIEL))
