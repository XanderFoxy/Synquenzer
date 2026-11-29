#!/usr/bin/env python3
"""Baut daten/vorbild-buecher.json neu aus der Vorfassung und daten/buecher-runde2.json.
Aufruf: python3 -I werkzeug/buecher_entscheiden.py <umdieecke-ordner>
Das Feld passt_zu_xander ist nur fuer die Hauptsitzung und gehoert NICHT in App-Daten."""
import json, sys, os, re

B = sys.argv[1]
alt = json.load(open(os.path.join(B, 'werkzeug/vorbild-buecher.vor-entscheiden.json'), encoding='utf-8'))
r2 = json.load(open(os.path.join(B, 'daten/buecher-runde2.json'), encoding='utf-8'))
K = {k['rang']: k for k in r2['kandidaten']}
A = {t['rang']: t for t in alt['top']}

def isbn_ok(s):
    d = re.sub(r'[^0-9X]', '', s)
    if len(d) != 13:
        return False
    return sum(int(c) * (1 if i % 2 == 0 else 3) for i, c in enumerate(d)) % 10 == 0

def isbn_liste(baende):
    out = []
    for b in baende:
        if b.get('isbn'):
            out.append(f"{b['titel']} ({b['verlag'] if 'verlag' in b else ''}{', ' if b.get('verlag') else ''}{b['jahr']}): {b['isbn']}")
    return out

WC = K[1]
wc = {
 "rang": 1,
 "reihe": "Worst-Case-Reihe von Joshua Piven und David Borgenicht, auf Deutsch als „Survival-Buch“-Reihe",
 "verlag": "Deutsch: Ullstein Taschenbuch, München (Grundband Nr. 36256), Folgebände bei Ullstein und List; später Gräfe und Unzer (2018) und arsEdition (2020). Original: Chronicle Books, San Francisco",
 "jahre": "Deutsch: Grundband 2000 (181 S.), „Das Travel Survival Buch“ 2001 (197 S.), „Das Christmas-Survival-Buch“ 2008. Original: ab 1999, Themenbände bis etwa 2005, Sammelband 2007",
 "baende_isbn": [
  "Das Survival-Buch: Überleben in Extremsituationen (Ullstein TB 2000): 978-3-548-36256-4",
  "Das Survival-Buch, spätere Ausgabe (Ullstein, Jahr nicht belegt): 978-3-548-37401-7",
  "Das Travel Survival Buch (Ullstein TB 2001): 978-3-548-36310-3",
  "Das Christmas-Survival-Buch (List TB 2008): 978-3-548-60871-6",
  "Der Alleskönner (Gräfe und Unzer 2018, 508 S., gebunden): 978-3-8338-6403-2",
  "Das Worst-Case-Szenario-Survival-Handbuch (arsEdition 2020, 272 S.): 978-3-8458-3334-7",
  "Original: The Worst-Case Scenario Survival Handbook (Chronicle 1999, 176 S.): 978-0-8118-2555-9"
 ],
 "best_of_band": {
  "titel": "The Complete Worst-Case Scenario Survival Handbook",
  "angaben": "Chronicle Books, Okt./Nov. 2007, über 100 der beliebtesten Szenarien aus elf Bänden, 512 S., gebunden mit CD-ROM, etwa 18,5 × 15 cm, ISBN 978-0-8118-6136-6",
  "sprache": "nur englisch belegt",
  "deutsch": "Ein deutscher Sammelband bis 2010 ist nicht belegt. „Der Alleskönner“ (GU 2018) ist vielleicht einer, aber gebunden und zu spät.",
  "beleg": "Bestand per Wikipedia heute bestätigt (Liste nennt „The Complete …“ und „The Complete …: Man Skills“); Seitenzahl, Bindung und Inhalt aus Händlerangaben der Vorrunde."
 },
 "merkmal_pruefung": {
  "cover_orange": "Nicht belegt. Das Original von 1999 ist gelb mit schwarz-roter Schrift und einem Warnschild mit fliehender Figur (Beschreibung eines Museumsshops). Die Farben der deutschen Ullstein-Cover und der Folgebände sind nicht gesehen.",
  "weiche_bindung": "Ja für Original und die deutschen Ullstein- und List-Bände (Taschenbuch). Nein für den Sammelband 2007 und „Der Alleskönner“ 2018 (gebunden).",
  "format": "Handlich und hochkant, Original etwa 18 cm hoch (Bibliothekskatalog). Fast quadratisch und groß ist nur „The Ultimate …“ von 2012 (etwa 26 × 21 cm).",
  "best_of_band": "Ja, aber nur englisch und gebunden (2007).",
  "kiosk": "Nicht belegt. Dass Ullstein-Taschenbücher im Bahnhofsbuchhandel lagen, ist eine Vermutung."
 },
 "warum_das_es_sein_koennte": "Trifft die glatten, gesichtslosen Figuren am besten, die jeden Notfall in nummerierten Schritten zeigen wie die Sicherheitskarte im Flugzeug. Viele Themenbände, ein Sammelband mit dem Besten aus elf Bänden, weich gebundene Taschenbücher in der richtigen Zeit.",
 "was_nicht_passt": "Auf Deutsch nur drei Bände bis 2008 belegt. Der Sammelband ist englisch und gebunden. Ein oranges Cover und der Verkauf am Kiosk sind nicht belegt.",
 "coverseite_link": WC['coverseite_link'],
 "gebraucht_suchlinks": WC['gebraucht_suchlinks'],
 "quellen": WC['quellen'],
 "sicherheit": "Bände, Jahre und ISBN aus Katalog- und Händlerangaben der Vorrunde, Prüfziffern nachgerechnet. Heute nur Wikipedia erreichbar: Sammelband bestätigt, Farbe, Bindung und Kiosk dort nicht erwähnt. Kein Cover selbst gesehen.",
 "passt_zu_xander": WC['passung']
}

