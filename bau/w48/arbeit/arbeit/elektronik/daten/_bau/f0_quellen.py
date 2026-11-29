# Baustein f0: Quellen für fallbeispiele.json
# Alle Links stammen aus Websuche-Treffern (29.11.2026). Die Seiten selbst waren in der
# Bau-Umgebung nicht abrufbar (Netz gesperrt außer Wikipedia); "abgerufen": false heißt:
# Inhalt nur aus Suchauszug bekannt. Gleiche ids wie in reparatur.json = gleicher Eintrag.
import json, os

Q = {}
def q(i, titel, url, art, sprache="en", abgerufen=False, hinweis=None):
    assert i not in Q, i
    e = {"titel": titel, "url": url, "art": art, "sprache": sprache, "abgerufen": abgerufen}
    if hinweis:
        e["hinweis"] = hinweis
    Q[i] = e

# --- Hauptfall: Gerätedaten
q("sp-psr8000", "Datenbank-Eintrag zum Arranger-Keyboard (Erscheinungsjahr 1997, 320 x 240 Punkte, hinterleuchtet)", "https://soundprogramming.net/keyboards/yamaha/yamaha-psr-8000/", "Datenbank")
q("poly-psr8000", "Geräte-Datenbank: Modell von 1997, Weiterentwicklung des Vorgängers mit Sampling", "https://polynominal.com/yamaha-psr8000", "Datenbank")
q("fan-psr8000", "Fan-Seite zu Flaggschiff-Arrangern: gleiches Gehäuse und gleicher Bildschirm wie der Vorgänger (Seite datiert das Gerät auf 1998)", "https://sites.google.com/view/yamahavintageflagshiparrangers/home/psr-8000", "Fan-Seite")
q("fan-psr7000", "Fan-Seite: Vorgängermodell (1995)", "https://sites.google.com/view/yamahavintageflagshiparrangers/home/psr-7000", "Fan-Seite")
q("sp-psr7000", "Datenbank-Eintrag zum Vorgängermodell (Erscheinungsjahr 1995)", "https://soundprogramming.net/keyboards/yamaha/yamaha-psr-7000/", "Datenbank")
q("afz-psr7000", "Technisches Datenblatt Vorgängermodell: Grafik-LCD 240 x 320", "https://en.audiofanzine.com/keyboard-arranger/yamaha/psr-7000/", "Datenbank")
q("ym-ir-9000", "Hersteller-Sammlung: Nachfolgemodell, letztes Gerät der Portatone-Reihe", "https://www.yamaha.com/en/about/experience/innovation-road/collection/detail/2089", "Hersteller")
q("ym-ir-7000", "Hersteller-Sammlung: Vorgängermodell", "https://www.yamaha.com/en/about/experience/innovation-road/collection/detail/2070", "Hersteller")
q("om-psr8000-mo", "Bedienungsanleitung (Online-Auszug): Display, LCD-Tasten A–J, 8 Drehregler, Kontrastregler", "https://music.manualsonline.com/manuals/mfg/yamaha/psr8000.html?p=20", "Handbuch")
q("om-psr8000-spec", "Bedienungsanleitung (Online-Auszug): technische Daten, 240 x 320 Punkte", "https://music.manualsonline.com/manuals/mfg/yamaha/psr8000.html?p=203", "Handbuch")
q("om-psr8000-batt", "Bedienungsanleitung (Online-Auszug): Speicherpufferung mit vier Babyzellen", "https://personalcare.manualsonline.com/manuals/mfg/yamaha/psr8000.html?p=4", "Handbuch")
q("om-psr8000-fdd", "Bedienungsanleitung (Online-Auszug): Diskettenlaufwerk 3,5 Zoll 2DD/2HD", "https://music.manualsonline.com/manuals/mfg/yamaha/psr8000.html?p=156", "Handbuch")
q("om-psr8000-pdf", "Hersteller-PDF der Bedienungsanleitung (englisch)", "https://fr.yamaha.com/files/download/other_assets/2/317132/PSR8000E.pdf", "Hersteller", hinweis="Download-Server war in der Bau-Umgebung nicht erreichbar.")
q("ym-manuals", "Beispiel für eine Hersteller-Handbuchbibliothek (Bedienungsanleitungen zum Herunterladen)", "https://usa.yamaha.com/support/manuals/index.html", "Hersteller")
# --- Ersatzteile
q("fc-wq352000", "Händler (USA): Ersatz-LCD WQ352000 für das Nachfolgemodell", "https://www.fullcompass.com/prod/243721-yamaha-wq352000-replacement-lcd-screen-for-psr9000-and-psr1100", "Händler")
q("fc-wk480900", "Händler (USA): LCD WK480900 (Typ EDMMUG2BNF) u. a. für das Vorgängermodell", "https://www.fullcompass.com/prod/174768-yamaha-wk480900-edmmug2bnf-lcd-display-for-b2000", "Händler")
q("fc-vf83410r", "Händler (USA): Tasten-Kontaktleiste VF83410R, passend u. a. für dieses Modell", "https://fullcompass.com/prod/158761-yamaha-vf83410r-key-contact-strip-for-psr-8000-psr-5700-mo6", "Händler")
q("ebay-9000-lcd", "Marktplatz: Nachbau-LCD für das Nachfolgemodell", "https://www.ebay.de/itm/175997924895", "Marktplatz", "de", hinweis="Angebote wechseln; nur als Beispiel, dass für verwandte Modelle Nachbauten existieren.")
q("ebay-fdd-kit", "Marktplatz: Diskettenemulator für dieses Modell und das Nachfolgemodell", "https://www.ebay.de/itm/153765246908", "Marktplatz", "de", hinweis="Angebote wechseln.")
# --- Foren zum Gerät
q("psrt-problems", "PSR-Tutorial-Forum: Probleme mit diesem Modell (Display leuchtet, flackert, kein Bild; Rat: Testmodus, Kabel prüfen)", "https://forum.psrtutorial.com/index.php?msg=461780", "Forum")
q("psrt-gotek", "PSR-Tutorial-Forum: Umbau mit CF-Karte und Floppy-Emulator", "https://forum.psrtutorial.com/index.php?msg=524152", "Forum")
q("psrt-fdd", "PSR-Tutorial-Forum: Laufwerks-Steuerung beschädigt? (Diskettenlaufwerk)", "https://forum.psrtutorial.com/index.php?msg=334038", "Forum")
q("psrt-os", "PSR-Tutorial-Forum: Betriebssystem-Update für dieses Modell?", "https://forum.psrtutorial.com/index.php?msg=331881", "Forum")
q("ymf-sm", "Musiker-Forum: Service-Handbuch zu diesem Modell als Anhang (nur für Mitglieder)", "https://yamahamusicians.com/forum/viewtopic.php?p=24532", "Forum")
q("ymf-batt", "Musiker-Forum: Pufferung beim Modell, laut Service-Handbuch keine eigene Batterie auf der Platine", "https://yamahamusicians.com/forum/viewtopic.php?p=95054", "Forum")
q("ymf-8000", "Musiker-Forum: Thread zu diesem Modell (Batteriewarnung, Tasten)", "https://yamahamusicians.com/forum/threads/psr-8000.16592/latest", "Forum")
q("ymf-korr", "Musiker-Forum: Hauptplatine und ROM-Platine korrodiert, Gerät startet nicht; Taster frieren ein", "https://yamahamusicians.com/forum/viewtopic.php?p=11231", "Forum", hinweis="Zuordnung zu genau diesem Beitrag aus Suchauszug; vor Verlinkung in der App prüfen.")
q("ymf-7000-lcd", "Musiker-Forum: Display des Vorgängers teilweise leer; nach Tausch ausgelaufene Elkos gefunden", "https://yamahamusicians.com/forum/threads/psr-7000-lcd-problem.8542/latest", "Forum")
q("ymf-cvp-ccfl", "Musiker-Forum: Display dunkel und flackernd bei einem anderen Modell desselben Herstellers – Inverter und Röhre getauscht", "https://yamahamusicians.com/forum/threads/cvp-509-dim-flashing-screen-repair.9620/", "Forum")
q("eto-6000", "Electro-Tech-Online: älteres Arranger-Modell, Display flackert, Inverter raucht", "https://electro-tech-online.com/threads/psr-6000-went-up-in-smoke.119376", "Forum")
q("ymf-s700", "Musiker-Forum: Display-Tausch bei einem späteren Modell (Röhre oder ganzes Modul)", "https://yamahamusicians.com/forum/threads/psr-s700-display-replacement.10054/", "Forum")
q("ymf-fdc", "Musiker-Forum: gleicher Laufwerks-Controller in vielen Geräten des Herstellers", "https://yamahamusicians.com/forum/viewtopic.php?p=20999", "Forum", hinweis="Zuordnung aus Suchauszug.")
q("ymf-620-fdd", "Musiker-Forum: anderes Modell – Laufwerk mit 24-poligem Flachbandkabel ohne eigenen Stromstecker", "https://yamahamusicians.com/forum/viewtopic.php?p=40703", "Forum")
q("ym-fdd", "Musiker-Forum: Laufwerksriemen, Rollen und Führungen reinigen", "https://yamahamusicians.com/forum/viewtopic.php?p=14808", "Forum")
# --- Adapter / Nachrüstung (andere Geräte)
q("pcbway-k1000", "Projekt: Ersatz-Platine für das Display eines Synthesizers der späten 80er (Adapter für modernes Modul)", "https://www.pcbway.com/project/shareproject/Kurzweil_K1000_K1200_Display_Replacement_PCB.html", "Projektseite")
q("had-display", "Hackaday: Altes Audiogerät bekommt neues Display", "https://hackaday.com/2019/01/13/vintage-audio-gear-gets-a-display-upgrade", "Fachartikel")
q("dm-lcd320240", "Datenblatt eines heutigen 320x240-Grafikmoduls (Pinbelegung, negative Spannung VEE)", "https://cdn.shopify.com/s/files/1/0264/7629/files/DM-LCD320240-477-Datasheet.pdf", "Datenblatt")
q("vishay-320240", "Herstellerseite: 320x240-Grafikmodul mit eingebautem Controller", "https://www.vishay.com/en/product/37385/", "Datenblatt")
q("eda-lcd", "EDAboard: Neues LCD mit gleichem Controller an altem Gerät – Spannungspegel", "https://www.edaboard.com/threads/matching-problem-in-a-new-lcd-t6963-an-old-lcd-sanyo-lc7981.251160/", "Forum")
q("mc-lcd-ersatz", "mikrocontroller.net Forum: Das richtige LCD als Ersatzteil gesucht", "https://www.mikrocontroller.net/topic/250371", "Forum", "de")
q("ti-ccfl-led", "TI/National Reference Design RD-169: CCFL-Hintergrundlicht durch LED ersetzen", "https://www.ti.com/lit/pdf/snvu115", "Herstellerdokument")
# --- Polfilter
q("ifixit-pol", "iFixit: Polfilterfolie eines Handheld-LCDs ersetzen (Anleitung)", "https://www.ifixit.com/Guide/Game+&+Watch+Wide+Screen+Nintendo+Polarizer+Film+Replacement/151891", "Anleitung")
q("had-stackup", "Hackaday: LCD-Schichtaufbau reparieren – nichts für schwache Nerven", "https://hackaday.com/2025/02/23/lcd-stackup-repair-not-for-the-faint-of-heart", "Fachartikel")
# --- Dienste / Gemeinschaften DE
q("ym-de-service", "Hersteller Deutschland: Suche nach Service-Centern (Filter Keyboards)", "https://de.yamaha.com/de/support/service-centers", "Hersteller", "de")
q("bonedo-rep", "bonedo: Synthesizer-Reparatur vom Profi – Werkstätten in Deutschland (Artikel undatiert)", "https://www.bonedo.de/artikel/synthesizer-reparatur-vom-profi", "Fachartikel", "de")
q("synthparts", "Werkstatt Synth Parts (Wuppertal): Tasten, Teile, Service", "https://reverb.com/shop/synth-parts/about", "Werkstatt")
q("seq-service", "sequencer.de: Synthesizer-Service – Reparatur nötig?", "https://www.sequencer.de/blog/synthesizer-service-reparatur-noetig-need-synthesizer-repair/2446", "Fachartikel", "de")
q("ew-forum", "Forum electronicwerkstatt.de: Reparatur-Thread zu alten Keyboards desselben Herstellers", "https://forum.electronicwerkstatt.de/phpBB/topic155030_f23_bxtopic_timexDESC_by1_bz0_bs0.html", "Forum", "de")
q("mc-forum", "mikrocontroller.net: deutschsprachiges Elektronik-Forum", "https://www.mikrocontroller.net/", "Forum", "de")
q("rep-ini", "Netzwerk Reparatur-Initiativen: Karte und Termine (Deutschland)", "https://www.reparatur-initiativen.de", "Verzeichnis", "de")
q("rc-int", "Repair Café International: Repair-Cafés finden", "https://www.repaircafe.org/de/", "Verzeichnis", "de")
q("vz-rc", "Verbraucherzentrale: Repair-Cafés – reparieren statt wegwerfen", "https://www.verbraucherzentrale.de/wissen/umwelt-haushalt/nachhaltigkeit/repaircafes-reparieren-statt-wegwerfen-8208", "Verbraucherinfo", "de")
q("psrt-forum", "PSR-Tutorial-Forum (englischsprachig, Arranger-Keyboards)", "https://forum.psrtutorial.com/", "Forum")
q("ymf-forum", "Musiker-Forum zu Instrumenten des Herstellers (englischsprachig)", "https://yamahamusicians.com/forum/", "Forum")
# --- Kurzfall Synthesizer-Display
q("wiki-01w", "Wikipedia: Workstation-Synthesizer von 1991", "https://en.wikipedia.org/wiki/Korg_01/W", "Nachschlagewerk", abgerufen=True)
q("indra-01disp", "Fan-Technikseite: Display und Hintergrundlicht des Synthesizers (Bericht von 1998)", "https://indra.com/~cliffcan/01disp.htm", "Fan-Seite")
q("indra-01power", "Fan-Technikseite: Stromversorgung, Inverter für das EL-Licht", "https://indra.com/~cliffcan/01power.htm", "Fan-Seite")
q("indra-01disasm", "Fan-Technikseite: Zerlegen des Synthesizers", "https://indra.com/~cliffcan/01disasm.htm", "Fan-Seite")
q("korgf-01w-bl", "Korg-Forum: Hintergrundlicht-Ersatz für diesen Synthesizer?", "https://korgforums.com/forum/phpBB3/viewtopic.php?p=314536", "Forum")
q("reverb-01w-led", "Händlerangebot: LCD mit LED-Licht und Kabelsatz für diesen Synthesizer (Umbauhinweise des Händlers)", "https://reverb.com/item/7249668-korg-01-w-new-lcd-display-replacement-white", "Händler", hinweis="Händlerangaben, nicht unabhängig geprüft.")
q("afz-tled", "Umbauanleitung (PDF): LED-Display in Synthesizer-Reihe der späten 80er, Netzteil anpassen", "https://medias.audiofanzine.com/files/korg-t-series-led-baklit-mod-1-476483.pdf", "Anleitung")
q("ymf-elfolie", "Musiker-Forum: Bezugsquellen für EL-Folien", "https://yamahamusicians.com/forum/viewtopic.php?p=68409", "Forum")
q("nhd-ws", "Display-Hersteller-Community: LCD-Ersatz für einen Synthesizer der frühen 90er", "https://support.newhavendisplay.com/hc/en-us/community/posts/11284163991191-Korg-Wavestation-A-D-EX-Models-LCD-Replacement", "Forum")
# --- Kurzfall Kassettendeck
q("mc-riemen", "mikrocontroller.net Forum: Tapedeck – Riemen verflüssigt", "https://www.mikrocontroller.net/topic/532977", "Forum", "de")
q("ew-tapedeck", "Forum electronicwerkstatt.de: Kassettendeck-Reparatur (Riemen, Andruckrolle, Reinigung)", "https://forum.electronicwerkstatt.de/phpBB/topic30013_f22_bxtopic_timexDESC_by1_bz0_bs0.html", "Forum", "de", hinweis="Zuordnung der Einzelaussagen aus Suchauszug.")
q("fixit-cass", "Fix-It Club: Kassettendeck reparieren (Köpfe reinigen, entmagnetisieren)", "https://fixitclub.com/electronics-repairs/cassette-deck-repair/", "Anleitung")
q("ak-onech", "AudioKarma: nur ein Kanal funktioniert", "https://audiokarma.org/forums/threads/only-one-channel-working.1037080/", "Forum")
q("sn-onech", "StereoNET: Kassettendeck, ein Kanal ausgefallen", "https://www.stereonet.com/forums/topic/628008-anyone-had-a-cassette-deck-stop-working-in-one-channel/", "Forum")
q("sam-audio", "Notes on the Troubleshooting and Repair of Audio Equipment", "https://repairfaq.org/sam/audiofaq.htm", "Anleitung")
q("sam-safety", "Safety Guidelines for High Voltage and/or Line Powered Equipment", "https://repairfaq.org/sam/safety.htm", "Sicherheit")
# --- Kurzfall Konsole
q("wiki-nes", "Wikipedia: Spielkonsole der 80er (Erscheinung USA 1985, Europa 1986)", "https://de.wikipedia.org/wiki/Nintendo_Entertainment_System", "Nachschlagewerk", "de", abgerufen=True)
q("ifixit-nes-ts", "iFixit: Fehlersuche bei dieser Konsole (Modul wird nicht erkannt)", "https://www.ifixit.com/Wiki/Nintendo_Entertainment_System_Troubleshooting", "Anleitung")
q("ifixit-nes-blink", "iFixit: Bild und rote Lampe blinken – Antworten", "https://www.ifixit.com/Answers/View/28392/Why+won't+the+screen+and+red+light+stopping+blinking", "Forum")
q("ifixit-nes-new", "iFixit: kein Bild trotz neuem 72-Pin-Verbinder", "https://www.ifixit.com/Answers/View/647100/No+video:+new+72+pin+connector,+disabled+lockout+pin,+cleaned+interior", "Forum")
q("hackster-slot", "Hackster: offener Nachbau des Modulschacht-Verbinders", "https://www.hackster.io/news/nes-slotmaster-is-an-open-source-solution-to-the-original-nes-flawed-cartridge-connector-0c3a1dc53ce0", "Fachartikel")

if __name__ == "__main__":
    out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "_f0_quellen.json")
    with open(out, "w", encoding="utf-8") as f:
        json.dump(Q, f, ensure_ascii=False, indent=1)
    print("quellen", len(Q), "->", os.path.normpath(out))
