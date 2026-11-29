# Baustein f9: fallbeispiele.json zusammenführen und prüfen
# Aufruf: python3 -I _bau/f0_quellen.py && python3 -I _bau/f1_hauptfall.py && python3 -I _bau/f2_kurzfaelle.py && python3 -I _bau/f9_zusammen.py
import json, os, re, sys

D = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
def load(n):
    with open(os.path.join(D, n), encoding="utf-8") as f:
        return json.load(f)

quellen = load("_f0_quellen.json")
haupt = load("_f1_hauptfall.json")
kurz = load("_f2_kurzfaelle.json")
rep = load("reparatur.json")

STATUS = {
 "belegt": "In den verlinkten Quellen belegt (meist aus Suchauszug, Seite nicht abgerufen).",
 "belegt-widerspruechlich": "Belegt, aber Quellen widersprechen sich; Text nennt den Widerspruch.",
 "teilweise": "Teilweise belegt, z. B. nur durch Forum, Händler- oder Fan-Angabe.",
 "unbestaetigt": "Hinweis aus einer Quelle, Passung oder Übertragbarkeit nicht bestätigt.",
 "unbelegt-typisch": "Allgemein übliche Bauweise oder Vorgehensweise, für dieses Gerät nicht belegt.",
 "offen": "Nicht geklärt; als offene Frage behandeln.",
 "nicht-gefunden": "Gesucht, aber nichts gefunden."
}

out = {
 "meta": {
  "titel": "Elektronik-Werkstatt: Fallbeispiele alter Geräte",
  "version": 1,
  "stand": "2026-11-29",
  "sprache": "de",
  "zweck": "Fallbeispiele für die Lern- und Reparatur-App: ein ausführlicher Fall (Arranger-Keyboard mit zerbrochenem Display) und drei kurze Fälle. Alle Fälle sind gleichrangig; der Umfang unterscheidet sich nur, weil es zum ausführlichen Fall mehr zu klären gab.",
  "gehoert_zu": "reparatur.json (Verweise auf deren Bäume, Fehler, Ersatzteil-Wege und Sicherheitsregeln)",
  "hinweise": [
   "Oberflächentexte enthalten keine Marken- oder Produktnamen. Modellnamen und Teilenummern-Suchbegriffe stehen nur in geraet.suchbegriffe; Quellentitel und Links können sie enthalten.",
   "Jede Aussage hat einen status (siehe status). Unsicheres ist markiert, nichts davon als Tatsache anzeigen.",
   "Quellen wurden per Websuche gefunden; die Seiten selbst waren in der Bau-Umgebung meist nicht abrufbar (quellen.*.abgerufen = false). Vor dem Verlinken in der App einmal öffnen.",
   "Preise sind Momentaufnahmen aus Suchtreffern (November 2026), keine Angebote.",
   "Werkstätten und Dienste: Stand aus Artikeln und Verzeichnissen, nicht angerufen.",
   "Plan-Schritte mit gefahr 'netz' oder 'hochspannung' in der App sichtbar warnen."
  ],
  "status": STATUS,
  "schema": {
   "faelle": "Liste. Jeder Fall: {id, umfang ('ausfuehrlich'|'kurz'), titel, kurz, geraet{art, zeit, suchbegriffe, baujahr, ...}, ..., plan[], offene_fragen[], verweise[]}.",
   "aussage": "{text, status, quellen[], wert?, hinweis?, verweis?, erkennen[]?, tun[]?, wege[]?, gefahr?, schaetzung?}",
   "plan_schritt": "{nr, titel, ziel?, tun[]?, faelle[]? (nur Schadenseinschätzung: {id, wenn, dann, status, hinweis?, schwierigkeit?, verweise?, quellen?}), achtung[]?, gefahr?, verweise[]?, quellen[]?}",
   "verweise": "'baum:<id>', 'fehler:<id>', 'sicherheit:<id>', 'beschaffen:<id>', 'nachbau:<id>' – ids aus reparatur.json.",
   "quellen": "Objekt id -> {titel, url, art, sprache, abgerufen, hinweis?}; gleiche ids wie in reparatur.json haben identische Einträge."
  },
  "zaehler": {}
 },
 "faelle": [haupt] + kurz,
 "quellen": quellen
}

# ---------- Prüfungen ----------
fehler = []
ids_rep = {
 "baum": {x["id"] for x in rep["baeume"]},
 "fehler": {x["id"] for x in rep["fehler"]},
 "sicherheit": {x["id"] for x in rep["sicherheit"]},
 "beschaffen": {x["id"] for x in rep["ersatzteile"]["beschaffen"]},
 "nachbau": {x["id"] for x in rep["ersatzteile"]["nachbau"]},
}
benutzt = set()