MM = K[2]
mm = {
 "rang": 2,
 "reihe": "Micky-Maus-Sammelreihe „Das schlaue Buch“, darunter die Serie „Survival“ (Karten für einen Sammelordner)",
 "verlag": "Egmont Ehapa, als Beilage im wöchentlichen Micky-Maus-Heft",
 "jahre": "1. Serie Hefte 27/1994–24/1996, „Survival“ 24/1997–5/1998 (eigener Sammelordner als Beilage), „Detektive – Das Handbuch“ 12–23/1998, „Das schlaue Buch 2000“ 12–28/2000 (Ausschneideseiten statt Pappkarten), „Das neue schlaue Buch“ 18/2001–31/2001",
 "baende_isbn": [],
 "best_of_band": {"titel": None, "angaben": "Kein Sammelband in der Quelle genannt (heute bei Wikipedia nachgelesen)."},
 "merkmal_pruefung": {
  "cover_orange": "Nicht belegt.",
  "weiche_bindung": "Nein: Pappkarten bzw. Ausschneideseiten zum Abheften, kein Buch.",
  "format": "Karten im Sammelordner, Maße nicht belegt.",
  "best_of_band": "Nicht belegt.",
  "kiosk": "Ja, als Beilage im Micky-Maus-Heft; die Survival-Serie wurde im Heft mit Artikeln zum Thema begleitet."
 },
 "warum_das_es_sein_koennte": "Lag sicher am Kiosk, lief über sieben Jahre in mehreren Serien, eine davon nur zum Überleben, und trägt den Namen des Schlauen Buchs.",
 "was_nicht_passt": "Karten im Ordner statt dicker, weicher Bücher. Zeichenstil nicht belegt. Disney-Umfeld, das ausdrücklich nicht gemeint ist.",
 "coverseite_link": MM['coverseite_link'],
 "gebraucht_suchlinks": MM['gebraucht_suchlinks'],
 "quellen": MM['quellen'] + [{"titel": "Wikipedia: Das Schlaue Buch", "url": "https://de.wikipedia.org/wiki/Das_Schlaue_Buch"}],
 "sicherheit": "Serien, Hefte und Sammelordner laut Wikipedia, heute erneut nachgelesen. Zeichenstil, Farben und Maße nicht belegt.",
 "passt_zu_xander": MM['passung']
}

