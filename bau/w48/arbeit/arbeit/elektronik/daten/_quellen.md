# Quellen-Sammlung (Zwischenstand)
## Allgemein Fehlersuche
- https://repairfaq.org/sam/tshoot.htm  Goldwasser: Troubleshooting and Repair of Consumer Electronics (Sicherheit, Werkzeug, Vorgehen)
- https://repairfaq.org/sam/audiofaq.htm  Audio-Geräte Reparatur-Notizen
- https://repairfaq.org/sam/rball.htm  Repair Briefs (Fallbeispiele)
## Löten
- https://learn.adafruit.com/adafruit-guide-excellent-soldering/common-problems  kalte/gestörte Lötstellen, Nachlöten
## Elkos
- https://www.we-online.com/components/media/o173043v410%20SN008a%20EN.pdf  Würth SN008: Lebensdauer verdoppelt sich je 10 °C weniger
- https://techweb.rohm.com/?p=3177  ROHM Arrhenius / 10-Grad-Regel
- https://www.analog.com/en/technical-articles/ensure-long-lifetimes-from-electrolytic-capacitors-a-case-study-in-led-light-bulbs.html
## Pufferbatterie
- https://www.soundonsound.com/sound-advice/avoiding-equipment-battery-failure  wenige Geräte warnen; Patches vorher sichern
- https://www.attackmagazine.com/technique/hardware-focus/changing-the-internal-battery-in-vintage-gear/
- https://www.manualslib.com/manual/288851/Kurzweil-K2600.html?page=76  CR2032 hält RAM, bei Warnung tauschen
- https://www.eevblog.com/forum/repair/corrosion-removal-motherboard-with-leaky-nicd-battery  NiCd-Elektrolyt = Kalilauge (alkalisch)
- https://en.wikipedia.org/wiki/Battery_leakage
## Leitgummi
- https://www.sandman.com/rubberb.html  Leitlacke blättern oft ab
- https://hackaday.com/2024/11/01/fix-that-old-remote-with-graphite
- https://www.pemro.com/product/details/CHM-1191  Reparatur-Kit Leitgummi (Beschichtung)
## Hintergrundlicht
- https://www.ti.com/lit/pdf/snvu115  TI/National RD-169: CCFL->LED, Hochspannung Royer-Wandler = Gefahr
- https://www.analog.com/en/resources/design-notes/led-alternative-for-backlighting-handheld-displays.html  DN1004: Leerlauf bis 700 Veff
## Floppy-Emulator
- https://github.com/keirf/FlashFloppy  offene Firmware, viele Retro-Rechner/Synths
- https://github.com/keirf/FlashFloppy/wiki/Quick-Disk
- https://github.com/PiSCSI/piscsi/wiki/PiSCSI-for-Hardware-Samplers  SCSI-Emulation Sampler
## EPROM
- https://llamamusic.com/docs/synth_binaries/EPROM_how_to.html  EPROM sichern (.bin), richtige Chip-Nummer wählen
- https://llamamusic.com/docs/synth_binaries/synth_binaries.html  EPROM halten Daten min. 10-20 Jahre (Archiv-Hinweis); Masken-ROM dauerhaft
- https://hackaday.com/2017/06/21/dumping-synth-roms-and-avoiding-bitrot
- https://www.mankier.com/1/minipro  freie Programmer-Software
## Repair-Cafés / Recht
- https://www.reparatur-initiativen.de  Karte Reparatur-Initiativen DE
- https://www.repaircafe.org/de/  Repair Café International
- https://www.verbraucherzentrale.de/wissen/umwelt-haushalt/nachhaltigkeit/repaircafes-reparieren-statt-wegwerfen-8208  ~1750 Repair-Cafés (Stand 08/2024), beide Portale prüfen
- https://commission.europa.eu/law/law-topic/consumer-protection-law/directive-repair-goods_en  RL (EU) 2024/1799, gilt ab 31.07.2026, nur Produktgruppen Anhang II
- https://www.frankfurt-main.ihk.de/recht/uebersicht-alle-rechtsthemen/vertragsrecht-und-e-commerce-recht/uebersicht/recht-auf-reparatur-7110642
- https://usa.yamaha.com/support/manuals/index.html  Hersteller-Handbuch-Bibliothek (Beispiel)
- https://wiki.retrotechcollection.com/RTC:MANUAL  Handbücher meist noch urheberrechtlich geschützt
## Display
- https://www.edaboard.com/threads/matching-problem-in-a-new-lcd-t6963-an-old-lcd-sanyo-lc7981.251160/  Spannungspegel (-5 V) zerstören neues Modul
- https://focuslcds.com/journals/compatible-graphic-display-controllers-are-firmware-changes-still-needed/  gleicher Controller -> gleiche Befehle
- https://www.crystalfontz.com/blog/are-these-displays-compatible/
- https://www.displaymodule.com/blogs/knowledge/how-to-find-a-pin-compatible-replacement-for-a-discontinued-lcd-module  pin-kompatibel != drop-in
## Chips nachbilden
- https://github.com/daglem/reDIP-SID  FPGA pinkompatibel Ersatz Soundchip, offen
- https://www.hackster.io/news/jaroslav-sykora-builds-a-modern-equivalent-to-yamaha-s-classic-ym2151-synth-from-an-ice40-fpga-af4ea3706c80  FM-Chip im FPGA
- https://forum.midibox.org/t/the-fpgasid-project/19784  "drop-in" braucht Zusatzdrähte
## Platinen
- https://kicad.org  freie Platinen-Software, Gerber-Viewer
- https://forum.kicad.info/t/reverse-engineering-kicad-project-from-gerber-files/30903/1
- https://resources.pcb.cadence.com/blog/can-you-recreate-design-files-from-an-old-pcb
## Potis
- https://www.musicradar.com/tuition/tech/how-to-fix-crackly-pots-and-faders-on-synths-and-mixers  sprühen, bewegen, wiederholen, danach schmieren
- https://hackaday.com/2022/01/19/giving-vintage-synths-new-life-in-a-potentiometer-cleaning-showdown  IPA-Bad/Zerlegen am besten
- https://www.soundonsound.com/sound-advice/q-what-product-should-use-clean-pots-my-gear
## Flachband
- https://hackaday.com/2016/12/22/repairing-flex-circuits-by-accident  Bruchstelle mit Durchgangsprüfer/Nadel finden
- https://hackaday.com/2024/05/21/ribbon-cable-repair-saves-touch-id
- https://softsolder.com/2021/09/08/1-by-one-folding-bluetooth-keyboard-flex-cable-fix
## Laufwerk
- https://www.ibm.com/support/pages/troubleshooting-diskette-drive-fdd-issues  Diskette in anderem Laufwerk testen, dann reinigen
- https://computerhope.com/issues/ch000277.htm  Kabel neu stecken/tauschen
- https://yamahamusicians.com/forum/viewtopic.php?p=14808  Riemen, Rollen, Führungen reinigen; Riemenspannung kritisch
## 3D-Druck
- https://www.printables.com/model/608618-rotary-electronic-control-potentiometer-knob  Harzdruck feiner als FDM
- https://hackaday.com/2024/06/05/old-knobs-with-a-cast-of-thousands  Abformen Silikon + Harz
- https://sonicstate.com/news/2026/11/18/knob-knobs-artisinal-knobs-for-your-gear/  Metalleinsatz für Achse
## Sicherheit/Messgeräte
- https://www.fluke.com/en-us/learn/blog/safety/multimeter-guide  CAT-Kategorien
- https://www.electronics-notes.com/articles/test-methods/meters/dmm-catIII-catIV-safety-ratings.php
- https://emit.descoindustries.com/QuestionsAndAnswers/ShowQuestion.aspx?i=125  1 MOhm im Erdungsarmband = Personenschutz
- https://en.wikipedia.org/wiki/ESR_meter  ESR-Meter erkennt Kurzschluss nicht -> Ohmmeter
- https://www.mikrocontroller.net/topic/319559  Kondensatoren prüfen ESR
## Werkzeug
- https://learn.adafruit.com/ladyadas-toolkit  Werkzeugliste
- https://www.ifixit.com/News/117404/buyers-guide-what-soldering-setup-do-you-actually-need
## Teile/Foren
- https://syntaur.com/company.html  Ersatzteile Keyboards/Synths (USA)
- https://www.ifixit.com/Parts/Synthesizers
- https://www.soundonsound.com/techniques/restoring-analogue-synthesizers
- https://www.mikrocontroller.net/topic/250371  LCD-Ersatz über Typbezeichnung/Datenblatt
- https://www.mikrocontroller.net/topic/526769  Folientastatur wiederbeleben
- https://www.mikrocontroller.net/topic/351040  Hintergrundbeleuchtung: Spannung am Stecker messen, Gegentest
## Sicherheit Netzteil
- https://repairfaq.org/sam/safety.htm  Safety Guidelines (Netz-Elkos tödlich, Entladen über Widerstand 100-500 Ohm/V, Trenntrafo, Stelltrafo ist KEIN Trenntrafo)
- https://repairfaq.org/sam/smpsfaq.htm  Schaltnetzteile
## Klaviatur Anschlag
- https://syntaur.com/blog/?m=202209  zwei Kontakte, Zeitdifferenz=Anschlag; Leiste tauschen -> wandert Fehler?
- https://lnx.crumar.it/help/knowledgebase.php?article=37
- https://www.matrixsynth.com/2011/10/roland-d-50-key-contact.html
## Display Kontrast
- https://midibox.org/dokuwiki/offline/troubleshooting_lcd_displays.html  Kontrastspannung oft 0..-5 V; Pinbelegung Datenblatt
- https://falseelectronics.blogspot.com/2019/03/yamaha-qy20.html  Vee zu niedrig (-5 statt ~-10 V), Teile getauscht -> -9,2 V
## Preise
- https://www.vergleich.org/loetstation/  Einsteiger bis ca. 30 EUR
## FEHLT Netz: WebFetch blockiert (ifixit.com, repairfaq.org nicht erreichbar) -> nur Suchergebnisse
