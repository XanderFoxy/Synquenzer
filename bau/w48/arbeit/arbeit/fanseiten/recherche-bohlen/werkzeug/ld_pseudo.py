# Baustein 3: Pseudonyme von Dieter Bohlen mit Belegen (Zaehlung aus der de-Wikipedia-Liste der Autorenbeteiligungen)
import re, collections
from ld_leben import W_DE, W_EN, W_DISKO, W_LISTE

STEVE_EN = "https://en.wikipedia.org/wiki/Steve_Benson"
DISCOGS_RYAN = "https://www.discogs.com/artist/Ryan+Simmons"

BASIS = [
  {"name": "Steve Benson", "rolle": ["Sänger (1980–1981)", "Autor", "Produzent"], "kurz": "Sein bekanntestes Pseudonym: zuerst als Sänger eigener Singles, später als Autor/Produzent im Credit – u. a. bei „You’re My Heart, You’re My Soul“ (1984) und bei Bonnie-Tyler-Titeln (1992/93).", "extra_quelle": [W_DE, STEVE_EN, W_DISKO]},
  {"name": "René d’Angelo", "rolle": ["Sänger"], "kurz": "Single „Rainbow to Paradise“ (August 1980).", "extra_quelle": [W_DISKO]},
  {"name": "David Bernhardt", "rolle": ["Sänger"], "kurz": "Single „Saint Michelle“ (1980).", "extra_quelle": [W_DE]},
  {"name": "Ryan Simmons", "rolle": ["Sänger"], "kurz": "Singles „Lucky Guy“ (1984) und „The Night Is Yours, The Night Is Mine“ (1985).", "extra_quelle": [W_DISKO, DISCOGS_RYAN]},
  {"name": "Howard Houston", "rolle": ["Autor", "Produzent"], "kurz": "Vor allem für Bonnie Tyler 1991–1993 („Bitterblue“, „Against the Wind“ – Titelsong des Tatort „Der Fall Schimanski“, „Fools Lullaby“), außerdem Errol Brown und Chris Norman.", "extra_quelle": [W_DE]},
  {"name": "Jennifer Blake", "rolle": ["Autor", "Produzent"], "kurz": "Bonnie Tyler 1993 („Silhouette in Red“, „Sally Comes Around“), Chris Norman 1994, DSDS-Titel 2008.", "extra_quelle": [W_DE]},
  {"name": "Joseph Cooley", "rolle": ["Autor", "Produzent"], "kurz": "Hauptsächlich für die Boyband Touché (1997–2000), später u. a. Matthias Reim (2013).", "extra_quelle": [W_DE]},
  {"name": "Marcel Mardello", "rolle": ["Autor", "Produzent"], "kurz": "Schlager: Elmar Gunsch (1981), Helga Feddersen (1982), Nathalie Tineo (2006), Ricardo Marinello (2007).", "extra_quelle": [W_DE]},
  {"name": "Fabricio Bastino", "rolle": ["Autor", "Produzent"], "kurz": "Wildecker Herzbuben (1995), Ricardo Marinello (2007).", "extra_quelle": [W_DE]},
  {"name": "Fabrizio Bastino", "rolle": ["Autor", "Produzent"], "kurz": "Schreibvariante; TNT „Foolish Heart“ (1992).", "extra_quelle": [W_DE]},
  {"name": "Dee Bass", "rolle": ["Autor"], "kurz": "Eurodance-Projekte 1994–1996 (Major T., Hit the Floor, Double Trouble, Groove Gangster, Atisha), dazu DSDS-Titel 2008.", "extra_quelle": [W_DE]},
  {"name": "Art of Music", "rolle": ["Produzent"], "kurz": "Produzentenname der gleichen Eurodance-Projekte 1994–1996, meist zusammen mit Dee Bass als Autor.", "extra_quelle": [W_DE]},
]

PROJEKTE = {
  "text": "Projekt- und Gruppennamen, hinter denen Bohlen als Produzent stand (laut de-Wikipedia): Monza, Countdown G.T.O., Hit the Floor, Major T., Atisha.",
  "quelle": [W_DE, W_LISTE]
}

def pseudonyme(zeilen_datei, liste_raw=''):
    zeilen = [z.rstrip('\n') for z in open(zeilen_datei, encoding='utf-8') if z.strip()]
    rows = []
    for z in zeilen:
        teile = [t.strip() for t in z.split(' | ')]
        if len(teile) < 4: continue
        jahr, titel, interpret, pseud = teile[0], teile[1], teile[2], teile[3]
        titel = re.sub(r'\[\[(?:[^\]|]*\|)?([^\]]*)\]\]', r'\1', titel)
        interpret = re.sub(r"\(Liedtitel:.*", "", interpret).strip()
        rows.append((jahr, titel, interpret, pseud))
    out = []
    for b in BASIS:
        name = b["name"]
        treffer = [r for r in rows if re.search(r'(^|, )' + re.escape(name) + r'( \(|,|$)', r[3])]
        jahre = sorted({r[0] for r in treffer if r[0].isdigit()})
        rollen_im_credit = collections.Counter()
        for r in treffer:
            for teil in r[3].split(','):
                teil = teil.strip()
                if teil.startswith(name):
                    m = re.search(r'\((Autor|Produzent)\)', teil)
                    rollen_im_credit[m.group(1) if m else 'Autor/Produzent'] += 1
        beispiele = []; gesehen = set()
        sortiert = sorted(treffer, key=lambda r: r[0])
        for r in sortiert:  # zuerst je Interpret ein Beispiel, damit die Bandbreite sichtbar wird
            if r[2] in gesehen: continue
            gesehen.add(r[2]); beispiele.append(f"{r[0]}: „{r[1]}“ – {r[2]}")
        for r in sortiert:
            eintrag = f"{r[0]}: „{r[1]}“ – {r[2]}"
            if eintrag not in beispiele: beispiele.append(eintrag)
        e = {
          "name": name,
          "rolle": b["rolle"],
          "kurz": b["kurz"],
          "eintraege_in_de_liste": len(treffer),
          "zeitraum_laut_liste": (f"{jahre[0]}–{jahre[-1]}" if len(jahre) > 1 else (jahre[0] if jahre else None)),
          "credit_rollen_gezaehlt": dict(rollen_im_credit),
          "beispiele": beispiele[:8],
          "quelle": [W_LISTE] + b["extra_quelle"] if treffer else b["extra_quelle"],
        }
        n_int = len(re.findall(r"\[\[Dieter Bohlen\|" + re.escape(name).replace("’", "[’']") + r"\]\]", liste_raw, flags=re.I))
        if n_int:
            e["als_interpret_in_de_liste"] = n_int
            if W_LISTE not in e["quelle"]: e["quelle"] = [W_LISTE] + e["quelle"]
        if not treffer and not n_int:
            e["hinweis"] = "In der Autorenliste nicht als Pseudonym-Spalte geführt; Beleg über die angegebene Quelle."
        out.append(e)
    return out, PROJEKTE
