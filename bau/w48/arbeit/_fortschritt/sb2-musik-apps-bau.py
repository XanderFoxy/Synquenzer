#!/usr/bin/env python3
"""SB2-Umbau, Teil Musik + Apps. Nur lokal. Liest zweites-gehirn/ (unverändert), schreibt zweites-gehirn-v2/20-bereiche/{musik,apps}/."""
import os, re, sys

S = "/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad"
ALT = os.path.join(S, "zweites-gehirn")
NEU = os.path.join(S, "zweites-gehirn-v2")
STAND = "2026-11-29"

# Zeitstempel, die als Überschrift in den Quellen stehen
QTS = set()
with open(os.path.join(ALT, "_quellen/xander-nachrichten.md"), encoding="utf-8") as f:
    for line in f:
        m = re.match(r"^### (2026-\d\d-\d\dT\d\d:\d\d)", line)
        if m:
            QTS.add(m.group(1))

# Titel aller Ziele (NEU-Pfad relativ zu v2) fuer Link-Beschriftungen
TITEL = {
    "20-bereiche/musik/stil.md": "Stil", "20-bereiche/musik/songs.md": "Songs",
    "20-bereiche/musik/produktion.md": "Produktion", "20-bereiche/musik/mastering.md": "Mastering",
    "20-bereiche/musik/effekte.md": "Effekte", "20-bereiche/musik/lernpfad.md": "Lernpfad",
    "20-bereiche/musik/geraete.md": "Geräte", "20-bereiche/musik/_moc.md": "Musik",
    "20-bereiche/apps/_moc.md": "Apps", "20-bereiche/apps/zeitleiste.md": "Zeitleiste",
    "20-bereiche/apps/ideen-und-geschaeft.md": "Ideen und Geschäft",
    "20-bereiche/apps/synquenzer.md": "Synquenzer", "20-bereiche/apps/ms-2000.md": "MS 2000",
    "20-bereiche/apps/the-wall.md": "The Wall (App)", "20-bereiche/apps/meine-songs.md": "Meine Songs",
    "20-bereiche/apps/mischpult.md": "Mischpult", "20-bereiche/apps/gesangstrainer.md": "Gesangstrainer",
    "20-bereiche/apps/klavier.md": "Klavier", "20-bereiche/apps/deutsch-mit-xander.md": "Deutsch mit Xander",
    "20-bereiche/apps/feinschliff.md": "Feinschliff", "20-bereiche/apps/rom.md": "Rom",
    "20-bereiche/apps/koran-faktencheck.md": "Koran im Faktencheck",
    "20-bereiche/apps/erfinder-check.md": "Erfinder-Check", "20-bereiche/apps/kaninchenbau.md": "Kaninchenbau",
    "20-bereiche/apps/wie-ich-ticke.md": "Wie ich ticke", "20-bereiche/apps/mein-vorteil.md": "Mein Vorteil",
    "20-bereiche/apps/atem.md": "Atem", "20-bereiche/apps/weltkueche.md": "Weltküche",
    "20-bereiche/apps/mein-amt.md": "Mein Amt", "20-bereiche/apps/bildwerk.md": "Bildwerk",
    "20-bereiche/apps/ton-post.md": "Ton-Post", "20-bereiche/apps/tiktok-ideenbuch.md": "TikTok-Ideenbuch",
    "20-bereiche/apps/uebersicht.md": "Übersicht",
    "20-bereiche/entwicklung/ziele.md": "Ziele",
    "20-bereiche/entwicklung/kompetenz-landkarte.md": "Kompetenz-Landkarte",
    "20-bereiche/entwicklung/einstufungsfragen.md": "Einstufungsfragen",
    "20-bereiche/entwicklung/einstufungsfragen-themen.md": "Einstufungsfragen (Themen)",
    "20-bereiche/ich/denkweise.md": "Denkweise", "20-bereiche/ich/staerken-und-werte.md": "Stärken und Werte",
    "20-bereiche/ich/arbeitsweise.md": "Arbeitsweise",
    "20-bereiche/gesundheit-und-psyche/gesundheit-und-ruhe.md": "Gesundheit und Ruhe",
    "20-bereiche/geld-und-amt/sparen-und-angebote.md": "Sparen und Angebote",
    "20-bereiche/geld-und-amt/krypto-und-trading.md": "Krypto und Trading",
    "20-bereiche/geld-und-amt/amt-und-schriftverkehr.md": "Amt und Schriftverkehr",
    "20-bereiche/geld-und-amt/_moc.md": "Geld und Amt",
    "30-wissen/technik-und-ki.md": "Technik und KI", "30-wissen/fotografie-und-bild.md": "Fotografie und Bild",
    "30-wissen/religion-und-philosophie.md": "Religion und Philosophie",
    "30-wissen/rom-und-antike.md": "Rom und Antike", "30-wissen/kochen-und-reisen.md": "Kochen und Reisen",
    "30-wissen/filme-und-serien.md": "Filme und Serien",
    "AGENTS.md": "AGENTS.md", "99-system/widersprueche.md": "Widersprüche",
    "10-projekte/the-wall-fertig.md": "Projekt: The Wall fertig",
    "10-projekte/weihnachtssong.md": "Projekt: Weihnachtssong",
}

