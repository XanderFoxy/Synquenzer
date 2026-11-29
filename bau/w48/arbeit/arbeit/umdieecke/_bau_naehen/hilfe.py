# Baustein: Hilfsfunktionen für naehen.json
IDEALO = "https://www.idealo.de/preisvergleich/MainSearchProductCategory.html?q="


def kauf(was, wo, suche):
    return {"was": was, "wo": wo, "link": IDEALO + suche.replace(" ", "+")}


def Q(titel, url):
    return {"titel": titel, "url": url}


def K(id, unterthema, titel, ziel, ueblicher_weg, kniff, schritte, warum,
      kosten_hinweis=None, kniff_min=None, zeit_hinweis=None, kaufen=None,
      grenzen=None, gefahr="keine", sicherheitshinweis=None, quellen=None,
      beleg="geprüft", beleg_hinweis=None, beste_wahl=False, siehe=None,
      sichere_alternative=None, ueblich_min=None):
    k = {
        "id": id,
        "unterthema": unterthema,
        "titel": titel,
        "ziel": ziel,
        "ueblicher_weg": ueblicher_weg,
        "kniff": kniff,
        "schritte": schritte,
        "warum": warum,
    }
    if sichere_alternative is not None:
        k["sichere_alternative"] = sichere_alternative
    k["kosten"] = {"ueblich_eur": None, "kniff_eur": None, "hinweis": kosten_hinweis}
    z = {"ueblich_min": ueblich_min, "kniff_min": kniff_min}
    if zeit_hinweis:
        z["hinweis"] = zeit_hinweis
    k["zeit"] = z
    k["kaufen"] = kaufen or []
    k["grenzen"] = grenzen
    k["gefahr"] = gefahr
    k["sicherheitshinweis"] = sicherheitshinweis
    k["mythos"] = False
    k["bild"] = None
    k["quellen"] = quellen or []
    k["beleg"] = beleg
    if beleg_hinweis:
        k["beleg_hinweis"] = beleg_hinweis
    k["siehe"] = siehe or []
    k["beste_wahl"] = beste_wahl
    return k


# Häufig genutzte Quellen
Q_LEITER_CP = Q("Crazypatterns Blog: Leiterstich – unsichtbare Naht zum Schließen einer Öffnung",
                "https://www.crazypatterns.net/de/blog/2284/instructions-for-a-ladder-stitch-invisible-stitch-for-closing-an-opening")
Q_LEITER_IFIXIT = Q("iFixit: Leiterstich nähen (Sew a Ladder Stitch)",
                    "https://de.ifixit.com/Anleitung/Sew+a+Ladder+Stitch/21028")
Q_ULM = Q("Universität Ulm, Textillabor: Stiche – DIY-Kit (PDF)",
          "https://www.uni-ulm.de/fileadmin/website_uni_ulm/mawi.bntextillabor/Tutorials/Stiche_DIY_Kit.pdf")
Q_UTOPIA_NAHT = Q("Utopia: Naht reparieren ohne Nähmaschine",
                  "https://utopia.de/ratgeber/naht-reparieren-ohne-naehmaschine-so-geht-s_888796/")
Q_BLIND_HS = Q("Hobbyschneiderin-Lexikon: Blindstich",
               "https://hobbyschneiderin.de/lexicon/entry-pdf-export/38-blindstich")
Q_BLIND_WIKI = Q("Wikipedia (englisch): Blind stitch",
                 "https://en.wikipedia.org/wiki/Blind_stitch")
Q_BLIND_SG = Q("Sewguide (englisch): Blind hem stitch",
               "https://sewguide.com/blind-hem-stitch/")
Q_UTOPIA_KUERZEN = Q("Utopia: Hosen kürzen – kleben, abschneiden oder umnähen",
                     "https://utopia.de/ratgeber/hosen-kuerzen-kleben-abschneiden-oder-umnaehen/")
Q_DM = Q("dm Ratgeber: Kleidung reparieren",
         "https://www.dm.de/tipps-und-trends/haushaltstipps/kleidung-reparieren-3514192")
Q_DESIRED = Q("desired: Nähen ohne Nähmaschine – einfache Kniffe",
              "https://www.desired.de/lifestyle/naehen-ohne-naehmaschine-7-einfache-hacks-die-du-kennen-musst--01KTC2M60VMR4EYJ6ATKM6P1VE")
Q_IFIXIT_BACK = Q("iFixit (englisch): Rückstich an einem losen Saum (Backstitch on a Loose Hem)",
                  "https://nl.ifixit.com/Guide/Backstitch+on+a+Loose+Hem/185388?lang=en")
