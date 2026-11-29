# Zusammenbau + Pruefung: buecher-geist-gesellschaft.json
import json, os, re, sys
HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HIER)
import bgg_teil1, bgg_teil2, bgg_teil3

ZIEL = os.path.join(HIER, "..", "daten", "buecher-geist-gesellschaft.json")

DATEN = {
 "bereich": "Bücher – Standardwerke Geist und Gesellschaft",
 "stand": "Nov 2026",
 "hinweise": [
  "Auswahl nach Bedeutung und Konsens, nicht nach Geschmack: Grundlage sind Fachumfragen (International Sociological Association 1997), Preise (Literaturnobelpreis, National Book Critics Circle Award, Pulitzer-Finalisten, Deutscher Jugendliteraturpreis, NDR Kultur Sachbuchpreis), Verkaufs- und Auflagenangaben, Lehrbuch-Verbreitung (Bibliothekskataloge, Fachbibliotheken), Angebote staatlicher Stellen (Bundeszentrale für politische Bildung, Rat für deutsche Rechtschreibung) und Literaturkritik (Perlentaucher, Feuilletons, Fachrezensionen).",
  "Der ‚Gral‘ ist das Buch, auf das sich Fachleute und Leser eines Gebiets am ehesten einigen. ‚Preis-Leistung‘ ist der günstigste gute Weg zum Inhalt (gemeinfrei online, Reclam/Taschenbuch, bpb-Ausgabe, gebraucht, Bibliothek). ‚Geheimtipp‘ ist ein hervorragendes, aber weniger bekanntes Werk.",
  "Belletristik steht in den Bereichen ‚Bücher – Deutschsprachige Literatur‘ und ‚Bücher – Weltliteratur‘; hier geht es um Sachbücher und Grundtexte.",
  "Alle Preise ca., Stand Nov 2026, in Euro. Belegte Verlagspreise sind im ‚preis_hinweis‘ als solche genannt; ‚aus Wissen‘ heißt Schätzung, die vor dem Einbau geprüft werden sollte (Feld ‚neu_pruefen‘).",
  "Kauf-Links sind reine Suchlinks (Amazon.de, Booklooker) ohne Affiliate. Kostenlose Volltexte nur bei gemeinfreien Werken (Projekt Gutenberg-DE, Project Gutenberg, Standard Ebooks, SSOAR, Internet Archive) oder bei amtlichen Gratisangeboten (Rechtschreibrat, Gesetze im Internet, bpb).",
  "Gemeinfrei in Deutschland: 70 Jahre nach dem Tod, ab dem 1. Januar des Folgejahres. Gemeinfrei sind hier u. a. Platon, Aristoteles, Machiavelli, Adam Smith, Mommsen, Max Weber, Jhering, Schopenhauer, William James und Eduard Engel; neue Übersetzungen, Einleitungen und Kommentare bleiben geschützt.",
  "Die Websites der Gratis-Bibliotheken und Wikimedia Commons waren bei der Recherche nicht direkt abrufbar; alle Links stammen aus Suchergebnissen und sollten beim Einbau einmal angeklickt werden. Der Schopenhauer-Link nutzt noch die alte Adressstruktur von Projekt Gutenberg-DE.",
  "Bilder: nur gemeinfreie Porträts (Adam Smith, Machiavelli, Aristoteles-Büste, Schopenhauer), deren Lizenz laut Spiegelkopien der Commons-Dateiseiten ‚Public Domain‘ lautet; Bild-URL über Special:FilePath mit width=480. Wo der Fotograf unklar war (z. B. Max-Weber-Foto 1918), fehlt das Bild bewusst.",
  "Lesezeit ist eine grobe Schätzung bei etwa 30–40 Seiten pro Stunde (Sachbuch); bei Nachschlagewerken steht ein Hinweis.",
  "‚worauf_die_leute_schwoeren‘ gibt verbreitete Lesermeinungen sinngemäß aus Wissen wieder und ist so gekennzeichnet; es sind keine wörtlichen Zitate.",
  "Verkaufszahlen schwanken je nach Quelle (z. B. ‚Sofies Welt‘ 40–50 Mio., Harari rund 25 Mio.); angegeben ist die Spanne mit Quelle.",
  "Ein Rechtsbuch ersetzt keine Rechtsberatung; Gesetze immer in der aktuellen Fassung nachlesen."
 ],
 "kategorien": bgg_teil1.K + bgg_teil2.K + bgg_teil3.K,
}

