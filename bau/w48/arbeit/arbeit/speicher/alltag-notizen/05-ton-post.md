# Ton-Post (veröffentlicht: push HEAD:ton-post/, Commit 82baa198; arbeit/ton-post: nur ton.js anders = Rückkehr-Fix, Speicher gleich) – Notizen
Kein Service Worker, kein IDB, keine Cookies. Helfer ls (ton.js:14-18). Backend schon Cloud: API Supabase Edge Functions (ton.js:6, fetch 238), Audio-Teile 16 MB direkt in privaten Speicher.
- localStorage ton-post-code = Zugangscode (GEHEIMNIS) ton.js:10/215/217/220/449/472 -> NICHT in eine Tabelle; auf neuer Adresse einmal neu eingeben (oder per #-Link übergeben, wie Mein Vorteil #ntfy=)
- localStorage ton-post-stand-1 {v:1, sha{datei-schlüssel: Prüfsumme}, dateien{schlüssel:{satzId,nr,uploads[signierte URLs 2 h],da'0101',teile,groesse,flac,bis,angekommen}}, name} (<=400+400 Einträge, typ. 1-30 KB, max ~200 KB) – merke() Z.20-25; Schreibrate: nach JEDEM hochgeladenen Teil (Z.398) + Name beim Tippen (Z.223, ohne Entprellung)
  -> nur gerätegebunden sinnvoll (Fortsetzen braucht dieselbe Datei auf demselben Gerät; signierte URLs = Geheimnis). Der Server kennt angekommene Sätze schon.
- Unverzichtbar für die Cloud: nichts Zusätzliches (Audio liegt schon im Supabase-Speicher; Server ist die Wahrheit). Allenfalls stand.name (letzter Songname).
Einhängen (falls gewünscht): merke() Z.20 = einzige Schreibstelle; Start Z.19 (stand) + codeAnsicht Z.217.
Gefahr bei Ursprungswechsel: offene, halb hochgeladene Sätze können auf der neuen Adresse nicht fortgesetzt werden -> vorher fertig hochladen; Code neu eingeben.
Aufwand: keiner (nur Umzugshinweis + Code-Übergabe).
