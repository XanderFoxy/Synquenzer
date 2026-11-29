# Helfer für filme-doku.json (Heiliger Gral) – eigene Worte, Stand Nov 2026
from urllib.parse import quote_plus, quote

STAND_PREIS = "ca., Stand Nov 2026, geschätzt (nicht einzeln geprüft)"


def amz(q, wo="Blu-ray"):
    return {"shop": "Amazon.de (Suche, ohne Affiliate)", "url": "https://www.amazon.de/s?k=" + quote_plus(q + (" " + wo if wo else ""))}


def jw(q):
    return {"shop": "JustWatch DE (wo streamen, leihen, kaufen)", "url": "https://www.justwatch.com/de/Suche?q=" + quote(q)}


def wiki(q):
    return {"shop": "Wikipedia (Infos)", "url": "https://de.wikipedia.org/w/index.php?search=" + quote_plus(q)}


def lbx(q):
    return {"shop": "Letterboxd (Bewertungen)", "url": "https://letterboxd.com/search/films/" + quote(q) + "/"}


def yt(q):
    return {"shop": "YouTube (Suche nach offiziellem Upload)", "url": "https://www.youtube.com/results?search_query=" + quote_plus(q)}


def link(shop, url):
    return {"shop": shop, "url": url}


def werk(produkt, hersteller, jahr, laenge, preis, preis_hinweis, warum, nur, gegen, beleg,
         horrorfrei, inhalt, wo, links, fsk=None, **extra):
    d = {
        "produkt": produkt,
        "hersteller": hersteller,
        "jahr": jahr,
        "laenge": laenge,
        "preis_ca_eur": preis,
        "preis_hinweis": preis_hinweis,
        "warum": warum,
        "einzigartig": {"was_nur_er_kann": nur, "gegenueber": gegen, "beleg": beleg},
        "horrorfrei": horrorfrei,
        "inhalt_hinweis": inhalt,
        "wo_sehen_de": wo,
        "links": links,
    }
    if fsk:
        d["fsk"] = fsk
    d.update(extra)
    return d


def alt(produkt, wofuer, preis):
    return {"produkt": produkt, "wofuer": wofuer, "preis_ca_eur": preis}


def q(titel, url, art):
    assert art in ("test", "reddit", "hersteller", "presse"), art
    return {"titel": titel, "url": url, "art": art}
