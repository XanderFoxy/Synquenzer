# Synq 4.99.1 Fähnchen-Taktgrid
- [x] Sicherung nach .sicherung/synq-vor-4991/ (index.html md5 94bd084f...)
- [x] Analyse (Zeilen in 4.99.0): VL3 71930-72132 (Vorlauf, vl3Pos/vl3Auto/Drag q=1/16), VTRIM 72133-72420 (vtrGeo wE=Notenende, vtrSnap Magnet wE, Stick an wE),
      VRN 72421-72496 (vrnSpec E ohne Schnitt = a.out+postCap+.5 -> Leerlauf), vrnPre, vl2PreOf 71737; Editor-▶ vx1rRound ~115260 (Runde gekürzt am Buffer-Ende -> Timing!)
- Plan: vtqEndB (Auto-Ende = Taktstrich nach Nachlauf, mind. Loop-Ende), vtqPreQ (Vorlauf auf Takt, ausser v3e), vtrSnap Takt/fein (Zoom ppb>=60 Schläge, >=160 App-Raster, langes Halten 450ms),
  hi = Taktstrich nach Wellenende; vx1rRound Runde voll lang (Stille hinter Aufnahme)
- Tests: Vorlage adv4990b/g/{lib,test494,adv1,adv2}.cjs -> s4991/t/
- [ ] apply.py + Bausteine in s4991/
- [x] s4991/apply.py + b_vtq.js gebaut -> s4991/neu.html (md5 6be6b939..., zweimal gleich), chk.py: 39 Blöcke node --check ok, MS 2000 1x, live-Zeile 1x
- [ ] Tests s4991/t/ (Server Port 8812, srv/neu + srv/basis)
- Server: s4991/srv (neu/basis), python http.server 8812; Tests in s4991/t (lib.cjs Port 8812); test494.cjs angepasst (Vorlauf 1 Takt -4, Ende 12, B-Magnet Schlag 4, C e=3s)
- [x] test494 angepasst: neu 428 touch 25/25 OK
- [ ] test4991.cjs (N0 auto-Fähnchen nach Speichern/Öffnen, N1 Ende Takt hinter Wellenende, N2 Halten=Zählzeit + Vorlauf, N3 Editor-▶ 16 Schläge, N4 kein Leerlauf, N5 Klang bitgleich via klang-<wer>-*.json) – basis 428 touch gelaufen
- [x] test494 neu 428 touch, 926 touch, 926 maus je 25/25; test4991 neu 428 touch 18/18 (N5 bitgleich gg. basis)
- [x] rauch4991 (428x926, 926x428, 760x1000) alles OK; changes-4991.md Entwurf (TESTTABELLE noch füllen)
- [x] Fix vtqEndB (Tempowechsel: Stück kürzer als Clip -> Taktstrich nach Stück+Nachlauf), adv1 K2 angepasst; neu.html md5 4e50fa03...; ALLE Tests neu laufen lassen (log2-*)
- [x] Rerun alle grün: test494 3x25/25, test4991 3x18/18, adv1 13/13, adv2 9/9
- [x] FERTIG: finish.py -> arbeit/synq/index.html (md5 4e50fa0362b379f04fef3499f06ce692), version.json 4.99.1, CHANGES-V3.md-Eintrag 4.99.1 oben (mit Prüfer-Teil + Bitte prüfen); Rauchtest 3 Größen OK. Nichts veröffentlicht, kein git.
