#!/usr/bin/env python3
# Baut vergleich.json aus den Rechercheergebnissen (Runde Buchlook, 2026-11-29).
import json, os, urllib.parse

HIER = os.path.dirname(os.path.abspath(__file__))


def isbn13_ok(s):
    d = [c for c in s if c.isdigit()]
    if len(d) != 13:
        return False
    summe = sum(int(c) * (1 if i % 2 == 0 else 3) for i, c in enumerate(d[:12]))
    return (10 - summe % 10) % 10 == int(d[12])


def roh(s):
    return "".join(c for c in s if c.isdigit())


def links_isbn(isbn, suchwort):
    i = roh(isbn)
    q = urllib.parse.quote_plus
    return [
        {"seite": "booklooker (ISBN)", "url": f"https://www.booklooker.de/B%C3%BCcher/Angebote/isbn={i}"},
        {"seite": "ZVAB (ISBN)", "url": f"https://www.zvab.com/servlet/SearchResults?isbn={i}"},
        {"seite": "Google-Bildersuche (ISBN)", "url": f"https://www.google.com/search?tbm=isch&q={i}"},
        {"seite": "Google-Bildersuche (Titel)", "url": f"https://www.google.com/search?tbm=isch&q={q(suchwort)}"},
    ]


def links_text(suchwort):
    q = urllib.parse.quote_plus
    return [
        {"seite": "booklooker", "url": f"https://www.booklooker.de/B%C3%BCcher/Angebote/titel={q(suchwort)}"},
        {"seite": "ZVAB", "url": f"https://www.zvab.com/servlet/SearchResults?kn={q(suchwort)}"},
        {"seite": "Google-Bildersuche", "url": f"https://www.google.com/search?tbm=isch&q={q(suchwort)}"},
    ]


OL_HINWEIS = ("Open-Library-Cover nicht angegeben: openlibrary.org und covers.openlibrary.org waren in dieser Sitzung "
              "gesperrt, ein Abruf über die API war also nicht möglich. Alle Links sind Suchanfragen, keine geprüften Angebote.")

