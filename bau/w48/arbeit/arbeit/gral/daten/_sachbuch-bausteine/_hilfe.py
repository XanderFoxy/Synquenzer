from urllib.parse import quote, quote_plus
def links(titel, autor="", extra=None):
    q = (titel + " " + autor).strip()
    l = [
        {"shop": "Amazon.de (Suche)", "url": "https://www.amazon.de/s?k=" + quote_plus(q) + "&i=stripbooks"},
        {"shop": "booklooker (Suche, auch gebraucht)", "url": "https://www.booklooker.de/B%C3%BCcher/Angebote/titel=" + quote(titel)},
    ]
    if extra:
        l = extra + l
    return l
def bild(datei, urheber, lizenz):
    f = datei.replace(" ", "_")
    return {"url": "https://commons.wikimedia.org/wiki/Special:FilePath/" + quote(f) + "?width=480",
            "seite": "https://commons.wikimedia.org/wiki/File:" + quote(f),
            "urheber": urheber, "lizenz": lizenz}
def wp(titel, url, art="lexikon"):
    return {"titel": titel, "url": url, "art": art}
