# Hilfsfunktionen fuer die Bausteine des Dossiers wissen_der_antike
def W(titel, seite):
    return {"titel": "Wikipedia (en): " + titel, "url": "https://en.wikipedia.org/wiki/" + seite}

def K(vers, zusatz=""):
    s, v = vers.split(":")
    t = "Koran " + vers + " (quran.com)" + ((" – " + zusatz) if zusatz else "")
    return {"titel": t, "url": "https://quran.com/%s/%s" % (s, v)}

def KC(vers):
    s, v = vers.split(":")
    return {"titel": "Koran " + vers + " Wort für Wort (Quranic Arabic Corpus)",
            "url": "https://corpus.quran.com/wordbyword.jsp?chapter=%s&verse=%s" % (s, v)}

def B(nr, zusatz):
    return {"titel": "Sahih al-Bukhari %s (%s)" % (nr, zusatz), "url": "https://sunnah.com/bukhari:%s" % nr}

def M(nr, zusatz):
    return {"titel": "Sahih Muslim %s (%s)" % (nr, zusatz), "url": "https://sunnah.com/muslim:%s" % nr}

def T(stelle, zusatz):
    return {"titel": "Babylonischer Talmud, %s (%s; Sefaria)" % (stelle.replace(".", " "), zusatz),
            "url": "https://www.sefaria.org/" + stelle.replace(" ", "_")}

def Q(titel, url=None):
    d = {"titel": titel}
    if url:
        d["url"] = url
    return d

def A(titel, text, verse, status, quellen, frage):
    assert status in ("belegt", "umstritten", "deutung"), status
    return {"titel": titel, "text": text, "verse": verse, "status": status, "quellen": quellen, "frage": frage}
