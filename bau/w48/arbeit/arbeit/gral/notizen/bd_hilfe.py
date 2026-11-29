# Hilfsfunktionen fuer buecher-deutsch.json (Suchlinks ohne Affiliate, Bilder, Quellen)
from urllib.parse import quote_plus, quote

def amazon(q):
    return {"shop": "Amazon.de (Suche)", "url": "https://www.amazon.de/s?k=" + quote_plus(q)}

def booklooker(titel):
    return {"shop": "Booklooker (gebraucht, Suche)",
            "url": "https://www.booklooker.de/B%C3%BCcher/Angebote/titel=" + quote_plus(titel)}

def gutenberg(url):
    return {"shop": "Projekt Gutenberg-DE (kostenlos lesen)", "url": url}

def links(titel, autor):
    return [amazon(titel + " " + autor), booklooker(titel)]

def bild(datei, urheber, lizenz):
    d = datei.replace(" ", "_")
    return {
        "url": "https://commons.wikimedia.org/wiki/Special:FilePath/" + quote(d, safe="(),_.-") + "?width=480",
        "seite": "https://commons.wikimedia.org/wiki/File:" + quote(d, safe="(),_.-"),
        "urheber": urheber,
        "lizenz": lizenz,
    }

def q(titel, url, art):
    return {"titel": titel, "url": url, "art": art}

GB = "https://projekt-gutenberg.org/authors/"
