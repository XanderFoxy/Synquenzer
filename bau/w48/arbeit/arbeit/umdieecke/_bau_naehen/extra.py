# Baustein extra: stich_zeichnungen (Geometrie für eigene SVG) + Nadel-und-Garn-Tabelle
# Alle Koordinaten in SVG-Einheiten des jeweiligen viewBox; y wächst nach unten.

ZEICHEN_REGELN = {
    "hinweis": "Gemeinsame Zeichenregeln für alle Stich-Zeichnungen. Die App zeichnet aus den Angaben eigene SVG-Grafiken; es gibt keine fremden Bilder.",
    "rollen": {
        "stoff_a": "Erste Stofflage bzw. Außenstoff – helle Fläche",
        "stoff_b": "Zweite Stofflage bzw. Saumumschlag – etwas dunklere Fläche",
        "strick": "Strickfläche – Fläche mit feinem Maschenmuster (optional)",
        "duenn": "Dünn gescheuerte Stelle – hellere Fläche",
        "loch": "Loch – Hintergrundfarbe der App",
        "knopf": "Knopf im Schnitt – kräftige Fläche",
        "hoelzchen": "Streichholz/Zahnstocher im Schnitt – warme Holzfarbe"
    },
    "linien": {
        "kante": "Stoffkante oder Falzkante: 1,5 Einheiten, dunkle Stofffarbe",
        "sichtbar": "Faden, von der gezeigten Seite sichtbar: durchgezogen, 2 Einheiten, Akzentfarbe, runde Enden",
        "verdeckt": "Faden, im Stoff oder in der Falte versteckt: gestrichelt (4/3), 1,5 Einheiten, Akzentfarbe mit 50 % Deckkraft",
        "rueckseite": "Faden auf der Rückseite (nur in Ansichten der Rückseite): durchgezogen, 2 Einheiten, zweite Akzentfarbe",
        "fassen": "Winziges Stück Faden durch den Oberstoff (außen später als Punkt sichtbar): 2 Einheiten, Akzentfarbe",
        "vorstich_rand": "Umrandung aus kleinen Vorstichen: gestrichelt (3/3), 1,5 Einheiten",
        "umwicklung": "Fadenwicklung um den Knopfhals: Ellipse, 2 Einheiten, Akzentfarbe",
        "pfeil": "Zug- oder Nährichtung: 1,5 Einheiten, Pfeilspitze am Ende, Textfarbe"
    },
    "punkte": {
        "aus": "Ausstich (Nadel kommt zur gezeigten Seite heraus): gefüllter Kreis, Radius 3",
        "ein": "Einstich (Nadel geht von der gezeigten Seite hinein): offener Kreis, Radius 3, Rand 1,5",
        "knoten": "Knoten: gefüllter Kreis, Radius 4",
        "punkt_aussen": "Was außen vom Stich zu sehen bleibt: gefüllter Kreis, Radius 1,2"
    },
    "nummern": "Punkte stehen in Stichreihenfolge; nr > 0 wird als Nummer angezeigt, nr 0 bleibt ohne Nummer (Wiederholungen, damit sich Zahlen nicht stapeln). Nummern klein (9–10 px) neben den Punkt setzen, abwechselnd oberhalb und unterhalb, damit nichts überlappt.",
    "animation": "Optional Schritt für Schritt: Segmente in der Reihenfolge von 'linien' nacheinander per opacity einblenden (keine stroke-dashoffset-Animation – Designregel: nur transform und opacity). Bei 'prefers-reduced-motion' alles sofort zeigen.",
    "farben": "Farben als Design-Tokens der App (hell/dunkel), nicht fest im SVG; Faden-Akzent muss auf beiden Stoffflächen genug Kontrast haben."
}


def P(nr, x, y, art, hinweis=None):
    p = {"nr": nr, "x": x, "y": y, "art": art}
    if hinweis:
        p["hinweis"] = hinweis
    return p


def L(x1, y1, x2, y2, art, hinweis=None):
    l = {"von": [x1, y1], "nach": [x2, y2], "art": art}
    if hinweis:
        l["hinweis"] = hinweis
    return l


def R(x, y, b, h, rolle, hinweis=None):
    r = {"form": "rechteck", "x": x, "y": y, "b": b, "h": h, "rolle": rolle}
    if hinweis:
        r["hinweis"] = hinweis
    return r


