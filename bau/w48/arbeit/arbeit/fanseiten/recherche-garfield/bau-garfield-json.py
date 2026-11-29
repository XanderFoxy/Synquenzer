#!/usr/bin/env python3
"""Fuehrt teil-1..4.json zusammen, ergaenzt bilder/quellen/unsicher und schreibt daten/garfield.json."""
import json, os, re, sys

HIER = os.path.dirname(os.path.abspath(__file__))
ZIEL = os.path.join(HIER, '..', 'daten', 'garfield.json')

d = {}
for i in range(1, 5):
    with open(os.path.join(HIER, f'teil-{i}.json'), encoding='utf-8') as f:
        teil = json.load(f)
    for k, v in teil.items():
        if k in d:
            sys.exit(f'doppelter Schluessel {k}')
        d[k] = v

C = 'https://commons.wikimedia.org/wiki/File:'
U = 'https://upload.wikimedia.org/wikipedia/commons/'
d['bilder'] = [
    {"id": "davis-2011", "datei_url": U + "0/0c/Jim_Davis_cropped.jpg", "seite_url": C + "Jim_Davis_cropped.jpg", "titel": "Jim Davis, Garfield-Zeichner (2011)", "urheber": "Ducky (Ausschnitt: Connormah)", "lizenz": "CC BY 2.0", "lizenz_url": "https://creativecommons.org/licenses/by/2.0", "passt_zu": "macher:Jim Davis"},
    {"id": "davis-2010", "datei_url": U + "8/87/James_R._Davis.jpg", "seite_url": C + "James_R._Davis.jpg", "titel": "Jim Davis (2010)", "urheber": "Ducky", "lizenz": "CC BY 2.0", "lizenz_url": "https://creativecommons.org/licenses/by/2.0", "passt_zu": "macher:Jim Davis"},
    {"id": "davis-1967", "datei_url": U + "1/15/Jim_davis_ball_state.jpg", "seite_url": C + "Jim_davis_ball_state.jpg", "titel": "Jim Davis im Jahrbuch der Ball State University (1967)", "urheber": "Ball State University", "lizenz": "gemeinfrei (Public domain)", "lizenz_url": None, "passt_zu": "zeitleiste:1945"},
    {"id": "music-1976", "datei_url": U + "d/d0/Lorenzo_and_Henrietta_Music_%28cropped%29.jpg", "seite_url": C + "Lorenzo_and_Henrietta_Music_(cropped).jpg", "titel": "Lorenzo Music, die klassische Garfield-Stimme, mit Henrietta Music (1976)", "urheber": "David Ouse (zenithcity.com)", "lizenz": "gemeinfrei (Public domain)", "lizenz_url": None, "passt_zu": "macher:Lorenzo Music"},
    {"id": "schulz-1956", "datei_url": U + "b/ba/Charles_Schulz_NYWTS.jpg", "seite_url": C + "Charles_Schulz_NYWTS.jpg", "titel": "Charles M. Schulz, Davis’ Ratgeber (1956)", "urheber": "Roger Higgins, World Telegram", "lizenz": "gemeinfrei (Public domain)", "lizenz_url": None, "passt_zu": "macher:Charles M. Schulz"},
    {"id": "evanier-2023", "datei_url": U + "3/33/Mark_Evanier_by_Gage_Skidmore_2.jpg", "seite_url": C + "Mark_Evanier_by_Gage_Skidmore_2.jpg", "titel": "Mark Evanier, Autor von Garfield and Friends (2023)", "urheber": "Gage Skidmore", "lizenz": "CC BY-SA 3.0", "lizenz_url": "https://creativecommons.org/licenses/by-sa/3.0", "passt_zu": "macher:Mark Evanier"},
    {"id": "murray-2014", "datei_url": U + "4/44/Bill_Murray_2014_Berlinale.jpg", "seite_url": C + "Bill_Murray_2014_Berlinale.jpg", "titel": "Bill Murray, Garfield-Stimme der Filme 2004/2006 (Berlinale 2014)", "urheber": "Siebbi", "lizenz": "CC BY 3.0", "lizenz_url": "https://creativecommons.org/licenses/by/3.0", "passt_zu": "tv_film:Garfield: The Movie"},
    {"id": "pratt-2018", "datei_url": U + "9/99/Chris_Pratt_2018.jpg", "seite_url": C + "Chris_Pratt_2018.jpg", "titel": "Chris Pratt, Garfield-Stimme 2024 (Tokio 2018)", "urheber": "Dick Thomas Johnson", "lizenz": "CC BY 2.0", "lizenz_url": "https://creativecommons.org/licenses/by/2.0", "passt_zu": "tv_film:The Garfield Movie"},
    {"id": "welker-2016", "datei_url": U + "7/75/Frank_Welker_Headshot_2016.jpg", "seite_url": C + "Frank_Welker_Headshot_2016.jpg", "titel": "Frank Welker, Garfield-Stimme der Garfield Show (2016)", "urheber": "StartHereMarketing", "lizenz": "CC BY-SA 4.0", "lizenz_url": "https://creativecommons.org/licenses/by-sa/4.0", "passt_zu": "tv_film:The Garfield Show"},
    {"id": "morris-2022", "datei_url": U + "b/b1/Lamorne_Morris_by_Gage_Skidmore_%28cropped%29.jpg", "seite_url": C + "Lamorne_Morris_by_Gage_Skidmore_(cropped).jpg", "titel": "Lamorne Morris, Garfield-Stimme der Serie 2026 (2022)", "urheber": "Gage Skidmore", "lizenz": "CC BY-SA 3.0", "lizenz_url": "https://creativecommons.org/licenses/by-sa/3.0", "passt_zu": "tv_film:Garfield (neue Serie)"},
    {"id": "kerkeling-2025", "datei_url": U + "8/88/Hape_Kerkeling_2025.jpg", "seite_url": C + "Hape_Kerkeling_2025.jpg", "titel": "Hape Kerkeling, deutsche Garfield-Stimme (2025)", "urheber": "Amrei-Marie", "lizenz": "CC BY-SA 4.0", "lizenz_url": "https://creativecommons.org/licenses/by-sa/4.0", "passt_zu": "deutschland:deutsche_stimmen"},
    {"id": "gottschalk-2005", "datei_url": U + "5/5b/Thomas_Gottschalk.jpg", "seite_url": C + "Thomas_Gottschalk.jpg", "titel": "Thomas Gottschalk, deutsche Garfield-Stimme 2004 (2005)", "urheber": "Holger Weinandt", "lizenz": "CC BY-SA 3.0", "lizenz_url": "https://creativecommons.org/licenses/by-sa/3.0", "passt_zu": "deutschland:deutsche_stimmen"},
    {"id": "fairmount-2016", "datei_url": U + "3/3d/Fairmount%2C_Indiana.jpg", "seite_url": C + "Fairmount,_Indiana.jpg", "titel": "Fairmount, Indiana – hier wuchs Jim Davis auf (2016)", "urheber": "Chris Flook", "lizenz": "CC BY-SA 4.0", "lizenz_url": "https://creativecommons.org/licenses/by-sa/4.0", "passt_zu": "steckbrief"},
    {"id": "albany-2016", "datei_url": U + "f/f0/Albany%2C_Indiana.jpg", "seite_url": C + "Albany,_Indiana.jpg", "titel": "Albany, Indiana – Davis’ Wohn- und Arbeitsort (2016)", "urheber": "Chris Flook", "lizenz": "CC BY-SA 4.0", "lizenz_url": "https://creativecommons.org/licenses/by-sa/4.0", "passt_zu": "entstehung_strip"},
    {"id": "muncie-2020", "datei_url": U + "e/e9/Downtown_Muncie.jpg", "seite_url": C + "Downtown_Muncie.jpg", "titel": "Muncie, Indiana – Sitz von Paws, Inc. (2020)", "urheber": "Emmmmh", "lizenz": "CC BY-SA 4.0", "lizenz_url": "https://creativecommons.org/licenses/by-sa/4.0", "passt_zu": "macher:Paws, Inc."},
    {"id": "kennywood-2005", "datei_url": U + "e/e2/New_gates_to_Kennywood_%282005%29.jpg", "seite_url": C + "New_gates_to_Kennywood_(2005).jpg", "titel": "Eingang des Kennywood-Parks, wo Garfield Maskottchen war (2005)", "urheber": "Ski2007", "lizenz": "gemeinfrei (Public domain)", "lizenz_url": None, "passt_zu": "kurioses:Freizeitpark-Maskottchen"}
]
d['bilder_hinweis'] = ("Nur frei lizenzierte Fotos von Menschen und Orten. Comic-Zeichnungen, Filmplakate und Fotos von Garfield-Statuen oder -Ballons "
                       "sind Abbildungen einer geschützten Figur und nicht frei (z. B. ist das Wikipedia-Foto der Feuerwehr-Statue nur als Zitat erlaubt) – "
                       "dafür stattdessen Links. Bei CC-BY/CC-BY-SA Urheber und Lizenz sichtbar nennen. Lizenzangaben über die Wikipedia-API (imageinfo) abgefragt; "
                       "upload.wikimedia.org war aus der Recherche-Umgebung nicht erreichbar, die Dateien wurden daher nicht heruntergeladen.")

