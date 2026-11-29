# Teil 1: Doppelte Hauptplätze zwischen den Dateien auflösen.
# Regel: Ein Buch steht nur an EINEM Hauptplatz (gral/fach_standardwerk/preis_leistung/geheimtipp);
# anderswo nur als Alternative mit Verweis (das Feld "siehe" setzt p4_verweise.py).

def kat(D, datei, kid):
    for k in D[datei]['kategorien']:
        if k['id'] == kid:
            return k
    raise KeyError(datei + '/' + kid)


def such(titel, autor):
    from urllib.parse import quote_plus, quote
    return [
        {"shop": "Amazon.de (Suche)", "url": "https://www.amazon.de/s?k=" + quote_plus(titel + ' ' + autor) + "&i=stripbooks"},
        {"shop": "booklooker (Suche, auch gebraucht)", "url": "https://www.booklooker.de/B%C3%BCcher/Angebote/titel=" + quote(titel)},
    ]


def alt_add(k, produkt, hersteller, wofuer, vorne=False):
    for a in k['alternativen']:
        if a.get('produkt', '').split('.')[0].strip().lower() == produkt.split('.')[0].strip().lower():
            a['wofuer'] = wofuer
            return
    eintrag = {"produkt": produkt, "hersteller": hersteller, "wofuer": wofuer}
    if vorne:
        k['alternativen'].insert(0, eintrag)
    else:
        k['alternativen'].append(eintrag)


def alt_weg(k, anfang):
    k['alternativen'] = [a for a in k['alternativen'] if not a.get('produkt', '').lower().startswith(anfang.lower())]


def quelle_add(k, titel, url, art='lexikon'):
    if not any(q.get('url') == url for q in k['quellen']):
        k['quellen'].append({"titel": titel, "url": url, "art": art})


