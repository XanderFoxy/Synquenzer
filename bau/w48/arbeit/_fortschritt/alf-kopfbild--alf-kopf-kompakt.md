# alf-kopfbild / alf-kopf-kompakt
- Start: Fortschrittsdatei angelegt. Nächster Schritt: LIESMICH, alf.json, Kopfbereich im kern lesen; altes Kopfbild aus push 69fd2bb7 holen.
- Gelesen: Kopfbild = themen/alf-buehne.svg (zeichne_alf.py buehne(), TV-Szene 420x320 + CSS-Rahmen in themen/alf.json extra_css). Altes Kopfbild = zeichne.py alf() (800x220, Sterne/Melmac/Ufo/Hügel), alter extra_css = Sternen-Hintergrund + `.buehne h1{letter-spacing:2px}`.
- Alter Stand gesichert: scratchpad/arbeit/alf-kopf/alt/alf (git archive 69fd2bb7), alt-buehne.svg, alt-stil.css.
- ENTSCHEIDUNG: Variante B (altes Motiv oben kompakt, TV-Szene als Motiv-Karte alf-motiv-fernseher.svg in Bereich „Folgen & Staffeln“; Theorien hat schon das Trümmer-Motiv). Grund: ruhiger, kein Dauerwechsel im Kopf, TV-Szene in voller Größe statt briefmarkenklein hinter dem Titel.
- Nächster Schritt: Messskript scratchpad/arbeit/alf-kopf/miss.js, Vorher-Messung alt + aktuell.
- ERLEDIGT: zeichne_alf.py: szene(pre), buehne() = altes Motiv (byte-gleich mit 69fd2bb7), fernseher() -> themen/alf-motiv-fernseher.svg (480x340, Holzgehäuse, Knöpfe, Szene im Schirm, Funkwellen an der Antenne). Icon + andere Motive unverändert (md5 geprüft). Sicherung der Vorher-Dateien: scratchpad/arbeit/alf-kopf/vorher/.
- Vorher-Messung: alt(69fd2bb7) hoch 200px (22%), quer 175px, falt 200px; Stand vor Korrektur hoch 368px (40%), quer 236px, falt 400px.
- Nächster Schritt: Sichtprüfung TV-Motiv, dann alf.json extra_css (TV-Rahmen-CSS raus, quer flacher), adapter_alf.py Motiv in Bereich folgen.