kandidaten = [
    {
        "id": "worst-case",
        "titel": "Das Survival-Buch: Überleben in Extremsituationen (Original: The Worst-Case Scenario Survival Handbook)",
        "reihe": "Worst-Case-Reihe (Joshua Piven, David Borgenicht); deutsch als „Survival-Buch“-Bände",
        "verlag": "Deutsch: Ullstein Taschenbuch, München (Nr. 36256), Folgebände Ullstein/List. Original: Chronicle Books, San Francisco",
        "jahre": "Original ab 1999 mit über einem Dutzend Themenbänden (Reise, Uni, Arbeit, Leben, Feiertage …), Best-of „The Complete …“ 2007; deutsch 2000, 2001, 2008",
        "baende": [
            {"titel": "Das Survival-Buch (Ullstein TB 36256, 2000, 181 S.)", "isbn": "978-3-548-36256-4"},
            {"titel": "Das Travel Survival Buch (Ullstein TB 2001, 197 S.)", "isbn": "978-3-548-36310-3"},
            {"titel": "Das Christmas-Survival-Buch (List TB 2008)", "isbn": "978-3-548-60871-6"},
            {"titel": "Original: The Worst-Case Scenario Survival Handbook (Chronicle 1999, 176 S.)", "isbn": "978-0-8118-2555-9"},
            {"titel": "Best-of: The Complete Worst-Case Scenario Survival Handbook (Chronicle 2007, 512 S., gebunden)", "isbn": "978-0-8118-6136-6"},
        ],
        "isbn": "978-3-548-36256-4",
        "suchwort": "Survival-Buch Piven Ullstein",
        "merkmale_optik": {
            "coverfarbe": "Englische Neuausgabe: gelber Grund, schwarz-rote Schrift, Warnschild mit fliehender Figur (Händlerbeschreibung). Ob das Original 1999 und die deutschen Ullstein-Bände genauso aussahen: nicht belegt.",
            "format": "Handliches Hochformat, Original etwa 18 cm hoch (Bibliothekskatalog); Best-of 2007 etwa 18,5 × 15 cm, also fast quadratisch.",
            "bindung": "Taschenbuch (Original, Ullstein, List); Best-of 2007 gebunden.",
            "illustrationsstil": "Laut Verlag „illustrierte Schritt-für-Schritt-Anleitungen“; in späteren Bänden ganzseitige Bilder, die Problem und Lösung in einem Bild zeigen. Einfache Strichfiguren im Stil einer Sicherheitsanleitung: sehr wahrscheinlich, aber in dieser Runde nicht selbst gesehen.",
            "nummerierte_schritte": "Ja (Verlagstext: step-by-step).",
            "warnschilder": "Auf dem Cover der Neuausgabe ja (Warnschild). Innen: nicht belegt.",
            "seitenfarbe": "Nicht belegt.",
            "gesichtslose_figuren": "Wahrscheinlich, nicht belegt.",
        },
        "passt_zur_erinnerung": {
            "glatte_piktogramm_menschen": "eher ja (Anleitungsbilder, nicht selbst gesehen)",
            "sehr_farbig_orange": "teilweise: Signalgelb mit Rot belegt, Orange nicht",
            "weich_wie_magazin": "ja (Taschenbuch)",
            "dick": "mittel (176–197 S.); Best-of mit 512 S. dick, aber gebunden",
            "laenglich_oder_quadratisch": "hochkant; Best-of fast quadratisch",
            "kiosk": "nicht belegt (Bahnhofsbuchhandel nur vermutet)",
            "viele_themenbaende_plus_best_of": "ja (viele Bände + „The Complete …“ als Best-of), deutsch aber nur drei Bände belegt",
            "gesamt": "beste Passung",
        },
        "quelle": [
            "https://en.wikipedia.org/wiki/Worst-Case_Scenario_series",
            "https://www.deutsche-digitale-bibliothek.de/item/6XFNVJT4YLMZXVQKXN4GTHTE35KDWRK4",
            "https://shop.mos.org/products/the-worst-case-scenario-survival-handbook",
            "https://chroniclebooks.com/products/the-worst-case-scenario-survival-handbook?cat=7",
            "https://www.schweitzer-online.de/en/buch/Piven/Complete-Worst-Case-Scenario/9780811861366/A3879994/",
            "https://publishing.hardiegrant.com/en-us/books/ultimate-worst-case-scenario-survival-handbook-by-chronicle-books/9781452108285",
        ],
    },
    {
        "id": "micky-maus-survival",
        "titel": "Das schlaue Buch – Survival (Sammelkarten mit eigenem Sammelordner)",
        "reihe": "Sammelkarten-Serien „Das schlaue Buch“ der Wochenzeitschrift Micky Maus (4 Serien 1994–2001)",
        "verlag": "Egmont Ehapa (Beilage im Heft)",
        "jahre": "1. Serie 27/1994–24/1996; Survival 24/1997–5/1998; „Das schlaue Buch 2000“ 12–28/2000; „Das neue schlaue Buch“ 18–31/2001",
        "baende": [],
        "isbn": None,
        "suchwort": "Micky Maus schlaue Buch Survival Sammelordner",
        "merkmale_optik": {
            "coverfarbe": "Nicht belegt.",
            "format": "Sammelkarten aus fester Pappe (frühere Micky-Maus-Karten etwa 8,5 × 11,5 cm), abgeheftet im Sammelordner; 2000 als Ausschneideseite mit vier Abschnitten.",
            "bindung": "Ordner mit Karten, kein Buch.",
            "illustrationsstil": "Nicht belegt; Disney-Umfeld lässt Comicfiguren erwarten.",
            "nummerierte_schritte": "Nicht belegt.",
            "warnschilder": "Nicht belegt.",
            "seitenfarbe": "Nicht belegt.",
            "gesichtslose_figuren": "Eher nein (Comic-Umfeld), nicht belegt.",
        },
        "passt_zur_erinnerung": {
            "glatte_piktogramm_menschen": "eher nein",
            "sehr_farbig_orange": "nicht belegt",
            "weich_wie_magazin": "nein (Pappkarten im Ordner), das Heft selbst ja",
            "dick": "der volle Ordner ja",
            "laenglich_oder_quadratisch": "Karten hochkant",
            "kiosk": "ja (Heftbeilage)",
            "viele_themenbaende_plus_best_of": "mehrere Serien, kein Best-of belegt",
            "gesamt": "Kiosk passt, Form und Figuren nicht",
        },
        "quelle": [
            "https://de.wikipedia.org/wiki/Micky_Maus_(Zeitschrift)",
            "https://de.wikipedia.org/wiki/Das_Schlaue_Buch",
        ],
    },
    {
        "id": "sas-gem",
        "titel": "SAS Survival Guide (Kleinformat)",
        "reihe": "Collins Gem (Kleinformat-Reihe zu vielen Themen); Autor John „Lofty“ Wiseman",
        "verlag": "HarperCollins (Collins Gem); große Ausgabe deutsch 1987 bei Heyne",
        "jahre": "Gem-Ausgaben 1999, 2004 und später",
        "baende": [
            {"titel": "Collins Gem SAS Survival Guide (1999, 384 S.)", "isbn": "978-0-00-472302-0"},
            {"titel": "Collins Gem SAS Survival Guide (2004)", "isbn": "978-0-00-718330-2"},
            {"titel": "Collins Gem SAS Survival Guide (Neuausgabe)", "isbn": "978-0-00-813378-8"},
        ],
        "isbn": "978-0-00-813378-8",
        "suchwort": "Collins Gem SAS Survival Guide",
        "merkmale_optik": {
            "coverfarbe": "Nicht belegt.",
            "format": "Sehr klein: 82 × 117 mm, 384 S. (Händlerangabe) – dick, aber winzig.",
            "bindung": "Weiches Taschenbuch.",
            "illustrationsstil": "Klare Strichzeichnungen und Farbillustrationen (Händlertext); sachlich, keine Piktogramm-Menschen belegt.",
            "nummerierte_schritte": "Nicht belegt.",
            "warnschilder": "Nicht belegt.",
            "seitenfarbe": "Nicht belegt.",
            "gesichtslose_figuren": "Nicht belegt.",
        },
        "passt_zur_erinnerung": {
            "glatte_piktogramm_menschen": "eher nein (sachliche Zeichnungen)",
            "sehr_farbig_orange": "nicht belegt",
            "weich_wie_magazin": "weich ja, aber Kleinformat statt Magazin",
            "dick": "ja (384 S.)",
            "laenglich_oder_quadratisch": "klein und hochkant",
            "kiosk": "nicht belegt",
            "viele_themenbaende_plus_best_of": "Reihe mit vielen Themen ja, kein Best-of",
            "gesamt": "schwach (Gegenprobe)",
        },
        "quelle": [
            "https://www.williamcollinsbooks.co.uk/products/sas-survival-guide-how-to-survive-in-the-wild-on-land-or-sea-collins-gem-john-lofty-wiseman-9780008133788/",
            "https://www.worldofbooks.com/en-gb/products/sas-survival-guide-book-john-lofty-wiseman-9780004723020",
            "https://test.blackwells.co.uk/bookshop/product/SAS-Survival-Guide-by-John-Wiseman-author-Great-Britain-Army-associated-with-work/9780061992865",
        ],
    },
    {
        "id": "life-hacks",
        "titel": "Life Hacks: 1000 Tricks, die das Leben leichter machen",
        "reihe": "Life-Hacks-Bücher (Keith Bradford)",
        "verlag": "Deutsch: Rowohlt Taschenbuch (rororo), laut Vorrunde; Original: Adams Media (USA)",
        "jahre": "Original 2014 (304 S.); deutsch 2015 laut Vorrunde, in dieser Runde nicht erneut bestätigt",
        "baende": [
            {"titel": "Life Hacks (rororo 2015, 208 S.)", "isbn": "978-3-499-63104-7"},
            {"titel": "Original: Life Hacks (Adams Media 2014, 304 S.)", "isbn": "978-1-4405-8285-1"},
        ],
        "isbn": "978-3-499-63104-7",
        "suchwort": "Life Hacks 1000 Tricks Bradford",
        "merkmale_optik": {
            "coverfarbe": "Nicht belegt.",
            "format": "Taschenbuch, Maße nicht belegt.",
            "bindung": "Weich.",
            "illustrationsstil": "Kurze Tipps nach Themen geordnet (Technik, Schule, Überleben …); Bildanteil nicht belegt.",
            "nummerierte_schritte": "Eher nein (Liste kurzer Tipps).",
            "warnschilder": "Nicht belegt.",
            "seitenfarbe": "Nicht belegt.",
            "gesichtslose_figuren": "Nicht belegt.",
        },
        "passt_zur_erinnerung": {
            "glatte_piktogramm_menschen": "nicht belegt",
            "sehr_farbig_orange": "nicht belegt",
            "weich_wie_magazin": "weich ja",
            "dick": "mittel",
            "laenglich_oder_quadratisch": "nicht belegt",
            "kiosk": "nicht belegt",
            "viele_themenbaende_plus_best_of": "wenige Folgebände",
            "gesamt": "zu spät (2014/2015) für eine Kindheitserinnerung",
        },
        "quelle": [
            "https://www.simonandschuster.com/books/Life-Hacks/Keith-Bradford/Life-Hacks-Series/9781440582851",
            "https://www.ebay.de/p/211677458",
        ],
    },
    {
        "id": "unipart",
        "titel": "Das geheime Buch für drinnen und draußen",
        "reihe": "Bücher des Unipart-Verlags nach dem Vorbild des Schlauen Buchs",
        "verlag": "Unipart-Verlag (Stuttgart, laut Verlagsnummer vermutet, nicht belegt)",
        "jahre": "um 1990",
        "baende": [
            {"titel": "Das geheime Buch für drinnen und draußen", "isbn": "978-3-8122-3173-2"},
        ],
        "isbn": "978-3-8122-3173-2",
        "suchwort": "Das geheime Buch für drinnen und draußen",
        "merkmale_optik": {
            "coverfarbe": "Nicht belegt.",
            "format": "Nicht belegt.",
            "bindung": "Nicht belegt.",
            "illustrationsstil": "„Comic-Darstellungen“ (Wikipedia), sonst nichts belegt.",
            "nummerierte_schritte": "Nicht belegt.",
            "warnschilder": "Nicht belegt.",
            "seitenfarbe": "Nicht belegt.",
            "gesichtslose_figuren": "Eher nein (Comic).",
        },
        "passt_zur_erinnerung": {
            "glatte_piktogramm_menschen": "eher nein (Comic)",
            "sehr_farbig_orange": "nicht belegt",
            "weich_wie_magazin": "nicht belegt",
            "dick": "nicht belegt",
            "laenglich_oder_quadratisch": "nicht belegt",
            "kiosk": "nicht belegt",
            "viele_themenbaende_plus_best_of": "„verschiedene Publikationen“, Zahl unbekannt",
            "gesamt": "Inhalt und Zeit passen, sonst kaum dokumentiert",
        },
        "quelle": ["https://de.wikipedia.org/wiki/Das_Schlaue_Buch"],
    },
]