# ---------- 1 Leiterstich ----------
def leiter():
    xs = [30, 70, 110, 150, 190, 230, 270]
    kante = {"A": 70, "B": 110}
    innen = {"A": 66, "B": 114}
    linien = [L(14, 66, 30, 66, "verdeckt", "Fadenanfang in Falte A, Knoten bei x=14")]
    punkte = []
    nr = 1
    seite = "A"
    punkte.append(P(nr, xs[0], kante[seite], "aus", "aus Falte A"))
    nr += 1
    for i in range(len(xs) - 1):
        andere = "B" if seite == "A" else "A"
        linien.append(L(xs[i], kante[seite], xs[i], kante[andere], "sichtbar", "Sprosse quer zur Naht"))
        punkte.append(P(nr, xs[i], kante[andere], "ein", "genau gegenüber in Falte " + andere))
        nr += 1
        linien.append(L(xs[i], innen[andere], xs[i + 1], innen[andere], "verdeckt", "in Falte " + andere + " entlang"))
        punkte.append(P(nr, xs[i + 1], kante[andere], "aus", "aus Falte " + andere))
        nr += 1
        seite = andere
    linien.append(L(xs[-1], kante[seite], 306, 40, "pfeil", "Faden anziehen – Kanten schließen sich"))
    return {
        "id": "sz-leiter",
        "stich": "Leiterstich (Matratzenstich, Zaubernaht)",
        "kniffe": ["nae01", "nae04"],
        "ansicht": "Draufsicht von außen auf zwei nach innen gefaltete Stoffkanten; Spalt zwischen den Kanten übertrieben breit, Zustand vor dem Anziehen. Zweites, kleines Bild: nach dem Anziehen.",
        "beschreibung_fuer_svg": "Zwei waagerechte Stoffstreifen übereinander: Stoff A oben (y 10–70) mit Falzkante unten bei y=70, Stoff B unten (y 110–170) mit Falzkante oben bei y=110; dazwischen ein Spalt. Der Faden springt in senkrechten Sprossen von Kante zu Kante (durchgezogen, sichtbar) und läuft abwechselnd in Falte B und Falte A je 40 Einheiten weiter (gestrichelt, verdeckt, knapp innerhalb der Kante bei y=114 bzw. y=66). Einstich immer genau gegenüber dem letzten Ausstich, darum stehen alle Sprossen senkrecht. Am Ende ein Pfeil schräg nach rechts oben: anziehen. Bild 2 (angezogen): beide Streifen berühren sich bei y=55, keine Sprossen mehr sichtbar, nur zwei blasse gestrichelte Linien knapp innen.",
        "svg_vorschlag": {
            "viewbox": "0 0 320 180",
            "flaechen": [R(0, 10, 320, 60, "stoff_a", "Stoff A"), R(0, 110, 320, 60, "stoff_b", "Stoff B")],
            "kanten": [L(0, 70, 320, 70, "kante", "Falzkante A"), L(0, 110, 320, 110, "kante", "Falzkante B")],
            "knoten": [P(0, 14, 66, "knoten", "in Falte A versteckt")],
            "linien": linien,
            "punkte": punkte,
            "zustand_2": {
                "titel": "Nach dem Anziehen",
                "viewbox": "0 0 320 110",
                "flaechen": [R(0, 10, 320, 45, "stoff_a"), R(0, 55, 320, 45, "stoff_b")],
                "kanten": [L(0, 55, 320, 55, "kante", "Kanten stoßen aneinander")],
                "linien": [L(30, 51, 270, 51, "verdeckt", "blass"), L(30, 59, 270, 59, "verdeckt", "blass")]
            }
        },
        "schritte": [
            "1: Aus Falte A heraus – der Knoten bleibt in der Falte.",
            "2: Genau gegenüber in Falte B einstechen.",
            "3: In Falte B 2–4 mm weiter und heraus.",
            "4: Genau gegenüber in Falte A einstechen, weiter wie 3.",
            "Im Wechsel bis zum Ende, dann den Faden anziehen: Die Sprossen verschwinden."
        ]
    }


