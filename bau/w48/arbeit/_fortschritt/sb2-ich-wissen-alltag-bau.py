#!/usr/bin/env python3
"""SB2-Umbau, Teil Ich + Wissen + Alltag + Gesundheit/Psyche + Geld/Amt/Recht + Beziehungen.
Nur lokal. Liest zweites-gehirn/ (unverändert), schreibt nur in zweites-gehirn-v2/ in die Plan-Pfade dieses Teils."""
import os, re, sys

S = "/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad"
ALT = os.path.join(S, "zweites-gehirn")
NEU = os.path.join(S, "zweites-gehirn-v2")
STAND = "2026-11-29"

QTS = set()
TAGE = {}
with open(os.path.join(ALT, "_quellen/xander-nachrichten.md"), encoding="utf-8") as f:
    for line in f:
        m = re.match(r"^### (2026-(\d\d)-(\d\d)T\d\d:\d\d)", line)
        if m:
            QTS.add(m.group(1))
            TAGE.setdefault((int(m.group(2)), int(m.group(3))), set()).add(m.group(1))

B = "20-bereiche/"
TITEL = {
    B + "ich/_moc.md": "Ich", B + "ich/denkweise.md": "Denkweise", B + "ich/kommunikation.md": "Kommunikation",
    B + "ich/arbeitsweise.md": "Arbeitsweise", B + "ich/staerken-und-werte.md": "Stärken und Werte",
    B + "ich/mindset-und-reflexion.md": "Mindset und Reflexion", B + "ich/wie-man-ihm-hilft.md": "Wie man ihm hilft",
    B + "ich/zusammenarbeit-mit-ki.md": "Zusammenarbeit mit KI",
    B + "gesundheit-und-psyche/_moc.md": "Gesundheit und Psyche",
    B + "gesundheit-und-psyche/gesundheit-und-ruhe.md": "Gesundheit und Ruhe",
    B + "gesundheit-und-psyche/belastung-und-grenzen.md": "Belastung und Grenzen",
    B + "geld-und-amt/_moc.md": "Geld, Amt und Recht", B + "geld-und-amt/geld-ueberblick.md": "Geld-Überblick",
    B + "geld-und-amt/amt-und-schriftverkehr.md": "Amt und Schriftverkehr",
    B + "geld-und-amt/sparen-und-angebote.md": "Sparen und Angebote",
    B + "geld-und-amt/krypto-und-trading.md": "Krypto und Trading",
    B + "beziehungen/_moc.md": "Beziehungen", B + "beziehungen/menschen-als-rollen.md": "Menschen als Rollen",
    B + "alltag/_moc.md": "Alltag", B + "alltag/lebensumstaende.md": "Lebensumstände",
    B + "musik/_moc.md": "Musik", B + "musik/lernpfad.md": "Lernpfad Musik", B + "musik/stil.md": "Stil",
    B + "musik/geraete.md": "Geräte", B + "musik/effekte.md": "Effekte", B + "musik/songs.md": "Songs",
    B + "apps/_moc.md": "Apps", B + "apps/ideen-und-geschaeft.md": "Ideen und Geschäft", B + "apps/atem.md": "Atem (App)",
    B + "apps/mein-vorteil.md": "Mein Vorteil (App)", B + "apps/mein-amt.md": "Mein Amt (App)",
    B + "apps/koran-faktencheck.md": "Koran im Faktencheck (App)", B + "apps/rom.md": "Rom (App)",
    B + "apps/weltkueche.md": "Weltküche (App)", B + "apps/erfinder-check.md": "Erfinder-Check (App)",
    B + "apps/bildwerk.md": "Bildwerk (App)", B + "apps/wie-ich-ticke.md": "Wie ich ticke (App)",
    B + "apps/kaninchenbau.md": "Kaninchenbau (App)", B + "apps/gesangstrainer.md": "Gesangstrainer (App)",
    B + "apps/feinschliff.md": "Feinschliff (App)",
    B + "entwicklung/ziele.md": "Ziele", B + "entwicklung/kompetenz-landkarte.md": "Kompetenz-Landkarte",
    B + "entwicklung/einstufungsfragen.md": "Einstufungsfragen",
    B + "entwicklung/einstufungsfragen-themen.md": "Einstufungsfragen (Themen)",
    B + "entwicklung/offene-fragen.md": "Offene Fragen", B + "entwicklung/potenzial.md": "Potenzial",
    "00-inbox/neuigkeiten.md": "Neuigkeiten", "AGENTS.md": "AGENTS.md", "index.md": "Index",
    "ueber-mich.md": "Über mich", "90-archiv/sb1/wissen-verweis.md": "alte Datei wissen.md (Archiv)",
    "10-projekte/alltag-ordnen.md": "Projekt: Alltag ordnen",
    "30-wissen/_moc.md": "Wissen", "30-wissen/religion-und-philosophie.md": "Religion und Philosophie",
    "30-wissen/psychologie-menschenkenntnis.md": "Psychologie und Menschenkenntnis",
    "30-wissen/rhetorik-und-schlagfertigkeit.md": "Rhetorik und Schlagfertigkeit",
    "30-wissen/rom-und-antike.md": "Rom und Antike", "30-wissen/fotografie-und-bild.md": "Fotografie und Bild",
    "30-wissen/kochen-und-reisen.md": "Kochen und Reisen", "30-wissen/filme-und-serien.md": "Filme und Serien",
    "30-wissen/lesen.md": "Lesen", "30-wissen/technik-und-ki.md": "Technik und KI",
}

