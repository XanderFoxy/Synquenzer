# Teil 2 (Kategorien 8-13) + Zusammenbau -> gesundheit.json
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _ges_teil1 import K, amz, her, rsuche, pm, NP, quote_plus

# 8 ---------------------------------------------------------------- Blutdruck
K.append({
 "id": "blutdruckmessgeraet",
 "name": "Blutdruckmessgerät für zu Hause",
 "warum_wichtig": "Hoher Blutdruck tut lange nicht weh; regelmäßige Messung zu Hause ist genauer als der Einzelwert in der Praxis – wenn das Gerät validiert ist und richtig gemessen wird.",
 "gral": {
  "produkt": "Omron M500 Intelli IT",
  "hersteller": "Omron Healthcare (Japan)",
  "preis_ca_eur": 90,
  "preis_hinweis": NP,
  "warum": "Oberarmgerät eines der größten Blutdruck-Spezialisten, klinisch validiert (aus Wissen), mit Bluetooth-Übertragung in die Omron-App für Verlauf und Arzt-PDF. Erkennt unregelmäßigen Herzschlag und zeigt an, ob die Manschette richtig sitzt und ob man sich während der Messung bewegt hat.",
  "einzigartig": {
   "was_nur_er_kann": "Die vorgeformte „Intelli Wrap“-Manschette misst laut Omron rundum (360°) korrekt – das Ergebnis hängt weniger davon ab, wie genau man die Manschette auf die Arterie ausrichtet.",
   "gegenueber": "Beurer, Withings BPM Connect, Sanitas und die meisten anderen: Standard-Manschette mit Markierung, die exakt über der Arterie sitzen muss.",
   "beleg": "Omron-Produktbeschreibung (aus Wissen, in diesem Lauf nicht online geprüft)."
  },
  "links": [her("Omron", "https://www.omron-healthcare.de/"), amz("Omron M500 Intelli IT")]
 },
 "preis_leistung": {
  "produkt": "Omron M3 Comfort",
  "preis_ca_eur": 55,
  "preis_hinweis": NP,
  "warum": "Gleiche Messtechnik-Familie und ebenfalls die Intelli-Wrap-Manschette, nur ohne App-Anbindung. Wer die Werte in ein Heft oder eine Tabelle schreibt, bekommt die Messgenauigkeit des großen Modells für deutlich weniger Geld.",
  "links": [her("Omron", "https://www.omron-healthcare.de/"), amz("Omron M3 Comfort")]
 },
 "geheimtipp": {
  "produkt": "Microlife BP B3 AFIB",
  "preis_ca_eur": 60,
  "preis_hinweis": NP,
  "warum": "Für fast denselben Preis kann es etwas, was die meisten nicht können: Es achtet während der Blutdruckmessung auf Hinweise auf Vorhofflimmern – eine häufige, oft unbemerkte Herzrhythmusstörung, die das Schlaganfall-Risiko erhöht. Dazu ein Modus, der automatisch dreimal misst und den Mittelwert bildet, wie Leitlinien es empfehlen.",
  "einzigartig": {
   "was_nur_er_kann": "Microlifes AFIB-Erkennung: Die verwandte Technik (WatchBP Home A) wurde vom britischen NICE für das Erkennen von Vorhofflimmern bei Bluthochdruck-Messungen empfohlen; dazu MAM-Modus mit drei automatischen Messungen.",
   "gegenueber": "Omron M3/M500 (melden nur „unregelmäßiger Herzschlag“), Beurer, Sanitas, Withings BPM Connect.",
   "beleg": "NICE Medical Technologies Guidance MTG13; Microlife-Herstellerangaben (aus Wissen). Ein Hinweis ist keine Diagnose – nur ein Anlass für ein EKG beim Arzt."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß aus Gesundheits-Foren und Praxis-Empfehlungen: „Oberarm statt Handgelenk, validiertes Gerät, zweimal täglich messen – und die Werte dem Arzt mitbringen.“",
  "links": [her("Microlife", "https://www.microlife.com/"), amz("Microlife BP B3 AFIB")]
 },
 "alternativen": [
  {"produkt": "Withings BPM Core", "wofuer": "Blutdruck + EKG + digitales Stethoskop, teuer", "preis_ca_eur": 250},
  {"produkt": "Boso medicus X", "wofuer": "deutscher Hersteller, sehr einfache Bedienung", "preis_ca_eur": 50},
  {"produkt": "Omron M7 Intelli IT", "wofuer": "zwei Nutzer, mehr Speicher, App", "preis_ca_eur": 110}
 ],
 "worauf_achten": [
  "Oberarm-Gerät (Handgelenk nur, wenn Oberarm nicht geht)",
  "klinisch validiert – Prüfsiegel der Deutschen Hochdruckliga oder Eintrag in Validierungslisten (z. B. STRIDE BP, validatebp.org)",
  "Manschettengröße zum Armumfang (bei kräftigem Arm XL-Manschette kaufen)",
  "Speicher/App für den Verlauf",
  "gleiche Uhrzeit, fünf Minuten Ruhe, Arm auf Herzhöhe, nicht sprechen"
 ],
 "vermeiden": [
  "Smartwatch- oder Ring-Blutdruck ohne Manschette als Ersatz",
  "nicht validierte No-Name-Geräte aus Marktplätzen",
  "Einzelwerte überbewerten – zählt der Mittelwert über Tage",
  "Medikamente selbst nach Gerätewerten ändern"
 ],
 "quellen": [
  {"titel": "NICE MTG13 – WatchBP Home A zur Erkennung von Vorhofflimmern", "url": "https://www.nice.org.uk/guidance/mtg13", "art": "test"},
  {"titel": "Deutsche Hochdruckliga – Prüfsiegel für Blutdruckmessgeräte", "url": "https://www.hochdruckliga.de/", "art": "test"},
  {"titel": "Stiftung Warentest – Blutdruckmessgeräte (Suche)", "url": "https://www.test.de/suche/?q=" + quote_plus("Blutdruckmessgeräte"), "art": "test"},
  {"titel": "Omron – Herstellerseite", "url": "https://www.omron-healthcare.de/", "art": "hersteller"}
 ],
 "sicherheit": "aus_wissen",
 "neu_pruefen": "2027-03 (neuer Warentest-Vergleich prüfen)"
})

# 9 ---------------------------------------------------------------- Sonnencreme
K.append({
 "id": "sonnencreme",
 "name": "Sonnencreme (Gesicht und Körper)",
 "warum_wichtig": "Täglicher UV-Schutz ist das am besten belegte Mittel gegen Sonnenbrand, Hautkrebs-Risiko und vorzeitige Hautalterung – entscheidend ist, dass man genug davon nimmt.",
 "gral": {
  "produkt": "La Roche-Posay Anthelios UVMune 400 Invisible Fluid LSF 50+",
  "hersteller": "La Roche-Posay (L'Oréal, Frankreich)",
  "preis_ca_eur": 22,
  "preis_hinweis": "50 ml, also ca. 44 € pro 100 ml (" + NP + ")",
  "warum": "In r/SkincareAddiction und r/EuroSkincare eine der meistempfohlenen Gesichts-Sonnencremes: sehr flüssig, zieht ein, kaum Weißeln, gut unter Make-up. Sehr hoher UVA-Schutz, für empfindliche Haut gedacht.",
  "einzigartig": {
   "was_nur_er_kann": "Enthält den Filter Mexoryl 400, der laut Hersteller auch das „ultra-lange“ UVA bis etwa 400 nm abdeckt – den Bereich, in dem viele andere Filter schwächer werden.",
   "gegenueber": "Eucerin, Nivea, Bioré, Beauty of Joseon, Discounter-Cremes: ohne Mexoryl 400 (der Filter ist bislang L'Oréal-Marken vorbehalten).",
   "beleg": "Herstellerangaben (aus Wissen, in diesem Lauf nicht online geprüft)."
  },
  "links": [her("La Roche-Posay", "https://www.laroche-posay.de/"), amz("La Roche-Posay Anthelios UVMune 400 Fluid")]
 },
 "preis_leistung": {
  "produkt": "Drogerie-/Discounter-Sonnenmilch LSF 30–50 (z. B. dm Sundance, Rossmann Sun Ozon)",
  "preis_ca_eur": 4,
  "preis_hinweis": "ca. 1,50–3 € pro 100 ml (" + NP + ")",
  "warum": "Bei den jährlichen Sonnenschutz-Tests von Stiftung Warentest und Öko-Test schneiden günstige Eigenmarken seit Jahren oft gut ab, während manche teure Natur-Cremes den versprochenen LSF verfehlen (aus Wissen – aktuellen Test prüfen). Für den Körper, wo man viel braucht, ist das der vernünftigste Kauf.",
  "links": [amz("Sundance Sonnenmilch LSF 50"), {"shop": "Stiftung Warentest (Suche)", "url": "https://www.test.de/suche/?q=" + quote_plus("Sonnenschutzmittel")}]
 },
 "geheimtipp": {
  "produkt": "Beauty of Joseon Relief Sun: Rice + Probiotics LSF 50+ (EU-Version)",
  "preis_ca_eur": 16,
  "preis_hinweis": "50 ml (" + NP + ")",
  "warum": "Die Reddit-Antwort auf „ich hasse Sonnencreme“: fühlt sich an wie eine leichte Feuchtigkeitscreme, kein Weißeln, kein Brennen in den Augen. Wer sie gern benutzt, trägt jeden Tag genug auf – und das bringt mehr als der theoretisch stärkste Filter, der in der Schublade liegt.",
  "einzigartig": {
   "was_nur_er_kann": "Sonnenschutz und Tagespflege in einem, mit Reisextrakt und sehr feuchtigkeitsspendender Textur – ersetzt für viele die Tagescreme.",
   "gegenueber": "Klassische Sonnenfluids (La Roche-Posay, Eucerin): eher mattierend, brauchen bei trockener Haut eine Creme darunter.",
   "beleg": "Community-Konsens r/SkincareAddiction, r/AsianBeauty (aus Wissen). Achtung: Bei koreanischen Sonnencremes gab es in den letzten Jahren einzelne unabhängige Tests mit zu niedrigem LSF – nur die offizielle EU-Version aus seriösem Handel kaufen."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: „Die beste Sonnencreme ist die, die du jeden Tag benutzt – und zwar genug: etwa ein Viertel Teelöffel fürs Gesicht (Zwei-Finger-Regel).“",
  "links": [her("Beauty of Joseon", "https://beautyofjoseon.com/"), amz("Beauty of Joseon Relief Sun Rice Probiotics")]
 },
 "alternativen": [
  {"produkt": "Eucerin Sun Oil Control LSF 50+", "wofuer": "fettige Haut, mattes Finish", "preis_ca_eur": 18},
  {"produkt": "ISDIN Fusion Water LSF 50", "wofuer": "sehr leicht, Brillen- und Sportträger", "preis_ca_eur": 25},
  {"produkt": "Mineralische Sonnencreme (Zinkoxid)", "wofuer": "sehr empfindliche Haut, Kinder – weißelt eher", "preis_ca_eur": 15}
 ],
 "worauf_achten": [
  "LSF 30–50 und UVA-Logo im Kreis (EU-Standard für UVA-Schutz)",
  "Menge: ca. 2 mg pro cm² – fürs Gesicht etwa ein Viertel Teelöffel, Körper ca. 30–40 ml",
  "nach dem Baden, Schwitzen, Abtrocknen nachcremen",
  "Textur, die man gern täglich benutzt",
  "Haltbarkeit nach Öffnen (Tiegel-Symbol) – Vorjahres-Reste prüfen"
 ],
 "vermeiden": [
  "DIY-Sonnenschutz (Kokosöl, Himbeeröl) – kein verlässlicher LSF",
  "Make-up oder Puder mit LSF als einzigen Schutz (viel zu wenig Menge)",
  "Graumarkt-Importe aus Asien ohne EU-Kennzeichnung",
  "zu wenig auftragen – halbe Menge heißt deutlich weniger Schutz"
 ],
 "quellen": [
  {"titel": "Stiftung Warentest – Sonnenschutzmittel (Suche)", "url": "https://www.test.de/suche/?q=" + quote_plus("Sonnenschutzmittel"), "art": "test"},
  {"titel": "r/SkincareAddiction – Wiki", "url": "https://www.reddit.com/r/SkincareAddiction/wiki/index", "art": "reddit"},
  {"titel": "r/EuroSkincare – Suche „UVMune 400“", "url": rsuche("EuroSkincare", "UVMune 400"), "art": "reddit"},
  {"titel": "La Roche-Posay – Herstellerseite", "url": "https://www.laroche-posay.de/", "art": "hersteller"}
 ],
 "sicherheit": "aus_wissen",
 "neu_pruefen": "2027-06 (neuer Warentest/Öko-Test vor dem Sommer)"
})

# 10 --------------------------------------------------------------- Hautpflege-Basis
K.append({
 "id": "hautpflege-basis",
 "name": "Hautpflege-Basics: Feuchtigkeitscreme (Reinigen – Cremen – Sonnenschutz)",
 "warum_wichtig": "Der r/SkincareAddiction-Konsens lautet: Erst eine milde Reinigung, eine gute Feuchtigkeitscreme und täglich Sonnenschutz – alles andere ist Kür und bringt ohne diese Basis wenig.",
 "gral": {
  "produkt": "CeraVe Feuchtigkeitscreme (Topf)",
  "hersteller": "CeraVe (L'Oréal, USA/Frankreich)",
  "preis_ca_eur": 18,
  "preis_hinweis": "454-g-Topf, für Gesicht und Körper (" + NP + ")",
  "warum": "Parfümfrei, mit drei hauteigenen Ceramiden, Hyaluronsäure und Glycerin – unterstützt die Hautbarriere, ohne zu reizen. Von Hautärzten entwickelt, in vielen Hautarzt-Empfehlungen und in Reddit-Routinen die Standard-Antwort auf „welche Creme für den Anfang?“. Der große Topf reicht monatelang.",
  "einzigartig": {
   "was_nur_er_kann": "Die „MVE“-Technik (mehrschichtige Emulsion) gibt die Inhaltsstoffe laut Hersteller über viele Stunden nach und nach ab.",
   "gegenueber": "Nivea Creme, Eucerin, Balea und die meisten Drogerie-Cremes: klassische Emulsionen ohne Verzögerungs-Freisetzung, oft mit Parfüm.",
   "beleg": "Herstellerangaben (aus Wissen, nicht online geprüft)."
  },
  "links": [her("CeraVe", "https://www.cerave.de/"), amz("CeraVe Feuchtigkeitscreme 454 g")]
 },
 "preis_leistung": {
  "produkt": "Vaseline (reine Vaseline) als letzter Schritt am Abend („Slugging“)",
  "preis_ca_eur": 4,
  "preis_hinweis": NP,
  "warum": "Reine Vaseline ist der stärkste bekannte Verdunstungsschutz für die Haut: Eine dünne Schicht über der Creme hält Feuchtigkeit über Nacht. Für trockene, gereizte Haut, rissige Hände und Lippen – günstiger geht es nicht. Bei sehr unreiner Haut eher nur punktuell verwenden.",
  "links": [amz("Vaseline Original reine Hautcreme")]
 },
 "geheimtipp": {
  "produkt": "La Roche-Posay Cicaplast Baume B5+",
  "preis_ca_eur": 12,
  "preis_hinweis": "40 ml (" + NP + ")",
  "warum": "Eine kleine Tube, die in Hautpflege-Foren als „Feuerwehr“ gilt: bei gereizter Haut nach Retinoid, Rasur, Kälte, Maske oder Peeling. Reichhaltiger Barriere-Balsam mit 5 % Panthenol, für Gesicht, Körper und Lippen – ersetzt eine ganze Reihe von Spezialprodukten.",
  "einzigartig": {
   "was_nur_er_kann": "Kombination aus Panthenol, Madecassosid (Asiatisches Wassernabelkraut) und Kupfer-Zink-Mangan in einem parfümfreien Balsam, der auch an Lippen und um die Augen verwendet werden kann.",
   "gegenueber": "Bepanthen Wund- und Heilsalbe (für Wunden gedacht, fettiger), Avène Cicalfate+ (ähnlich, andere Wirkstoffe), normale Feuchtigkeitscremes.",
   "beleg": "Herstellerangaben, Community-Konsens (aus Wissen)."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß aus r/SkincareAddiction: „Milder Reiniger, CeraVe, Sonnencreme – drei Wochen so lassen, bevor du irgendetwas Neues dazunimmst. Und immer nur ein neues Produkt auf einmal.“",
  "links": [her("La Roche-Posay", "https://www.laroche-posay.de/"), amz("La Roche-Posay Cicaplast Baume B5+")]
 },
 "alternativen": [
  {"produkt": "CeraVe Feuchtigkeitsspendender Reiniger", "wofuer": "milde Reinigung für normale bis trockene Haut", "preis_ca_eur": 12},
  {"produkt": "La Roche-Posay Toleriane Sanfte Reinigungsmilch", "wofuer": "sehr empfindliche Haut", "preis_ca_eur": 15},
  {"produkt": "Eucerin UreaRepair Plus 5 %", "wofuer": "sehr trockene Körperhaut", "preis_ca_eur": 15},
  {"produkt": "Neutrogena Hydro Boost Gel", "wofuer": "fettige Haut, leichtes Gel", "preis_ca_eur": 12}
 ],
 "worauf_achten": [
  "parfümfrei bei empfindlicher Haut",
  "Hauttyp: Gel für fettige Haut, Creme/Balsam für trockene",
  "nur ein neues Produkt auf einmal, mehrere Wochen testen",
  "Reiniger ohne „Spannen“ danach (keine starken Tenside)"
 ],
 "vermeiden": [
  "zehn Produkte auf einmal anfangen (Reaktion nicht zuzuordnen)",
  "Peelings mit groben Körnern und tägliches Abrubbeln",
  "Hausmittel wie Zitronensaft, Zahnpasta auf Pickeln, Backpulver",
  "Influencer-Trends ohne Belege"
 ],
 "quellen": [
  {"titel": "r/SkincareAddiction – Wiki (Basis-Routine)", "url": "https://www.reddit.com/r/SkincareAddiction/wiki/index", "art": "reddit"},
  {"titel": "r/SkincareAddiction – Suche „CeraVe moisturizing cream“", "url": rsuche("SkincareAddiction", "CeraVe moisturizing cream"), "art": "reddit"},
  {"titel": "CeraVe – Herstellerseite", "url": "https://www.cerave.de/", "art": "hersteller"}
 ],
 "sicherheit": "aus_wissen",
 "neu_pruefen": "2027-11"
})

# 11 --------------------------------------------------------------- Retinoid
K.append({
 "id": "retinoid",
 "name": "Retinoid (Vitamin A für die Haut)",
 "warum_wichtig": "Neben Sonnenschutz der einzige Pflege-Wirkstoff mit langjährig belegter Wirkung gegen lichtbedingte Hautalterung und Unreinheiten – richtig dosiert und langsam eingeschlichen.",
 "gral": {
  "produkt": "Medik8 Crystal Retinal (Stufen 1 bis 20)",
  "hersteller": "Medik8 (Großbritannien)",
  "preis_ca_eur": 50,
  "preis_hinweis": "30 ml, je nach Stärke (" + NP + ")",
  "warum": "Retinal (Retinaldehyd) ist eine Stufe näher an der Wirkform als Retinol und wirkt deshalb bei niedrigerer Dosis. Medik8 verkauft es in einer Treppe von Stärken – man fängt ganz unten an und steigt nach Verträglichkeit auf. Luftdichter Spender schützt den empfindlichen Wirkstoff.",
  "einzigartig": {
   "was_nur_er_kann": "Fünf aufeinander abgestimmte Retinal-Stärken (1, 3, 6, 10, 20) in derselben Grundformel – Steigern ohne Produktwechsel.",
   "gegenueber": "Geek & Gorgeous A-Game (zwei Stärken), The Ordinary Retinal (eine Stärke), Drogerie-Retinol (meist eine).",
   "beleg": "Herstellerangaben (aus Wissen)."
  },
  "links": [her("Medik8", "https://www.medik8.com/"), amz("Medik8 Crystal Retinal")]
 },
 "preis_leistung": {
  "produkt": "Geek & Gorgeous A-Game 5 (Retinal 0,05 %)",
  "preis_ca_eur": 20,
  "preis_hinweis": "30 ml (" + NP + ")",
  "warum": "In r/EuroSkincare der Dauerbrenner für „Retinal zum kleinen Preis“: schlichte, parfümfreie Formel, gut verträglich für den Einstieg, später A-Game 10 als nächste Stufe.",
  "links": [her("Geek & Gorgeous", "https://geekandgorgeous.com/"), amz("Geek Gorgeous A-Game 5")]
 },
 "geheimtipp": {
  "produkt": "Tretinoin vom Hautarzt (verschreibungspflichtig)",
  "preis_ca_eur": 25,
  "preis_hinweis": "Rezeptur bzw. Fertigarzneimittel, bei Hautalterung meist Privatrezept (" + NP + ")",
  "warum": "Das Retinoid mit der mit Abstand besten Studienlage gegen lichtbedingte Hautalterung – die Wirkform selbst, nicht eine Vorstufe. Mit Rezept oft nicht teurer als Premium-Kosmetik. Nur mit ärztlicher Begleitung, weil es anfangs stark reizen kann.",
  "einzigartig": {
   "was_nur_er_kann": "Bindet direkt an die Retinsäure-Rezeptoren der Haut – keine Umwandlung nötig, deshalb die stärkste Wirkung pro Dosis.",
   "gegenueber": "Retinal und Retinol aus der Kosmetik (müssen in der Haut erst umgewandelt werden, schwächer belegt).",
   "beleg": "Klinische Studien seit den 1980ern (z. B. Weiss u. a., JAMA 1988) (aus Wissen). Nicht in Schwangerschaft/Stillzeit."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß aus r/SkincareAddiction und r/30PlusSkinCare: „Tretinoin ist der heilige Gral – aber langsam anfangen: zwei Abende pro Woche, erbsengroße Menge, morgens Sonnencreme.“",
  "links": [{"shop": "Info (PubMed: Tretinoin Photoaging)", "url": pm("tretinoin photoaging randomized trial Weiss 1988")}]
 },
 "alternativen": [
  {"produkt": "The Ordinary Retinal 0,2 % Emulsion", "wofuer": "höhere Retinal-Konzentration, günstig – nicht für Einsteiger", "preis_ca_eur": 18},
  {"produkt": "La Roche-Posay Retinol B3 Serum", "wofuer": "Retinol mit beruhigendem Niacinamid", "preis_ca_eur": 40},
  {"produkt": "Adapalen (verschreibungspflichtig)", "wofuer": "vor allem Unreinheiten/Akne", "preis_ca_eur": 20}
 ],
 "worauf_achten": [
  "langsam einschleichen (zwei- bis dreimal pro Woche, dann steigern)",
  "erbsengroße Menge fürs ganze Gesicht, auf trockene Haut",
  "morgens konsequent Sonnenschutz",
  "lichtgeschützte, luftdichte Verpackung",
  "EU-Grenzwerte: Retinol in Gesichtspflege seit Ende 2025 begrenzt (0,3 % Retinol-Äquivalent)"
 ],
 "vermeiden": [
  "in Schwangerschaft und Stillzeit ohne ärztliche Rücksprache",
  "mit Peelings (AHA/BHA) am selben Abend kombinieren, solange die Haut sich gewöhnt",
  "jeden Abend starten – führt oft zu Schälen und Abbruch",
  "Retinol-Importe über dem EU-Grenzwert"
 ],
 "quellen": [
  {"titel": "EU-Verordnung 2024/996 (Grenzwerte für Vitamin A in Kosmetik)", "url": "https://eur-lex.europa.eu/eli/reg/2024/996/oj", "art": "presse"},
  {"titel": "r/EuroSkincare – Suche „retinal A-Game“", "url": rsuche("EuroSkincare", "retinal A-Game"), "art": "reddit"},
  {"titel": "r/SkincareAddiction – Suche „tretinoin“", "url": rsuche("SkincareAddiction", "tretinoin beginner"), "art": "reddit"},
  {"titel": "Medik8 – Herstellerseite", "url": "https://www.medik8.com/", "art": "hersteller"}
 ],
 "sicherheit": "aus_wissen",
 "neu_pruefen": "2027-05 (EU-Übergangsfrist Retinol endet 2027)"
})

# 12 --------------------------------------------------------------- Blaulicht
K.append({
 "id": "blaulicht-abends",
 "name": "Blaulicht-Brille und Bildschirm am Abend (Evidenz ehrlich)",
 "warum_wichtig": "Klare „Blaulichtfilter-Brillen“ helfen laut Cochrane-Übersicht 2023 wahrscheinlich nicht gegen müde Augen; für den Schlaf zählt vor allem, wie hell und warm das Licht am Abend insgesamt ist.",
 "gral": {
  "produkt": "Uvex Skyper mit orangefarbener Scheibe (SCT-Orange)",
  "hersteller": "uvex (Deutschland)",
  "preis_ca_eur": 12,
  "preis_hinweis": NP,
  "warum": "Eine Arbeitsschutzbrille, keine Wellness-Brille – aber die orange Scheibe filtert den blauen Anteil fast komplett, nicht nur zehn bis zwanzig Prozent wie klare „Blaulicht-Gläser“. In Schlaf- und Biohacking-Foren seit Jahren die Standard-Empfehlung für die letzten zwei Stunden vor dem Schlafen. Ehrlich: Die Studien dazu sind klein und gemischt, ein paar zeigen besseren Schlaf bei Schlafproblemen.",
  "einzigartig": {
   "was_nur_er_kann": "Starker Orange-Filter für einen Bruchteil des Preises von „Schlafbrillen“-Marken, robust, über Korrekturbrillen tragbar.",
   "gegenueber": "Klare Blaulicht-Brillen vom Optiker (filtern wenig), Lifestyle-Marken mit roten/orangen Gläsern für 80–150 €.",
   "beleg": "Cochrane Review 2023 (Singh u. a.); kleine Studien zu Bernstein-Gläsern (Burkhart & Phelps 2009, Shechter u. a. 2018) (aus Wissen)."
  },
  "links": [her("uvex safety", "https://www.uvex-safety.com/"), amz("uvex skyper orange")]
 },
 "preis_leistung": {
  "produkt": "Abendmodus am Gerät (Night Shift, Android-Nachtlicht, f.lux) + Helligkeit runter",
  "preis_ca_eur": 0,
  "preis_hinweis": "kostenlos",
  "warum": "Kostet nichts und macht den Bildschirm wärmer. Ehrlich: Eine Studie fand mit Night Shift allein keinen messbaren Schlaf-Vorteil – Helligkeit herunterdrehen und das Handy früher weglegen wirkt vermutlich mehr als die Farbe.",
  "links": [her("f.lux", "https://justgetflux.com/")]
 },
 "geheimtipp": {
  "produkt": "Warmweiß dimmbare LED-Lampen für den Abend (z. B. Philips WarmGlow)",
  "preis_ca_eur": 8,
  "preis_hinweis": "pro Lampe (" + NP + ")",
  "warum": "Die Zimmerbeleuchtung trifft die Augen den ganzen Abend, der Bildschirm nur einen kleinen Teil davon. Diese LEDs werden beim Dimmen wie eine Glühbirne wärmer (bis etwa 2.200 K) – ohne App und ohne Smart Home, mit jedem normalen Dimmer. Gedimmtes, warmes Licht ab zwei Stunden vor dem Schlafen ist der Hebel, den kaum jemand nutzt.",
  "einzigartig": {
   "was_nur_er_kann": "Glühbirnen-Verhalten beim Dimmen (heller = neutraler, dunkler = wärmer) mit einfachem Wandschalter-Dimmer.",
   "gegenueber": "Normale LED-Lampen (bleiben beim Dimmen gleich kühl), Smart-Lampen (App, Bridge, teurer).",
   "beleg": "Herstellerangaben; Studie zur Melatonin-Unterdrückung durch Raumlicht (Gooley u. a. 2011) (aus Wissen)."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß aus r/sleep: „Abends Licht dimmen, orange Brille, Handy weg – und morgens raus ins Helle. Die klaren Blaulicht-Brillen kannst du dir sparen.“",
  "links": [her("Philips Beleuchtung", "https://www.lighting.philips.de/"), amz("Philips WarmGlow LED dimmbar")]
 },
 "alternativen": [
  {"produkt": "20-20-20-Regel", "wofuer": "müde Augen: alle 20 Minuten 20 Sekunden in die Ferne schauen", "preis_ca_eur": 0},
  {"produkt": "Philips Hue White Ambiance", "wofuer": "automatische Abendszenen, Lichtwecker", "preis_ca_eur": 25},
  {"produkt": "E-Reader mit Warmlicht", "wofuer": "Lesen im Bett statt Handy", "preis_ca_eur": 130}
 ],
 "worauf_achten": [
  "für den Schlaf: orange/bernsteinfarben, nicht klar",
  "nur abends tragen (tagsüber ist Blaulicht erwünscht – macht wach)",
  "Gesamt-Licht im Raum reduzieren, nicht nur den Bildschirm",
  "bei müden Augen eher Pausen, Abstand, Brillenwerte prüfen lassen"
 ],
 "vermeiden": [
  "teure klare Blaulicht-Gläser mit Augenschutz-Versprechen (Cochrane: kein belegter Nutzen)",
  "orange Brille beim Autofahren (verfälscht Farben, Ampeln)",
  "Behauptungen, Bildschirm-Blaulicht schade der Netzhaut"
 ],
 "quellen": [
  {"titel": "Cochrane Review 2023: Blaulicht-Filterbrillen gegen digitale Augenbelastung", "url": "https://doi.org/10.1002/14651858.CD013244.pub2", "art": "test"},
  {"titel": "Gooley u. a. 2011: Raumlicht vor dem Schlafen unterdrückt Melatonin (PubMed-Suche)", "url": pm("Gooley 2011 room light before bedtime suppresses melatonin"), "art": "test"},
  {"titel": "Duraccio u. a. 2021: Night Shift und Schlaf (PubMed-Suche)", "url": pm("Duraccio night shift mode sleep outcomes"), "art": "test"},
  {"titel": "r/sleep – Suche „uvex skyper“", "url": rsuche("sleep", "uvex skyper"), "art": "reddit"}
 ],
 "sicherheit": "aus_wissen",
 "neu_pruefen": "2027-11"
})

# 13 --------------------------------------------------------------- Wasserfilter
K.append({
 "id": "wasserfilter",
 "name": "Wasserfilter – Mythen und was wirklich zählt",
 "warum_wichtig": "Leitungswasser ist in Deutschland eines der am strengsten kontrollierten Lebensmittel; ein Filter macht es in den meisten Fällen nicht gesünder, falsch benutzt sogar keimreicher.",
 "gral": {
  "produkt": "Leitungswasser ohne Filter (kurz ablaufen lassen)",
  "hersteller": "örtlicher Wasserversorger (Trinkwasserverordnung)",
  "preis_ca_eur": 0,
  "preis_hinweis": "ca. 0,2–0,5 Cent pro Liter (" + NP + ")",
  "warum": "Laut Umweltbundesamt kann Leitungswasser in Deutschland bedenkenlos getrunken werden; Kalk (Calcium, Magnesium) ist kein Gesundheitsrisiko. Wer Wasser lange in der Leitung stehen hatte (Urlaub, morgens), lässt es ablaufen, bis es kühl kommt. Kein Plastik, kein Schleppen, kein Filterwechsel.",
  "einzigartig": {
   "was_nur_er_kann": "Wird nach Trinkwasserverordnung regelmäßig auf Keime, Nitrat, Schwermetalle und mehr geprüft – die Werte veröffentlicht der Versorger kostenlos.",
   "gegenueber": "Tischfilter (nur so gut wie der letzte Kartuschenwechsel), Flaschenwasser (weniger streng kontrolliert, teuer).",
   "beleg": "Umweltbundesamt, Trinkwasserverordnung (aus Wissen)."
  },
  "links": [{"shop": "Info (Umweltbundesamt Trinkwasser)", "url": "https://www.umweltbundesamt.de/themen/wasser/trinkwasser"}]
 },
 "preis_leistung": {
  "produkt": "Brita Kanne (z. B. Marella) mit Maxtra-Pro-Kartusche – nur bei Kalk/Geschmack",
  "preis_ca_eur": 25,
  "preis_hinweis": "Kanne mit Kartusche; Kartusche danach ca. 5 € pro Monat (" + NP + ")",
  "warum": "Sinnvoll, wenn sehr hartes Wasser Tee, Kaffee oder Wasserkocher stört – dafür funktioniert es gut. Kein Gesundheits-Upgrade. Kartusche spätestens alle vier Wochen wechseln, Kanne im Kühlschrank lagern und gefiltertes Wasser bald trinken, sonst können sich Keime vermehren.",
  "links": [her("Brita", "https://www.brita.de/"), amz("Brita Marella Maxtra Pro")]
 },
 "geheimtipp": {
  "produkt": "Trinkwasser-Analyse: kostenlos beim Versorger nachlesen, im Altbau Blei testen lassen",
  "preis_ca_eur": 40,
  "preis_hinweis": "Werte des Versorgers kostenlos; Labortest auf Blei/Kupfer ca. 30–80 € (" + NP + ")",
  "warum": "Statt auf Verdacht zu filtern, weiß man es: Die Härte und alle Prüfwerte stehen auf der Website des Wasserversorgers. Das echte Risiko sitzt im eigenen Haus – alte Bleileitungen in Altbauten. Seit Januar 2026 müssen Bleileitungen nach der neuen Trinkwasserverordnung entfernt oder stillgelegt sein; wer unsicher ist, lässt eine Probe im Labor prüfen.",
  "einzigartig": {
   "was_nur_er_kann": "Liefert Gewissheit über das eigene Wasser am eigenen Hahn – kein Filter kann sagen, was er gerade herausholt.",
   "gegenueber": "Alle Tisch-, Osmose- und Aktivkohlefilter (filtern blind, ohne Messung).",
   "beleg": "Trinkwasserverordnung 2023 (Frist für Bleileitungen 12.01.2026), Umweltbundesamt (aus Wissen)."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß aus deutschen Foren: „Leitungswasser trinken, Geld sparen – und nur im Altbau einmal auf Blei testen.“",
  "links": [{"shop": "Info (Umweltbundesamt: Blei im Trinkwasser)", "url": "https://www.umweltbundesamt.de/themen/wasser/trinkwasser"}, amz("Trinkwasser Labortest Blei")]
 },
 "alternativen": [
  {"produkt": "Wassersprudler (z. B. SodaStream)", "wofuer": "Sprudel ohne Flaschenschleppen", "preis_ca_eur": 80},
  {"produkt": "Untertisch-Aktivkohlefilter", "wofuer": "nur bei Geschmacksproblemen (Chlor), mit Wartung", "preis_ca_eur": 150},
  {"produkt": "Edelstahl-Trinkflasche", "wofuer": "Leitungswasser unterwegs", "preis_ca_eur": 25}
 ],
 "worauf_achten": [
  "erst Versorger-Analyse lesen, dann entscheiden",
  "Altbau vor 1973: auf Bleileitungen achten (Vermieter fragen)",
  "Filter nur mit konsequentem Kartuschenwechsel",
  "gefiltertes Wasser kühl lagern und rasch verbrauchen"
 ],
 "vermeiden": [
  "Osmose-Anlagen „für die Gesundheit“ (entfernen auch Mineralien, viel Abwasser, Keimrisiko bei schlechter Wartung)",
  "„basisches“, „belebtes“ oder „energetisiertes“ Wasser – keine Belege",
  "Kartuschen monatelang nicht wechseln",
  "Filter-Werbung mit Angst vor Kalk, Mikroplastik oder Hormonen ohne Messwerte"
 ],
 "quellen": [
  {"titel": "Umweltbundesamt – Trinkwasser", "url": "https://www.umweltbundesamt.de/themen/wasser/trinkwasser", "art": "presse"},
  {"titel": "Stiftung Warentest – Tischwasserfilter (Suche)", "url": "https://www.test.de/suche/?q=" + quote_plus("Tischwasserfilter"), "art": "test"},
  {"titel": "Verbraucherzentrale – Trinkwasser", "url": "https://www.verbraucherzentrale.de/", "art": "presse"},
  {"titel": "r/de – Suche „Brita Filter sinnvoll“", "url": rsuche("de", "Brita Filter sinnvoll"), "art": "reddit"}
 ],
 "sicherheit": "aus_wissen",
 "neu_pruefen": "2027-11"
})

D = {
 "bereich": "Gesundheit und Wohlbefinden",
 "stand": "Nov 2026",
 "hinweise": [
  "Keine Heilversprechen: Das hier sind Hilfsmittel für Alltag und Wohlbefinden. Bei Beschwerden, Vorerkrankungen, Schwangerschaft oder Medikamenten zuerst mit Arzt oder Ärztin sprechen.",
  "Alle Preise sind ca.-Werte, Stand Nov 2026, und schwanken je nach Händler und Aktion.",
  "Links ohne Affiliate: Herstellerseite und Amazon.de-Suche; Studien als DOI- oder PubMed-Suchlink, Reddit als Suchlink.",
  "Ehrlicher Stand: In diesem Lauf war das Websuche-Kontingent bereits aufgebraucht, und Testseiten (z. B. test.de, validatebp.org) waren aus der Arbeitsumgebung nicht erreichbar. Alle Angaben stammen deshalb aus Vorwissen (Stand bis Mitte 2026) und sind als „aus_wissen“ markiert – vor einer Veröffentlichung Preise, Modellnamen und Testergebnisse nachprüfen.",
  "Bilder bewusst weggelassen: keine frei lizenzierten Produktfotos mit gesicherter Lizenz geprüft.",
  "Überschneidungen vermieden: Matratze, Kopfkissen und elektrische Zahnbürste stehen im Bereich Alltag & Werkzeug, Schlaf-Tracker (Oura) im Bereich Ernährung & Fitness."
 ],
 "kategorien": K
}

out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "gesundheit.json")
with open(out, "w", encoding="utf-8") as f:
    json.dump(D, f, ensure_ascii=False, indent=1)
print(out, len(K))
