# Notizen Kaninchenbau (push/kaninchenbau, 0.2.2)
- localStorage: kaninchenbau.v2 (ganzer Zustand JSON, FORMAT 2), kaninchenbau.v1 (Alt 0.1, nur gelesen), kaninchenbau.filter, kaninchenbau.antwFilter (UI)
- IndexedDB 'kaninchenbau' v1, Store 'zustand', Schlüssel 'v2' = gleicher JSON-String (Sicherheitskopie, 400 ms entprellt; sofort bei pagehide/visibilitychange hidden)
- Cache API: nur Schale kaninchenbau-schale-* (keine Nutzerdaten)
- Datei-Export: seiten.js:435 sicherung() via kern.datei() (Teilen-Blatt/Download); Import seiten.js:444 ausSicherung
- Zustand: thema, lernen{profil,lauf,stufen,quiz,letztes}, wesen{antw{id:{w,t,t0}}, runde, runden, ideen[<=300×280 Zeichen], defrag, laenge, weg[]}, migriert, stand(Zeitstempel)
- Schreiben: kern.js:18 sichern() bei jeder Antwort/Tat -> speicher.sichern(K.Z) (localStorage sofort, IDB 400ms)
- Start: kern.js:7 speicher.laden() synchron; app.js ~98-125 idbLaden + Vergleich stand -> zurueckAusKopie
- Größe: Antworten ~50 B je Frage; Ideen bis ~90 KB worst case
- Löschen: seiten.js:457 speicher.loeschen()
# Notizen C2 Feinschliff (arbeit/c2, 0.7.0)
- localStorage Präfix fs1: Schlüssel tage, themen, summe, einst, erledigt, entwuerfe, karten, zyklen, quiz, pruefungen(<=50), pruefung_texte, erinnerung, iosHinweis, walkie
- speicher.js: lies/schreib/aendere (mem Map + localStorage), export/import Datei (app.js:229-238)
- sessionStorage fs-neu (nur Neulade-Schutz)
- Supabase bereits da: wuensche.js API dbdnsryoivvezspgydpx.supabase.co/rest/v1/rpc/ + publishable key, RPC c2_post_senden..., Gerätekennung walkie.geraet
- Aufnahmen (schreiben.js:103) nur Object-URL, nicht gespeichert
- Caches: fs-schale-VERSION, fs-daten-v4, fs-audio-v1 (nur App-Inhalte)
- erinnerung.js: ntfy-Thema (fremder Dienst) in 'erinnerung'
