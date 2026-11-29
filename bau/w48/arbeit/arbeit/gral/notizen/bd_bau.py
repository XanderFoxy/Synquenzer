# Zusammenbau + Pruefung: buecher-deutsch.json
import json, os, re, sys
HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HIER)
import bd_teil1, bd_teil2, bd_teil3

ZIEL = os.path.join(HIER, "..", "daten", "buecher-deutsch.json")

DATEN = {
 "bereich": "Bücher – Deutschsprachige Literatur",
 "stand": "Nov 2026",
 "hinweise": [
  "Auswahl nach Bedeutung und Konsens, nicht nach Geschmack: Grundlage sind Schul- und Lesekanons, Literaturpreise (Nobelpreis, Deutscher Buchpreis, Deutscher Jugendliteraturpreis, International Booker Prize), Kanonlisten (Le Monde 1999, New York Times 2024), Bestsellerangaben der Verlage, Fachstellen (Goethe-Institut, Deutsches Historisches Museum/LeMO, Deutsche Biographie) und Literaturkritik (Perlentaucher, Feuilletons).",
  "Der ‚Gral‘ ist das Werk, auf das sich Fachleute und Leser einer Epoche oder Gattung am ehesten einigen. ‚Preis-Leistung‘ ist der günstigste gute Weg zum Text (gemeinfrei online, Reclam/Taschenbuch, gebraucht, Bibliothek/Onleihe). ‚Geheimtipp‘ ist ein hervorragendes, aber weniger bekanntes Werk.",
  "Weltliteratur in Übersetzung steht im eigenen Bereich ‚Bücher – Weltliteratur‘; hier geht es um Werke, die auf Deutsch geschrieben wurden (Deutschland, Österreich, Schweiz, Prag).",
  "Alle Preise ca., Stand Nov 2026, in Euro. Wo kein aktueller Verlagspreis belegt ist, steht im ‚preis_hinweis‘ ‚aus Wissen‘ – das sind Schätzungen.",
  "Kauf-Links sind reine Suchlinks (Amazon.de, Booklooker) ohne Affiliate. Kostenlose Volltexte nur bei gemeinfreien Werken (vor allem Projekt Gutenberg-DE).",
  "Gemeinfrei in Deutschland: 70 Jahre nach dem Tod, ab dem 1. Januar des Folgejahres. Thomas Mann ist seit 1.1.2026 frei; es folgen u. a. Brecht und Robert Walser (2027), Döblin (2028), Hesse (2033), Remarque (2041), Kästner (2045). Neue kommentierte Ausgaben und Nachworte bleiben geschützt.",
  "Projekt Gutenberg-DE hat eine neue Adressstruktur (projekt-gutenberg.org/authors/…). Die Links stammen aus Suchergebnissen, die Seite war bei der Recherche nicht direkt abrufbar – beim Einbau einmal anklicken.",
  "Bilder: nur Autorenporträts, deren Commons-Dateiseite laut Suche ‚Public Domain‘ angibt; die Bild-URL nutzt Special:FilePath mit width=480 (klein, schnell). Wo die Lizenz nicht sicher war (z. B. Grimm-Foto, Busch), fehlt das Bild bewusst.",
  "Lesezeit ist eine grobe Schätzung bei etwa 35–40 Seiten pro Stunde.",
  "‚worauf_die_leute_schwoeren‘ gibt verbreitete Lesermeinungen sinngemäß aus Wissen wieder und ist so gekennzeichnet; es sind keine wörtlichen Zitate.",
  "Verkaufszahlen schwanken je nach Quelle stark (z. B. ‚Die unendliche Geschichte‘ 9–10 Mio., ‚Im Westen nichts Neues‘ 20–40 Mio.); angegeben ist jeweils die Spanne mit Quelle."
 ],
 "kategorien": bd_teil1.K + bd_teil2.K + bd_teil3.K,
}

FEHLER = []
def f(msg):
    FEHLER.append(msg)

EMOJI = re.compile("[\U0001F300-\U0001FAFF☀-➿\U0001F000-\U0001F2FF]")
ids = set()
for k in DATEN["kategorien"]:
    kid = k.get("id")
    if kid in ids: f("doppelte id " + kid)
    ids.add(kid)
    for feld in ["id", "name", "warum_wichtig", "gral", "preis_leistung", "geheimtipp", "alternativen",
                 "fuer_wen", "lesezeit_ca_h", "gemeinfrei", "quellen", "sicherheit"]:
        if feld not in k: f(kid + ": fehlt " + feld)
    g = k.get("gral", {})
    for feld in ["produkt", "hersteller", "jahr", "sprache_original", "deutsche_ausgabe", "preis_ca_eur", "warum", "einzigartig", "links"]:
        if feld not in g: f(kid + ": gral fehlt " + feld)
    for feld in ["was_nur_er_kann", "gegenueber", "beleg"]:
        if feld not in g.get("einzigartig", {}): f(kid + ": gral.einzigartig fehlt " + feld)
    if "worauf_die_leute_schwoeren" not in k.get("geheimtipp", {}): f(kid + ": geheimtipp ohne worauf_die_leute_schwoeren")
    if k.get("sicherheit") not in ("belegt", "teilweise", "aus_wissen"): f(kid + ": sicherheit " + str(k.get("sicherheit")))
    if k.get("gemeinfrei") is True and not k.get("kostenlos_lesen_url"): f(kid + ": gemeinfrei ohne URL")
    if k.get("gemeinfrei") is False and k.get("kostenlos_lesen_url"): f(kid + ": nicht gemeinfrei, aber URL")
    if len(k.get("quellen", [])) < 2: f(kid + ": weniger als 2 Quellen")
    s = len(re.findall(r"[.!?](\s|$)", g.get("warum", "")))
    if s < 2 or s > 5: f(kid + ": gral.warum hat %d Saetze" % s)

text = json.dumps(DATEN, ensure_ascii=False)
if re.search(r"\bxander", text.lower()): f("Wort Xander im Text")
if EMOJI.search(text): f("Emoji gefunden: " + EMOJI.search(text).group())
for url in re.findall(r'"(?:url|kostenlos_lesen_url|kostenlos_url|seite)": "([^"]+)"', text):
    if not url.startswith("https://"): f("URL nicht https: " + url)
    if re.search(r"[?&](tag|ref|affiliate|aff)=", url): f("Affiliate-Verdacht: " + url)
if len(DATEN["kategorien"]) < 10: f("weniger als 10 Kategorien")

if FEHLER:
    print("FEHLER:")
    for x in FEHLER: print(" -", x)
    sys.exit(1)

with open(ZIEL, "w", encoding="utf-8") as fh:
    json.dump(DATEN, fh, ensure_ascii=False, indent=1)
    fh.write("\n")
json.load(open(ZIEL, encoding="utf-8"))
gf = sum(1 for k in DATEN["kategorien"] if k.get("gemeinfrei"))
bilder = text.count('"bild":')
print("OK", os.path.abspath(ZIEL), os.path.getsize(ZIEL), "Bytes,", len(DATEN["kategorien"]), "Kategorien,",
      gf, "gemeinfrei (Gral),", bilder, "Bilder,", text.count("projekt-gutenberg.org/authors"), "Gutenberg-Links")
