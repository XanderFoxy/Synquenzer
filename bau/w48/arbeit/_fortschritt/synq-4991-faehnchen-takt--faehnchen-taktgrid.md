# Synq 4.99.1 Fähnchen-Taktgrid
- [x] Sicherung nach .sicherung/synq-vor-4991/ (index.html md5 94bd084f...)
- [x] Analyse (Zeilen in 4.99.0): VL3 71930-72132 (Vorlauf, vl3Pos/vl3Auto/Drag q=1/16), VTRIM 72133-72420 (vtrGeo wE=Notenende, vtrSnap Magnet wE, Stick an wE),
      VRN 72421-72496 (vrnSpec E ohne Schnitt = a.out+postCap+.5 -> Leerlauf), vrnPre, vl2PreOf 71737; Editor-▶ vx1rRound ~115260 (Runde gekürzt am Buffer-Ende -> Timing!)
- Plan: vtqEndB (Auto-Ende = Taktstrich nach Nachlauf, mind. Loop-Ende), vtqPreQ (Vorlauf auf Takt, ausser v3e), vtrSnap Takt/fein (Zoom ppb>=60 Schläge, >=160 App-Raster, langes Halten 450ms),
  hi = Taktstrich nach Wellenende; vx1rRound Runde voll lang (Stille hinter Aufnahme)
- Tests: Vorlage adv4990b/g/{lib,test494,adv1,adv2}.cjs -> s4991/t/
- [ ] apply.py + Bausteine in s4991/