def anwenden(D):
    P = 'buecher-praxis.json'
    S = 'buecher-sachbuch-bestseller.json'
    G = 'buecher-geist-gesellschaft.json'
    log = []

    # ---------- 1) Kommer: bleibt Gral in Praxis/Geld und Finanzen ----------
    k = kat(D, P, 'geld-finanzen')
    g = k['gral']
    g['jahr'] = "2002 (7. Auflage 2025)"
    g['deutsche_ausgabe'] = ("Campus Verlag, Frankfurt am Main; die 7. Auflage 2025 trägt den neuen Untertitel "
                             "‚Ein Investmentbuch für fortgeschrittene Privatanleger‘ (ISBN 978-3-593-52064-3). "
                             "Für den Anfang gibt es vom selben Autor ‚Souverän investieren für Einsteiger‘.")
    alt_weg(k, 'Mit ETFs Ihren Lebensstandard')
    alt_add(k, "Souverän investieren vor und im Ruhestand. Mit ETFs Ihren Lebensstandard und Ihre Vermögensziele sichern",
            "Gerd Kommer (Campus 2020)", "Kommers Buch speziell zur Altersvorsorge und zur Entnahme im Ruhestand")
    alt_add(k, "Souverän investieren für Einsteiger. Wie Sie mit ETFs ein Vermögen bilden", "Gerd Kommer",
            "die kürzere Einsteigerfassung (3. Auflage 2024)")
    alt_add(k, "Das Finanztip-Buch. Wie Sie mit wenig Aufwand viel Geld sparen", "Hermann-Josef Tenhagen",
            "Sparen im ganzen Haushalt: Verträge, Versicherungen, Konto, Altersvorsorge")
    log.append("Kommer: Hauptplatz nur noch Praxis/geld-finanzen (Gral); Auflage 2025 und Untertitel berichtigt")

    # ---------- Sachbuch/Geld anlegen: Tenhagen wird Gral, Kommer-Einsteiger wird Geheimtipp ----------
    k = kat(D, S, 'geld-anlegen')
    alt_g = k['gral']
    t = k['geheimtipp']
    neu_gral = {
        "art": "Alltags-Standardwerk",
        "produkt": "Das Finanztip-Buch. Wie Sie mit wenig Aufwand viel Geld sparen",
        "hersteller": "Hermann-Josef Tenhagen",
        "jahr": 2017,
        "sprache_original": "Deutsch",
        "deutsche_ausgabe": "Original deutsch; Berlin 2017, ISBN 978-3-430-20231-2 (neuere Auflagen nicht geprüft).",
        "preis_ca_eur": 15,
        "preis_hinweis": "Schätzung, Ladenpreis nicht geprüft; gebraucht und in Bibliotheken günstiger",
        "warum": ("Der Chefredakteur von Finanztip, vorher lange Chefredakteur der Zeitschrift Finanztest, zeigt, wo Haushalte "
                  "am meisten Geld verlieren: zu teure Versicherungen, Strom- und Handyverträge, Kontogebühren und schlechte "
                  "Altersvorsorge. Jedes Kapitel endet mit konkreten Handgriffen. Für die meisten Menschen bringt das mehr als "
                  "jedes Börsenbuch, weil es erst einmal Geld zum Anlegen freimacht – und den ersten ETF-Sparplan gleich mit erklärt."),
        "einzigartig": {
            "was_nur_er_kann": "Deckt den ganzen Haushalt ab, nicht nur die Geldanlage – ein Sparbuch im wörtlichen Sinn.",
            "gegenueber": "Kommer (Bereich Praxis, Geld und Finanzen) ist gründlicher bei der Geldanlage; Tenhagen ist breiter und einfacher.",
            "beleg": "Wikipedia ‚Hermann-Josef Tenhagen‘: Buch Berlin 2017 (ISBN 978-3-430-20231-2); Chefredakteur Finanztest ab 1999, Finanztip seit 2014."
        },
        "links": t.get('links') or such("Das Finanztip-Buch", "Tenhagen"),
    }
    neu_gt = {
        "produkt": "Souverän investieren für Einsteiger. Wie Sie mit ETFs ein Vermögen bilden",
        "hersteller": "Gerd Kommer",
        "jahr": "3. Auflage 2024",
        "deutsche_ausgabe": "Original deutsch; Campus Verlag, Frankfurt am Main, 3. Auflage 2024 (ISBN 978-3-593-51868-8).",
        "preis_ca_eur": 20,
        "preis_hinweis": "Schätzung, Ladenpreis nicht geprüft",
        "warum": ("Kommers großes Standardwerk richtet sich seit der 7. Auflage ausdrücklich an Fortgeschrittene. Für den Anfang hat er "
                  "diese Einsteigerfassung geschrieben: dieselbe Grundidee – breit streuen, Kosten sparen, lange durchhalten – in "
                  "einfacherer Form. Weniger bekannt als das dicke Hauptwerk, aber für den ersten Sparplan meist genau richtig. "
                  "(Inhalt aus dem Titel und aus Wissen; Buch nicht eingesehen.)"),
        "einzigartig": {
            "was_nur_er_kann": "Der kürzeste Weg zu Kommers gut belegtem Ansatz, ohne die Tiefe des Hauptwerks.",
            "gegenueber": "Das Hauptwerk (Bereich Praxis) ist ausführlicher; das Finanztip-Buch ist breiter, aber weniger tief bei der Anlage.",
            "beleg": "Wikipedia ‚Gerd Kommer‘ (Werkliste): 3. Auflage, Campus 2024, ISBN 978-3-593-51868-8."
        },
        "worauf_die_leute_schwoeren": "Nicht ausgewertet – für diese Ausgabe wurden keine Leserstimmen geprüft.",
        "links": such("Souverän investieren für Einsteiger", "Kommer"),
    }
    k['gral'] = neu_gral
    k['geheimtipp'] = neu_gt
    alt_add(k, "Souverän investieren mit Indexfonds und ETFs", "Gerd Kommer",
            "das gründliche Standardwerk (7. Auflage 2025) – ausführlich im Bereich Praxis, Geld und Finanzen", vorne=True)
    k['neu_pruefen'] = "Preis und Inhalt der Kommer-Einsteigerausgabe; aktuelle Auflage des Finanztip-Buchs; Verbraucherzentrale-Link"
    quelle_add(k, "Wikipedia (de): Hermann-Josef Tenhagen", "https://de.wikipedia.org/wiki/Hermann-Josef_Tenhagen")
    quelle_add(k, "Wikipedia (de): Gerd Kommer", "https://de.wikipedia.org/wiki/Gerd_Kommer")
    log.append("Sachbuch/geld-anlegen: Gral jetzt Tenhagen (war Geheimtipp), Geheimtipp jetzt Kommer-Einsteiger, Kommer-Hauptwerk als Verweis")

    # ---------- 2) Largo: bleibt Gral in Sachbuch/Kinder verstehen ----------
    k = kat(D, S, 'kinder-erziehung')
    g = k['gral']
    g['deutsche_ausgabe'] = ("Erstausgabe Carlsen, Hamburg 1993 (Untertitel ‚Die frühkindliche Entwicklung aus biologischer Sicht‘); "
                             "überarbeitete Neuausgabe mit neuem Untertitel als Piper-Taschenbuch, München 2017 (ISBN 978-3-492-30684-3).")
    g['preis_ca_eur'] = 17
    g['preis_hinweis'] = "ca.; Piper-Taschenbuch, Schätzung, Ladenpreis nicht geprüft; ältere Ausgaben gebraucht deutlich günstiger"
    log.append("Largo Babyjahre: Ausgabe (Piper-Taschenbuch 2017) und Preis berichtigt (26 -> ca. 17 €, vorher widersprüchlich 15/26)")

    # Praxis/Erziehung: Juul wird Gral, neuer Preis-Leistungs-Tipp, Largo als Verweis
    k = kat(D, P, 'erziehung')
    pl = k['preis_leistung']
    k['gral'] = {
        "art": "Grundlagenbuch zur Haltung in der Familie",
        "produkt": "Dein kompetentes Kind",
        "hersteller": "Jesper Juul",
        "jahr": "1996 (dänisch), deutsch 1997",
        "sprache_original": "Dänisch (Dit kompetente barn)",
        "deutsche_ausgabe": "Rowohlt 1997; Neuübersetzung 2009, als rororo-Taschenbuch lieferbar.",
        "preis_ca_eur": 12,
        "preis_hinweis": "Schätzung Taschenbuch (Rowohlt), nicht geprüft; gebraucht sehr günstig",
        "warum": ("Der dänische Familientherapeut Juul vertritt die Idee der ‚Gleichwürdigkeit‘: Kinder sind von Anfang an soziale, "
                  "kompetente Wesen, deren Gefühle und Grenzen ernst genommen werden sollen – ohne dass Eltern ihre Führung abgeben. "
                  "Das Buch hat die Erziehungsdebatte im deutschsprachigen Raum stark geprägt. Wer vor allem wissen will, was ein Kind "
                  "in welchem Alter kann, greift zu Largos ‚Babyjahre‘ (Bereich Sachbuch-Bestseller)."),
        "einzigartig": pl.get('einzigartig'),
        "links": pl.get('links'),
    }
    if pl.get('bild'):
        k['gral']['bild'] = pl['bild']
    k['preis_leistung'] = {
        "produkt": "Dein kompetentes Kind – gebraucht oder aus der Bibliothek",
        "hersteller": "Jesper Juul (rororo)",
        "preis_ca_eur": 4,
        "preis_hinweis": "gebraucht oft wenige Euro (Schätzung); in öffentlichen Bibliotheken und in der Onleihe häufig vorhanden (nicht einzeln geprüft)",
        "warum": "Die Grundgedanken sind in allen Ausgaben gleich; ein gebrauchtes Taschenbuch oder die Bibliothek reichen völlig.",
        "links": [{"shop": "booklooker (Suche, auch gebraucht)", "url": "https://www.booklooker.de/B%C3%BCcher/Angebote/titel=Dein%20kompetentes%20Kind"}],
    }
    alt_add(k, "Babyjahre. Entwicklung und Erziehung in den ersten vier Jahren", "Remo H. Largo",
            "was Kinder in welchem Alter können – ausführlich im Bereich Sachbuch-Bestseller, Kinder verstehen", vorne=True)
    log.append("Praxis/erziehung: Gral jetzt Juul (war Preis-Leistung), Largo als Verweis, neuer Preis-Leistungs-Tipp")

    # ---------- 3) Gombrich: bleibt Gral in Sachbuch/Weltgeschichte kurz ----------
    k = kat(D, G, 'geschichte-welt')
    k['preis_leistung'] = {
        "produkt": "Eine kurze Geschichte der Menschheit – Taschenbuch gebraucht oder aus der Bibliothek",
        "hersteller": "Yuval Noah Harari (Pantheon-Taschenbuch)",
        "preis_ca_eur": 6,
        "preis_hinweis": "gebraucht oft ca. 4–8 € (Schätzung); in fast jeder Bibliothek, auch als E-Book in der Onleihe (nicht einzeln geprüft)",
        "warum": "Weil das Buch millionenfach verkauft wurde, gibt es sehr viele gebrauchte Exemplare. Der Inhalt ist in allen Taschenbuchausgaben gleich.",
        "links": [{"shop": "booklooker (Suche, auch gebraucht)", "url": "https://www.booklooker.de/B%C3%BCcher/Angebote/titel=Eine+kurze+Geschichte+der+Menschheit"}],
    }
    alt_add(k, "Eine kurze Weltgeschichte für junge Leser", "Ernst H. Gombrich",
            "der klare Erstüberblick von 1935 – ausführlich im Bereich Sachbuch-Bestseller, Weltgeschichte kurz", vorne=True)
    k['neu_pruefen'] = "Taschenbuchpreis Harari"
    log.append("Geist/geschichte-welt: Preis-Leistung jetzt Harari gebraucht (Gombrich als Verweis)")

    # ---------- 4) Haffner: bleibt Gral in Sachbuch/Zeitgeschichte NS ----------
    k = kat(D, G, 'geschichte-deutschland')
    alt_weg(k, 'Kleine deutsche Geschichte')
    k['geheimtipp'] = {
        "produkt": "Kleine deutsche Geschichte. Mit Bildern aus dem Deutschen Historischen Museum",
        "hersteller": "Hagen Schulze",
        "jahr": 1996,
        "deutsche_ausgabe": "Original deutsch; C.H. Beck, München 1996; 9., erweiterte Auflage als dtv-Taschenbuch 2008 (ISBN 978-3-423-34360-2).",
        "preis_ca_eur": 12,
        "preis_hinweis": "Schätzung, Lieferbarkeit neu nicht geprüft; gebraucht meist wenige Euro",
        "warum": ("Der Berliner Historiker Hagen Schulze (1943–2014) erzählt die deutsche Geschichte knapp und gut lesbar in einem Band "
                  "und verbindet den Text mit Bildern aus dem Deutschen Historischen Museum. Das Buch war in den Neunzigern ein "
                  "Bestseller, ist heute aber deutlich weniger bekannt als Winkler oder Clark – ideal zum Blättern und für einen "
                  "schnellen Gesamtüberblick."),
        "einzigartig": {
            "was_nur_er_kann": "Ein schneller Gesamtüberblick, bei dem Bilder und Gegenstände die Epochen anschaulich machen.",
            "gegenueber": "Winkler ist ausführlicher und deutet die Geschichte als ‚langen Weg nach Westen‘; Schulze bleibt kürzer und bildreicher.",
            "beleg": "Wikipedia ‚Hagen Schulze‘: Beck 1996, dtv 2008 (9. Auflage); Bestseller mit 125.000 gebundenen Exemplaren laut Nachruf von Jens Bisky (Süddeutsche Zeitung, 9.9.2014)."
        },
        "worauf_die_leute_schwoeren": "Nicht ausgewertet – für dieses Buch wurden keine Leserstimmen geprüft.",
        "links": such("Hagen Schulze Kleine deutsche Geschichte", ""),
    }
    alt_add(k, "Anmerkungen zu Hitler", "Sebastian Haffner",
            "Hitler und das NS-Regime auf rund 200 Seiten gedeutet – ausführlich im Bereich Sachbuch-Bestseller, Zeitgeschichte", vorne=True)
    quelle_add(k, "Wikipedia (de): Hagen Schulze", "https://de.wikipedia.org/wiki/Hagen_Schulze")
    log.append("Geist/geschichte-deutschland: Geheimtipp jetzt Hagen Schulze (Haffner als Verweis)")

    # ---------- 5) Sacks: bleibt Gral in Natur/Gehirn & Denken ----------
    k = kat(D, G, 'psychologie')
    k['geheimtipp'] = {
        "produkt": "Bauchentscheidungen. Die Intelligenz des Unbewussten und die Macht der Intuition",
        "hersteller": "Gerd Gigerenzer",
        "jahr": 2007,
        "deutsche_ausgabe": "C. Bertelsmann, München 2007 (ISBN 978-3-570-00937-6); Neuausgabe bei Pantheon 2021. Englisch im selben Jahr als ‚Gut Feelings‘.",
        "preis_ca_eur": 14,
        "preis_hinweis": "Schätzung Taschenbuch, nicht geprüft; gebraucht sehr günstig",
        "warum": ("Der Psychologe Gerd Gigerenzer, emeritierter Direktor am Max-Planck-Institut für Bildungsforschung, zeigt, wann das "
                  "Bauchgefühl klüger ist als langes Abwägen: Gute Intuition beruht auf einfachen Faustregeln, die oft erstaunlich gut "
                  "funktionieren – besonders, wenn Erfahrung dahintersteht. 2007 wurde es von ‚bild der wissenschaft‘ als "
                  "Wissenschaftsbuch des Jahres und von der ‚Handelszeitung‘ mit dem Wirtschaftsbuchpreis ausgezeichnet."),
        "einzigartig": {
            "was_nur_er_kann": "Zeigt die Intuition als Stärke und nicht nur als Fehlerquelle.",
            "gegenueber": "Kahneman betont, wie oft das schnelle Denken irrt; Gigerenzer hält dagegen – zusammen gelesen ergibt das ein ausgewogenes Bild.",
            "beleg": "Wikipedia ‚Gerd Gigerenzer‘: Bertelsmann 2007, Pantheon 2021; Wissenschaftsbuch 2007 (bild der wissenschaft), Wirtschaftsbuchpreis 2007 (Handelszeitung)."
        },
        "worauf_die_leute_schwoeren": "Nicht ausgewertet – für dieses Buch wurden keine Leserstimmen geprüft.",
        "links": such("Gigerenzer Bauchentscheidungen", ""),
    }
    alt_add(k, "Der Mann, der seine Frau mit einem Hut verwechselte", "Oliver Sacks",
            "Fallgeschichten aus der Neurologie – ausführlich im Bereich Naturwissenschaft, Gehirn & Denken", vorne=True)
    quelle_add(k, "Wikipedia (de): Gerd Gigerenzer", "https://de.wikipedia.org/wiki/Gerd_Gigerenzer")
    log.append("Geist/psychologie: Geheimtipp jetzt Gigerenzer (Sacks als Verweis)")
    return log