# ALT-Verweis (wie im Text, je Quellordner) -> NEU-Pfad
def ziel_fuer(alt_dir, ref):
    p = os.path.normpath(os.path.join(alt_dir, ref))  # relativ zu zweites-gehirn/
    tab = {
        "ziele.md": "20-bereiche/entwicklung/ziele.md",
        "kompetenz-landkarte.md": "20-bereiche/entwicklung/kompetenz-landkarte.md",
        "FRAGEN-AN-XANDER.md": "20-bereiche/entwicklung/einstufungsfragen.md",
        "FUER-KI.md": "AGENTS.md",
        "wissen/README.md": "20-bereiche/entwicklung/einstufungsfragen-themen.md",  # Einordnungs-Fragen (Plan §5 wissen/README)
        "alltag/gesundheit-und-ruhe.md": "20-bereiche/gesundheit-und-psyche/gesundheit-und-ruhe.md",
        "alltag/sparen-und-angebote.md": "20-bereiche/geld-und-amt/sparen-und-angebote.md",
        "alltag/krypto-und-trading.md": "20-bereiche/geld-und-amt/krypto-und-trading.md",
        "alltag/lebensumstaende.md": "20-bereiche/geld-und-amt/amt-und-schriftverkehr.md",  # nur in mein-amt (Behördenkram §2)
        "projekte/README.md": "20-bereiche/apps/_moc.md",
    }
    if p in tab:
        return tab[p]
    if p.startswith("musik/"):
        return "20-bereiche/" + p
    if p.startswith("projekte/"):
        return "20-bereiche/apps/" + p[len("projekte/"):]
    if p.startswith("ich/"):
        return "20-bereiche/" + p
    if p.startswith("wissen/"):
        return "30-wissen/" + p[len("wissen/"):]
    return None

FALSCH = {"atem.pages.dev", "bildwerk.pages.dev", "feinschliff.pages.dev", "the-wall.pages.dev", "uebersicht.pages.dev"}

def rel(von_neu, nach_neu):
    return os.path.relpath(nach_neu, os.path.dirname(von_neu))

def link(von_neu, nach_neu, label=None):
    return "[%s](%s)" % (label or TITEL.get(nach_neu, os.path.basename(nach_neu)), rel(von_neu, nach_neu))

def ersetze(text, alt_dir, neu_pfad, fehlt):
    def code(m):
        t = m.group(1)
        k = re.fullmatch(r"([a-z0-9-]+\.pages\.dev)(/[A-Za-z0-9/_-]*)?", t)
        if k:
            if k.group(1) in FALSCH and not k.group(2):
                return m.group(0)
            return "[%s](https://%s)" % (t, t)
        if t.endswith(".md"):
            if t in ("CLAUDE.md", "SPIELSYSTEM.md", "PFLEGE.md"):
                return m.group(0)  # Dateien in den App-Repos, nicht im Gehirn
            z = ziel_fuer(alt_dir, t)
            if z is None:
                fehlt.append(t)
                return m.group(0)
            return link(neu_pfad, z)
        return m.group(0)
    return re.sub(r"`([^`\n]+)`", code, text)

def zeitstempel(text):
    out, datum = [], None
    for m in re.finditer(r"(\d{1,2})\.(\d{1,2})\.(?!\d)|(?<![\d,.:])(\d{2}):(\d{2})(?![\d:])", text):
        if m.group(1):
            datum = (int(m.group(2)), int(m.group(1)))
        elif datum:
            ts = "2026-%02d-%02dT%s:%s" % (datum[0], datum[1], m.group(3), m.group(4))
            if ts in QTS and ts not in out:
                out.append(ts)
    return sorted(out)