Q_GU = Q("GU Kreativratgeber: Grundtechniken Nähen (PDF)",
         "https://www.gu.de/wp-content/uploads/2019/07/kreativratgeber_grundtechniken_naehen_download_low-res.pdf")
Q_SUPERPROF = Q("Superprof Blog: Jeans selber reparieren",
                "https://www.superprof.de/blog/jeans-selber-reparieren-so-gehts/")
Q_UTOPIA_JEANS = Q("Utopia: Jeans flicken – so klappt es",
                   "https://utopia.de/ratgeber/jeans-flicken-so-klappt-es")
Q_UTOPIA_SCHRITT = Q("Utopia: Löcher im Schritt bei Jeans vermeiden",
                     "https://utopia.de/ratgeber/loecher-im-schritt-bei-jeans-vermeiden-so-gehts_924154/")
Q_IFIXIT_JEANSLOCH = Q("iFixit (englisch): Simple Jean Hole Repair",
                       "https://de.ifixit.com/Anleitung/Simple+Jean+Hole+Repair/102549")
Q_IFIXIT_PATCH = Q("iFixit (englisch): Jeans-Flicken unauffälliger machen",
                   "https://de.ifixit.com/Anleitung/How+to+Make+a+Jeans+Patch+Less+Noticeable/172752?lang=en")
Q_FUERSIE_JEANS = Q("fuersie: Jeans flicken",
                    "https://www.fuersie.de/diy/jeans-flicken-15801.html")
Q_IFIXIT_HEM = Q("iFixit (englisch): Jeans kürzen (How to Hem Jeans)",
                 "https://de.ifixit.com/Anleitung/How+to+Hem+Jeans/44388?lang=en")
Q_SAUMBAND_PDF = Q("Herstelleranleitung: Bügel-Saumband aufbügeln (PDF)",
                   "https://media.hornbach.at/hb/ownersmanual/as.46769472.pdf")
Q_DM_BUEGELN = Q("dm Ratgeber: Richtig bügeln",
                 "https://www.dm.de/tipps-und-trends/haushaltstipps/waschtipps/richtig-buegeln-2826964")
Q_UTOPIA_KNOPF = Q("Utopia: Knopf annähen – eine Anleitung",
                   "https://utopia.de/ratgeber/knopf-annaehen-eine-anleitung")
Q_EDU_KNOPF = Q("Bildungsportal Werken/Textil: Knopf annähen (PDF)",
                "https://edugroup.at/fileadmin/DAM/Gegenstandsportale/Werken_Textil/Dateien/Knopf_annaehen.pdf")
Q_UTOPIA_RV = Q("Utopia: Reißverschluss reparieren – mit diesen Tricks gelingt es",
                "https://utopia.de/ratgeber/reissverschluss-reparieren-mit-diesen-tricks-gelingt-es/")
Q_GS_RV = Q("Gelbe Seiten Ratgeber: Reißverschluss klemmt – 4 Tricks",
            "https://www.gelbeseiten.de/ratgeber/hg/sos-reißverschluss-klemmt-4-tricks-fuer-schnelle-hilfe")
Q_BERGZEIT_RV = Q("Bergzeit Magazin: Reißverschluss reparieren – die gängigsten Defekte",
                  "https://www.bergzeit.de/magazin/reissverschluss-reparieren-so-behebst-du-die-gangigsten-defekte/")
Q_ZDF_RV = Q("ZDFheute: Klett-, Druck- und Reißverschluss reparieren",
             "https://www.zdfheute.de/ratgeber/reissverschluss-reparieren-klettverschluss-druckverschluss-klemmt-100.html")
Q_BIKE_RV = Q("Bike Magazin: Defekte Reißverschlüsse richten",
              "https://www.bike-magazin.de/ausruestung/fahrradbekleidung/fahrradjacken/diy-reissverschluss-reparieren-fixen-reparatur-shops-im-uberblick/")
Q_HJ_RV = Q("Hausjournal: Reißverschluss reparieren",
            "https://www.hausjournal.net/reissverschluss-reparieren")
Q_IFIXIT_RV = Q("iFixit: Fehlerdiagnose bei Kunststoff-Profilreißverschlüssen",
                "https://de.ifixit.com/Anleitung/Fehlerdiagnose++bei+Kunststoff-Profilrei%C3%9Fverschl%C3%BCssen/19453")
Q_NABU = Q("NABU Bremen: Stopfanleitung (PDF)",
           "https://bremen2014.nabu.de/imperia/md/nabu/images/regional/bremen/projekte/stopfanleitung.pdf")