FEHLER = []
def f(msg):
    FEHLER.append(msg)

EMOJI = re.compile("[\U0001F300-\U0001FAFF☀-➿\U0001F000-\U0001F2FF]")
ABK = re.compile(r"\b(z|u|v|d|s|ca|bzw|Jh|Nr|Bd|Bde|Aufl|Hg|Übers|etwa|vgl|usw|S|Chr|Mio|Mrd)\.\s")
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
    for teil in ("preis_leistung", "geheimtipp"):
        t = k.get(teil, {})
        for feld in ["produkt", "hersteller", "preis_ca_eur", "warum", "links"]:
            if feld not in t: f(kid + ": " + teil + " fehlt " + feld)
    if "worauf_die_leute_schwoeren" not in k.get("geheimtipp", {}): f(kid + ": geheimtipp ohne worauf_die_leute_schwoeren")
    if "einzigartig" not in k.get("geheimtipp", {}): f(kid + ": geheimtipp ohne einzigartig")
    if k.get("sicherheit") not in ("belegt", "teilweise", "aus_wissen"): f(kid + ": sicherheit " + str(k.get("sicherheit")))
    if not isinstance(k.get("gemeinfrei"), bool): f(kid + ": gemeinfrei kein bool")
    if k.get("gemeinfrei") is True and not (k.get("kostenlos_lesen_url") or k.get("gemeinfrei_hinweis")):
        f(kid + ": gemeinfrei ohne URL und ohne Hinweis")
    if k.get("gemeinfrei") is False and k.get("kostenlos_lesen_url"): f(kid + ": nicht gemeinfrei, aber URL")
    if len(k.get("quellen", [])) < 3: f(kid + ": weniger als 3 Quellen")
    if len(k.get("alternativen", [])) < 3: f(kid + ": weniger als 3 Alternativen")
    for a in k.get("alternativen", []):
        for feld in ("produkt", "hersteller", "wofuer"):
            if not a.get(feld): f(kid + ": Alternative ohne " + feld)
    for qq in k.get("quellen", []):
        for feld in ("titel", "url", "art"):
            if not qq.get(feld): f(kid + ": Quelle ohne " + feld)
    txt = ABK.sub("X ", g.get("warum", ""))
    s = len(re.findall(r"[.!?](\s|$)", txt))
    if s < 2 or s > 4: f(kid + ": gral.warum hat %d Saetze" % s)
    if not isinstance(g.get("preis_ca_eur"), (int, float)): f(kid + ": gral.preis_ca_eur keine Zahl")
    if not isinstance(k.get("lesezeit_ca_h"), (int, float)): f(kid + ": lesezeit keine Zahl")
    if "bild" in g:
        b = g["bild"]
        for feld in ("url", "seite", "urheber", "lizenz"):
            if not b.get(feld): f(kid + ": bild ohne " + feld)
        if "commons.wikimedia.org" not in b.get("url", ""): f(kid + ": Bild nicht von Commons")

text = json.dumps(DATEN, ensure_ascii=False)
if re.search(r"\bxander", text.lower()): f("Wort Xander im Text")
if EMOJI.search(text): f("Emoji gefunden: " + EMOJI.search(text).group())
for url in re.findall(r'"(?:url|kostenlos_lesen_url|kostenlos_url|seite)": "([^"]+)"', text):
    if not url.startswith("https://"): f("URL nicht https: " + url)
    if re.search(r"[?&](tag|ref|affiliate|aff)=", url): f("Affiliate-Verdacht: " + url)
    if url.endswith("+"): f("URL endet mit +: " + url)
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
frei_urls = sum(1 for k in DATEN["kategorien"] if k.get("kostenlos_lesen_url"))
print("OK", os.path.abspath(ZIEL), os.path.getsize(ZIEL), "Bytes,", len(DATEN["kategorien"]), "Kategorien,",
      gf, "Gral gemeinfrei,", frei_urls, "mit Gratis-Link,", bilder, "Bilder,",
      sum(1 for k in DATEN["kategorien"] if k["sicherheit"] == "belegt"), "belegt")