ROOT = {
    "ziele.md": B + "entwicklung/ziele.md", "kompetenz-landkarte.md": B + "entwicklung/kompetenz-landkarte.md",
    "FRAGEN-AN-XANDER.md": B + "entwicklung/einstufungsfragen.md", "offene-fragen.md": B + "entwicklung/offene-fragen.md",
    "potenzial.md": B + "entwicklung/potenzial.md", "neuigkeiten.md": "00-inbox/neuigkeiten.md",
    "zusammenarbeit-mit-ki.md": B + "ich/zusammenarbeit-mit-ki.md", "FUER-KI.md": "AGENTS.md", "README.md": "README.md",
    "INHALT.md": "index.md", "PRUEFUNG.md": "99-system/datenschutz-pruefung.md", "wissen.md": "90-archiv/sb1/wissen-verweis.md",
    "ich/aengste-und-grenzen.md": B + "gesundheit-und-psyche/belastung-und-grenzen.md",
    "wissen/README.md": "30-wissen/_moc.md", "alltag/README.md": B + "alltag/_moc.md",
    "alltag/gesundheit-und-ruhe.md": B + "gesundheit-und-psyche/gesundheit-und-ruhe.md",
    "alltag/krypto-und-trading.md": B + "geld-und-amt/krypto-und-trading.md",
    "alltag/sparen-und-angebote.md": B + "geld-und-amt/sparen-und-angebote.md",
    "alltag/lebensumstaende.md": B + "alltag/lebensumstaende.md", "projekte/README.md": B + "apps/_moc.md",
    "musik": B + "musik/_moc.md", "wissen": "30-wissen/_moc.md", "alltag": B + "alltag/_moc.md", "ich": B + "ich/_moc.md",
}

def alt_nach_neu(p):
    if p in ROOT:
        return ROOT[p]
    for pre, ziel in (("ich/", B + "ich/"), ("musik/", B + "musik/"), ("wissen/", "30-wissen/"),
                      ("projekte/", B + "apps/"), ("alltag/", B + "alltag/")):
        if p.startswith(pre):
            return ziel + p[len(pre):]
    return None

def aufloesen(alt_dir, ref):
    """Verweis aus SB1 -> NEU-Pfad. Erst relativ zum Ordner, dann ab zweites-gehirn/ (so stand es in wissen/)."""
    for kand in (os.path.normpath(os.path.join(alt_dir, ref)), os.path.normpath(ref)):
        if kand.startswith(".."):
            continue
        if os.path.exists(os.path.join(ALT, kand)):
            return alt_nach_neu(kand.rstrip("/"))
    return None

def rel(von, nach):
    return os.path.relpath(nach, os.path.dirname(von))

def link(von, nach, label=None):
    assert nach in TITEL or label, nach
    return "[%s](%s)" % (label or TITEL[nach], rel(von, nach))

def platzhalter(text, neu):
    def f(m):
        teile = m.group(1).split("|")
        return link(neu, teile[0], teile[1] if len(teile) > 1 else None)
    return re.sub(r"\{\{L:([^}]+)\}\}", f, text)

def ersetze_links(text, alt_dir, neu, fehlt):
    def code(m):
        t = m.group(1)
        k = re.fullmatch(r"([a-z0-9-]+\.pages\.dev)(/[A-Za-z0-9/_-]*)?", t)
        if k:
            return "[%s](https://%s)" % (t, t)
        if t.endswith(".md") or t.endswith("/"):
            z = aufloesen(alt_dir, t)
            if z is None:
                fehlt.append(t)
                return m.group(0)
            return link(neu, z)
        return m.group(0)
    def md(m):
        label, ziel = m.group(1), m.group(2)
        if ziel.startswith("http") or not ziel.endswith(".md"):
            return m.group(0)
        z = aufloesen(alt_dir, ziel)
        if z is None:
            fehlt.append(ziel)
            return m.group(0)
        return link(neu, z, None if label.endswith(".md") else label)
    text = re.sub(r"\[([^\]\n]+)\]\(([^)\s]+)\)", md, text)  # erst Markdown-Links (SB1), dann Backticks
    return re.sub(r"`([^`\n]+)`", code, text)

