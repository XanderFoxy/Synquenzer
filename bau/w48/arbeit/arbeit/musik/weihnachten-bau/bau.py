# Baut weihnachten.json aus teil_a/b/c und prüft die Struktur.
import json, glob, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import yt, wp
import teil_a, teil_b, teil_c

HIER = os.path.dirname(os.path.abspath(__file__))
ZIEL = os.path.join(HIER, "..", "daten", "weihnachten.json")

# echte Artikel-URLs aus den abgerufenen Wikipedia-Daten
urls = {}
for lang in ("en", "de"):
    for f in glob.glob(os.path.join(HIER, f"wiki_{lang}", "*.json")):
        d = json.load(open(f, encoding="utf-8"))
        if d.get("titel") and d.get("url"):
            urls[(lang, d["titel"])] = d["url"]; urls[(lang, d["angefragt"])] = d["url"]

ART_REC = {"Single", "Album", "EP"}
ART_LIEDGUT = {"Erstdruck", "Uraufführung", "Textentstehung", "Entstehung", "Handschrift", "Komposition", "EP"}
KAUF_ART = {"original", "naechstes_original", "compilation"}
ORDNUNG = {"klassiker": 0, "pop": 1, "deutsch": 2, "carol": 3}

lieder = teil_a.LIEDER + teil_b.LIEDER + teil_c.LIEDER
fehler, ids = [], set()
out = []
for L in lieder:
    L = dict(L)
    i = L["id"]
    if i in ids: fehler.append("doppelt: " + i)
    ids.add(i)
    q = []
    for lang, t in L.pop("wiki"):
        q.append(urls.get((lang, t)) or wp(lang, t))
    L["quellen"] = q
    if L["typ"] == "liedgut":
        L["video"] = {"url": yt(L["titel"].split(" (")[0]), "art": "suche",
                      "hinweis": "YouTube-Suche – für Volks-/Kirchenlieder gibt es kein offizielles Originalvideo."}
    else:
        L["video"] = {"url": yt(f'{L["interpret"].split(" (")[0].split(" / ")[0]} {L["titel"].split(" (")[0]} official'), "art": "suche",
                      "hinweis": "YouTube-Suche. Offizielle Videos laufen meist über den Kanal des Künstlers oder Labels (Häkchen/„Official“). Direkte Video-Links waren von hier aus nicht prüfbar."}
    L.setdefault("ungeprueft", [])
    # Prüfungen
    for k in ("titel", "interpret", "jahr", "kaufen", "komponist_texter", "entstehung", "noten", "hintergrund", "quellen", "sicherheit"):
        if L.get(k) in (None, "", []): fehler.append(f"{i}: {k} fehlt")
    if L["sicherheit"] not in ("geprüft", "aus_wissen"): fehler.append(f"{i}: sicherheit")
    e = L.get("erstveroeffentlichung")
    if e:
        erlaubt = ART_REC if L["typ"] == "interpretenlied" else (ART_REC | ART_LIEDGUT)
        if e["art"] not in erlaubt: fehler.append(f"{i}: erst.art {e['art']}")
    for kf in L["kaufen"]:
        if kf["art"] not in KAUF_ART: fehler.append(f"{i}: kauf.art")
        if not kf["link"].startswith("https://"): fehler.append(f"{i}: link")
    if not isinstance(L["noten"].get("gemeinfrei"), bool): fehler.append(f"{i}: noten.gemeinfrei")
    for w in L["weitere_bekannte_fassungen"]:
        if w["sicherheit"] not in ("geprüft", "aus_wissen"): fehler.append(f"{i}: weitere.sicherheit")
    reihen = ["id", "titel", "typ", "gruppe", "interpret", "jahr", "chart", "erstveroeffentlichung", "original_album", "kaufen",
              "video", "komponist_texter", "entstehung", "noten", "hintergrund", "weitere_bekannte_fassungen", "quellen", "sicherheit", "ungeprueft"]
    rest = [k for k in L if k not in reihen]
    if rest: fehler.append(f"{i}: unbekannte Felder {rest}")
    out.append({k: L[k] for k in reihen})

out.sort(key=lambda x: (ORDNUNG[x["gruppe"]], x["jahr"], x["titel"]))
n = len(out); g = sum(1 for x in out if x["sicherheit"] == "geprüft")
voll = sum(1 for x in out if x["sicherheit"] == "geprüft" and not x["ungeprueft"])