# ---------- 2 Blindstich ----------
def blind():
    linien = [L(14, 94, 30, 94, "verdeckt", "Fadenanfang in der Saumfalte")]
    punkte = []
    nr = 1
    x = 30
    punkte.append(P(nr, x, 90, "aus", "aus der Saumfalte"))
    nr += 1
    for k in range(4):
        linien.append(L(x, 90, x + 24, 72, "sichtbar", "schräg hoch zum Oberstoff"))
        punkte.append(P(nr, x + 24, 72, "ein", "nur 1–2 Fäden Oberstoff fassen und gleich wieder heraus"))
        nr += 1
        linien.append(L(x + 24, 72, x + 30, 72, "fassen", "winziger Stich – außen ein Punkt"))
        linien.append(L(x + 30, 72, x + 34, 90, "sichtbar", "hinunter zur Saumfalte"))
        punkte.append(P(nr, x + 34, 90, "ein", "in die Saumfalte"))
        nr += 1
        linien.append(L(x + 34, 94, x + 60, 94, "verdeckt", "5–10 mm in der Falte"))
        punkte.append(P(nr, x + 60, 90, "aus", "aus der Saumfalte"))
        nr += 1
        x += 60
    linien.append(L(x, 90, 306, 60, "pfeil", "Nährichtung, Faden locker lassen"))
    return {
        "id": "sz-blind",
        "stich": "Blindstich (Saumstich, Staffierstich)",
        "kniffe": ["nae02", "nae07"],
        "ansicht": "Innenansicht des Kleidungsstücks: oben die Innenseite des Oberstoffs, unten der nach oben umgeschlagene Saum. Zweites, kleines Bild: dieselbe Stelle von außen.",
        "beschreibung_fuer_svg": "Große Fläche Oberstoff (Innenseite, y 10–160), darauf unten der Saumumschlag (y 90–160) als dunklere Fläche; seine obere Kante bei y=90 ist die Saumfalte. Der Faden kommt bei x=30 aus der Falte, läuft schräg nach rechts oben zum Oberstoff (y=72), fasst dort ein winziges Stück von 6 Einheiten (das einzige, was außen sichtbar wird), geht schräg hinunter in die Falte und läuft darin gut 25 Einheiten verdeckt (gestrichelt, y=94) bis zum nächsten Ausstich. Muster wiederholt sich alle 60 Einheiten. Bild 2 (außen): einfarbige Fläche mit Saumkante unten; nur vier winzige Punkte auf einer Linie, sonst nichts.",
        "svg_vorschlag": {
            "viewbox": "0 0 320 170",
            "flaechen": [R(0, 10, 320, 150, "stoff_a", "Oberstoff, Innenseite"), R(0, 90, 320, 70, "stoff_b", "Saumumschlag")],
            "kanten": [L(0, 90, 320, 90, "kante", "Saumfalte (obere Kante des Umschlags)")],
            "knoten": [P(0, 14, 94, "knoten", "in der Falte versteckt")],
            "linien": linien,
            "punkte": punkte,
            "zustand_2": {
                "titel": "Von außen",
                "viewbox": "0 0 320 80",
                "flaechen": [R(0, 10, 320, 60, "stoff_a", "Außenseite")],
                "kanten": [L(0, 70, 320, 70, "kante", "Saumkante unten")],
                "punkte": [P(0, 57, 30, "punkt_aussen"), P(0, 117, 30, "punkt_aussen"), P(0, 177, 30, "punkt_aussen"), P(0, 237, 30, "punkt_aussen")]
            }
        },
        "schritte": [
            "1: Aus der Saumfalte heraus, Knoten bleibt in der Falte.",
            "2: Darüber nur ein, zwei Fäden des Oberstoffs fassen.",
            "3: Zurück in die Saumfalte einstechen.",
            "4: In der Falte 5–10 mm weiter und heraus – dann wieder von vorn.",
            "Faden locker lassen, damit außen keine Grübchen entstehen."
        ]
    }