SAS = K[3]
sas = {
 "rang": 3,
 "reihe": "SAS Survival Guide (John „Lofty“ Wiseman), Kleinformat-Reihe Collins Gem",
 "verlag": "HarperCollins (Collins Gem); die große Ausgabe erschien deutsch 1987 bei Heyne",
 "jahre": "Gem-Ausgabe 2004, 2. Auflage ohne belegtes Jahr",
 "baende_isbn": ["SAS Survival Guide (Collins Gem 2004): 978-0-00-718330-2", "SAS Survival Guide, 2. Auflage (Collins Gem): 978-0-00-813378-8"],
 "best_of_band": {"titel": None, "angaben": "Nein."},
 "merkmal_pruefung": {
  "cover_orange": "Nicht belegt.",
  "weiche_bindung": "Ja, Taschenbuch im Kleinformat.",
  "format": "Taschenformat, Maße nicht belegt.",
  "best_of_band": "Nein.",
  "kiosk": "Nicht belegt."
 },
 "warum_das_es_sein_koennte": "Klassisches kleines, weiches Überlebensbuch mit Strichzeichnungen; die Gem-Reihe hat viele Themen.",
 "was_nicht_passt": "Englisch, eine deutsche Kleinformat-Ausgabe ist nicht belegt. Nur Wildnis, keine glatten Piktogramm-Figuren belegt, kein Sammelband.",
 "coverseite_link": SAS['coverseite_link'],
 "gebraucht_suchlinks": SAS['gebraucht_suchlinks'],
 "quellen": SAS['quellen'],
 "sicherheit": "Nur als Gegenprobe, schwache Passung.",
 "passt_zu_xander": SAS['passung']
}

LH = K[4]
lh = {
 "rang": 4,
 "reihe": "„Life Hacks“ (Keith Bradford), deutsch bei rororo",
 "verlag": "Rowohlt Taschenbuch (rororo); Original Adams Media (USA)",
 "jahre": "„Life Hacks: 1000 Tricks, die das Leben leichter machen“ 2015 (208 S.), „Uni Hacks“ 2018",
 "baende_isbn": ["Life Hacks (rororo 2015): 978-3-499-63104-7"],
 "best_of_band": {"titel": None, "angaben": "Nicht belegt."},
 "merkmal_pruefung": {
  "cover_orange": "Nicht belegt.",
  "weiche_bindung": "Ja, Taschenbuch.",
  "format": "Taschenbuch, Maße nicht belegt.",
  "best_of_band": "Nicht belegt.",
  "kiosk": "Nicht belegt."
 },
 "warum_das_es_sein_koennte": "Genau der Gedanke, mit Alltagsdingen Probleme zu lösen, und „1000 Tricks“ im Titel.",
 "was_nicht_passt": "Erst ab 2015, also zu spät für die Kindheit. Kein Notfallbuch im engeren Sinn.",
 "coverseite_link": LH['coverseite_link'],
 "gebraucht_suchlinks": LH['gebraucht_suchlinks'],
 "quellen": LH['quellen'],
 "sicherheit": LH['sicherheit'],
 "passt_zu_xander": LH['passung']
}

up = dict(A[4]); up['rang'] = 5
up['merkmal_pruefung'] = {"cover_orange": "Nicht belegt.", "weiche_bindung": "Nicht belegt.", "format": "Nicht belegt.", "best_of_band": "Nicht belegt.", "kiosk": "Nicht belegt."}
up['passt_zu_xander'] = {"gesamt": None, "hinweis": "In Runde 2 nicht bewertet; zu wenig belegt."}