def sicherheit(text):
    v = re.search(r"\bvermutlich\b", text)
    o = re.search(r"\boffen\b", text, re.I)
    return "gemischt" if (v or o) else "sicher"

def yq(s):
    return '"' + s.replace('\\', '\\\\').replace('"', '\\"') + '"'

def frontmatter(d, body, alt_rel):
    q = zeitstempel(body)
    quellen = q + ["40-quellen/nachrichten-2026-11.md", "SB1 " + alt_rel]
    z = ["---",
         "title: " + yq(d["title"]),
         "type: " + d["type"],
         "bereich: " + d["bereich"],
         "tags: [" + ", ".join(d["tags"]) + "]",
         "status: aktiv",
         "stand: " + STAND]
    if d.get("erstellt"):
        z.append("erstellt: " + d["erstellt"])
    z += ["sicherheit: " + sicherheit(body),
          "quellen: [" + ", ".join(yq(x) for x in quellen) + "]",
          "sensibel: " + ("true" if d.get("sensibel") else "false"),
          "summary: " + yq(d["summary"])]
    if d["type"] == "app":
        kl = d["kurzlink"]
        z.append("kurzlink: " + ("[" + ", ".join(yq(x) for x in kl) + "]" if isinstance(kl, list) else yq(kl)))
        z.append("version: " + yq(d["version"]))
        z.append("gruppe: " + d["gruppe"])
    z.append("---")
    return "\n".join(z) + "\n"

def baue(alt_rel, d):
    alt_dir = os.path.dirname(alt_rel)
    bereich_dir = "20-bereiche/musik" if alt_dir == "musik" else "20-bereiche/apps"
    neu_pfad = bereich_dir + "/" + os.path.basename(alt_rel)
    with open(os.path.join(ALT, alt_rel), encoding="utf-8") as f:
        src = f.read()
    zeilen = src.split("\n")
    assert zeilen[0].startswith("# "), alt_rel
    h1 = zeilen[0][2:]
    rest = "\n".join(zeilen[1:]).lstrip("\n")
    stand_zeile = None
    m = re.fullmatch(r"(.*?) \((Stand [^)]*)\)", h1)
    if m:
        h1, stand_zeile = m.group(1), m.group(2) + "."
    fehlt = []
    # Sonderfaelle vor der allgemeinen Ersetzung
    for alt, neu in d.get("sonder", []):
        assert alt in rest, (alt_rel, alt)
        rest = rest.replace(alt, neu)
    rest = ersetze(rest, alt_dir, neu_pfad, fehlt)
    moc = "_moc.md"
    teil = "Teil von: [%s](%s)" % ("Musik" if alt_dir == "musik" else "Apps", moc)
    kopf = "# " + h1 + "\n\n" + teil + "\n\n"
    if stand_zeile:
        kopf += stand_zeile + "\n"
    verwandt = "\n".join("- " + link(neu_pfad, z) + (": " + t if t else "") for z, t in d["verwandt"])
    rest = rest.rstrip("\n")
    if "\n## Verwandt\n" in "\n" + rest + "\n":
        body = rest + "\n" + verwandt + "\n"
    else:
        body = rest + "\n\n## Verwandt\n" + verwandt + "\n"
    voll_text = kopf + body
    fm = frontmatter(d, src, alt_rel)
    out = fm + "\n" + voll_text
    ziel = os.path.join(NEU, neu_pfad)
    os.makedirs(os.path.dirname(ziel), exist_ok=True)
    with open(ziel, "w", encoding="utf-8") as f:
        f.write(out)
    return neu_pfad, fehlt, out.count("\n"), len(out.encode("utf-8"))

M = "20-bereiche/musik/"
A = "20-bereiche/apps/"
P = "10-projekte/"
E = "20-bereiche/entwicklung/"

