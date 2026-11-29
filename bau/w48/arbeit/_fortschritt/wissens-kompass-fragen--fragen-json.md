# Fortschritt: Wissens-Kompass fragen.json

Stand: Start (29.11.2026)

- [x] Quelle gelesen (19 Bereiche).
- [ ] Bau-Skript schreiben: _fortschritt/wissens-kompass-fragen-bau.py (Daten + Mischen der Optionen bei wissen + Prüfung)
- [ ] fragen.json erzeugen: arbeit/kompass/fragen.json, mit python3 prüfen, Zählung je art

Entscheidungen:
- Krypto/Trading: nur Wissensfragen (15.3, 16.5, 16.Lücke weg).
- Psychologie-Lücken weg (Zitat/Livestream-Erlebnisse). Religion-Lücke: Buch-Frage mit Autorennamen weg.
- Markennamen raus (Cubasis, iPhone, Perform-VK, DX7, microKORG, And One, Spotify, Supabase, GitHub, Tangerine Dream, Kaninchenbau).
- Nummerierte Fragen mit Optionen ohne Stufe -> selbst; Lücke-Absätze und Fragen ohne Optionen -> offen.
- Richtige Antwort nicht immer a: Optionen bei wissen deterministisch gemischt, stufen/richtig umgeschlüsselt.
- LUFS-Frage (mastering-2) mit kurzem Satz, was LUFS ist (Xander verstand sie nicht).

## Stand 2 (fertig gebaut)
- [x] Bau-Skript: _fortschritt/wissens-kompass-fragen-bau.py (Aufruf: python3 -I bau.py <ziel>)
- [x] Prüf-Skript: _fortschritt/wissens-kompass-fragen-pruef.py
- [x] arbeit/kompass/fragen.json erzeugt und geprüft: 19 Bereiche, 92 Fragen (wissen 57, selbst 22, offen 13), richtig a/b/c = 20/22/15, keine Fehler.
- Passt zu arbeit/kompass/index.html (liest k, text, richtig, erklaerung).
- Nächster Schritt: nur noch Bericht.
