# Fügt die Teile zusammen, prüft Pflichtfelder und schreibt daten/buecher-weltliteratur.json
import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bau_teil1, bau_teil2, bau_teil3

ZIEL = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "daten", "buecher-weltliteratur.json")

daten = {
 "bereich": "Bücher – Weltliteratur",
 "stand": "Nov 2026",
 "hinweise": [
  "Auswahl nach Bedeutung und Konsens, nicht nach Geschmack: Grundlage sind Kanonlisten (Bokklubben World Library 2002 mit 100 Autorinnen und Autoren aus 54 Ländern, J. Peder Zanes Umfrage unter 125 Schriftstellern 2007, Modern Library 1998, BBC Big Read 2003, Africa's 100 Best Books 2002, Le Monde 1999), Literaturkritik (Perlentaucher, Feuilletons) und Fachliteratur.",
  "Der ‚Gral‘ ist das Werk, auf das sich Fachleute und Leser einer Gattung, Epoche oder Weltregion am ehesten einigen. ‚Preis-Leistung‘ ist der günstigste gute Weg zum Text (gemeinfrei online, Taschenbuch, gebraucht, Bibliothek/Onleihe). ‚Geheimtipp‘ ist ein hervorragendes, aber weniger bekanntes Werk.",
  "Deutsche Literatur (Goethe, Kafka, Mann usw.) steht in einem eigenen Bereich und taucht hier höchstens als Alternative auf.",
  "Alle Preise ca., Stand Nov 2026, in Euro; nur die dtv-Preise (Don Quijote, Madame Bovary, Anna Karenina) und die Manesse-Genji-Ausgabe stammen aus Verlags- bzw. Rezensionsangaben, die übrigen sind Schätzungen und unter ‚neu_pruefen‘ vermerkt.",
  "Kauf-Links sind reine Suchlinks (Amazon.de, booklooker) ohne Affiliate. Kostenlose Volltexte nur bei gemeinfreien Texten (Projekt Gutenberg-DE, Project Gutenberg, Wikisource, sacred-texts.com, Project Gutenberg Australia).",
  "Gemeinfrei heißt: das Werk selbst bzw. die verlinkte ältere Übersetzung ist urheberrechtsfrei. Neuere Übersetzungen sind fast immer geschützt. Die Rechtslage kann je nach Land abweichen (z. B. 1984 in den USA noch geschützt).",
  "Die Websites der Gratis-Bibliotheken (Projekt Gutenberg-DE, Project Gutenberg, Wikisource) waren bei der Recherche nicht direkt abrufbar; die Links stammen aus Suchergebnissen und sollten beim Einbau einmal angeklickt werden.",
  "Lesezeit ist eine grobe Schätzung bei etwa 35–40 Seiten pro Stunde.",
  "‚worauf_die_leute_schwoeren‘ gibt verbreitete Lesermeinungen sinngemäß aus Wissen wieder und ist so gekennzeichnet; es sind keine wörtlichen Zitate.",
  "Keine Bilder: Wikimedia Commons war bei der Recherche nicht erreichbar, Lizenzen konnten daher nicht geprüft werden. Autorenporträts der gemeinfreien Klassiker (z. B. Cervantes, Tolstoi, Flaubert) lassen sich später mit geprüfter Lizenz ergänzen."
 ],
 "kategorien": bau_teil1.KATEGORIEN + bau_teil2.KATEGORIEN + bau_teil3.KATEGORIEN,
}

PFLICHT = ["id", "name", "warum_wichtig", "gral", "preis_leistung", "geheimtipp", "alternativen", "fuer_wen",
           "lesezeit_ca_h", "gemeinfrei", "kostenlos_lesen_url", "quellen", "sicherheit"]
GRAL = ["produkt", "hersteller", "jahr", "sprache_original", "deutsche_ausgabe", "preis_ca_eur", "warum", "einzigartig", "links"]

fehler = []
ids = set()
for k in daten["kategorien"]:
    for f in PFLICHT:
        if f not in k: fehler.append(f"{k.get('id')}: fehlt {f}")
    for f in GRAL:
        if f not in k["gral"]: fehler.append(f"{k['id']}: gral fehlt {f}")
    for f in ("was_nur_er_kann", "gegenueber", "beleg"):
        if f not in k["gral"]["einzigartig"]: fehler.append(f"{k['id']}: einzigartig fehlt {f}")
    if "worauf_die_leute_schwoeren" not in k["geheimtipp"]: fehler.append(f"{k['id']}: geheimtipp ohne worauf_die_leute_schwoeren")
    if k["sicherheit"] not in ("belegt", "teilweise", "aus_wissen"): fehler.append(f"{k['id']}: sicherheit {k['sicherheit']}")
    if k["gemeinfrei"] is False and k["kostenlos_lesen_url"]: fehler.append(f"{k['id']}: nicht gemeinfrei, aber kostenlos-URL")
    if k["id"] in ids: fehler.append(f"doppelte id {k['id']}")
    ids.add(k["id"])
    for a in k["alternativen"]:
        for f in ("produkt", "hersteller", "wofuer"):
            if f not in a: fehler.append(f"{k['id']}: alternative fehlt {f}")
    for qq in k["quellen"]:
        if not qq["url"].startswith("https://"): fehler.append(f"{k['id']}: quelle ohne https {qq['url']}")

text = json.dumps(daten, ensure_ascii=False)
text_ohne_urls = re.sub(r'"url": "[^"]+"', "", text)
for wort in ("Xander", "xanders", "Favorit", "Lieblings"):
    if wort.lower() in text_ohne_urls.lower(): fehler.append(f"verbotenes Wort: {wort}")
if re.search("[\U0001F300-\U0001FAFF☀-➿]", text): fehler.append("Emoji gefunden")
for u in re.findall(r'"url": "([^"]+)"', text):
    if " " in u or not u.startswith("https://"): fehler.append(f"URL kaputt: {u}")
if len(daten["kategorien"]) < 10: fehler.append("weniger als 10 Kategorien")

if fehler:
    print("FEHLER:\n" + "\n".join(fehler)); sys.exit(1)

with open(ZIEL, "w", encoding="utf-8") as f:
    json.dump(daten, f, ensure_ascii=False, indent=1)
    f.write("\n")
print("geschrieben:", os.path.abspath(ZIEL), "Kategorien:", len(daten["kategorien"]), "Bytes:", os.path.getsize(ZIEL))
