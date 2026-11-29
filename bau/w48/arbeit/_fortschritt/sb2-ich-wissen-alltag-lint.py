#!/usr/bin/env python3
"""Lint für meinen SB2-Teil: quellen füllen (nur leere oder FUELLEN), Links, Größen, Frontmatter, Datenschutz. Nur lokal."""
import os, re, sys, importlib.util
S = "/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad"
V = S + "/zweites-gehirn-v2"
spec = importlib.util.spec_from_file_location("bau", S + "/_fortschritt/sb2-ich-wissen-alltag-bau.py")
bau = importlib.util.module_from_spec(spec); sys.argv = ["x", "__nichts__"]; spec.loader.exec_module(bau)
MEINE = ["20-bereiche/ich/" + x for x in ["_moc.md","denkweise.md","kommunikation.md","arbeitsweise.md","staerken-und-werte.md","mindset-und-reflexion.md","wie-man-ihm-hilft.md","zusammenarbeit-mit-ki.md"]]
MEINE += ["30-wissen/" + x for x in ["_moc.md","religion-und-philosophie.md","psychologie-menschenkenntnis.md","rhetorik-und-schlagfertigkeit.md","rom-und-antike.md","fotografie-und-bild.md","kochen-und-reisen.md","filme-und-serien.md","lesen.md","technik-und-ki.md"]]
MEINE += ["20-bereiche/alltag/_moc.md","20-bereiche/alltag/lebensumstaende.md","20-bereiche/gesundheit-und-psyche/_moc.md","20-bereiche/gesundheit-und-psyche/gesundheit-und-ruhe.md","20-bereiche/gesundheit-und-psyche/belastung-und-grenzen.md"]
MEINE += ["20-bereiche/geld-und-amt/" + x for x in ["_moc.md","geld-ueberblick.md","amt-und-schriftverkehr.md","sparen-und-angebote.md","krypto-und-trading.md"]]
MEINE += ["20-bereiche/beziehungen/_moc.md","20-bereiche/beziehungen/menschen-als-rollen.md"]
SB1 = {"20-bereiche/geld-und-amt/geld-ueberblick.md": ["SB1 alltag/lebensumstaende.md"],
       "20-bereiche/geld-und-amt/amt-und-schriftverkehr.md": ["SB1 alltag/lebensumstaende.md"],
       "20-bereiche/beziehungen/menschen-als-rollen.md": ["SB1 alltag/lebensumstaende.md"],
       "20-bereiche/geld-und-amt/_moc.md": ["SB1 alltag/README.md"], "20-bereiche/gesundheit-und-psyche/_moc.md": ["SB1 alltag/README.md"],
       "20-bereiche/beziehungen/_moc.md": ["SB1 alltag/README.md"], "30-wissen/_moc.md": ["SB1 wissen/README.md"]}
# geplante Pfade aus dem Plan (Ordnerbaum + Zuordnung)
plan = open(V + "/_PLAN-STRUKTUR.md", encoding="utf-8").read()
GEPLANT = set(re.findall(r"`((?:\d\d-[a-z0-9-]+/)[a-z0-9/_.-]+\.md)`", plan))
GEPLANT |= {"10-projekte/_moc.md","10-projekte/the-wall-fertig.md","10-projekte/weihnachtssong.md","10-projekte/apps-logik-pruefen.md",
            "10-projekte/alltag-ordnen.md","10-projekte/zweites-gehirn-v2.md","log.md","index.md","README.md","AGENTS.md","ueber-mich.md",
            "20-bereiche/entwicklung/_moc.md","20-bereiche/entwicklung/ziele.md","20-bereiche/entwicklung/potenzial.md","99-system/pflege.md",
            "99-system/widersprueche.md","99-system/datenschutz-pruefung.md","90-archiv/sb1/wissen-verweis.md"}
TABU = r"Emmy|Maram|Frank[eo]\b|Graupner|Fuchs|Alexander|Döbeln|Doebeln|Chemnitz|Mittelsachsen|Bethanien|Blumenstr|043A|08002|IBAN\s*[:=]|DE\d{2}\s?\d{4}|Kundennummer\s*:|BG-Nummer\s*:|Rößchengrund"
fehler = 0
for rel in MEINE:
    p = os.path.join(V, rel)
    if not os.path.exists(p):
        print("FEHLT DATEI", rel); fehler += 1; continue
    s = open(p, encoding="utf-8").read()
    m = re.match(r"---\n(.*?)\n---\n", s, re.S)
    fm = m.group(1); body = s[m.end():]
    if re.search(r"^quellen: \[\]$", fm, re.M) or "FUELLEN" in fm or rel.endswith("amt-und-schriftverkehr.md"):
        q = bau.zeitstempel(body) + ["40-quellen/nachrichten-2026-11.md"] + SB1.get(rel, [])
        fm = re.sub(r"^quellen: .*$", "quellen: [" + ", ".join(bau.yq(x) for x in q) + "]", fm, flags=re.M)
        s = "---\n" + fm + "\n---\n" + body
        open(p, "w", encoding="utf-8").write(s)
    for feld in ["title","type","bereich","tags","status","stand","sicherheit","quellen","sensibel","summary"]:
        if not re.search(r"^%s: " % feld, fm, re.M):
            print("FRONTMATTER", rel, feld); fehler += 1
    for ts in re.findall(r'"(2026-\d\d-\d\dT\d\d:\d\d)"', fm):
        if ts not in bau.QTS: print("ZEITSTEMPEL", rel, ts); fehler += 1
    if "\nTeil von: [" not in body: print("TEIL VON", rel); fehler += 1
    if "\n## Verwandt\n" not in body: print("VERWANDT", rel); fehler += 1
    for ziel in re.findall(r"\]\(([^)\s]+)\)", body):
        if ziel.startswith("http"): continue
        z = os.path.normpath(os.path.join(os.path.dirname(rel), ziel.split("#")[0]))
        if not os.path.exists(os.path.join(V, z)):
            print("LINK %s -> %s %s" % (rel, z, "(geplant, anderer Agent)" if z in GEPLANT else "TOT")); fehler += (z not in GEPLANT)
    n = s.count("\n"); b = len(s.encode())
    grenze = (80, 99999) if rel.endswith("_moc.md") else (250, 20000)
    ziel_g = (60, 99999) if rel.endswith("_moc.md") else (150, 12000)
    flag = "UEBER GRENZE" if (n > grenze[0] or b > grenze[1]) else ("ueber Ziel" if (n > ziel_g[0] or b > ziel_g[1]) else "")
    if flag == "UEBER GRENZE": fehler += 1
    t = re.findall(TABU, s)
    if t: print("DATENSCHUTZ", rel, set(t)); fehler += 1
    sens = re.search(r"^sensibel: (\w+)", fm, re.M).group(1)
    print("%-58s %4d Z %6d B sensibel=%s %s" % (rel, n, b, sens, flag))
print("FEHLER:", fehler)