# alle URLs einsammeln
urls = set()
def sammle(x):
    if isinstance(x, dict):
        for k, v in x.items():
            if k in ('datei_url', 'seite_url', 'lizenz_url'):
                continue
            sammle(v)
    elif isinstance(x, list):
        for v in x: sammle(v)
    elif isinstance(x, str) and re.match(r'^https?://', x):
        urls.add(x)
sammle(d)

def art(u):
    if 'wikipedia.org' in u: return 'Lexikon'
    if 'gocomics.com' in u or 'andrewsmcmeel' in u: return 'Offizielles Strip-Archiv'
    if 'fandom.com' in u or 'reddit.com' in u or 'knowyourmeme' in u or 'fanlore' in u or 'mezzacotta' in u: return 'Fan-Seite'
    if any(s in u for s in ('ebay.', 'jpc.de', 'schweitzer-online', 'thenile', 'comicbooks.com', 'comicguide', 'comichunters', 'ha.com', 'steampowered', 'opencritic', 'mobygames', 'appgrooves')): return 'Katalog/Händler/Datenbank'
    if any(s in u for s in ('pixowl', 'freezetag', 'egmont', 'microids', 'licensinginternational', 'justia')): return 'Hersteller/Verlag/Rechte'
    return 'Presse/Artikel'