lo = A[5]
weitere = [{
 "reihe": "Loewe-Kinderbücher mit „1000“ im Titel („Das Buch der 1000 Tricks und Rätsel“, „Trickkiste: 1000 Langeweile-Killer-Tips“)",
 "jahre": "vermutlich um 1992 bzw. vor 2000",
 "kurz": "Einziger Treffer mit „1000“ im Titel, aber eher Rätsel und Zaubertricks als Notfälle. ISBN 978-3-7855-2749-8 und 978-3-473-51819-7.",
 "quelle": lo['quellen'][0]['url']
}] + alt['weitere']

out = {
 "stand": "2026-11-29",
 "auftrag": alt['auftrag'] + " Neue Merkmale aus Runde 2: " + "; ".join(r2['neue_merkmale']) + ".",
 "grundlage": alt['grundlage'] + ["daten/buecher-runde2.json"],
 "hinweis_intern": "Das Feld passt_zu_xander (Passung in Prozent je Merkmal) ist nur für die Hauptsitzung gedacht und wird NICHT in App-Daten übernommen.",
 "ergebnis_kurz": "Wahrscheinlichste Reihe ist die Worst-Case-Reihe, deutsch als „Survival-Buch“ bei Ullstein (2000, 2001) und List (2008); der Best-of-Band „The Complete Worst-Case Scenario Survival Handbook“ (2007) erschien nur englisch und gebunden. Ein oranges Cover und der Verkauf am Kiosk sind weiterhin nicht belegt. Die Reihe mit Tick, Trick und Track ist ausgeschlossen.",
 "top": [wc, mm, sas, lh, up],
 "frage_an_xander": "Stand auf dem Umschlag das Wort „Survival“ oder „Worst-Case“, und zeigte jede Seite einen Notfall in nummerierten Schritten mit Figuren ohne Gesicht?",
 "frage_trennt": "Ja zu beidem: Rang 1 (deutsch „Survival-Buch“, Ullstein; waren die Bücher englisch, die Originalreihe mit dem Sammelband „The Complete …“). Karten zum Abheften: Rang 2. Kleines englisches Taschenbuch nur zur Wildnis: Rang 3. Nichts davon: keine der Reihen, dann nach Verlag oder Laden (Kiosk, Bahnhof) fragen.",
 "ausgeschlossen": r2['ausgeschlossen'] + [{"reihe": "Schlaue Tips und Tricks mit Tick, Trick & Track: Bände und ISBN", "grund": "Zur Nachschlage behalten: " + "; ".join(A[1]['baende_isbn'])}],
 "weitere": weitere,
 "ohne_treffer_gesucht": r2['ohne_treffer_gesucht'],
 "grenzen": "Die Websuche war in dieser Runde aufgebraucht, und von den Seiten war nur Wikipedia erreichbar (AbeBooks, Deutsche Digitale Bibliothek und Schweitzer nicht freigegeben). Deshalb ist die Farbe der deutschen Cover nicht geprüft, und Bindung, Format und Kiosk stützen sich auf die Vorrunde. Kein Cover selbst gesehen. Die Gebraucht-Links sind Suchanfragen, keine geprüften Angebote. Cover nur ansehen, nicht kopieren."
}

# Pruefungen
for t in out['top']:
    for z in t.get('baende_isbn', []):
        m = re.search(r'97[89][-0-9X]+', z)
        assert m and isbn_ok(m.group(0)), z
    for q in t['quellen'] + t['gebraucht_suchlinks']:
        assert q['url'].startswith('https://'), q
assert [t['rang'] for t in out['top']] == [1, 2, 3, 4, 5]
json.dump(out, open(os.path.join(B, 'daten/vorbild-buecher.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('ok', len(out['top']), 'top,', len(out['weitere']), 'weitere')
