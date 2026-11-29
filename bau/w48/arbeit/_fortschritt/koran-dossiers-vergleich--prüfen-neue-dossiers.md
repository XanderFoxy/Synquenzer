# Fortschritt: Adversariale Prüfung der 4 neuen Dossiers
Arbeitsordner Prüfung: religion/v2/_pruef_neu/ (dump.py, *.txt = lesbare Fassungen)
## Erledigt
- Format: alle 4 haben key/titel/kurz/abschnitte/thesen_xander/tabellen/korrekturen; Abschnittsfelder titel,text,verse,status,quellen,frage; Status belegt/umstritten/deutung, Thesen gestützt/teilweise -> passt zu dossiers/.
- Privat-Check: keine Inhalte aus religion/notiz gefunden. ABER religionen_vergleich korrekturen enthalten "(nicht aus dem Sprachchat)"/"(von Xander genannt)" -> auf "(Häufige Behauptung) " vereinheitlichen (Konvention aus astrologie/halal).
## Nächster Schritt
- religionen_vergleich.txt lesen, 15 Aussagen prüfen
- religionen_vergleich gelesen. Gefundene Korrekturen (noch NICHT eingebaut):
  * korrekturen: Präfix "Häufige Behauptung in Diskussionen (nicht aus dem Sprachchat|von Xander genannt):" -> "(Häufige Behauptung) "
  * Korrektur 3: "Tausende Handschriften vor 600" -> "Hunderte" (überzogen)
  * Tabelle Zeitstrahl: Buch Mormon "Originale erhalten" -> zu stark
  * A21: "Westkirche gab bald ... auf" -> "allmählich (Spätantike/Frühmittelalter; Augustinus um 400)"
  * Prüfen per Web: A12 Lodewijk Ort / Stroumsa Siegel-These; A14 "Simon" als Ersatzperson bei Muslimen
  * A12 geprüft (Wikipedia Mani/Manichaeism): Ort = L. J. R. Ort (1967) hält "letzter Prophet" bei al-Biruni für koranisch geprägt; Stroumsa/Colpe: "Siegel" bei Mani = Beglaubigung. -> Satz präzisieren.
  * A14 "Simon" als Ersatzperson: Wikipedia Substitution hypothesis stützt (Judas oder Simon von Kyrene) -> bleibt.
  * Doppelung NEU untereinander: religionen_vergleich A2/A3/A4 überschneiden sich mit aelteste_schriften + vorgeschichte -> kürzen und verweisen.
- aelteste_schriften A1–A10 gelesen. Korrekturen (noch nicht eingebaut):
  * A7: Zitat "Punkt für Punkt und in derselben Reihenfolge" stammt von Gary Rendsburg (2007, in Azize/Weeks: Gilgameš and the World of Assyria, Leuven), nicht Andrew George -> umschreiben + Quelle ergänzen
  * A10: 3:93 sinnentstellt -> "alle Speisen erlaubt außer was Israel (Jakob) sich selbst verbot, bevor die Tora kam"
  * geprüft OK (Wikipedia raw): Kesh C14 2550–2520, Nisaba, 800 Jahre; Zame 70 Hymnen, 7 Abschriften; Nin-me-šara 154 Zeilen, ~100 Abschriften, Black zweifelt; K1 1323 / 1184 Vorlage; 1/4 der zitierten Stellen; Rigveda Nepal 1040, UNESCO 2007
- aelteste_schriften A11–A19 + Thesen gelesen. Weitere Korrekturen:
  * A13: "rund 80 Fragmente" -> "27 Rollen (viele Fragmente)" (Wikipedia Gandharan texts); 184–46 v. Chr. Kiel 2007 OK
  * religionen_vergleich A16: at-Tabari nicht nur "Umdeutung": nach Adang echte Tora verloren, von Esra wiederhergestellt -> harmonisieren mit aelteste A16
  * Doppelungen neu<->neu: aelteste A1~rv A1; aelteste A16 (Tahrif) ~ rv A15–A17; aelteste A18 ~ rv A12/A18; rv A2/A3 ~ aelteste A2/A4–A7 + vorgeschichte -> kürzen mit Verweisen
  * OK geprüft: P52 "nearer to 200" (Rylands), Pali Nepal 8./9. Jh., Burma 5./6. Jh., Tabari/Ezra (Adang), Ibn Hazm Esra, al-Qasim ar-Rassi
- wissen_der_antike A1–A7 gelesen: alles stimmig (MUL.APIN 686, Tagebücher 652, Pesachim 94b, Chagiga 12b, Almagest, Decharneux 2023, Tabatabaʾi/Mirsadri 2016)
- wissen_der_antike A8–A21 gelesen: stimmig. Galen 'verboten' durch Wikipedia gedeckt. Prüfen: Doppelung A15 (40 Tage/Nidda) mit wissenschaft Embryo(2)
- wissen_der_antike komplett gelesen: keine Sachfehler gefunden (al-Biruni 2 % OK lt. Wikipedia; Berengario OK). Nur Doppelungscheck A15 offen.
- vorgeschichte A1–A7 gelesen. Korrekturen (noch nicht eingebaut):
  * A5: ʿAin Ghazal "rund 8500 Jahre" -> "rund 9000 Jahre (etwa 7200–6250 v. Chr.)" (Wikipedia)
  * A6: Karahan Tepe "rund 40 km" -> "rund 46 km östlich" (Wikipedia)
  * OK: Muna 67.800 (Nature Jan 2026, mehrere Medien), Mtoto 78.000, Peoples/Duda/Marlowe 2016, Sima 430.000, Eridu 18 Schichten
- vorgeschichte A8–A14 gelesen: stimmig
- vorgeschichte A15–A23 gelesen. Korrektur A17: Jabal Usays nicht christlich; al-ʾilāh nur für Zabad belegt -> umformulieren
- ALLE 4 Dossiers gelesen. Weitere Korrektur vorgeschichte: Tabelle "al-ʾilāh christlich | Zabad, Jabal Usays, Harran" -> nur Zabad.
- NÄCHSTER SCHRITT: Patch-Skript _pruef_neu/patch.py schreiben (Ersetzungen mit assert genau 1 Treffer), Backup dossiers-neu -> _pruef_neu/backup/, dann JSON-Check, Spaltenzahl-Check, Verse-Check.
- ERLEDIGT: patch.py gelaufen (Log: _pruef_neu/patch-log.txt), Backups in _pruef_neu/backup/, alle 4 JSON gültig, Format indent=1 wie dossiers/. Sicherung gelaufen.
- NÄCHSTER: Verse-Check gegen basis/suren.json, Zählung Abschnitte/Quellen, Bericht.
- A15 wissen_der_antike gestrafft (Doppelung wissenschaft). patch.py erneut gelaufen, check.py OK, Dumps erneuert. NÄCHSTER: Stichprobe Endtexte + Bericht
- FERTIG: Bericht an Hauptsitzung übergeben. Alle 4 Dossiers bereit zum Einbau.