# ---------- 3 Rückstich ----------
def rueck():
    s = 30
    linien = []
    punkte = []
    nr = 1
    aus = 50
    reihe = 0
    punkte.append(P(nr, aus, 45, "aus", "von hinten nach vorn"))
    nr += 1
    for k in range(7):
        if nr > 4:
            nr = 0
        ein = aus - s
        linien.append(L(aus, 45, ein, 45, "sichtbar", "eine Stichlänge zurück"))
        punkte.append(P(nr, ein, 45, "ein", "zurück ins Loch des vorigen Ausstichs" if k else "eine Stichlänge zurück"))
        nr = nr + 1 if nr else 0
        neu = aus + s
        y = 140 if reihe == 0 else 150
        linien.append(L(ein + 2, y, neu - 2, y, "rueckseite", "hinten zwei Stichlängen vor (unten, Rückseite)"))
        reihe = 1 - reihe
        punkte.append(P(nr, neu, 45, "aus", "vor dem letzten Stich heraus"))
        nr = nr + 1 if nr else 0
        aus = neu
    linien.append(L(40, 22, 120, 22, "pfeil", "Nährichtung"))
    return {
        "id": "sz-rueck",
        "stich": "Rückstich (Steppstich von Hand)",
        "kniffe": ["nae03", "nae04", "nae05"],
        "ansicht": "Zwei Streifen untereinander: oben die Vorderseite, unten die Rückseite derselben Naht, so gezeigt, als schaue man durch den Stoff hindurch (gleiche Laufrichtung, nicht gespiegelt).",
        "beschreibung_fuer_svg": "Oben ein Stoffstreifen (y 10–80) mit der Nahtlinie bei y=45: lückenlose Kette gleich langer Stiche von je 30 Einheiten, die sich jeweils ein Loch teilen. Unten ein zweiter Streifen (y 110–180) für die Rückseite: doppelt so lange Stiche (60 Einheiten), die sich überlappen – abwechselnd bei y=140 und y=150 gezeichnet, damit die Überlappung erkennbar ist. Jeder Ausstich liegt eine Stichlänge vor dem letzten Stich, jeder Einstich genau im Loch des vorigen Ausstichs. Pfeil oben links: Nährichtung nach rechts.",
        "svg_vorschlag": {
            "viewbox": "0 0 320 190",
            "flaechen": [R(0, 10, 320, 70, "stoff_a", "Vorderseite"), R(0, 110, 320, 70, "stoff_b", "Rückseite")],
            "beschriftungen": [{"text": "vorn", "x": 8, "y": 24}, {"text": "hinten", "x": 8, "y": 124}],
            "linien": linien,
            "punkte": punkte
        },
        "schritte": [
            "1: Von hinten nach vorn ausstechen.",
            "2: Eine Stichlänge zurück einstechen.",
            "3: Hinten zwei Stichlängen nach vorn und heraus.",
            "4: Zurück genau ins Loch von 1 einstechen.",
            "Immer weiter so: vorn eine geschlossene Linie, hinten doppelte, überlappende Stiche."
        ]
    }


# ---------- 4 Vorstich ----------
def vor():
    linien = []
    punkte = []
    nr = 1
    x = 20
    while x + 20 <= 300:
        punkte.append(P(nr, x, 40, "aus"))
        nr += 1
        linien.append(L(x, 40, x + 20, 40, "sichtbar"))
        punkte.append(P(nr, x + 20, 40, "ein"))
        nr += 1
        if x + 60 <= 300:
            linien.append(L(x + 20, 44, x + 40, 44, "verdeckt", "unter dem Stoff"))
        x += 40
    return {
        "id": "sz-vor",
        "stich": "Vorstich (Heftstich)",
        "kniffe": ["nae05", "nae12"],
        "ansicht": "Draufsicht auf einen Stoffstreifen.",
        "beschreibung_fuer_svg": "Ein Stoffstreifen (y 10–70); auf der Linie y=40 abwechselnd 20 Einheiten sichtbarer Faden und 20 Einheiten Lücke, in der der Faden unter dem Stoff läuft (gestrichelt, knapp darunter bei y=44). Gleich lange Stiche und Lücken.",
        "svg_vorschlag": {
            "viewbox": "0 0 320 80",
            "flaechen": [R(0, 10, 320, 60, "stoff_a")],
            "linien": linien,
            "punkte": punkte
        },
        "schritte": [
            "Nadel abwechselnd heraus und hinein, gleich lange Stiche und Abstände.",
            "Schnell, aber locker – für Hilfsnähte, Umrandungen beim Stopfen und Flächen-Stiche auf Flicken."
        ]
    }


# ---------- 5 Überwendlichstich ----------
def ueberwendlich():
    linien = []
    punkte = []
    nr = 1
    for i in range(13):
        x = 30 + 20 * i
        punkte.append(P(nr, x, 80, "aus", "von hinten nach vorn"))
        nr += 1
        linien.append(L(x, 80, x + 10, 100, "sichtbar", "schräg über die Kante"))
        if i < 12:
            linien.append(L(x + 10, 100, x + 20, 80, "verdeckt", "hinten zurück nach oben"))
    return {
        "id": "sz-ueberwendlich",
        "stich": "Überwendlichstich (Kante umfassen)",
        "kniffe": ["nae04", "nae07"],
        "ansicht": "Draufsicht auf zwei aufeinanderliegende Stoffkanten, die Kante liegt unten.",
        "beschreibung_fuer_svg": "Stofffläche (y 20–100) mit der Schnittkante unten bei y=100. Einstiche alle 20 Einheiten auf einer Linie bei y=80, etwa 3–5 mm von der Kante. Vorn schräge Fadenstücke von jedem Ausstich nach rechts unten zur Kante; hinter der Kante (gestrichelt) führt der Faden zurück nach oben zum nächsten Ausstich. Ergibt eine Reihe gleichmäßig schräger Striche über der Kante.",
        "svg_vorschlag": {
            "viewbox": "0 0 320 120",
            "flaechen": [R(0, 20, 320, 80, "stoff_a", "zwei Lagen")],
            "kanten": [L(0, 100, 320, 100, "kante", "Schnittkante")],
            "linien": linien,
            "punkte": punkte
        },
        "schritte": [
            "Immer von derselben Seite einstechen, 3–5 mm von der Kante.",
            "Der Faden wickelt sich dabei um die Kante – gleichmäßige Abstände halten.",
            "Nicht zu fest ziehen, sonst rollt sich die Kante ein."
        ]
    }


