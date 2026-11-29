# Fortschritt: Cloud-Speicher Backend (Supabase dbdnsryoivvezspgydpx)
Start: 29.11. (kein früherer Stand)
## Erledigt
- (noch nichts)
## Nächster Schritt
- get_project, list_tables, list_edge_functions lesen
## Stand 1 (gelesen)
- Projekt dbdnsryoivvezspgydpx = "synquenzer", ACTIVE_HEALTHY, eu-central-1. Bestehend: Funktionen ton-holen/ton-ticket/ton-fertig/krypto-wecker (nicht anfassen), Bucket ton-eingang (537 MB belegt von ~1 GB Free-Quote!), DB 17 MB.
- Konvention: Schema "privat" (anon/authenticated ohne USAGE), Zugriff nur per SUPABASE_DB_URL (npm:postgres@3.4.4). Muster in ton-ticket/gemeinsam.ts.
- Publishable key Name: "default" (sb_publishable_...), legacy "anon". Funktion wird verify_jwt=false (eigene Prüfung per Code).
- Befund vorhanden (nicht von mir, NICHT ändern): Advisor meldet private.* Tabellen ohne RLS; authenticated hat USAGE auf Schema private.
- Plan: Tabellen privat.speicher_code / speicher_stand (+eingang-Spalte für "seit") / speicher_datei (Reservierung) / speicher_drossel; Bucket "speicher" privat 50 MiB; Funktion "speicher".
- Code: 30 Zeichen Crockford-Base32 (6x5), 28 zufällig = 140 Bit + 2 Prüfzeichen. Hash = HMAC-SHA256(SPEICHER_PEPPER, "speicher-v1:"+code).
## Stand 2
- create_edge_function_secret braucht Eingabe durch Xander im Dashboard -> abgelaufen (Subagent kann nicht bestätigen).
  ENTSCHEIDUNG: Pepper als Vault-Secret "speicher_pepper" (in der DB erzeugt, nie im Klartext gesehen), Funktion liest NUR daraus (nie zwei Quellen -> sonst Codes ungültig).
- Bucket ton-eingang belegt schon 537 MB von 1 GB -> globale Grenze Dateien 900 MB (wie Ton-Post), DB-Grenze 400 MB.
- Dateien: backend/001_speicher.sql (Migration), backend/speicher/index.ts (Funktion), backend/test.sh (Test)
## Stand 3
- Geschrieben: backend/001_speicher.sql, backend/speicher/index.ts (Syntax ok per esbuild+node --check), _check/codetest.mjs (Prüfzeichen: 20000 Codes, 0 Fehler bei Tippfehler/Dreher).
- Nächster Schritt: Migration anwenden, Vault-Pepper anlegen, Funktion deployen, test.sh.
## Stand 4
- Migration speicher_cloud_v1 angewendet (4 Tabellen in privat + Bucket speicher). Vault-Secret speicher_pepper angelegt (64 Hex, in DB erzeugt, nie angezeigt).
- Nächster Schritt: Funktion deployen (verify_jwt=false), dann test.sh.
## Stand 5
- index.ts: Regex-Zeile auf ‐-― (ASCII) umgestellt, Syntax ok. Deploy-Versuch 1: Supabase-MCP "Bad Gateway" (Funktion NICHT angekommen, 404). Erneut versuchen.
- Inzwischen: backend/test.sh schreiben.
## Stand 6
- Funktion speicher v1 deployed (verify_jwt=false). Testskript: backend/test_runde.py (Ergebnis -> backend/test-ergebnis.txt).
## Stand 7
- Testrunde 1 (v1): 48 OK, 1 Fehler: Anfrage > 8 MB hängt (früher 413 ohne Body zu lesen). Fix in index.ts (Body immer lesen, ab 64 MB abbrechen), VERSION 1.1. Nächster Schritt: v2 deployen, Test erneut (auch --region), Testdaten aus Lauf 0 (abgebrochen) per SQL löschen.
- Latenz von hier (USA?) Median ~0,7 s je Anfrage -> mit ?forceFunctionRegion=eu-central-1 vergleichen.
- v2 deployed (Body-Fix, VERSION 1.1). Test läuft.
## Stand 8
- Testrunde v2 mit ?forceFunctionRegion=eu-central-1: 49 OK, 0 Fehler (backend/test-ergebnis-region.txt). Median 321 ms (von hier), ohne Region 1294 ms (test-ergebnis.txt, v1).
- Nächster Schritt: Testdaten-Reste (Lauf 0 abgebrochen) per SQL prüfen/löschen, get_advisors security, BACKEND.md.
## Stand 9
- Testdaten gelöscht (0 Codes, 0 Stände, 0 Dateien, 0 Objekte, 0 Drossel).
- Advisors security: für meine Tabellen nur INFO rls_enabled_no_policy -> Migration speicher_cloud_v1_kein_direktzugriff (restriktive Deny-Policies). Rest = Altbestand (SECURITY DEFINER in public, Leaked-Password-Schutz aus) -> nur melden, nicht ändern.
- Nächster Schritt: Advisors erneut prüfen, BACKEND.md schreiben, sichern.
## Stand 10 (FERTIG)
- BACKEND.md geschrieben: arbeit/speicher/BACKEND.md. Mini-Check nach Policy-Migration ok (backend/mini_check.py), DB danach leer.
- Performance-Advisor: nichts zu den neuen Tabellen.
- Offen (nur melden): Pepper im Vault statt Edge-Secret (Grund: Dashboard-Eingabe nötig), Platz 1 GB geteilt (537 MB Ton-Post), Backups Free-Plan, Altbefunde Advisors.