d['quellen'] = [{"url": u, "art": art(u)} for u in sorted(urls)]

d['unsicher'] = [
    "Umbenennung „Jon“ → „Garfield“: en-Wikipedia (Artikel Garfield) nennt den 1. September 1977, der Artikel Gnorm Gnat den 1. August 1977.",
    "Erstes „I hate Mondays“: 18.09.1978 (Screen Rant) oder 02.10.1978 (Fan-Wiki) – nicht geklärt.",
    "Erster Strip: Dass Jon sich als Cartoonist vorstellt, ist vielfach berichtet, hier aber nicht im Original gesehen (GoComics-Archiv nur mit Premium).",
    "Halloween-Woche 1989: genaue Tage (23.–28.10.) aus „Woche vor Halloween“ abgeleitet; Davis’ Lachen über die Tod-Theorie nur aus zweiter Hand.",
    "Deutsches Garfield-Heft: Ende mit 12/94 belegt, ein Grund für die Einstellung nicht. Beginn bei Bavaria 9/86 laut Comic Guide; ein Verkaufsangebot nennt Nr. 1 von 1987.",
    "Carlsen-Reihe (1991–2008, 32 Bände) und „Seine neuen Abenteuer“ (Egmont, 2016) nur über Kataloge/Händler belegt.",
    "Survival of the Fattest: keine offizielle Abschaltung oder Entfernung gefunden; letztes Update und Ladeprobleme nur über Store-Metadaten und Nutzerberichte.",
    "Garfield GO: Entfernung belegt (Hilfe-Center Freeze Tag), Datum und Grund nicht.",
    "Valette Hildebrand: als Mitarbeiterin nicht belegt gefunden – deshalb nicht unter „macher“.",
    "Produktionsablauf (Lettering Eric Reaves, Tusche Lori Barker) stammt aus einem älteren Porträt; heutige Besetzung nicht belegt.",
    "Heutiger Rechte-Konzern: Wikipedia nennt inzwischen Skydance (Paramount Skydance); andere Quellen sprechen von Paramount Global.",
    "Genauer Wortlaut des Lizenzvermerks auf aktuellen Produkten nicht an einem Produkt geprüft.",
    "Deutsche Erstausstrahlung von „Garfield und seine Freunde“ (Sender, Datum) nicht gefunden.",
    "Statuen-Zahl in Indiana: Quellen nennen 11, 12 oder 14.",
    "Netz der Recherche-Umgebung: Reddit, Fandom, GoComics, App Store, Commons und viele Presse-Seiten waren nicht direkt abrufbar; Angaben daraus stammen aus Suchergebnis-Zusammenfassungen und sollten bei Gelegenheit im Original nachgelesen werden."
]

os.makedirs(os.path.dirname(ZIEL), exist_ok=True)
with open(ZIEL, 'w', encoding='utf-8') as f:
    json.dump(d, f, ensure_ascii=False, indent=1)
print('geschrieben', os.path.normpath(ZIEL), os.path.getsize(ZIEL), 'Bytes')