# ---------- 6 Knopf mit Hals ----------
def knopf():
    a = []
    for d in (0, 2):
        a += [L(70 + d, 134, 70 + d, 96 - d, "sichtbar", "durch Stoff und Loch nach oben"),
              L(70 + d, 96 - d, 100 - d, 96 - d, "sichtbar", "über das Hölzchen"),
              L(100 - d, 96 - d, 100 - d, 134, "sichtbar", "durch Loch und Stoff nach unten"),
              L(100 - d, 136 + d, 70 + d, 136 + d, "rueckseite", "unter dem Stoff zurück")]
    b = []
    for d in (0, 2):
        b += [L(260 + d, 134, 260 + d, 84 - d, "sichtbar"),
              L(260 + d, 84 - d, 290 - d, 84 - d, "sichtbar", "auf dem Knopf"),
              L(290 - d, 84 - d, 290 - d, 134, "sichtbar"),
              L(290 - d, 136 + d, 260 + d, 136 + d, "rueckseite")]
    wicklungen = [{"form": "ellipse", "cx": 275, "cy": cy, "rx": 20, "ry": 3, "art": "umwicklung"} for cy in (101, 107, 113)]
    return {
        "id": "sz-knopf",
        "stich": "Knopf mit Hals (Stiel) annähen",
        "kniffe": ["nae09"],
        "ansicht": "Seitenansicht im Schnitt, zwei Bilder nebeneinander: links mit Hölzchen beim Annähen, rechts nach dem Herausziehen mit umwickeltem Hals.",
        "beschreibung_fuer_svg": "Links: waagerechter Stoffstreifen (y 120–134). Direkt darauf der Knopf im Schnitt als flaches Rechteck (y 110–120) mit zwei Löchern bei x=70 und x=100. Quer auf dem Knopf liegt das Hölzchen (Rechteck y 98–110). Der Faden läuft als geschlossene Schleife: unter dem Stoff, senkrecht hoch durch Stoff und linkes Loch, über das Hölzchen, durch das rechte Loch und den Stoff wieder hinunter – zweimal leicht versetzt gezeichnet für mehrere Durchgänge. Rechts: gleiche Lage ohne Hölzchen, der Knopf ist um die Hölzchen-Dicke angehoben (y 86–96); im Zwischenraum zwischen Knopf und Stoff (y 96–120) umschlingen drei waagerechte, flache Ellipsen die senkrechten Fäden – das ist der Hals. Ein kleiner Pfeil zeigt die Wickelrichtung.",
        "svg_vorschlag": {
            "viewbox": "0 0 360 170",
            "bild_links": {
                "titel": "Über das Hölzchen nähen",
                "flaechen": [R(10, 120, 150, 14, "stoff_a", "Stoff"), R(45, 110, 80, 10, "knopf", "Knopf liegt auf dem Stoff, Löcher bei x=70 und x=100"), R(55, 98, 60, 12, "hoelzchen", "Streichholz oder Zahnstocher, quer auf dem Knopf")],
                "linien": a,
                "punkte": [P(1, 70, 134, "aus", "von hinten herauf"), P(2, 100, 120, "ein", "durchs zweite Loch und den Stoff hinunter")]
            },
            "bild_rechts": {
                "titel": "Hölzchen raus, Hals wickeln",
                "flaechen": [R(200, 120, 150, 14, "stoff_a", "Stoff"), R(235, 86, 80, 10, "knopf", "angehoben – so weit, wie das Hölzchen dick war")],
                "linien": b + [L(300, 107, 314, 100, "pfeil", "Wickelrichtung")],
                "formen": wicklungen,
                "punkte": [P(3, 252, 104, "aus", "zwischen Knopf und Stoff heraus"), P(4, 275, 120, "ein", "durch den Stoff nach hinten, dort verknoten")]
            }
        },
        "schritte": [
            "Hölzchen quer auf den Knopf legen und darüber 4–6-mal durch die Löcher nähen.",
            "Hölzchen herausziehen, Knopf anheben.",
            "Nadel zwischen Knopf und Stoff herausführen und den Faden 5–6-mal fest um die Fäden wickeln.",
            "Nach hinten durchstechen und verknoten."
        ]
    }


