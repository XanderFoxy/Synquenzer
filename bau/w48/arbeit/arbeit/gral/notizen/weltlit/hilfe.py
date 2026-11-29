# Hilfsfunktionen für den Bau von buecher-weltliteratur.json
from urllib.parse import quote, quote_plus


def links(titel, autor="", zusatz=""):
    """Buch-Suchlinks ohne Affiliate: Amazon-Suche und booklooker (auch gebraucht)."""
    k = " ".join(x for x in (autor, titel, zusatz) if x)
    return [
        {"shop": "Amazon.de (Suche)", "url": "https://www.amazon.de/s?k=" + quote_plus(k) + "&i=stripbooks"},
        {"shop": "booklooker (Suche, auch gebraucht)",
         "url": "https://www.booklooker.de/" + quote("Bücher") + "/Angebote/titel=" + quote(titel)},
    ]


def q(titel, url, art):
    return {"titel": titel, "url": url, "art": art}


# häufig genutzte Quellen
Q_BOKKLUBBEN = q("Bokklubben World Library (2002): 100 Autorinnen und Autoren aus 54 Ländern wählen die zentralen Werke der Weltliteratur",
                 "https://en.wikipedia.org/wiki/Bokklubben_World_Library", "kanonliste")
Q_ZANE = q("J. Peder Zane: The Top Ten – 125 Schriftsteller nennen ihre zehn liebsten Bücher (2007), Bericht im TIME Magazine",
           "https://content.time.com/time/arts/article/0,8599,1578073,00.html", "kanonliste")
Q_MODLIB = q("Modern Library: 100 Best Novels (1998, englischsprachige Romane des 20. Jh.)",
             "https://en.wikipedia.org/wiki/Modern_Library_100_Best_Novels", "kanonliste")
Q_BIGREAD = q("BBC The Big Read (2003): rund 750.000 Leserinnen und Leser stimmen ab",
              "https://en.wikipedia.org/wiki/The_Big_Read", "kanonliste")
Q_AFRICA100 = q("Africa's 100 Best Books of the 20th Century (2002) – Dossier des Afrika-Studienzentrums Leiden",
                "https://www.ascleiden.nl/content/webdossiers/africas-100-best-books-20th-century", "kanonliste")
Q_LEMONDE = q("Le Monde / Fnac: Die 100 Bücher des Jahrhunderts (1999)",
              "https://en.wikipedia.org/wiki/Le_Monde%27s_100_Books_of_the_Century", "kanonliste")
