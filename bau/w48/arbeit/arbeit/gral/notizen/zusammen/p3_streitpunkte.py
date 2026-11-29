# Teil 3: Ehrlichkeit bei Kanon-Fragen. Wo es keinen klaren Konsens gibt: sicherheit = "teilweise" und Feld "streitpunkt".
# Bewusst knapp; Aussagen aus Wissen sind so markiert.
from p1_dubletten import kat

W = 'buecher-weltliteratur.json'
DE = 'buecher-deutsch.json'
G = 'buecher-geist-gesellschaft.json'
N = 'buecher-natur-technik.json'
P = 'buecher-praxis.json'
S = 'buecher-sachbuch-bestseller.json'

STREIT = {
    # Weltliteratur
    (W, 'epos-antike'): "Odyssee oder Ilias? Beide stehen auf fast allen Kanonlisten; die Ilias gilt manchen als das größere, die Odyssee als das zugänglichere Werk.",
    (W, 'mittelalter'): "Dante ist der unbestrittene Gipfel der italienischen Literatur; für das Mittelalter weltweit kämen ebenso Chaucer, die Isländersagas oder persische Epen in Frage.",
    (W, 'lyrik'): "Bei Lyrik gibt es keinen weltweiten Konsens: Ebenso genannt werden Shakespeares Sonette, Li Bai, Rumi, Whitman oder Rilke. Baudelaire steht hier als Wegbereiter der modernen Dichtung.",
    (W, 'roman-19jh'): "Als größter Roman des 19. Jahrhunderts werden ebenso ‚Krieg und Frieden‘, ‚Middlemarch‘, ‚Stolz und Vorurteil‘ oder ‚Die Brüder Karamasow‘ genannt; einen klaren Sieger gibt es nicht. Flaubert steht hier für den Beginn des modernen Erzählens.",
    (W, 'russischer-roman'): "‚Anna Karenina‘, ‚Krieg und Frieden‘, ‚Die Brüder Karamasow‘ und ‚Schuld und Sühne‘ werden alle als der russische Roman schlechthin genannt; welcher es ist, bleibt Ansichtssache.",
    (W, 'moderne'): "‚Ulysses‘, Prousts ‚Suche nach der verlorenen Zeit‘ und Kafka gelten gleichrangig als Gipfel der Moderne. Ulysses führte 1998 die Liste der Modern Library an, die nur englischsprachige Romane umfasst.",
    (W, 'china'): "Von den vier klassischen Romanen Chinas gilt meist der ‚Traum der roten Kammer‘ als der bedeutendste; als leichterer Einstieg wird oft die ‚Reise nach dem Westen‘ empfohlen (aus Wissen).",
    (W, 'indien'): "Mahabharata oder Ramayana? Beide Epen sind in Indien gleich bedeutsam; das Ramayana ist deutlich kürzer. Die Bhagavad Gita ist ein Teil des Mahabharata.",
    (W, 'afrika'): "Ein Buch kann für einen ganzen Kontinent nur ein Einstieg sein; ebenso genannt werden Ngũgĩ wa Thiong’o, Wole Soyinka oder Chimamanda Ngozi Adichie.",
    (W, 'arabische-welt'): "‚Tausendundeine Nacht‘ ist im Westen berühmter als in der arabischen Literaturtradition selbst, wo die Sammlung lange eher als Volksliteratur galt (aus Wissen); dort stehen klassische Dichtung oder heute Nagib Machfus höher.",
    (W, 'dystopie-science-fiction'): "‚1984‘ oder Huxleys ‚Schöne neue Welt‘? Beide werden gleichrangig genannt; Samjatins ‚Wir‘ (Geheimtipp) gilt als Vorläufer beider.",
    (W, 'kinderbuch-klassiker'): "Als größter Kinderbuchklassiker werden ebenso ‚Alice im Wunderland‘ oder die Bücher Astrid Lindgrens genannt; ‚Der kleine Prinz‘ wird oft eher von Erwachsenen gelesen.",
    # Deutsch
    (DE, 'romantik'): "Für die Romantik werden ebenso Eichendorffs ‚Aus dem Leben eines Taugenichts‘ oder Novalis’ ‚Heinrich von Ofterdingen‘ genannt. Der ‚Sandmann‘ steht hier, weil er kurz ist und bis heute nachwirkt (Freuds Aufsatz ‚Das Unheimliche‘, Film).",
    (DE, 'realismus'): "‚Effi Briest‘ konkurriert mit Fontanes ‚Der Stechlin‘, Kellers ‚Der grüne Heinrich‘ und Storms ‚Der Schimmelreiter‘; einen klaren Konsens gibt es nicht.",
    (DE, 'sinnsuche-selbstfindung'): "Bei Hesse ist offen, ob ‚Der Steppenwolf‘, ‚Siddhartha‘ oder ‚Das Glasperlenspiel‘ das Hauptwerk ist.",
    (DE, 'krieg-diktatur-exil'): "Remarques Roman ist das weltweit bekannteste Buch zum Ersten Weltkrieg; für Diktatur und Exil werden ebenso Anna Seghers’ ‚Das siebte Kreuz‘ oder ‚Transit‘ genannt. Für die ganze Kategorie gibt es keinen einzelnen Konsens-Titel.",
    (DE, 'gegenwart'): "Für die Gegenwart gibt es naturgemäß noch keinen gefestigten Kanon. ‚Die Vermessung der Welt‘ ist einer der erfolgreichsten deutschen Romane der letzten Jahrzehnte (aus Wissen); Kritiker nennen ebenso W. G. Sebald, Jenny Erpenbeck oder Wolfgang Herrndorf.",
    (DE, 'welterfolge-bestseller'): "Nach Verkauf und Übersetzungen liegen Süskinds ‚Parfum‘, Endes ‚Unendliche Geschichte‘ und Remarques ‚Im Westen nichts Neues‘ eng beieinander; die Zahlen schwanken je nach Quelle.",
    (DE, 'krimi'): "Als deutschsprachiger Krimi-Klassiker werden ebenso Glausers ‚Wachtmeister Studer‘ oder Dürrenmatts ‚Das Versprechen‘ genannt; kein klarer Konsens.",
    (DE, 'humor-satire'): "Humor ist Geschmackssache: Neben Busch werden Tucholsky, Loriot, Heinz Erhardt oder die ‚Känguru-Chroniken‘ genannt. Busch steht hier als ältester und bekanntester Klassiker.",
    (DE, 'kinderbuch-klassiker'): "‚Emil und die Detektive‘ konkurriert mit Endes ‚Jim Knopf‘, Preußlers ‚Räuber Hotzenplotz‘ und Kästners ‚Das doppelte Lottchen‘.",
    (DE, 'lyrik'): "Ob ‚Der ewige Brunnen‘ oder ‚Der große Conrady‘ die maßgebliche Anthologie ist, ist Ansichtssache; beide werden als Hausbuch empfohlen.",
    # Geist und Gesellschaft
    (G, 'philosophie-einstieg'): "Kein Konsens, welches Einstiegsbuch das beste ist: Hier steht ‚Sofies Welt‘, im Bereich Sachbuch-Bestseller Prechts ‚Wer bin ich‘. Fachleute empfehlen oft eher Nagels ‚Was bedeutet das alles?‘ oder Weischedels ‚Philosophische Hintertreppe‘.",
    (G, 'philosophie-grundwerke'): "Welches Werk das Grundwerk der Philosophie ist, ist offen: Ebenso genannt werden Aristoteles, Descartes’ ‚Meditationen‘ oder Kants ‚Kritik der reinen Vernunft‘. Platon steht am Anfang der Tradition.",
    (G, 'psychologie'): "Kahnemans Buch ist der große Klassiker, einzelne Kapitel (Priming) sind nach der Replikationskrise aber umstritten. Gigerenzer (Geheimtipp) vertritt eine Gegenposition zur Rolle der Intuition.",
    (G, 'wirtschaft-klassiker'): "Je nach ökonomischer Schule gelten Smith, Marx (‚Das Kapital‘) oder Keynes (‚Allgemeine Theorie‘) als wichtigstes Werk; Smith steht hier als Gründungstext, auf den sich beide beziehen.",
    (G, 'geschichte-welt'): "Harari ist der Publikumserfolg, unter Fachhistorikern aber umstritten (Vereinfachungen, spekulative Thesen). Fachlich höher angesehen sind Osterhammel oder Hobsbawm, die aber nur einzelne Jahrhunderte behandeln.",
    (G, 'soziologie'): "Weber oder Durkheim? Beide gelten als Gründerväter der Soziologie. Webers These vom Zusammenhang zwischen Protestantismus und Kapitalismus ist bis heute umstritten.",
    (G, 'religionen-vergleichend'): "Huston Smith ist international der Klassiker, auf Deutsch aber nur antiquarisch; im deutschen Sprachraum ist Küngs ‚Spurensuche‘ (Preis-Leistung) verbreiteter.",
    # Natur und Technik
    (N, 'physik'): "Hawkings Buch gehört zu den meistverkauften Wissenschaftsbüchern (laut Wikipedia über neun Millionen Exemplare bis 2002), gilt aber zugleich als Beispiel für ein oft gekauftes und selten zu Ende gelesenes Buch (aus Wissen). Viele Physiker empfehlen eher Feynman.",
    (N, 'chemie'): "Levis Buch ist Literatur über das Leben eines Chemikers, kein Chemie-Lehrbuch; wer Chemie verstehen will, braucht zusätzlich ein erklärendes Sachbuch.",
    (N, 'klima-umwelt'): "Carson ist historisch das wirkungsvollste Umweltbuch, inhaltlich aber nicht zum heutigen Klimawandel – dafür sind die IPCC-Berichte und Rahmstorf/Schellnhuber da.",
    (N, 'wissenschaftsgeschichte'): "Bryson ist der Publikumsliebling und erzählt anekdotisch; Wissenschaftshistoriker verweisen eher auf Fachwerke wie Kuhn (Standardwerk). ‚Gral‘ ist hier das beste populäre Buch, nicht das Urteil der Fachleute.",
    (N, 'gehirn-denken'): "Sacks (Fallgeschichten) oder Kandel (Gedächtnisforschung, Gral im Bereich Sachbuch-Bestseller)? Beide werden als bestes Buch zum Gehirn genannt.",
    # Praxis
    (P, 'kochen-grundkochbuch'): "Das Schulkochbuch und ‚Ich helf dir kochen‘ konkurrieren als deutsches Grundkochbuch; ein klarer Sieger lässt sich nicht belegen.",
    (P, 'ernaehrung'): "Ernährungsbücher sind umstritten: Kast ist Wissenschaftsjournalist, kein Ernährungswissenschaftler; Fachgesellschaften wie die DGE verweisen auf ihre eigenen Empfehlungen.",
    (P, 'fitness-krafttraining'): "Rippetoes Programm ist für Anfänger sehr verbreitet, aber auf die Langhantel zugeschnitten; andere Trainer empfehlen breitere Pläne (aus Wissen).",
    (P, 'geld-finanzen'): "Kommer ist das gründlichste Werk, setzt aber Interesse an Zahlen voraus; für die meisten reicht das Finanztip-Buch (Gral im Bereich Sachbuch-Bestseller) oder die kostenlosen Finanztip-Ratgeber.",
    (P, 'gewohnheiten-selbstmanagement'): "Gewohnheitsratgeber stützen sich teils auf Studien, teils auf Anekdoten; welcher der beste ist, ist Geschmackssache (aus Wissen).",
    (P, 'erziehung'): "Kein Konsens, welches Buch das Grundbuch ist: Largo (Entwicklung, Gral im Bereich Sachbuch-Bestseller) und Juul (Beziehung) werden im deutschen Sprachraum am häufigsten genannt.",
    (P, 'gesang'): "Gesangspädagogik ist methodisch uneins: Complete Vocal Technique ist verbreitet, klassische Gesangsschulen arbeiten aber anders (aus Wissen).",
    # Sachbuch-Bestseller
    (S, 'weltgeschichte-kurz'): "Gombrich ist knapp und klar, aber von 1935 (später überarbeitet) und europäisch geprägt; Harari (Gral im Bereich Geist und Gesellschaft) ist moderner, aber umstrittener.",
    (S, 'allgemeinbildung'): "Schwanitz’ Kanon ist umstritten, vor allem seine Aussage, Naturwissenschaften gehörten nicht zur Bildung; Ernst Peter Fischer antwortete darauf 2001 mit ‚Die andere Bildung‘.",
    (S, 'philosophie-einstieg'): "Prechts Buch ist der Verkaufserfolg, wird von Fachleuten aber als zu flott kritisiert; der Bereich Geist und Gesellschaft nennt ‚Sofies Welt‘ als Einstieg.",
    (S, 'psychologie-alltag'): "Stahls Buch ist ein Verkaufserfolg der Ratgeberpsychologie; das Modell vom ‚Schattenkind‘ ist eine starke Vereinfachung, kein Befund der Forschung.",
    (S, 'natur-wald'): "Wohlleben ist der Verkaufserfolg; Forst- und Pflanzenwissenschaftler kritisieren Vermenschlichung und die Vermischung von Fakten und Vermutungen.",
    (S, 'sprache-humor'): "Sick ist der Verkaufserfolg; Sprachwissenschaftler kritisieren Sachfehler und einen belehrenden Ton, der Sprachwandel übergeht.",
    (S, 'tiere-verhalten'): "Lorenz ist der Klassiker, aber wissenschaftlich teils überholt und wegen seiner NS-Vergangenheit umstritten; viele empfehlen heute eher Frans de Waal.",
    (S, 'wissenschaft-denken'): "Ein ausgezeichneter Verkaufserfolg; ob es das beste Buch zum wissenschaftlichen Denken ist, ist offen – ebenso genannt werden Roslings ‚Factfulness‘ oder Gigerenzers Bücher.",
    (S, 'kinder-erziehung'): "Largo (Entwicklung) oder Juul (Beziehung, Gral im Bereich Praxis)? Beide werden im deutschen Sprachraum am häufigsten empfohlen.",
    (S, 'gehirn-gedaechtnis'): "Kandel (Gedächtnisforschung) oder Sacks (Fallgeschichten, Gral im Bereich Naturwissenschaft)? Beide werden als bestes Buch zum Gehirn genannt.",
    (S, 'geld-anlegen'): "Für die Geldanlage im engeren Sinn ist Kommer (Bereich Praxis) gründlicher; Tenhagen steht hier, weil er für die meisten Haushalte die größere Ersparnis bringt.",
}


def anwenden(D):
    log = []
    hoch = 0
    for (datei, kid), text in STREIT.items():
        k = kat(D, datei, kid)
        if k.get('sicherheit') == 'belegt':
            hoch += 1
            log.append(f"sicherheit belegt -> teilweise: {datei}/{kid}")
        k['sicherheit'] = 'teilweise'
        k['streitpunkt'] = text
    log.append(f"streitpunkt in {len(STREIT)} Kategorien, davon {hoch} von 'belegt' auf 'teilweise'")
    return log