# ---------- 7 Stopfen ----------
def stopfen():
    return {
        "id": "sz-stopfen",
        "stich": "Stopfen (Weben über einem Loch)",
        "kniffe": ["nae12", "nae05"],
        "ansicht": "Draufsicht auf eine Strickfläche mit Loch; zuerst nur die Längsfäden, dann die Querfäden im Wechsel darüber und darunter.",
        "beschreibung_fuer_svg": "Strickfläche über die ganze Breite. In der Mitte die dünne Stelle als hellere Ellipse (Mitte 160/100, Radien 55/40), darin das Loch als Ellipse in Hintergrundfarbe (Radien 40/28). Um beides eine rechteckige Umrandung aus kleinen Vorstichen (x 95–225, y 45–155). Längsfäden: senkrechte Linien alle 8 Einheiten von x=103 bis x=215, jeweils von y=45 bis y=155. Querfäden: waagerechte Reihen alle 8 Einheiten von y=53 bis y=149; in jeder Reihe liegt der Querfaden abwechselnd über und unter den Längsfäden – darüber als kurzes sichtbares Stück, darunter unterbrochen. Jede Reihe beginnt um einen Längsfaden versetzt, sodass ein Schachbrett-Webmuster entsteht. Für die Schritt-Ansicht erst Umrandung, dann Längsfäden, dann Querfäden Reihe für Reihe einblenden.",
        "svg_vorschlag": {
            "viewbox": "0 0 320 200",
            "flaechen": [R(0, 0, 320, 200, "strick")],
            "formen": [
                {"form": "ellipse", "cx": 160, "cy": 100, "rx": 55, "ry": 40, "rolle": "duenn"},
                {"form": "ellipse", "cx": 160, "cy": 100, "rx": 40, "ry": 28, "rolle": "loch"},
                {"form": "rechteck", "x": 95, "y": 45, "b": 130, "h": 110, "art": "vorstich_rand", "hinweis": "Umrandung etwa 1 cm außerhalb der dünnen Stelle"}
            ],
            "laengsfaeden": {"x_von": 103, "x_bis": 215, "abstand": 8, "y_von": 45, "y_bis": 155, "art": "sichtbar"},
            "querfaeden": {"y_von": 53, "y_bis": 149, "abstand": 8, "x_von": 95, "x_bis": 225, "art": "sichtbar",
                           "muster": "Reihe j, Längsfaden i: wenn (i + j) gerade, Querfaden darüber (kurzes Stück von x_i−4 bis x_i+4 zeichnen), sonst darunter (Lücke)."},
            "reihenfolge": ["Umrandung", "Längsfäden von links nach rechts", "Querfäden von oben nach unten"]
        },
        "schritte": [
            "1: Umrandung aus Vorstichen etwa 1 cm außerhalb der dünnen Stelle.",
            "2: Längsfäden dicht nebeneinander über das Loch spannen, locker.",
            "3: Querfäden abwechselnd über und unter den Längsfäden durchweben.",
            "4: Nächste Reihe umgekehrt – so entsteht ein Gewebe.",
            "5: Garnenden innen durch die Maschen weben."
        ]
    }