Q_UTOPIA_STOPFEN = Q("Utopia: Löcher stopfen – Schritt-für-Schritt-Anleitung",
                     "https://utopia.de/ratgeber/loecher-stopfen-eine-einfache-schritt-fuer-schritt-anleitung/")
Q_FUERSIE_STOPFEN = Q("fuersie: Löcher stopfen – Anleitung für Kleidung",
                      "https://www.fuersie.de/diy/loecher-stopfen-schritt-fuer-schritt-anleitung-fuer-kleidung-12576.html")
Q_IFIXIT_SNAG = Q("iFixit (englisch): Fadenzieher im Pullover beheben (How to Fix a Sweater Snag)",
                  "https://de.ifixit.com/Anleitung/How+to+Fix+a+Sweater+Snag/170941?lang=en")
Q_STRICK_PFLEGE = Q("Ratgeber eines Modehändlers: Strickkleidung pflegen",
                    "https://www.c-and-a.com/de/de/shop/strickkleidung-pflegen")
Q_KITA_NADEL = Q("kita.de Ratgeber: Nähnadel",
                 "https://www.kita.de/ratgeber/freizeit/diy-bastelbedarf/naehnadel/")
Q_SHARPS = Q("Hersteller-Produktseite (englisch): Handnähnadeln Sharps Nr. 1–5",
             "https://www.prym.com/en/sewing-needles-sharps-no.-1-5-assorted-11212960")
Q_THREADS_NADEL = Q("Threads Monthly (englisch): Die besten Handnähnadeln",
                    "https://threadsmonthly.com/?p=7018149")
Q_VGL_MASCHNADEL = Q("vergleich.org: Nähmaschinennadeln",
                     "https://www.vergleich.org/naehmaschinennadel/")
Q_VGL_GARN = Q("vergleich.org: Nähgarn",
               "https://www.vergleich.org/naehgarn/")
Q_GARN_PDF = Q("Hersteller-Datenblatt: Allesnäher-Nähfaden (PDF)",
               "https://www.stoffekontor.de/mediafiles/Sonstiges/Guetermann/353990_evp_naehfaden_de.pdf")
Q_GARN_WIKI = Q("Garnhersteller-Wissensseite (englisch): Nummerierung von Nähfäden",
                "https://www.amann.com/knowledgehub/amann-wiki/sewing-thread-numbering-explained-tex-nm-denier-and-ticket-numbers/fine-grade-specifications-for-sewing-threads-and-embroidery-threads/")
Q_EINF_PB = Q("Ratgeber: Garn einfädeln im Nu",
              "https://www.payback.de/ratgeber/besser-leben/garn-einfaedeln")
Q_EINF_IFIXIT = Q("iFixit: Wie man einen Nadeleinfädler benutzt",
                  "https://www.ifixit.com/Guide/Wie+man+einen+Nadeleinf%C3%A4dler+benutzt/21024?lang=de")
Q_GALAXUS_SAUM = Q("Galaxus Ratgeber: Nie wieder nasse Hosensäume – 3 Tricks",
                   "https://www.galaxus.at/de/page/nie-wieder-nasse-hosensaeume-3-einfache-tricks-die-funktionieren-41632")
Q_TK_TEST = Q("heimwerker.de: Textilkleber im Vergleich",
              "https://www.heimwerker.de/textilkleber-test/")
Q_HJ_STOFF = Q("Hausjournal: Stoff kleben",
               "https://hausjournal.net/stoff-kleben")
Q_KITA_TK = Q("kita.de Ratgeber: Textilkleber",
              "https://www.kita.de/ratgeber/freizeit/diy-bastelbedarf/textil-kleber/")
Q_CHEMIE_CA = Q("chemie.de Lexikon: Cyanacrylate",
                "https://www.chemie.de/lexikon/Cyanoacrylat.html")
Q_CA_MERKBLATT = Q("Hersteller-Merkblatt: Erste Hilfe bei Sekundenkleber (Cyanacrylat, PDF)",
                   "https://www.tesa.com/de-ch/files/download/352807,5,erste-hilfe-sekundenkleber-cyanacrylate.pdf")
Q_CA_FALL = Q("Fallbericht (englisch, PMC): Verbrennung durch Cyanacrylat-Kleber",
              "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8043214/")
Q_OUTDOOR = Q("outdoor-magazin: Reißverschlüsse und Löcher reparieren",
              "https://www.outdoor-magazin.com/wandertipps/so-reparieren-sie-reissverschluesse-und-loecher/")
