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