def walk(o, pfad, ui=True):
    if isinstance(o, dict):
        for k, v in o.items():
            p = pfad + "." + k
            if k == "quellen" and isinstance(v, list):
                for q in v:
                    benutzt.add(q)
                    if q not in quellen:
                        fehler.append("Quelle fehlt: %s in %s" % (q, p))
            elif k in ("verweis", "verweise"):
                for r in (v if isinstance(v, list) else [v]):
                    art, _, rid = r.partition(":")
                    if art not in ids_rep or rid not in ids_rep[art]:
                        fehler.append("Verweis ungültig: %s in %s" % (r, p))
            elif k == "status" and isinstance(v, str) and pfad.count(".") > 0:
                if v not in STATUS:
                    fehler.append("Status unbekannt: %s in %s" % (v, p))
            if k == "belegt_bei_anderen":
                for q in v:
                    benutzt.add(q)
                    if q not in quellen:
                        fehler.append("Quelle fehlt: %s in %s" % (q, p))
            if k not in ("quellen", "verweis", "verweise", "belegt_bei_anderen", "id"):
                walk(v, p, ui and k != "suchbegriffe")
    elif isinstance(o, list):
        for i, v in enumerate(o):
            walk(v, "%s[%d]" % (pfad, i), ui)
    elif isinstance(o, str) and ui:
        if MARKEN.search(o):
            fehler.append("Markenname in Oberflächentext: %s -> %r" % (pfad, o[:90]))
        if EMOJI.search(o):
            fehler.append("Emoji: %s" % pfad)

MARKEN = re.compile(r"\b(Yamaha|Korg|Nintendo|NES|Kurzweil|Roland|Casio|Gotek|FlashFloppy|Nalbantov|Portatone|PSR|Tyros|Wavestation|eBay|Reverb|Full ?Compass|Newhaven|Vishay)\b", re.I)
EMOJI = re.compile("[\U0001F300-\U0001FAFF☀-➿️]")

walk(out["faelle"], "faelle")

# Quellen selbst: Pflichtfelder, URL-Form
for k, v in quellen.items():
    for f in ("titel", "url", "art", "sprache", "abgerufen"):
        if f not in v:
            fehler.append("Quelle %s ohne %s" % (k, f))
    if not v["url"].startswith("https://"):
        fehler.append("Quelle %s ohne https" % k)
    if k in rep["quellen"]:
        for f in ("titel", "url", "art", "sprache"):
            if rep["quellen"][k][f] != v[f]:
                fehler.append("Quelle %s weicht von reparatur.json ab (%s)" % (k, f))
unbenutzt = sorted(set(quellen) - benutzt)

# eindeutige Fall-ids, Plan-Nummern fortlaufend
fids = [f["id"] for f in out["faelle"]]
if len(set(fids)) != len(fids):
    fehler.append("Fall-ids doppelt")
for f in out["faelle"]:
    nrs = [s["nr"] for s in f["plan"]]
    if nrs != list(range(nrs[0], nrs[0] + len(nrs))):
        fehler.append("Plan-Nummern %s: %s" % (f["id"], nrs))

if unbenutzt:
    # unbenutzte Quellen sind kein Fehler, aber werden entfernt, damit nichts Totes mitkommt
    for k in unbenutzt:
        del quellen[k]

st = {}
def zaehle(o):
    if isinstance(o, dict):
        if "status" in o and isinstance(o["status"], str) and o["status"] in STATUS:
            st[o["status"]] = st.get(o["status"], 0) + 1
        for v in o.values(): zaehle(v)
    elif isinstance(o, list):
        for v in o: zaehle(v)
zaehle(out["faelle"])
out["meta"]["zaehler"] = {
 "faelle": len(out["faelle"]),
 "plan_schritte": sum(len(f["plan"]) for f in out["faelle"]),
 "weitere_fehler_hauptfall": len(haupt["weitere_fehler"]),
 "offene_fragen": sum(len(f.get("offene_fragen", [])) + len(f.get("modernes_ersatzdisplay", {}).get("offene_fragen", [])) for f in out["faelle"]),
 "quellen": len(quellen),
 "status": st
}

if fehler:
    print("FEHLER:")
    for x in fehler: print(" -", x)
    sys.exit(1)

ziel = os.path.join(D, "fallbeispiele.json")
with open(ziel, "w", encoding="utf-8") as f:
    json.dump(out, f, ensure_ascii=False, indent=1)
# Gegenprobe: neu einlesen
with open(ziel, encoding="utf-8") as f:
    json.load(f)
print("OK", ziel, os.path.getsize(ziel), "Bytes")
print("unbenutzte Quellen entfernt:", unbenutzt)
print(json.dumps(out["meta"]["zaehler"], ensure_ascii=False))
