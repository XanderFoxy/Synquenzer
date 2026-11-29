import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import teil1, teil2, teil3

HIER = os.path.dirname(os.path.abspath(__file__))
ZIEL = "/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/gral/daten/buecher-sachbuch-bestseller.json"

daten = {
 "bereich": "Bücher – Sachbuch-Bestseller im deutschen Sprachraum: das beste Buch auf Deutsch zu häufigen Themen",
 "stand": "Nov 2026",
 "hinweise": [
  "Auswahl nach Bedeutung und Konsens, nicht nach Geschmack: Grundlage sind Bestsellerlisten (Platz-1-Zeiten und Jahresbestseller der Spiegel-Liste, buchreport), Preise (Deutscher Sachbuchpreis, ‚Wissensbuch des Jahres‘ von bild der wissenschaft, ‚Wissenschaftsbuch des Jahres‘ in Österreich, Deutscher Finanzbuchpreis, Shortlist der Royal Institution 2006) sowie Fachkritik.",
  "Dieser Bereich ergänzt ‚Naturwissenschaft und Technik‘ und ‚Geist und Gesellschaft‘: Hier stehen die Bücher, die im deutschen Sprachraum zu Dauerbestsellern oder Generationenbüchern wurden, geordnet nach Alltagsthemen. Wo ein Titel schon in einem anderen Bereich vorkommt, ist das vermerkt. Römische Geschichte und philosophische Grundwerke stehen ausführlich im Bereich ‚Geist und Gesellschaft‘.",
  "‚Gral‘ ist das Buch mit der größten Wirkung und dem breitesten Zuspruch. Ist ein Bestseller unter Fachleuten umstritten (Wohlleben, Sick, Precht), steht die Kritik ausdrücklich dabei, und der Geheimtipp ist die fachlich genauere Wahl.",
  "‚Preis-Leistung‘ ist der günstigste gute Weg: gebraucht, Bibliothek/Onleihe, Taschenbuch oder ein gemeinfreier Klassiker zum Thema. ‚Geheimtipp‘ ist ein hervorragendes, weniger bekanntes Buch – meist mit einem Fachpreis belegt.",
  "Recherche-Einschränkung: Die Websuche stand bei dieser Recherche nicht zur Verfügung. Die Belege stammen aus direkt abgerufenen Wikipedia-Artikeln und den dort geführten Preisträgerlisten (Stand Nov 2026). Angaben mit dem Zusatz ‚aus Wissen‘ wurden nicht einzeln mit einer Quelle belegt.",
  "Alle Preise ca. in Euro und überwiegend Schätzungen (siehe ‚preis_hinweis‘ und ‚neu_pruefen‘). Für neue Bücher gilt in Deutschland die Buchpreisbindung; gebraucht sind Bestseller oft für wenige Euro zu haben.",
  "Kauf-Links sind reine Suchlinks (Amazon.de, booklooker) ohne Affiliate.",
  "Gemeinfrei ist keiner der Grale – alle Autorinnen und Autoren sind nach 1955 gestorben oder leben noch. Kostenlos und gemeinfrei sind nur die Klassiker unter ‚Preis-Leistung‘: Goethes ‚Italienische Reise‘, Mark Twains ‚The Awful German Language‘ (englisch) und Schopenhauers ‚Aphorismen zur Lebensweisheit‘ (Scan von 1862). Finanztip und Verbraucherzentralen sind legal kostenlos, aber nicht gemeinfrei.",
  "Bilder: acht Autorenfotos von Wikimedia Commons, Lizenz jeweils über die Dateiseite geprüft (CC BY 2.0, CC BY 3.0, CC BY-SA 3.0 DE, CC BY-SA 4.0). Diese Lizenzen verlangen Namensnennung und Lizenzangabe direkt am Bild.",
  "‚worauf_die_leute_schwoeren‘ gibt verbreitete Lesermeinungen sinngemäß wieder; es sind keine wörtlichen Zitate.",
  "Lesezeit ist eine grobe Schätzung bei etwa 35–40 Seiten pro Stunde.",
  "Bücher zu Gesundheit, Psyche und Geld ersetzen keine ärztliche, therapeutische oder Finanzberatung. In seelischen Krisen hilft die TelefonSeelsorge kostenlos rund um die Uhr: 0800 111 0 111 oder 0800 111 0 222.",
  "Folgende Seiten waren bei der Recherche nicht direkt abrufbar: Wikimedia Commons, Projekt Gutenberg-DE, Zeno.org, Wikisource, Verlage, Buchhandel. Die Links stammen aus Wikipedia-Weblinks oder folgen dem üblichen Muster – beim Einbau einmal anklicken."
 ],
 "kategorien": teil1.K + teil2.K + teil3.K
}

with open(ZIEL, "w", encoding="utf-8") as f:
    json.dump(daten, f, ensure_ascii=False, indent=1)
    f.write("\n")
print("geschrieben:", os.path.abspath(ZIEL), os.path.getsize(ZIEL), "Bytes")
