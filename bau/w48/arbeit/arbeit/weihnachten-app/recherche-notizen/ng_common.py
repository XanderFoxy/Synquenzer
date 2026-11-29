# Helfer fuer noten-geschuetzt.json (Recherche, keine Noten/Texte kopiert)
from urllib.parse import quote_plus, quote
HEUTE_JAHR = 2026

def mn(q):  # Musicnotes-Suche (offizieller Digitalverlag, lizenzierte Ausgaben)
    return "https://www.musicnotes.com/search/go?w=" + quote_plus(q)

def smp(q):  # Sheet Music Plus Suche
    return "https://www.sheetmusicplus.com/en/search?Ntt=" + quote(q)

def hl(q):  # Hal Leonard Suche
    return "https://www.halleonard.com/search/search.action?keywords=" + quote_plus(q)

def L(url, art="produktseite"):
    return {"url": url, "art": art}

def S(url):
    return {"url": url, "art": "suchlink"}

def schutz(tode, lebende=False, usa=None, zusatz=None):
    """tode: Todesjahre aller Urheber (Musik+Text). EU/DE: Ende des 70. Jahres nach Tod des Letzten."""
    if lebende:
        d = {"schutz_bis": None,
             "schutz_rechnung": "Mindestens ein Urheber lebt – Schutz mindestens bis Ende %d (frühestmöglich, falls er 2026 stürbe)." % (HEUTE_JAHR + 70)}
        if tode:
            d["schutz_rechnung"] = "Verstorbene Urheber: †" + ", †".join(str(t) for t in tode) + ". " + d["schutz_rechnung"]
    else:
        last = max(tode)
        d = {"schutz_bis": last + 70,
             "schutz_rechnung": "Letzter Urheber †%d + 70 Jahre → geschützt bis 31.12.%d, frei ab 1.1.%d (DE/EU-Regel)." % (last, last + 70, last + 71)}
    if zusatz:
        d["schutz_rechnung"] += " " + zusatz
    d["schutz_usa_bis"] = usa
    return d

def eintrag(id, titel, komponist, texter, jahr, verlag, sch, original, arr, schwierigkeit, hinweis, quellen,
            verlag_heute=None, geschuetzt=True, offen=None):
    e = {"id": id, "titel": titel, "komponist": komponist, "texter": texter, "jahr": jahr,
         "geschuetzt_de": geschuetzt,
         "rechteinhaber_verlag": verlag, "verlag_heute": verlag_heute}
    e.update(sch)
    e.update({"original_noten": original, "beruehmteste_arrangements": arr,
              "schwierigkeit_original": schwierigkeit, "hinweis": hinweis,
              "quellen": quellen, "offen": offen or []})
    return e

def orig(was, verlag=None, titel=None, nr=None, link=None):
    return {"was": was, "offizielle_ausgabe": {"verlag": verlag, "titel": titel, "bestellnummer": nr},
            "link": link}

def arr(name, fuer_wen, link):
    return {"name": name, "fuer_wen": fuer_wen, "link": link}
