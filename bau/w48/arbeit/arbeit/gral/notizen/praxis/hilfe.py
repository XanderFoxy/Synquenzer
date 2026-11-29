# Hilfsfunktionen fuer buecher-praxis.json (Suchlinks ohne Affiliate, Quellen, Bilder)
from urllib.parse import quote_plus, quote

def amazon(q):
    return {"shop": "Amazon.de (Suche)", "url": "https://www.amazon.de/s?k=" + quote_plus(q) + "&i=stripbooks"}

def booklooker(titel):
    return {"shop": "booklooker (Suche, auch gebraucht)",
            "url": "https://www.booklooker.de/B%C3%BCcher/Angebote/titel=" + quote(titel)}

def frei(name, url):
    return {"shop": name, "url": url}

def links(titel, autor, bl=None):
    return [amazon(titel + " " + autor), booklooker(bl or titel)]

def q(titel, url, art):
    return {"titel": titel, "url": url, "art": art}

def wp(lang, artikel, titel=None):
    return q(titel or ("Wikipedia (" + lang + "): " + artikel.replace("_", " ")),
             "https://" + lang + ".wikipedia.org/wiki/" + quote(artikel.replace(" ", "_"), safe="()_,'%"), "lexikon")

def bild(datei_url, seite, urheber, lizenz):
    return {"url": datei_url, "seite": seite, "urheber": urheber, "lizenz": lizenz}
