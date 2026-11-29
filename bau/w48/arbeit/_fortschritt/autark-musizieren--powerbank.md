# Fortschritt: autark-musizieren / powerbank
Start: 2026-11-29
Ziel: $S/arbeit/autark/daten/powerbanks.json
## Erledigt
- Arbeitsordner angelegt
## Nächster Schritt
- Web-Recherche Powerbanks (feste PD-Stufen 9/12/15 V, Wh, Ports, Preis)
- Netz: WebFetch nur auf erlaubte Hosts (amazon.de liefert 503; techtest/smartzone gesperrt). curl auf amazon abgelehnt. -> nur WebSearch-Belege + Amazon-Suchlinks.
- Notizen laufend in: arbeit/autark/daten/_notizen-powerbank.md
- Belegt bisher (siehe _notizen-powerbank.md): Anker 737 (C ohne 12V!), Anker Prime 26K (12V ok), Anker Prime 20K (C ohne 12V!), UGREEN 130W (C1 alles, C2 ohne 15V), UGREEN 200W (teilw.), CUKTECH 20 (C1 alles), INIU P63, EcoFlow RAPID Pro (teilw.), SOLIX C300 DC, RIVER 3.
- Nächster: Verbrauch Geräte (Mischpult 15V/2A, Effekt 12V/1A, Synth), Einsteck-Abbruch-Verhalten, Lüfter, Preise DE, günstige ≤60 €, dann JSON schreiben.
- Verbrauch (RØDE ~10 W, minilogue xd 8 W, VoiceLive Play 12V/0,4A), Abbruch-Belege, Preise gesammelt. Nächster: 1–2 Suchen (EcoFlow RAPID Pro PDO/Preis, Anker 165W Preis), dann powerbanks.json schreiben (Bau-Skript arbeit/autark/daten/_bau_powerbanks.py).
- Recherche abgeschlossen. Plan JSON: günstig=UGREEN 130W (~60 €), mittel=Anker 25K 165W (3× USB-C mit 12/15 V), beste=Anker Prime 26K 300W; Powerstation-Alternative SOLIX C300 DC + RIVER 3. Faktor nutzbar 0,8 (techtest UGREEN ~82 %). Last Basis 23 W, voll 29 W + Handy 18 Wh.
- Nächster: _bau_powerbanks.py schreiben -> powerbanks.json
- FERTIG 29.11.: arbeit/autark/daten/powerbanks.json (8 Powerbanks inkl. 2 „Fallen“ ohne 12 V an USB-C, 2 Powerstations, Regeln, verbrauch_beispiel mit Laufzeiten). Bau: _bau_powerbanks.py, Belege: _notizen-powerbank.md. JSON mit python3 geprüft (Pflichtfelder, Belege je Port, Links ohne Partner-Kennung).
- Laufzeiten (23 W / 29 W / 29 W + Handy): UGREEN 2,5/2,0/1,4 h; Anker 165W 3,1/2,5/1,9 h; Anker Prime 26K 3,5/2,8/2,1 h; SOLIX C300 DC 10,6/8,4/7,8 h; RIVER 3 9,1/7,2/6,6 h.
- Offen: ASINs nicht geprüft (Amazon blockt), PDO von CUKTECH-C2/INIU-C2/EcoFlow RAPID Pro/SOLIX-USB-C unbelegt, Pass-Through je Modell unbelegt.
