# Bildwerk (push/foto, VERSION 0.9.0 typen.js:26; sw.js SCHALE bildwerk-schale-v12) – Notizen
Kein CSP-Meta. Kein Cookie.
## IndexedDB 'bildwerk' v1 (typen.js:31-32; geöffnet app.js:50-56 und hoch.js:548-555, gleiche Stores)
- dokumente (keyPath id): {version, id, name, erstellt, geaendert, quelle{b,h,farbraum,rasterId,mime,exif}, geometrie, schritte[{id,art,stufe,an,deckkraft,params,maske?}], gesichter?} = Bearbeitungs-Rezept, JSON 1-30 KB
  geschrieben: sichereBald() app.js:121-130 (500 ms entprellt, nach jeder Änderung über nachAenderung() 149) -> beim Regler-Ziehen alle ~0,5 s
  gelesen: zuletzt() 319 (Liste „Zuletzt bearbeitet“, 4 Knöpfe), weiterBearbeiten() 428-431. WIRD NIE GELÖSCHT -> wächst mit jedem Foto.
- raster (keyPath rasterId): {rasterId, art: original|referenz|flicken|maske, daten: Blob (Original-Datei 2-15 MB, Referenz-JPEG ~50-300 KB) oder {b,h,daten Uint8Array} (Maske b*h Bytes, 12-48 MP = 12-48 MB unkomprimiert!)}
  raster.lege app.js:104-113 (Original bei oeffne 423, Referenz hoch.js:604, Flicken hoch.js:688, Masken labor.js:1003/1034), loesche 119
- referenzen (keyPath id) hoch.js:546-563: Referenzfotos für „Hochrechnen/Gesicht“ (rasterId, merkmal Float32Array(128), gesicht, qualitaet)
## IndexedDB 'bildwerk-personen' v1, Store personen (personen.js:70-91): {id, name, refs[{merkmal Float32Array(128), rasterId…}], erstellt} = Gesichts-Merkmale (biometrisch!)
## localStorage: bildwerk-einfuehrung '1' (app.js:843/854/858), bildwerk-personen-da '1' (personen.js:87-90), bildwerk-personen-auto '0/1' (93-94), bildwerk-personen-aus [ids] (148-150)
## sessionStorage: bildwerk-offen = zuletzt offenes doc.id (app.js:128, 943) – nur je Tab, nicht sichern
## Cache API: bildwerk-schale-v12, bildwerk-laufzeit-v1 (KI-Laufzeit, neu ladbar), Modell-Cache (modelle.js:99) – keine Nutzerdaten
## Export: fertiges Bild per a.download app.js:836 (JPEG/PNG) – nur Ausgabe, kein Projekt-Export.
## Text in der App: „Alles bleibt auf diesem Gerät“ (app.js:314), „Alles läuft auf diesem Gerät, keine Bilder verlassen es“ (app.js:872) -> ehrlich anpassen.
## Einschätzung
- Unverzichtbar & klein: dokumente (Rezept) + personen-Namen. Groß: Originale/Masken -> NICHT in eine Tabelle; wenn überhaupt, privater Datei-Speicher (Bucket) mit Zustimmung, Masken als PNG komprimiert.
- Biometrie (merkmal) nur mit ausdrücklicher Zustimmung in die Cloud (DSGVO Art. 9) – Vorschlag: nicht hochladen, auf neuer Adresse Referenzfotos neu wählen.
- Einhängen: sichereBald() = einzige Dokument-Schreibstelle (dort Cloud entprellt 3-5 s), raster.lege = Blob-Stelle; Start app.js:943 (offen) / zuletzt() 319.
- Übernahme: alle dokumente getAll + zugehörige Original-Blobs (nur wenn Bucket).
Aufwand: mittel bis groß (Blobs, Rezept ohne Original wertlos).
