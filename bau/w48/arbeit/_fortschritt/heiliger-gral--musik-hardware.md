# Fortschritt: Heiliger Gral – Musik-Hardware
Ziel: arbeit/gral/daten/musik-hardware.json (mind. 8 Kategorien)
## Stand
- [x] Recherche Grooveboxen (OP-Z/OP-XY vs Digitakt II, Polyend, Roland, Sonicware)
- [x] Synth Einsteiger/Fortgeschritten
- [x] MIDI-Controller
- [x] Audio-Interfaces
- [x] Studio-Kopfhörer
- [x] Mini-Monitore (iLoud Micro)
- [x] Tragbare Lautsprecher (Minirig)
- [x] Gesangsmikrofone
- [x] JSON schreiben + prüfen
## Notizen
- 29.11.: reddit.com für WebSearch gesperrt (400), musicradar/magneticmag nicht fetchbar -> Reddit-Konsens aus Wissen, markieren.
- Fakten: iLoud Micro Monitor 2 angekündigt Nov 2026, Vorbestellung, Versand Dez 2026, $/€349.99 Paar inkl. ARC-Messmikro, 3" Komposit-Tieftöner, 50 W RMS gesamt (4 Class-D), USB-C-Audio, ARC X, iLoud Control App, 98x182x140 mm (audioxpress, ikmultimedia.com/products/iloudmm2)
- iLoud Micro Monitor Pro: ca. 560 €/Paar, ARC eingebaut, X-Monitor (SOS, digitaldjtips)
- OP-XY: Launch 2299 $/1899 £; EU ca. 2079–2260 €; Sommer 2026 30%-Aktion TE (synthanatomy 2026/07); OP-Z bei Händlern eingestellt (Sweetwater, Bax: nicht mehr erhältlich)
- Digitakt II: ca. 945–1049 €, OS 1.10 (Comb+ Filter), 16 Spuren stereo
- Minirig 4: rtings 6.6, 50 W RMS?, 60 Hz–18 kHz, 563 g, £150-169, wired Zero-Latency (digitaldjtips Jan 2026)
- Interface: MOTU M2, Audient iD4 MkII, Scarlett 2i2 4th
- MIDI: KeyLab Essential mk3, Launchkey 49 MK4 (FSR pads aftertouch, MIDI out), Nektar SE25
- Synth: Minilogue XD, MicroFreak, Bass Station II, S-1
- OP-XY OS 1.2.0 (Okt 2026, djmag 27.10.2026): drumline-Drumsynth (10 Typen), Mehrkanal-Audio über USB-C, dyn. Filter, Detune; OS 1.1.0 (Okt 2025): Slicing (transient/even/tap)
- Ableton Move: 449 € Launch, ca. 499 € Thomann; Roland SP-404MKII ca. 470–520 $; TR-1000 2699 $
- Monitore: ADAM D3V (USB-C), Genelec 8010A ~900 $/Paar, iLoud MMP 599 $, Yamaha HS3, Eris E3.5
- Speaker: rtings top portable JBL Boombox 4 (Sep 2026); Flip 7 bester Allrounder (TechRadar); Bose Flex 2 schwimmt; Motion 300 günstig, Höhen dumpf (rtings)
- Mikro: SM7dB = SM7B + eingebauter Vorverstärker +18/+28 dB, ~499 $; SM7B braucht ~60 dB Gain; NT1 4,5 dBA Eigenrauschen; AT2020 Budget
- test.de: Lautsprecher 166 geprüft (Ton 70%), keine Testsieger-Namen sichtbar
- Synth: Hydrasynth Explorer ~533 € (8 St., Poly-AT, 37 Tasten), MiniFreak ~509–599 € (6 St.), Minilogue XD ~555 € (4 St. analog), Take 5 ~1499 €
- M8 Model:02 (3,5" Display, Mikro); Tracker+ ; Polyend Play+ 799 $ (4 Engines ACD/FAT/VAP/WTFM)
- MIDI: MPK Mini IV 99 $; Launchkey Mini 37 MK4 149,99 $ (16 Pads poly AT); KeyStep 37
- Monitore: Kali LP-UNF £299/€349 (4,5", 39 Hz -10 dB), Edifier MR4 ~110–130
- Kopfh.: HD 490 Pro (rtings: studiotauglicher als HD 600), DT 900 Pro X 343 g
- NÄCHSTER SCHRITT: Wikimedia-Bilder prüfen (optional), dann JSON schreiben
- 29.11. (Lauf 2): OP-XY „Brain“ (Aux-Spur 1) transponiert alle hineingeroutete Spuren live, erkennt Tonart (TE-Guide /guides/op-xy/auxiliary); OP-Z: Master-Spur transponiert ausgewählte Spuren + Akkordfolgen (TE-Guide /guides/op-z/master)
- Minirig 4: 5 h max / 30 h mittel / 100 h leise, 30 W PD-Schnellladen 1,5 h, BT 5.0 AAC, 1x50 W RMS, Powerbank (juno/rtings/digitaldjtips)
- RØDE NT1 5th Gen: XLR + USB-C 32-bit float in einem, ~249 $ (musictech, windowscentral)
- Plan: 10 Kategorien (taschenstudio, groovebox-sampler, synth-einsteiger, synth-fortgeschritten, midi-keyboards, audio-interfaces, studio-kopfhoerer, mini-monitore, tragbare-lautsprecher, gesangsmikrofone); Bilder weglassen
- URLs: Proxy sperrt die meisten Herstellerseiten (000) -> nur per Suche belegte URLs + Hersteller-Startseiten + Amazon-Suchlinks. 200 ok: roland sp-404mk2, korg minilogue_xd, korg multipoly, rode.com/de-de/products/nt1-5th-generation
- ERLEDIGT: JSON geschrieben + geprüft (10 Kategorien) via gral-werkzeug/bau_musik.py
