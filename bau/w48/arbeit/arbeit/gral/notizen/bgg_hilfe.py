# Hilfsfunktionen fuer buecher-geist-gesellschaft.json (baut auf bd_hilfe auf)
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bd_hilfe import amazon, booklooker, gutenberg, links, bild, q, GB

def frei(shop, url):
    return {"shop": shop, "url": url}

def pg_org(nr, titel="Project Gutenberg (kostenlos, gemeinfrei)"):
    return {"shop": titel, "url": "https://www.gutenberg.org/ebooks/" + str(nr)}
