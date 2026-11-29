# Fortschritt: Dossier aelteste_schriften.json
- Start: 2026-11-29
- Ziel: /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/religion/v2/dossiers-neu/aelteste_schriften.json
- Arbeitsordner (Bauskript, Notizen): /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/religion/v2/arbeit_aelteste/
## Erledigt
- Schritt 1: Format gelesen. Felder: key, titel, kurz, abschnitte[{titel,text,verse[],status(belegt|umstritten|deutung),quellen[{titel,url?}],frage}], thesen_xander[{these,bewertung,status(gestützt|teilweise|nicht gestützt|offen)}], tabellen[{titel,spalten,zeilen}], korrekturen[{behauptung,richtig}]
- Doppelungen: Birmingham/Sanaa/Tübingen stehen ausführlich in entstehung.json -> nur kurz + Verweis. Noah-Fassungen in struktur.json, Zoroastrismus in vorlaeufer.json -> Verweis.
## Plan (Abschnitte)
siehe arbeit_aelteste/plan.md
## Nächster Schritt
- Recherche der Kernzahlen (Web), Notizen in arbeit_aelteste/belege.md
- Recherche Teil 1 fertig (Sumer, Ägypten, Enheduanna, Gilgamesch, Atrahasis, Rigveda, Mitanni, Avesta, Ketef Hinom, Qumran, Jesaja, P52) -> arbeit_aelteste/belege.md
- Recherche Teil 2 fertig (Gandhara, Pali, Ashoka, Gita, Guodian, Göbekli Tepe, Mescha, Sinaiticus, Kanon, Schrift, Qafzeh, 1 Thess, Pesachim 54a, Tahrif). Nicht bestätigt -> weglassen: Bukhari-Glosse zu tahrif.
- Gliederung (19 Abschnitte, 7 Tabellen, 4 Thesen, 8 Korrekturen) steht im Kopf -> jetzt Bauskript in Teilen schreiben: arbeit_aelteste/teil_a.py, teil_b.py, teil_c.py, bau.py
- Baustein common.py + teil_a.py (Abschnitte 1–7) geschrieben und lauffähig.
- Nächster: teil_b.py (8 Rigveda, 9 Avesta, 10 Tanach, 11 Qumran, 12 NT, 13 Buddhismus, 14 Gita+Daodejing)
- teil_b.py (Abschnitte 8–14) geschrieben, lauffähig (14 Abschnitte gesamt).
- Nächster: teil_c.py (15 Koran, 16 Tahrif, 17 Himmlische Urschrift, 18 Letzte Offenbarung, 19 Bilanz + 7 Tabellen + Thesen + Korrekturen), dann bau.py, URL-Prüfung (nur wikipedia erreichbar)
- teil_c.py (Abschnitte 15–19) geschrieben, lauffähig (19 Abschnitte).
- Nächster: teil_d.py (Tabellen, Thesen, Korrekturen), bau.py
- teil_d.py + bau.py geschrieben; JSON erzeugt: religion/v2/dossiers-neu/aelteste_schriften.json
- Nächster: Prüfung (JSON-Schema wie andere Dossiers, Verse gültig, Wikipedia-URLs per curl, Fakten-Gegenlese)
- Prüfung 1: Verse alle gültig; 2 tote Wikipedia-Links ersetzt; quran.com-Bereichslinks auf Einzelverse umgestellt. JSON neu gebaut.
- Nächster: inhaltliche Gegenlese (Doppelungen zu entstehung/vorlaeufer/struktur, heikle Formulierungen), dann Bericht
- FERTIG (2026-11-29): aelteste_schriften.json gebaut und geprüft (JSON ok, 19 Abschnitte, 7 Tabellen, 4 Thesen, 8 Korrekturen, ~74 KB, alle Verse gültig, Wikipedia-Links 200).
- Offene Punkte: Nicht-Wikipedia-Links (quran.com, sefaria, codexsinaiticus.org, corpuscoranicum.de) aus Sandbox nicht prüfbar. Bukhari-Glosse zu tahrif bewusst weggelassen (nicht verifiziert).
- Neu bauen: python3 religion/v2/arbeit_aelteste/bau.py religion/v2
