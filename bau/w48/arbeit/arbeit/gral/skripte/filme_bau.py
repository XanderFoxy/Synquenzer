# Baut daten/filme-doku.json aus filme_teil1.py + filme_teil2.py und prüft es
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from filme_teil1 import KAT1
from filme_teil2 import KAT2

ZIEL = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "daten", "filme-doku.json")

daten = {
    "bereich": "Filme, Serien und Dokus",
    "stand": "Nov 2026",
    "hinweise": [
        "Auswahl nach Kritiker-Konsens (Rotten Tomatoes inkl. der RT25-Kritikerliste 2023, Sight-&-Sound-Umfrage 2022 des BFI, IMDb- und Letterboxd-Wertungen, große Preise) und nach dem, was in Film-Foren immer wieder empfohlen wird.",
        "Reddit selbst war für die Recherche-Werkzeuge gesperrt. ‚worauf_die_leute_schwoeren‘ gibt daher sinngemäß wieder, was in Foren häufig gesagt wird (aus Wissen) oder was Presseartikel aus Reddit-Threads zusammenfassen – keine wörtlichen Zitate.",
        "‚Gral‘ = das Werk, auf das sich Kritik und Publikum eines Genres am ehesten einigen. ‚Preis-Leistung‘ = das Werk mit dem meisten Wert für wenig Geld oder Zeit – oft kostenlos (YouTube-Upload des Herstellers, Mediathek) oder ohne Aufpreis im verbreiteten Abo. ‚Geheimtipp‘ = hervorragend, aber deutlich weniger bekannt; bietet für denselben Preis mehr.",
        "horrorfrei: true = kein Horrorfilm und keine Grusel-/Schockeffekte; Gewalt oder verstörende Inhalte stehen trotzdem in ‚inhalt_hinweis‘. ‚grenzfall‘ = kein Horror, aber deutlich gruselige Stimmung. Reine Horrorfilme wurden bewusst nicht aufgenommen (Xander mag keinen Horror).",
        "FSK-Angaben stammen aus Wissen und sind vor dem Kauf zu prüfen; wo keine angegeben ist, wurde sie nicht geprüft.",
        "wo_sehen_de: Streaming-Lizenzen wechseln ständig. Konkret belegt (Stand 2026) sind nur die Angaben mit Quelle (Breaking Bad bei Netflix Mitte 2026, HBO Max seit 13.01.2026 in DE, kostenlose YouTube-Uploads von Unser Planet, AlphaGo und The Thinking Game, Netflix-Eigenproduktionen). Für alles andere führt der JustWatch-Link zum aktuellen Stand.",
        "Preise: ca., Stand Nov 2026, geschätzt (Blu-ray bzw. digitaler Kauf/Leihe), nicht einzeln geprüft; 0 = kostenlos oder ohne Aufpreis im genannten Abo.",
        "Links: Amazon.de-Suchlinks ohne Affiliate, JustWatch-Suche (Deutschland), Letterboxd- bzw. Wikipedia-Suche; Hersteller-/Anbieterseiten, wo bekannt (Blender, WWF, Google DeepMind, Kurzgesagt).",
        "Bilder: keine – Filmplakate und Standbilder sind urheberrechtlich geschützt, passende frei lizenzierte Wikimedia-Bilder gibt es dafür nicht.",
    ],
    "kategorien": KAT1 + KAT2,
}

# ---- Prüfung ----
fehler = []
ids = [k["id"] for k in daten["kategorien"]]
if len(ids) < 8: fehler.append("weniger als 8 Kategorien")
if len(set(ids)) != len(ids): fehler.append("doppelte ids")
PFLICHT = ["id", "name", "warum_wichtig", "gral", "preis_leistung", "geheimtipp", "alternativen", "worauf_achten", "vermeiden", "quellen", "sicherheit", "neu_pruefen"]
for k in daten["kategorien"]:
    for f in PFLICHT:
        if f not in k: fehler.append(f"{k['id']}: {f} fehlt")
    for rolle in ("gral", "preis_leistung", "geheimtipp"):
        w = k[rolle]
        for f in ("produkt", "preis_ca_eur", "warum", "links", "einzigartig", "horrorfrei", "wo_sehen_de"):
            if f not in w: fehler.append(f"{k['id']}.{rolle}: {f} fehlt")
        e = w.get("einzigartig", {})
        for f in ("was_nur_er_kann", "gegenueber", "beleg"):
            if not e.get(f): fehler.append(f"{k['id']}.{rolle}.einzigartig.{f} leer")
        if w.get("horrorfrei") not in (True, False, "grenzfall"): fehler.append(f"{k['id']}.{rolle}: horrorfrei ungültig")
        if not isinstance(w.get("preis_ca_eur"), (int, float)): fehler.append(f"{k['id']}.{rolle}: preis keine Zahl")
        for l in w.get("links", []):
            if not l["url"].startswith("https://"): fehler.append(f"{k['id']}.{rolle}: url {l['url']}")
            if "tag=" in l["url"] or "affiliate" in l["url"].lower(): fehler.append(f"{k['id']}.{rolle}: Affiliate? {l['url']}")
        if len(w.get("links", [])) < 2: fehler.append(f"{k['id']}.{rolle}: <2 links")
    if "worauf_die_leute_schwoeren" not in k["geheimtipp"]: fehler.append(f"{k['id']}: geheimtipp.worauf_die_leute_schwoeren fehlt")
    if not (3 <= len(k["worauf_achten"]) <= 5): fehler.append(f"{k['id']}: worauf_achten {len(k['worauf_achten'])}")
    if k["sicherheit"] not in ("belegt", "teilweise", "aus_wissen"): fehler.append(f"{k['id']}: sicherheit")
    for qq in k["quellen"]:
        if qq["art"] not in ("test", "reddit", "hersteller", "presse"): fehler.append(f"{k['id']}: quellen-art")
        if not qq["url"].startswith("https://"): fehler.append(f"{k['id']}: quelle url")
    for a in k["alternativen"]:
        for f in ("produkt", "wofuer", "preis_ca_eur"):
            if f not in a: fehler.append(f"{k['id']}: alternative {f}")

if fehler:
    print("FEHLER:\n" + "\n".join(fehler)); sys.exit(1)

os.makedirs(os.path.dirname(ZIEL), exist_ok=True)
with open(ZIEL, "w", encoding="utf-8") as fh:
    json.dump(daten, fh, ensure_ascii=False, indent=1)
# Rücklese-Prüfung
d2 = json.load(open(ZIEL, encoding="utf-8"))
print("OK", os.path.abspath(ZIEL), os.path.getsize(ZIEL), "Bytes,", len(d2["kategorien"]), "Kategorien:", ", ".join(ids))
