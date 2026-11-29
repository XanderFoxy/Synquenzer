# Zusatzfelder passend zu umdenker-technik.json: erhaeltlich, ergebnis, erbe_kauf, sicherheit_hinweis
def EK(produkt, preis, empfehlung):
    return {"produkt": produkt, "preis_ca_eur": preis, "empfehlung": empfehlung}

EXTRA = {
 "fm-synthesizer": (True, "teilerfolg", EK("Kodamo EssenceFM MKII", 1300, "Für alle, die FM wirklich sehen und gestalten wollen. Günstiger mit Tastatur: Korg opsix mk II (Preis vor Kauf prüfen)."), "‚Erster bedienbarer FM-Synth‘ ist umstritten: Korg opsix (2021) und Elektron Digitone (2018) verfolgten zeitgleich dasselbe Ziel; kein unabhängiger Großtest (z. B. Sound On Sound) zum EssenceFM gefunden."),
 "sequencer-parameter-locks": (True, "erfolg", EK("Elektron Digitakt II", 1000, "Reinste Form der Parameter-Locks: Sampler mit 16 Stereo-Spuren."), None),
 "daw-session-ansicht": (True, "erfolg", EK("Ableton Live 12 Standard", 279, "Jetzt kaufen – das Upgrade auf Live 13 (Anfang 2027) ist inklusive."), None),
 "tragbare-workstation": (True, "erfolg", EK("Teenage Engineering OP-1 Field", 1890, "Wenn Charakter und Spaß wichtiger sind als Preis-Leistung; gebraucht deutlich günstiger."), None),
 "groovebox-ohne-bildschirm": (False, "teilerfolg", EK("Teenage Engineering OP-XY", 2080, "Neukauf: OP-XY; gebrauchter OP-Z als günstiger Einstieg ins Prinzip."), "OP-Z bei großen Händlern eingestellt; OP-XY-Preis schwankt (Aktionen bis −30 % im Sommer 2026)."),
 "ausdrucks-keyboards-mpe": (True, "teilerfolg", EK("Expressive E Osmose", 1799, "MPE mit echten Tasten. Wer lieber auf einer weichen Fläche gleitet: ROLI Seaboard RISE 2."), "Firma ROLI scheiterte 2021 (Neustart als Luminary), der MPE-Standard setzte sich durch."),
 "tonhoehenkorrektur": (True, "erfolg", EK("Antares Auto-Tune Pro 11", None, "Für Echtzeit und den typischen Effekt; Rabattaktionen (oft −50 %) abwarten."), "Euro-Preis nicht belegt, nur Dollar-Listenpreise."),
 "polyphone-audiobearbeitung": (True, "erfolg", EK("Celemony Melodyne 5 assistant", 241, "Für Gesang und einstimmige Instrumente; für Akkorde (DNA) die Version editor."), "‚Erstmals in der Aufnahmegeschichte‘ ist eine Herstelleraussage."),
 "drumcomputer-808": (False, "teilerfolg", EK("Roland TR-8S", None, "Vielseitig (808, 909 u. a. plus eigene Samples). Nur echter Analog-808-Klang zum kleinen Preis: Behringer RD-8 MKII (ca. 200–320 €)."), "Als Produkt ein Flop, kulturell ein Welterfolg; Produktionsende 1982 oder 1983 je nach Quelle; TR-8S-Euro-Preis nicht belegt (ca. 700 $)."),
 "sampler-pads": (False, "erfolg", EK("Akai MPC Live III", 1649, "Akku, Standalone, ausdrucksstarke Pads – das MPC-Prinzip in moderner Form."), "Partnerschaftsbeginn Akai–Linn je nach Quelle 1986 oder 1988."),
 "tragbarer-synthesizer": (True, "erfolg", EK("Behringer Model D", 300, "Klang des Originals zum Bruchteil des Preises; für Sammler die Moog-Neuauflage."), "Moog-Preise nur in Dollar belegt."),
 "modularsynth-eurorack": (True, "erfolg", EK("VCV Rack Free, danach Moog Mother-32", 0, "Erst kostenlos am Computer üben, dann mit einem halbmodularen Gerät einsteigen."), "Startjahr A-100: 1995 (Doepfer, die meisten Quellen) bzw. 1996 (Wikipedia Eurorack)."),
 "grid-controller": (True, "erfolg", EK("Novation Launchpad", None, "Günstigster Einstieg ins Clip-Spielen mit Ableton Live; ohne Computer: Ableton Push 3."), "Launchpad-Euro-Preis nicht belegt."),
 "musik-unterwegs": (False, "erfolg", EK("Smartphone + kabellose Kopfhörer", None, "Kein Extra-Gerät nötig; reiner Musikplayer nur für Hi-Res-Fans (Sony-Walkman-NW-Serie)."), None),
 "musiksammlung-navigation": (False, "erfolg", EK("Smartphone mit Streaming-App", None, "Kein Kauf nötig."), None),
 "geraeuschunterdrueckung": (True, "erfolg", EK("Sony WH-1000XM6", None, "Bestes Gesamtpaket laut rtings 2026 (ca. 459 $); mit Brille oder großen Ohren: Bose QuietComfort Ultra (2. Gen.)."), "Euro-Preise nicht belegt, nur Dollar."),
 "kabellose-ohrhoerer": (True, "erfolg", EK("Apple AirPods Pro 3", 249, "Für iPhone-Nutzer; im Handel oft ca. 185–200 €."), "Verkaufszahlen sind Schätzungen, Apple nennt keine."),
 "hoergeraete": (True, "erfolg", EK("Apple AirPods Pro 3", 249, "Mit iPhone für leichte bis mittlere Hörminderung; bei stärkerem Hörverlust zum HNO-Arzt."), "Langzeit-Bilanz steht noch aus; Zulassung zuerst in den USA (FDA), in Deutschland laut Apple verfügbar."),
 "multiroom": (False, "erfolg", EK("Sonos Era 100", None, "Einstieg ins Sonos-System (Liste ca. 219 $, oft im Angebot)."), "Sonos-App-Ärger 2024 aus allgemeiner Berichterstattung, hier nicht einzeln belegt; Euro-Preis nicht belegt."),
 "raumkorrektur": (True, "erfolg", EK("AV-Receiver oder Prozessor mit Dirac Live", None, "Heimkino; kleines Homestudio: IK iLoud Micro Monitor 2 mit ARC-Messmikrofon (ca. 350 €/Paar)."), "Erscheinungsjahr von Dirac Live nicht belegt; Firmengründung 2001 (Dealroom, eine Quelle nennt 2010)."),
 "3d-klang-objekte": (True, "erfolg", EK("Soundbar mit Atmos oder AV-Receiver mit Deckenlautsprechern", None, "Zuerst für Filme; bei Musik vorher Probe hören."), "Objektzahl (bis 128 Spuren) je nach Quelle unterschiedlich angegeben."),
 "stem-trennung-ki": (True, "erfolg", EK("Ultimate Vocal Remover 5 (gratis) oder Logic Pro (Mac)", 0, "UVR5 ist kostenlos und Forum-Favorit; Mac-Nutzer haben den Stem Splitter in Logic."), None),
 "dj-echtzeit-stems": (True, "erfolg", EK("algoriddim djay Pro", None, "Einstieg auf iPad/Mac; im Club mit Serato-Hardware: Serato DJ Pro."), "‚Erster‘ ist nicht sicher: VirtualDJ brachte Echtzeit-Stems ebenfalls 2020; Abo-Preise nicht belegt."),
 "gitarrenverstaerker-profiling": (True, "erfolg", EK("IK Multimedia TONEX One", 200, "Günstigster Weg zu Profi-Captures; mehr Bedienung und Bühnen-Komfort: Kemper Profiler Player."), "Preise aus Händler-Momentaufnahmen."),
 "musik-erkennen": (True, "erfolg", EK("Shazam", 0, "Kostenlos."), "Details zum frühen ‚2580‘-Anrufdienst nur aus einer Quelle."),
 "musik-streaming": (True, "erfolg", EK("Spotify Premium", 12.99, "Beste Empfehlungen und Playlists; für Klangqualität Apple Music oder Qobuz."), "Startdatum/-länder 2008 je nach Quelle verschieden."),
 "gesangssynthese": (True, "erfolg", EK("Dreamtonics Synthesizer V Studio 2 Pro", 95, "Natürlichster KI-Gesang zum kleinen Preis (99 $ inkl. einer Stimme)."), "Verkaufszahlen von Miku nur aus Wikipedia/Fan-Wikis."),
 "e-drums": (False, "erfolg", EK("Roland V-Drums mit Netzfellen", None, "Set nach Budget wählen – Netzfelle sind das Wichtigste."), "Roland-Angaben teils Werbetexte."),
}