# ---------- 8 Schlingenknoten am Ende ----------
def schlinge():
    return {
        "id": "sz-schlinge",
        "stich": "Vernähen mit Schlingenknoten (Fadenende sichern)",
        "kniffe": ["nae17", "nae09"],
        "ansicht": "Draufsicht auf die Innenseite am Ende einer Naht.",
        "beschreibung_fuer_svg": "Stofffläche (y 20–120). Von links kommt die fertige Naht als Reihe kurzer Stiche auf y=70 bis x=100. Am Ende ein winziger Stich von x=104 bis x=112 (Einstich offen, Ausstich gefüllt, dazwischen verdeckt). Der Faden ist nicht ganz durchgezogen: Er bildet eine kleine Schlinge, die nach oben bis etwa y=45 reicht (geschwungener Pfad, sichtbar). Die Nadel bzw. das Fadenende führt durch diese Schlinge (Linie von rechts oben in die Schlinge) – Pfeil: festziehen. Rechts daneben: das versteckte Ende als gestrichelte Linie im Stoff von x=114 bis x=170, dort Ausstich und eine kleine Schere-Markierung als zwei kurze gekreuzte Striche (keine Bildgrafik).",
        "svg_vorschlag": {
            "viewbox": "0 0 240 140",
            "flaechen": [R(0, 20, 240, 100, "stoff_a", "Innenseite")],
            "linien": [
                L(20, 70, 36, 70, "sichtbar", "fertige Naht"), L(46, 70, 62, 70, "sichtbar"), L(72, 70, 88, 70, "sichtbar"),
                L(104, 72, 112, 72, "verdeckt", "winziger Stich"),
                {"form": "pfad", "d": "M112 70 C 124 54, 110 42, 104 48 C 98 54, 100 64, 104 70", "art": "sichtbar", "hinweis": "Schlinge"},
                L(150, 30, 108, 52, "sichtbar", "Faden durch die Schlinge"),
                L(150, 30, 168, 22, "pfeil", "festziehen"),
                L(114, 76, 170, 76, "verdeckt", "Ende im Stoff verstecken"),
                L(166, 72, 174, 80, "kante", "Schnittmarke"), L(166, 80, 174, 72, "kante", "Schnittmarke")
            ],
            "punkte": [P(1, 104, 70, "ein", "winziger Stich, nicht durchziehen"), P(2, 112, 70, "aus"), P(3, 170, 76, "aus", "1–2 cm weiter heraus, dicht abschneiden")]
        },
        "schritte": [
            "1–2: Winzigen Stich setzen, Faden nicht ganz durchziehen.",
            "Nadel durch die Schlinge, festziehen – zweimal.",
            "3: Neben dem Knoten einstechen, 1–2 cm weiter heraus, dicht abschneiden."
        ]
    }


STICH_ZEICHNUNGEN = [leiter(), blind(), rueck(), vor(), ueberwendlich(), knopf(), stopfen(), schlinge()]