fehler = []
for k in kandidaten:
    for b in k["baende"]:
        if not isbn13_ok(b["isbn"]):
            fehler.append(b["isbn"])
    if k["isbn"]:
        k["cover_links"] = links_isbn(k["isbn"], k["suchwort"])
        for b in k["baende"]:
            if b["isbn"] != k["isbn"]:
                b["cover_suche"] = f"https://www.google.com/search?tbm=isch&q={roh(b['isbn'])}"
    else:
        k["cover_links"] = links_text(k["suchwort"])
    k["cover_hinweis"] = OL_HINWEIS
    del k["suchwort"]

aus = {
    "stand": "2026-11-29",
    "zweck": "Vergleich der Buch-Kandidaten, damit man die Cover selbst ansehen und mit der Erinnerung vergleichen kann.",
    "grundlage": "daten/vorbild-buecher.json plus Nachsuche dieser Runde (Wikipedia, Websuche).",
    "grenzen": "Kein Cover selbst gesehen. Erreichbar waren nur Wikipedia und Suchtreffer-Zusammenfassungen; Open Library, Händler- und Katalogseiten waren gesperrt. Alles mit „nicht belegt“ ist offen.",
    "frage_zum_vergleich": "Stand „Survival“ oder „Worst-Case“ auf dem Umschlag, und zeigte jede Seite einen Notfall in nummerierten Schritten mit Figuren ohne Gesicht?",
    "isbn_pruefziffern": "alle geprüft" if not fehler else ("FEHLER: " + ", ".join(fehler)),
    "kandidaten": kandidaten,
}
with open(os.path.join(HIER, "vergleich.json"), "w", encoding="utf-8") as f:
    json.dump(aus, f, ensure_ascii=False, indent=1)
print("ok, Kandidaten:", len(kandidaten), "| ISBN-Fehler:", fehler)
