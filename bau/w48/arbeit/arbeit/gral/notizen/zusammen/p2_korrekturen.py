# Teil 2: Berichtigungen aus den Stichproben (Belege: Wikipedia-Rohtexte in notizen/zusammen/wiki/).
from p1_dubletten import kat


def ersetze(obj, feld, alt, neu, log, was):
    v = obj.get(feld)
    if isinstance(v, str) and alt in v:
        obj[feld] = v.replace(alt, neu)
        log.append(was)
        return True
    return False


def anwenden(D):
    W = 'buecher-weltliteratur.json'
    N = 'buecher-natur-technik.json'
    P = 'buecher-praxis.json'
    log = []

    # Anna Karenina: Moser-Übersetzung stammt von um 1900 (Reclam), Übersetzer 1853–1918 -> gemeinfrei
    k = kat(D, W, 'russischer-roman')
    pl = k['preis_leistung']
    pl['hersteller'] = "Tolstoi / Übersetzung Hans Moser (1853–1918; zuerst um 1900 bei Reclam)"
    pl['einzigartig']['beleg'] = ("Projekt Gutenberg-DE (Textgrundlage Reclam-Ausgabe von 1920, Übersetzer Hans Moser); "
                                 "Project Gutenberg eBooks 44956 und 44957; Wikipedia ‚Anna Karenina‘ (Übersetzungsliste: Moser 1900, Reclam).")
    k['gemeinfrei_hinweis'] = "Original und Moser-Übersetzung gemeinfrei (Moser starb 1918); Tietze geschützt."
    log.append("Anna Karenina: Moser-Übersetzung um 1900 (nicht 1920), Lebensdaten ergänzt")

    # Traum der roten Kammer: vollständige Übersetzung 2007–2009, nicht 2006; Qualitätsstreit
    k = kat(D, W, 'china')
    k['gral']['deutsche_ausgabe'] = (
        "Vollständig: „Der Traum der Roten Kammer oder Die Geschichte vom Stein“, Europäischer Universitätsverlag Bochum, "
        "3 Bände (1. Auflage 2007–2009): Kapitel 1–80 übersetzt von Rainer Schwarz (2007), Kapitel 81–120 von Martin Woesler "
        "(ergänzt 2009). Die Woesler-Teile wurden von Fachleuten, auch von Schwarz selbst, wegen vieler Fehler scharf kritisiert. "
        "Gekürzt (auf etwa ein Drittel), aber berühmt: Franz Kuhn (1932; Insel, u. a. insel taschenbuch 1772).")
    log.append("Traum der roten Kammer: Erscheinungsjahre der vollständigen Übersetzung (2007–2009 statt 2006) und Kritik ergänzt")

    # Carson: Biederstein 1964 (deutsch zuerst 1963), Vorwort Theo Löbsack statt Radkau
    k = kat(D, N, 'klima-umwelt')
    k['gral']['deutsche_ausgabe'] = (
        "Übersetzt von Margaret Auer; deutsch zuerst 1963, bei Biederstein 1964, dtv-Taschenbuch 1968, ab 1976 bei C.H. Beck "
        "mit Vorwort von Theo Löbsack; Beck-Paperback in 6. Auflage 2022 mit Vorwort von Jill Lepore.")
    log.append("Carson: Biederstein 1964 (nicht 1963), Vorwort Theo Löbsack (nicht Radkau)")

    # Levi: Plackmeyer-Übersetzung zuerst 1979 im Aufbau-Verlag
    k = kat(D, N, 'chemie')
    k['gral']['deutsche_ausgabe'] = ("Übersetzt von Edith Plackmeyer (zuerst Aufbau-Verlag, Berlin/Weimar 1979; Hanser 1987); "
                                     "als dtv-Taschenbuch seit 1991 (272 Seiten).")
    log.append("Levi: Erstausgabe der Übersetzung 1979 (Aufbau) ergänzt")

    # Getting Things Done: deutscher Titel und Verlag belegt
    k = kat(D, P, 'gewohnheiten-selbstmanagement')
    k['fach_standardwerk']['deutsche_ausgabe'] = "deutsch als ‚Wie ich die Dinge geregelt kriege. Selbstmanagement für den Alltag‘ (Piper 2007)"
    log.append("Getting Things Done: deutscher Titel und Verlag (Piper 2007) belegt")

    # Erdsee: Seitenzahl laut DNB
    k = kat(D, W, 'fantasy')
    ersetze(k['geheimtipp'], 'deutsche_ausgabe', '592 Seiten', '587 Seiten laut DNB', log, "Erdsee: Seitenzahl 587 (DNB) statt 592")

    # Darwin: Übersetzer der Gutenberg-DE-Fassung ungeprüft -> sicher gemeinfreie Carus-Übersetzung als zweiten Link angeben
    k = kat(D, N, 'biologie-evolution')
    k['preis_leistung']['kostenlos_alternativ_url'] = "https://darwin-online.org.uk/converted/pdf/1872_OriginGerman_F676.pdf"
    k['preis_leistung']['kostenlos_alternativ_hinweis'] = ("Sicher gemeinfrei: Übersetzung von J. Victor Carus (1823–1903), 5. deutsche Auflage 1872, "
                                                         "als PDF bei Darwin Online (Link laut Wikipedia ‚Über die Entstehung der Arten‘).")
    k['gemeinfrei_hinweis'] = ("Darwins Text und die alten Übersetzungen (Bronn 1860, Carus ab 1867) sind gemeinfrei. Bei der Böhme-Fassung auf "
                               "Projekt Gutenberg-DE wurden die Lebensdaten des Übersetzers nicht geprüft – sicher frei ist die Carus-Fassung "
                               "(zweiter Link). Neuübersetzungen sind geschützt.")
    log.append("Darwin: sicher gemeinfreie Carus-Übersetzung (1872, Darwin Online) als zweiter Gratis-Link ergänzt")

    # Links auf https umstellen, wo die Seite https sicher anbietet (zeno.org, soundonsound.com)
    import json as _j
    for datei in D:
        roh = _j.dumps(D[datei], ensure_ascii=False)
        neu = roh.replace('http://www.zeno.org/', 'https://www.zeno.org/').replace('http://www.soundonsound.com/', 'https://www.soundonsound.com/')
        if neu != roh:
            D[datei].clear(); D[datei].update(_j.loads(neu))
            log.append(f"Links auf https umgestellt in {datei}")
    return log