# ---------- Nadel-und-Garn-Tabelle ----------
NADEL_GARN_TABELLE = {
    "titel": "Nadel und Garn: was wozu",
    "hinweis": "Richtwerte für das Nähen von Hand. Bei Handnähnadeln heißt eine höhere Nummer meist feiner; die Nummern unterscheiden sich je nach Hersteller und Nadelart – die Packung gilt. Bei Garn heißt eine kleinere Zahl auf der Rolle dicker. Bei Nähmaschinennadeln ist es umgekehrt (größere Zahl = dicker) – nicht verwechseln.",
    "spalten": ["stoff", "beispiele", "nadel", "nadel_nummer_richtwert", "garn", "faden", "tipp"],
    "zeilen": [
        {"stoff": "Dick und fest", "beispiele": "Jeans, Canvas, Arbeitshose, Mantel",
         "nadel": "kräftig, scharf, etwas größeres Öhr", "nadel_nummer_richtwert": "niedrige Nummer (etwa 1–5)",
         "garn": "Jeansgarn oder Polyester-Allesnäher", "faden": "Allesnäher bei Knöpfen doppelt",
         "tipp": "Fingerhut zum Durchdrücken; dicke Säume lieber einmal einschlagen und versäubern.", "beleg": "aus_wissen"},
        {"stoff": "Normaler Webstoff", "beispiele": "Baumwollhose, Chino, Hemd, Bluse, Bettwäsche",
         "nadel": "mittel bis fein, scharf", "nadel_nummer_richtwert": "mittlere Nummer (etwa 6–9)",
         "garn": "Polyester-Allesnäher; Baumwollgarn für reine Baumwolle/Leinen", "faden": "einfach",
         "tipp": "Der Standardfall – ein gemischtes Nadelset reicht.", "beleg": "aus_wissen"},
        {"stoff": "Fein und glatt", "beispiele": "Seide, Satin, Futter, feine Blusen",
         "nadel": "sehr fein, scharf", "nadel_nummer_richtwert": "hohe Nummer (etwa 9–12)",
         "garn": "feiner Allesnäher in genau passender Farbe", "faden": "einfach",
         "tipp": "Nur wenige Gewebefäden fassen; dicke Nadeln hinterlassen sichtbare Löcher.", "beleg": "aus_wissen"},
        {"stoff": "Dehnbar", "beispiele": "T-Shirt, Jersey, Leggings, Stretch-Jeans",
         "nadel": "fein, scharf", "nadel_nummer_richtwert": "mittlere bis hohe Nummer",
         "garn": "Polyester-Allesnäher (gibt nach)", "faden": "einfach",
         "tipp": "Etwas lockerer nähen, sonst reißt der Faden beim Dehnen; Baumwollgarn reißt hier eher.", "beleg": "geprüft"},
        {"stoff": "Strick und Wolle", "beispiele": "Pulli, Strickjacke, Socken, Mütze",
         "nadel": "stumpfe Woll- oder Stopfnadel, großes Öhr", "nadel_nummer_richtwert": "nach Garnstärke wählen",
         "garn": "Wolle oder Stopfgarn ähnlich dem Strickstück", "faden": "einfach",
         "tipp": "Stumpfe Spitze gleitet zwischen den Maschen durch, statt sie zu spalten.", "beleg": "geprüft"},
        {"stoff": "Knöpfe", "beispiele": "Hemd, Hose, Mantel",
         "nadel": "passend zum Stoff, Öhr groß genug für doppelten Faden", "nadel_nummer_richtwert": "wie beim Stoff",
         "garn": "Allesnäher; bei Mantel und Arbeitskleidung kräftiges Garn", "faden": "doppelt",
         "tipp": "Mit Hals annähen (Streichholz-Kniff).", "beleg": "geprüft"}
    ],
    "garne": [
        {"garn": "Polyester-Allesnäher", "staerken": "sehr reißfest, etwas dehnbar, läuft nicht ein, großes Farbangebot",
         "schwaechen": "kann auf sehr heiß gewaschener Baumwolle anders altern als der Stoff",
         "wofuer": "fast alle Reparaturen, Stretch, Hosen, Hemden – der Standard", "beleg": "geprüft"},
        {"garn": "Baumwollgarn", "staerken": "verhält sich wie Baumwollstoff, verträgt hohe Temperaturen, lässt sich mitfärben",
         "schwaechen": "weniger dehnbar und weniger reißfest als Polyester",
         "wofuer": "reine Baumwolle und Leinen, Quilts, Stoffe, die gefärbt werden", "beleg": "geprüft"},
        {"garn": "Jeansgarn (kräftig)", "staerken": "dick und fest, typischer Jeans-Look bei sichtbaren Nähten",
         "schwaechen": "zu dick für feine Stoffe; braucht Nadel mit großem Öhr",
         "wofuer": "Jeansnähte, Säume an dicken Hosen, stark belastete Stellen", "beleg": "geprüft"},
        {"garn": "Wolle / Stopfgarn", "staerken": "weich, passt sich Strick an",
         "schwaechen": "nicht für Webstoffe",
         "wofuer": "Stopfen von Socken und Pullis", "beleg": "aus_wissen"}
    ],
    "quellen": [
        {"titel": "kita.de Ratgeber: Nähnadel", "url": "https://www.kita.de/ratgeber/freizeit/diy-bastelbedarf/naehnadel/"},
        {"titel": "Hersteller-Produktseite (englisch): Handnähnadeln Sharps Nr. 1–5", "url": "https://www.prym.com/en/sewing-needles-sharps-no.-1-5-assorted-11212960"},
        {"titel": "vergleich.org: Nähgarn", "url": "https://www.vergleich.org/naehgarn/"},
        {"titel": "Hersteller-Datenblatt: Allesnäher-Nähfaden (PDF)", "url": "https://www.stoffekontor.de/mediafiles/Sonstiges/Guetermann/353990_evp_naehfaden_de.pdf"},
        {"titel": "Garnhersteller-Wissensseite (englisch): Nummerierung von Nähfäden", "url": "https://www.amann.com/knowledgehub/amann-wiki/sewing-thread-numbering-explained-tex-nm-denier-and-ticket-numbers/fine-grade-specifications-for-sewing-threads-and-embroidery-threads/"},
        {"titel": "vergleich.org: Nähmaschinennadeln", "url": "https://www.vergleich.org/naehmaschinennadel/"}
    ],
    "beleg_hinweis": "Die Nadelnummern sind grobe Richtwerte aus allgemeinem Wissen (je Hersteller verschieden). Geprüft sind: stumpfe Nadel für Strick, Stärke nach Stoffdicke, Polyester reißfest/dehnbar, Baumwolle für Naturstoffe, Jeansgarn dicker (kleinere Zahl)."
}