daten = {
  "bereich": "Weihnachtslieder – die schönsten und bekanntesten (international und deutsch)",
  "stand": "Nov 2026",
  "erstellt": "2026-11-29",
  "anzahl": n,
  "statistik": {"geprueft": g, "davon_ganz_ohne_offene_punkte": voll, "aus_wissen": n - g,
                 "anteil_geprueft_prozent": round(100 * g / n, 1),
                 "nach_gruppe": {k: sum(1 for x in out if x["gruppe"] == k) for k in ORDNUNG}},
  "regel_original_finder": [
    "1. Interpret: wer das Lied als Erster zum Hit machte (bei Liedgut ohne Original-Interpret: typ 'liedgut').",
    "2. Kaufen in der frühesten Veröffentlichung dieses Interpreten: Original-Single oder ursprüngliches Album (art 'original').",
    "3. Ist das digital nicht zu haben: nächstliegende originale Quelle, z. B. eigenes Album des Künstlers (art 'naechstes_original').",
    "4. Compilations/Sampler nur als letzter Ausweg, dann markiert (art 'compilation'). Ausnahme: Wenn ein Sampler selbst die Erstveröffentlichung war, steht das im Hinweis.",
    "5. Neuaufnahmen derselben Künstler sind kein Original – Hinweise darauf stehen im jeweiligen Kauf-Hinweis."
  ],
  "felder_erklaerung": {
    "typ": "'interpretenlied' = Lied mit Hit-Interpret; 'liedgut' = Volks-, Kirchen- oder Kinderlied ohne Original-Interpret.",
    "gruppe": "klassiker (bis 1960er), pop (1966 bis heute), deutsch, carol (internationale Weihnachtslieder ohne Interpret).",
    "jahr": "Jahr der Hit-Veröffentlichung; bei Liedgut: Entstehungs- bzw. Erstdruckjahr (teils ungefähr, siehe Hinweis).",
    "chart": "Höchstplatz in der Haupt-Hitparade des Landes (oder in der genannten Liste); 'wochen' = Wochen auf diesem Höchstplatz, null wenn nicht geprüft. 'weitere' = andere Länder.",
    "erstveroeffentlichung.art": "Single | Album | EP; bei Liedgut auch Erstdruck, Uraufführung, Textentstehung, Handschrift, Komposition.",
    "kaufen.link_typ": "'suche' = Apple-Music-Suchlink (direkte Album-Links waren nicht prüfbar, siehe offene_punkte).",
    "noten.gemeinfrei": "Bezogen auf Deutschland/EU (70 Jahre nach dem Tod des letzten Urhebers). Bearbeitungen und Übersetzungen können eigenen Schutz haben.",
    "sicherheit": "'geprüft' = Kernangaben (Interpret, Jahr, Erstveröffentlichung, Label, Album) mit der verlinkten Wikipedia-Seite abgeglichen; 'aus_wissen' = nicht belegt. 'ungeprueft' nennt einzelne Angaben, die trotz 'geprüft' nicht belegt werden konnten.",
    "weitere_bekannte_fassungen": "Spätere berühmte Fassungen anderer (oder Neuaufnahmen desselben Künstlers) – nicht das Original."
  },
  "allgemeine_hinweise": [
    "'A Christmas Gift for You from Philles Records' (1963, später '… from Phil Spector') ist ein Label-Album mit mehreren Interpreten, aber für die Ronettes, Crystals und Darlene Love die Erstveröffentlichung – also 'original', kein Sampler.",
    "'Christmas with the Rat Pack' (2002) ist eine spätere Zusammenstellung mit Liedern von Frank Sinatra, Dean Martin und Sammy Davis Jr. – nur als Ausweg (compilation).",
    "Sammy Davis Jr.: Ein eigener großer Weihnachtshit ließ sich nicht belegen; seine Weihnachtsaufnahmen findet man vor allem auf Sammlungen wie 'Christmas with the Rat Pack'. Deshalb kein eigener Eintrag.",
    "Bing Crosbys 'Merry Christmas' (1945) ist streng genommen eine Zusammenstellung seiner Singles – aber von ihm selbst und seit 1945 durchgehend erhältlich; hier als 'naechstes_original' gewertet.",
    "Dean Martin hat zwei Weihnachtsalben: 'A Winter Romance' (Capitol, 1959) und 'The Dean Martin Christmas Album' (Reprise, 1966, später auch 'A Very Cool Christmas'). Viele Lieder gibt es von ihm in beiden Fassungen.",
    "Ella Fitzgerald: 'Ella Wishes You a Swinging Christmas' (Verve, 1960) ist ihr eigenes Weihnachtsalbum – für ihre Fassungen die originale Quelle. Titelliste hier nicht einzeln geprüft.",
    "Frank Sinatra: Erstes Weihnachtsalbum 'A Jolly Christmas from Frank Sinatra' (Capitol, 1957), 1965 umbenannt in 'The Sinatra Christmas Album'."
  ],
  "offene_punkte": [
    "Direkte Apple-Music-Links: Die Suche über die iTunes-Schnittstelle war aus dieser Umgebung gesperrt; alle Kauf-Links sind Suchlinks (music.apple.com/de/search). Die App könnte die Links später auf dem iPhone über die öffentliche iTunes-Suche auflösen.",
    "Offizielle YouTube-Videos: nicht prüfbar (YouTube gesperrt) – nur Suchlinks.",
    "IMSLP, Wikimedia Commons, Musicnotes und Hal Leonard waren nicht erreichbar; die Noten-Links sind Suchlinks im üblichen Format dieser Seiten, die genauen Treffer sind ungeprüft.",
    "Discogs/MusicBrainz waren gesperrt; Belege stammen aus Wikipedia (englisch/deutsch)."
  ],
  "lieder": out,
}

if fehler:
    print("FEHLER:\n" + "\n".join(fehler)); sys.exit(1)
os.makedirs(os.path.dirname(ZIEL), exist_ok=True)
with open(ZIEL, "w", encoding="utf-8") as f:
    json.dump(daten, f, ensure_ascii=False, indent=1)
print(f"geschrieben: {os.path.abspath(ZIEL)}  Lieder={n}  geprüft={g} ({daten['statistik']['anteil_geprueft_prozent']} %)  ohne offene Punkte={voll}")
print(daten["statistik"]["nach_gruppe"])