DATEIEN = {
 # ---------------- MUSIK ----------------
 "musik/stil.md": dict(title="Sein Stil", type="notiz", bereich="musik", erstellt="2026-11-29",
   tags=["stil", "synth-pop", "dark-wave", "ebm", "vorbilder"],
   summary="Sein Stil: dunkler Synth-Pop mit 80er-Seele (Moll, großer Chor im Refrain, eigener Gegengesang); Genres, Vorbilder, Handschrift und die Fachwörter für seine Linien, mit Belegen.",
   verwandt=[(M+"songs.md", "seine Songs, The Wall im Detail"), (M+"produktion.md", "wie er produziert"),
             (M+"mastering.md", "Referenz gleich laut hören"), (A+"synquenzer.md", "wo seine Linien entstehen")]),
 "musik/songs.md": dict(title="Songs", type="notiz", bereich="musik", erstellt="2026-11-23",
   tags=["songs", "the-wall", "weihnachtslied", "remixe", "release"],
   summary="Stand je Song (The Wall v13b wartet auf sein Okay, Weihnachtslied wartet auf seine Spuren, zwei Songs nicht angefangen), The Wall im Detail, Skizzen, Remixe und Ziele rund um die Songs.",
   verwandt=[(A+"the-wall.md", "Ablage und Gesang-Werkstatt"), (P+"the-wall-fertig.md", ""),
             (P+"weihnachtssong.md", ""), (A+"meine-songs.md", "Stand je Schritt"), (M+"produktion.md", "")]),
 "musik/produktion.md": dict(title="Musikproduktion", type="notiz", bereich="musik", erstellt="2026-11-23",
   tags=["produktion", "cubasis", "iphone", "gesang", "klangideal"],
   summary="Wie er nur am iPhone in Cubasis produziert: Werkzeuge, Ablauf vom Loop zum Song, seine Regeln für Gesang, Chor und Original-Effekte, Klangideal, Handschrift und was ihn an Werkzeugen frustriert.",
   verwandt=[(M+"stil.md", ""), (M+"effekte.md", ""), (M+"mastering.md", ""), (M+"geraete.md", ""), (A+"synquenzer.md", "")]),
 "musik/mastering.md": dict(title="Mastering: seine Zweifel, seine Fragen, klare Antworten", type="notiz", bereich="musik", erstellt="2026-11-29",
   tags=["mastering", "lautheit", "referenz", "stem-mastering", "bass"],
   summary="Seine Zweifel und acht Fragen zum Mastern mit klaren Antworten und Übungen, seine Fragen aus The Wall mit Messwerten und ein Zahlen-Spickzettel; Stufe Mastering vermutlich 2 von 5.",
   verwandt=[(M+"effekte.md", ""), (M+"lernpfad.md", "Übungsschritte 0 bis 6"), (A+"mischpult.md", "messen und vergleichen"), (M+"songs.md", "")]),
 "musik/effekte.md": dict(title="Effekte verstehen, von Null an", type="notiz", bereich="musik", erstellt="2026-11-29",
   tags=["effekte", "eq", "kompressor", "hall", "delay"],
   summary="Jeder Effekt (Klangfarbe, Dynamik, Raum, Breite, Werkzeuge für die Stimme) mit Bild, Regeln und Bezug zu seinem Stil, dazu seine Cubasis-Gesangskette und kurze Hörübungen.",
   verwandt=[(M+"mastering.md", ""), (M+"produktion.md", "Klangideal"), (M+"lernpfad.md", "")]),
 "musik/lernpfad.md": dict(title="Lernpfad Musikproduktion: von Null bis sicher", type="notiz", bereich="musik", erstellt="2026-11-29",
   tags=["lernpfad", "mischen", "mastern", "gesang", "musiktheorie"],
   summary="Lernweg Mischen und Mastern in Übungsschritten 0 bis 6 an seinen eigenen Songs, vermutete Standort-Karte seiner Musik-Fähigkeiten, Nebenpfade Gesang, Theorie und Sounddesign sowie Standortfragen.",
   verwandt=[(E+"kompetenz-landkarte.md", "Stufen 0 bis 5"), (M+"mastering.md", ""), (A+"gesangstrainer.md", ""), (A+"klavier.md", "")]),
 "musik/geraete.md": dict(title="Geräte und Apps", type="notiz", bereich="musik", erstellt="2026-11-29",
   tags=["geraete", "synthesizer", "iphone", "musik-apps", "strom"],
   summary="Seine Geräte (iPhone 12 Pro Max, Cubasis, AG06, RØDECaster, Synthesizer mit Strom-Angaben), Wunschliste, seine Musik-Apps mit Kurzlinks und die Grenzen der Technik; alles muss am iPhone gehen.",
   verwandt=[(M+"produktion.md", ""), (A+"_moc.md", "alle Apps"), (A+"ms-2000.md", "Nachbau des microKORG")]),
 # ---------------- APPS ----------------
 "projekte/zeitleiste.md": dict(title="Zeitleiste 2026", type="notiz", bereich="apps",
   tags=["zeitleiste", "apps", "verlauf", "muster"],
   summary="Zeitleiste 2026 seiner Apps und Songs vom ältesten Song-Projekt (15.02.) bis zum 29.11., mit Mustern: Bau-Schübe, nachts unter Zeitdruck, Fokus von Klangtechnik zu fertigen Songs und zum Teilen.",
   verwandt=[(A+"_moc.md", "alle Apps heute"), ("20-bereiche/ich/arbeitsweise.md", ""), (A+"ideen-und-geschaeft.md", "")]),
 "projekte/ideen-und-geschaeft.md": dict(title="Ideen und Geschäft: wie seine Seiten etwas einbringen können", type="notiz", bereich="apps", erstellt="2026-11-29",
   tags=["geschaeft", "spenden", "teilen", "nebenverdienst", "route"],
   summary="Seine Ideen vom 29.11., mit Seiten wie Rom und Weltküche etwas dazuzuverdienen (Spendenknopf, Teilen in Facebook-Gruppen, persönliche Route), was vor dem Start zu klären ist und offene Fragen.",
   sonder=[("Verwandt: `../wissen/technik-und-ki.md` (Abschnitt 4), `../alltag/sparen-und-angebote.md` (Abschnitt 5), `../ziele.md`.\n", "")],
   verwandt=[("30-wissen/technik-und-ki.md", "Abschnitt 4"), ("20-bereiche/geld-und-amt/sparen-und-angebote.md", "Abschnitt 5"),
             (E+"ziele.md", ""), (A+"rom.md", ""), (A+"weltkueche.md", "")]),
 "projekte/synquenzer.md": dict(title="Synquenzer", type="app", bereich="apps", kurzlink="https://synquenzer.pages.dev", version="4.96.2", gruppe="musik",
   tags=["musik-app", "sequenzer", "synth", "gesang"],
   summary="Seine Musik-App auf dem iPhone (Clips, Szenen, Song, Gesang, Video, bis 16 Spuren, VA/FM/WT/MS 2000); offen: Gesangs-Fähnchen sicher machen.",
   verwandt=[(A+"ms-2000.md", ""), (M+"songs.md", ""), (M+"produktion.md", "")]),
 "projekte/ms-2000.md": dict(title="MS 2000 (Klangerzeuger im Synquenzer)", type="app", bereich="apps", kurzlink="https://synquenzer.pages.dev", version="RADIAS-Teile 1–3 (Synquenzer 4.94–4.96)", gruppe="musik",
   tags=["synth", "microkorg", "synquenzer", "engine"],
   summary="Nachbau seines microKORG mit den Fähigkeiten des MS2000 als Engine im Synquenzer, mit seinen verbindlichen Entscheidungen vom 25.10.; offen: klarer Weg zur Engine und fertige Optik.",
   verwandt=[(A+"synquenzer.md", ""), (M+"geraete.md", "das echte Gerät"), ("20-bereiche/ich/denkweise.md", "")]),
 "projekte/the-wall.md": dict(title="The Wall (Song, Ablage und Gesang-Werkstatt)", type="app", bereich="apps",
   kurzlink=["https://the-wall-song.pages.dev", "https://the-wall-song.pages.dev/werkstatt3"], version="v13b fertig, wartet; v11 online", gruppe="musik",
   tags=["the-wall", "song", "gesang-werkstatt", "ablage"],
   summary="Ablage und Gesang-Werkstatt zu seinem Song The Wall; v13b wartet auf sein Okay, offen sind Intonation, Gegengesang, das fertige Cubasis-Projekt und das Master-Preset.",
   verwandt=[(M+"songs.md", "ausführlich"), (P+"the-wall-fertig.md", "baut auf der Wunschliste auf"), (A+"meine-songs.md", ""), (M+"mastering.md", "")]),
 "projekte/meine-songs.md": dict(title="Meine Songs", type="app", bereich="apps", kurzlink="https://meine-songs.pages.dev", version="läuft (seit 23.11.)", gruppe="musik",
   tags=["songs", "mastering", "ueberblick"],
   summary="Mastering-Stand aller Songs an einem Ort, mit Lautheits-Ziel und „Brauche ich von dir“; Ziel: die Songs veröffentlichen und live spielen.",
   verwandt=[(M+"songs.md", ""), (A+"the-wall.md", ""), (A+"ton-post.md", "Spuren schicken")]),
 "projekte/mischpult.md": dict(title="Mischpult (App)", type="app", bereich="apps", kurzlink="https://mischpult.pages.dev", version="0.2", gruppe="musik",
   tags=["mischen", "mastering", "lautheit", "stems"],
   summary="App zum Mischen und Mastern von Stems und zum Messen der Lautheit, Messwerte ohne Ton an Claude; seit 23.11. keine neuen Wünsche.",
   verwandt=[(M+"mastering.md", ""), (M+"effekte.md", ""), (A+"meine-songs.md", "")]),
 "projekte/gesangstrainer.md": dict(title="Gesangstrainer", type="app", bereich="apps", kurzlink="https://gesangstrainer.pages.dev", version="0.2.0", gruppe="musik",
   tags=["gesang", "vokale", "stimmlage", "uebungen"],
   summary="Gesangsschule an seinen eigenen Songs (Vokale aus dem Liedtext, Lernweg je Songteil, Stimmlage); offen: Führung mit Takt, Lied zerlegen, Fehler bei Unterbrechungen.",
   verwandt=[(M+"lernpfad.md", "Nebenpfad Gesang"), (A+"atem.md", "Einsingen, Lampenfieber"), (M+"songs.md", "")]),
 "projekte/klavier.md": dict(title="Klavier-Lernhilfe mit Noten-Scanner", type="app", bereich="apps",
   kurzlink=["https://klavier-lernhilfe.pages.dev", "https://noten-scanner.pages.dev"], version="Scanner eingebaut (29.11.)", gruppe="musik",
   tags=["klavier", "noten", "bassschluessel", "noten-scanner"],
   summary="Noten lesen und nachspielen mit mitlaufender Tastatur, farbigen Akkordtönen und Noten-Scanner; offen: genauere Erkennung, alles in einer App, Übungen für den Bassschlüssel.",
   verwandt=[(M+"geraete.md", ""), (M+"lernpfad.md", "Nebenpfad Musiktheorie")]),
 "projekte/deutsch-mit-xander.md": dict(title="Deutsch mit Xander (Livestream-Klassenzimmer)", type="app", bereich="apps", kurzlink="https://deutsch-mit-xander.pages.dev", version="Fassung 888 (14.11.)", gruppe="lernen",
   tags=["deutsch", "unterricht", "livestream", "spiel"],
   summary="Sein Livestream-Klassenzimmer mit Unterricht von A1 bis C2 und dem Spiel „Deutsch zum Überleben“; Ziele: als Erster dieses Spielprinzip, Tempo und Verbindung zuerst, Unterricht als Einkommen.",
   sonder=[("(`../INHALT.md`, Widersprüche)", "(`WIDERSPRUECHE`)")],
   verwandt=[(E+"ziele.md", "Unterricht als Einkommen")]),
 "projekte/feinschliff.md": dict(title="Feinschliff (Deutsch C2)", type="app", bereich="apps", kurzlink="https://feinschliff-app.pages.dev", version="0.6.0", gruppe="lernen",
   tags=["deutsch", "c2", "lernerin", "uebungen"],
   summary="Deutsch C1/C2 in 10-Minuten-Runden mit 176 Übungen, gebaut für eine Lernerin aus seinem Umfeld, deren Wünsche Vorrang haben.",
   verwandt=[(A+"deutsch-mit-xander.md", ""), (E+"ziele.md", "")]),
 "projekte/rom.md": dict(title="Rom", type="app", bereich="apps", kurzlink="https://rom-app.pages.dev", version="1", gruppe="lernen",
   tags=["rom", "geschichte", "teilen", "route"],
   summary="Römische Geschichte spielerisch lernen und Rom entdecken (Zeitstrahl, Quiz, 67 Orte); Ziele: teilen mit kleinem Spendenknopf, echte Fotos, persönliche Route, Aufgaben laufen von selbst weiter.",
   verwandt=[("30-wissen/rom-und-antike.md", ""), (A+"ideen-und-geschaeft.md", ""), (A+"weltkueche.md", "")]),
 "projekte/koran-faktencheck.md": dict(title="Koran im Faktencheck", type="app", bereich="apps", kurzlink="https://koran-faktencheck.pages.dev", version="1.1 laut Übersicht; Fassung 2 vermutlich fertig", gruppe="lernen",
   tags=["religion", "koran", "faktencheck", "oeffentlich"],
   summary="Der ganze Koran (Arabisch und Deutsch) mit kritischer Einordnung je Stelle, öffentlich und nach seinen Regeln; offen: arabische Zählung, Farbrahmen mit Legende, Sprunglinks zu Widersprüchen.",
   verwandt=[("30-wissen/religion-und-philosophie.md", ""), (A+"erfinder-check.md", "gleiches Muster: Wahrheit mit Quellen"), (A+"kaninchenbau.md", "getrennt halten")]),
 "projekte/erfinder-check.md": dict(title="Erfinder-Check", type="app", bereich="apps", kurzlink="https://erfinder-check.pages.dev", version="139 Erfindungen", gruppe="lernen",
   tags=["erfindungen", "geschichte", "faktencheck", "teilen"],
   summary="Wer war es wirklich: 139 Erfindungen mit den wahren Vorläufern, Zeitleiste, Quellen und Diskussions-Karte; offen: mehr Breite oder mehr Tiefe.",
   verwandt=[(A+"koran-faktencheck.md", ""), (A+"ideen-und-geschaeft.md", "Karten zum Teilen")]),
 "projekte/kaninchenbau.md": dict(title="Kaninchenbau", type="app", bereich="apps", kurzlink="https://kaninchenbau.pages.dev", version="0.2.2", gruppe="lernen",
   tags=["lernen", "interessen", "quiz"],
   summary="Lernen nach seinen Interessen in kurzen Fragerunden mit Prozentwert und Interessen-Karte; offen: automatisch weiter nach jeder Antwort, getrennt vom Koran-Check halten.",
   verwandt=[(E+"einstufungsfragen-themen.md", ""), (E+"ziele.md", "Ordnung im Kopf"), (A+"wie-ich-ticke.md", "")]),
 "projekte/wie-ich-ticke.md": dict(title="Wie ich ticke", type="app", bereich="apps", kurzlink="https://wie-ich-ticke.pages.dev", version="0.3.0", gruppe="lernen",
   tags=["persoenlichkeit", "muster", "selbstbild"],
   summary="Sein Muster als Baum (Persönlichkeit, Interessen, Rhythmus), ohne Bewertung und ohne Prozente; seine Antworten liegen nur auf seinem Gerät.",
   verwandt=[("20-bereiche/ich/denkweise.md", ""), (E+"ziele.md", ""), (A+"kaninchenbau.md", "")]),
 "projekte/mein-vorteil.md": dict(title="Mein Vorteil", type="app", bereich="apps", kurzlink="https://mein-vorteil.pages.dev", version="Fassung 13+", gruppe="alltag",
   tags=["sparen", "filme", "deals", "push"],
   summary="Assistent auf einer Seite für Deals, Filme, Konzerte, Nebenverdienst und Push am ersten Tag; Wunschliste vom 28.11. zu Filmen, Most Wanted, Advent und Alben.",
   verwandt=[("20-bereiche/geld-und-amt/sparen-und-angebote.md", ""), ("30-wissen/filme-und-serien.md", ""), ("20-bereiche/geld-und-amt/krypto-und-trading.md", "nur Interesse, keine Beträge")]),
 "projekte/atem.md": dict(title="Atem", type="app", bereich="apps", kurzlink="https://atem-app.pages.dev", version="0.2.3", gruppe="alltag",
   tags=["atem", "ruhe", "einsingen", "lampenfieber"],
   summary="Atemübungen, Meditation, Selbsthypnose, Einsingen und Hilfe bei Lampenfieber, alles auf seinem Gerät; offen: Logikfehler beim Atem-Anhalten und ein wackeliger Knopf.",
   verwandt=[("20-bereiche/gesundheit-und-psyche/gesundheit-und-ruhe.md", ""), (A+"gesangstrainer.md", "")]),
 "projekte/weltkueche.md": dict(title="Weltküche", type="app", bereich="apps", kurzlink="https://weltkueche.pages.dev", version="4", gruppe="alltag",
   tags=["kochen", "rezepte", "laender", "teilen"],
   summary="Nationalgericht je Land mit Herkunft, Ur-Rezept und heutiger Form; Ziele: Quellen zu jedem Gericht, klarer Weg zu den Gerichten, unauffälliger Spendenknopf.",
   verwandt=[("30-wissen/kochen-und-reisen.md", ""), (A+"ideen-und-geschaeft.md", ""), (A+"rom.md", "Vorbild Route")]),
 "projekte/mein-amt.md": dict(title="Mein Amt", type="app", bereich="apps", kurzlink="https://mein-amt.pages.dev", version="läuft", gruppe="alltag", sensibel=True,
   tags=["amt", "schriftverkehr", "fristen"],
   summary="Nur der Zweck seiner privaten Seite, die den Schriftverkehr mit einem Amt ordnet (Fristen, Erledigtes, Texte zum Kopieren); keine Inhalte, Namen oder Nummern.",
   verwandt=[("20-bereiche/geld-und-amt/amt-und-schriftverkehr.md", ""), ("20-bereiche/geld-und-amt/_moc.md", "")]),
 "projekte/bildwerk.md": dict(title="Bildwerk", type="app", bereich="apps", kurzlink="https://bildwerk-app.pages.dev", version="0.7.0", gruppe="werkzeuge",
   tags=["foto", "bildbearbeitung", "lightroom"],
   summary="Fotobearbeitung auf dem Gerät nach Vorbildern wie Calvin Hollywood und Lightroom; Ziele: Kunstwerk auf Knopfdruck, Tonwerte nie kippen, Masken und Bereiche wie in Lightroom.",
   verwandt=[("30-wissen/fotografie-und-bild.md", ""), (E+"ziele.md", "Bild und Video als Nebenverdienst")]),
 "projekte/ton-post.md": dict(title="Ton-Post", type="app", bereich="apps", kurzlink="https://ton-post.pages.dev", version="läuft", gruppe="werkzeuge",
   tags=["dateien", "privat", "spuren"],
   summary="Dateien privat an Claude schicken, gelöscht nach dem Abholen; gerade offen: Master-Preset für The Wall und die trockenen Spuren des Weihnachtslieds.",
   verwandt=[(A+"meine-songs.md", ""), (A+"the-wall.md", ""), ("20-bereiche/ich/staerken-und-werte.md", "")]),
 "projekte/tiktok-ideenbuch.md": dict(title="TikTok-Ideenbuch", type="app", bereich="apps", kurzlink="https://tiktok-ideenbuch.pages.dev", version="läuft", gruppe="werkzeuge",
   tags=["tiktok", "humor", "video-ideen"],
   summary="Unsinn-Fragen und Video-Ideen an einem Ort mit Mischmaschine; neue Witze und Ideen aus dem Chat trägt die KI selbst ein.",
   verwandt=[(A+"zeitleiste.md", ""), (E+"ziele.md", "sichtbar werden")]),
 "projekte/uebersicht.md": dict(title="Übersicht „Alle Apps“", type="app", bereich="apps", kurzlink="offen", version="Home-Bildschirm mit Kacheln (29.11.)", gruppe="werkzeuge",
   tags=["uebersicht", "kurzlinks", "home"],
   summary="Home-Bildschirm mit Kacheln für alle Apps, Kurzlink zum Kopieren und „Brauche ich von dir“; Ziele: nur Kurzlinks, schneller, mehr Oberfläche; ihr eigener Kurzlink ist offen.",
   verwandt=[(A+"_moc.md", "alle Karten"), (A+"deutsch-mit-xander.md", "Kachel öffnet noch GitHub")]),
}

if __name__ == "__main__":
    gesamt_fehlt = []
    for alt_rel, d in DATEIEN.items():
        neu, fehlt, z, b = baue(alt_rel, d)
        # Platzhalter fuer Widersprueche (deutsch-mit-xander)
        p = os.path.join(NEU, neu)
        t = open(p, encoding="utf-8").read()
        if "`WIDERSPRUECHE`" in t:
            t = t.replace("`WIDERSPRUECHE`", link(neu, "99-system/widersprueche.md"))
            open(p, "w", encoding="utf-8").write(t)
            z, b = t.count("\n"), len(t.encode("utf-8"))
        print("%-45s %4d Zeilen %6d B %s" % (neu, z, b, ("FEHLT: " + ", ".join(fehlt)) if fehlt else ""))
        gesamt_fehlt += fehlt
    sys.exit(1 if gesamt_fehlt else 0)
