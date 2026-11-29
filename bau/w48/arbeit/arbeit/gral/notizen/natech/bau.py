# Baut daten/buecher-natur-technik.json aus teil1-3
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import teil1, teil2, teil3

ZIEL = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "daten", "buecher-natur-technik.json")

HINWEISE = [
 "Auswahl nach Bedeutung und Konsens, nicht nach Geschmack: Grundlage sind Umfragen und Preise (Royal Institution 2006 ‚bestes Wissenschaftsbuch aller Zeiten‘, Royal-Society-Umfrage 2017 mit 1.309 Teilnehmenden, Aventis- und Descartes-Preis, Pulitzerpreis), Bestsellerlisten, Rezensionen (Perlentaucher, bild der wissenschaft, Spektrum) sowie die Verbreitung an Hochschulen.",
 "Jede Kategorie unterscheidet zwei Grale: ‚gral‘ ist das beste populäre Buch (für alle lesbar), ‚fach_standardwerk‘ das Lehr- oder Nachschlagewerk, auf das sich Fachleute einigen. ‚Preis-Leistung‘ ist der günstigste gute Weg ins Gebiet (kostenlos online, gebraucht, Vorauflage, Bibliothek). ‚Geheimtipp‘ ist ein hervorragendes, aber weniger bekanntes Buch.",
 "Alle Preise ca., Stand Nov 2026, in Euro. Belegt sind nur: Bryson ‚Körper‘ (Taschenbuch 16 €), Macaulay (29,95 €), Gawande (gebunden 19,99 €), Mukherjee (gebunden 26 €); alle übrigen Preise sind Schätzungen und unter ‚neu_pruefen‘ vermerkt. In Deutschland gilt für neue Bücher die Buchpreisbindung.",
 "Kauf-Links sind reine Suchlinks (Amazon.de, booklooker) ohne Affiliate.",
 "Gemeinfrei ist in diesem Bereich nur Darwin (Original und alte Übersetzungen). Feynman-Vorlesungen, OpenStax, Automate the Boring Stuff, Nand to Tetris, MacKay und der IPCC-Bericht sind legal kostenlos lesbar, aber nicht gemeinfrei – sie stehen unter ‚kostenlos_legal_url‘, nicht unter ‚kostenlos_lesen_url‘.",
 "Einige der besten kostenlosen Lehrwerke gibt es nur auf Englisch; das ist jeweils angegeben.",
 "Mehrere Klassiker (Sagan, Weinberg, Feynman ‚QED‘, Sacks ‚Onkel Wolfram‘, Ramachandran) sind auf Deutsch vor allem gebraucht erhältlich; die Lieferbarkeit neu wurde nicht einzeln geprüft.",
 "Lesezeit bezieht sich auf das populäre Buch (‚gral‘) und ist eine grobe Schätzung bei etwa 35–40 Seiten pro Stunde; Fachwerke liest man abschnittsweise.",
 "‚worauf_die_leute_schwoeren‘ gibt verbreitete Lesermeinungen sinngemäß wieder und ist so gekennzeichnet; es sind keine wörtlichen Zitate.",
 "Angaben mit dem Zusatz ‚aus Wissen‘ wurden bei der Recherche nicht einzeln mit einer Quelle belegt.",
 "Keine Bilder: Wikimedia Commons war bei der Recherche nicht erreichbar, Lizenzen konnten nicht geprüft werden. Gemeinfreie Porträts (z. B. Darwin) lassen sich später mit geprüfter Lizenz ergänzen.",
 "Die Websites der Royal Society, von Wikimedia Commons und einiger Verlage waren bei der Recherche nicht direkt abrufbar; die Angaben stammen aus Suchergebnissen. Links beim Einbau einmal anklicken."
]

d = {
 "bereich": "Bücher – Sachbuch & Lehrbuch: Naturwissenschaft und Technik",
 "stand": "Nov 2026",
 "hinweise": HINWEISE,
 "kategorien": teil1.K + teil2.K + teil3.K,
}
with open(ZIEL, "w", encoding="utf-8") as f:
    json.dump(d, f, ensure_ascii=False, indent=1)
print(os.path.abspath(ZIEL), len(d["kategorien"]))