def zeitstempel(text):
    out, datum = [], None
    for m in re.finditer(r"(\d{1,2})\.(\d{1,2})\.(?!\d)|(?<![\d,.:])(\d{2}):(\d{2})(?![\d:])", text):
        if m.group(1):
            datum = (int(m.group(2)), int(m.group(1)))
            tage = TAGE.get(datum, set())
            if len(tage) == 1:  # Tag mit nur einer Nachricht (25.11.)
                ts = next(iter(tage))
                if ts not in out:
                    out.append(ts)
        elif datum:
            ts = "2026-%02d-%02dT%s:%s" % (datum[0], datum[1], m.group(3), m.group(4))
            if ts in QTS and ts not in out:
                out.append(ts)
    return sorted(out)

def yq(s):
    return '"' + s.replace('\\', '\\\\').replace('"', '\\"') + '"'

def frontmatter(d, body, alt_rel):
    quellen = zeitstempel(body) + ["40-quellen/nachrichten-2026-11.md"] + ["SB1 " + a for a in alt_rel]
    v = re.search(r"\bvermutlich\b", body) or re.search(r"\boffen\b", body, re.I)
    z = ["---", "title: " + yq(d["title"]), "type: " + d["type"], "bereich: " + d["bereich"],
         "tags: [" + ", ".join(d["tags"]) + "]", "status: aktiv", "stand: " + STAND,
         "erstellt: " + d.get("erstellt", "2026-11-23"),
         "sicherheit: " + ("gemischt" if v else "sicher"),
         "quellen: [" + ", ".join(yq(x) for x in quellen) + "]",
         "sensibel: " + ("true" if d.get("sensibel") else "false"),
         "summary: " + yq(d["summary"]), "---"]
    return "\n".join(z) + "\n"

def baue(alt_rel, d):
    alt_dir = os.path.dirname(alt_rel)
    neu = d["neu"]
    with open(os.path.join(ALT, alt_rel), encoding="utf-8") as f:
        src = f.read()
    zeilen = src.split("\n")
    assert zeilen[0].startswith("# "), alt_rel
    h1 = d.get("h1", zeilen[0][2:])
    rest = "\n".join(zeilen[1:]).lstrip("\n")
    for alt, neu_t in d.get("sonder", []):
        if alt.startswith("RE:"):
            neu_r, n = re.subn(alt[3:], lambda m: neu_t, rest, flags=re.S)
            assert n == 1, (alt_rel, alt[:60], n)
            rest = neu_r
        else:
            assert rest.count(alt) == 1, (alt_rel, alt[:60], rest.count(alt))
            rest = rest.replace(alt, neu_t)
    fehlt = []
    rest = ersetze_links(rest, alt_dir, neu, fehlt)
    rest = platzhalter(rest, neu)
    moc = os.path.join(os.path.dirname(neu), "_moc.md")
    kopf = "# " + h1 + "\n\nTeil von: " + link(neu, moc) + "\n\n"
    if d.get("kopf"):
        kopf += platzhalter(d["kopf"], neu) + "\n\n"
    verwandt = "\n".join("- " + link(neu, z) + (": " + t if t else "") for z, t in d["verwandt"])
    rest = rest.rstrip("\n")
    if d.get("anhang"):
        rest += "\n\n" + platzhalter(d["anhang"], neu).rstrip("\n")
    body = rest + "\n\n## Verwandt\n" + verwandt + "\n"
    voll = kopf + body
    out = frontmatter(d, voll, d.get("alt_quellen", [alt_rel])) + "\n" + voll
    ziel = os.path.join(NEU, neu)
    os.makedirs(os.path.dirname(ziel), exist_ok=True)
    with open(ziel, "w", encoding="utf-8") as f:
        f.write(out)
    return neu, fehlt, out.count("\n"), len(out.encode("utf-8"))

I = B + "ich/"
W = "30-wissen/"
G = B + "gesundheit-und-psyche/"
GA = B + "geld-und-amt/"
BZ = B + "beziehungen/"
AL = B + "alltag/"
AP = B + "apps/"
E = B + "entwicklung/"

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sb2_ich_wissen_alltag_daten import DATEIEN  # noqa: E402

if __name__ == "__main__":
    nur = sys.argv[1:]
    for alt_rel, d in DATEIEN.items():
        if nur and alt_rel not in nur:
            continue
        neu, fehlt, n, b = baue(alt_rel, d)
        print("%-55s %4d Z %6d B %s" % (neu, n, b, ("FEHLT: " + ", ".join(fehlt)) if fehlt else ""))
