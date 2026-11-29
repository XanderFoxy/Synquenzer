# Gemeinsame Helfer für die Weihnachtslieder-Daten (Original-Finder)
from urllib.parse import quote, quote_plus
def am(q):  return "https://music.apple.com/de/search?term=" + quote(q)
def yt(q):  return "https://www.youtube.com/results?search_query=" + quote_plus(q)
def imslp(q): return "https://imslp.org/index.php?title=Special:Search&search=" + quote_plus(q)
def commons(q): return "https://commons.wikimedia.org/w/index.php?search=" + quote_plus(q)
def musicnotes(q): return "https://www.musicnotes.com/search/go?w=" + quote_plus(q)
def halleonard(q): return "https://www.halleonard.com/search/search.action?keywords=" + quote_plus(q)
def wp(lang, titel): return f"https://{lang}.wikipedia.org/wiki/" + quote(titel.replace(" ", "_"), safe="_(),'!?")

def K(art, suche, hinweis):
    """Kauf-Eintrag (Apple Music / iTunes, Suchlink)."""
    return {"shop": "iTunes/Apple Music", "art": art, "link": am(suche), "link_typ": "suche", "hinweis": hinweis}

def W(interpret, jahr, erschienen_auf, hinweis="", sicherheit="geprüft"):
    return {"interpret": interpret, "jahr": jahr, "erschienen_auf": erschienen_auf, "hinweis": hinweis, "sicherheit": sicherheit}

def noten_geschuetzt(titel, hinweis):
    return {"gemeinfrei": False, "hinweis": hinweis,
            "quellen": [{"name": "Musicnotes (Kauf, lizenziert)", "url": musicnotes(titel), "art": "kauf_suche"},
                        {"name": "Hal Leonard (Kauf, lizenziert)", "url": halleonard(titel), "art": "kauf_suche"}]}

def noten_frei(suche_imslp, suche_commons, hinweis, extra=None):
    q = [{"name": "IMSLP (gemeinfreie Noten)", "url": imslp(suche_imslp), "art": "gemeinfrei_suche"},
         {"name": "Wikimedia Commons", "url": commons(suche_commons), "art": "gemeinfrei_suche"}]
    if extra: q += extra
    return {"gemeinfrei": True, "hinweis": hinweis, "quellen": q}
