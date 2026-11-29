// Synquenzer 4.94 – Gesang-Fähnchen im HAUPT-Transport: node test494.cjs <basis|neu> <w> <h> <maus|touch>
// Test-WAV: Vorlauf-Takt (Auftakt-Ton ab 1,5 s), 4 s Ton (= 2 Takte bei 120 BPM, a.in 2 s, a.out 6 s), 1 s Nachlauf, 0,3 s Stille (Ende der Wellenform 7,3 s).
// Prüft: ▶ oben bei offenem Gesang-Editor spielt diesen Clip; jede Runde ab dem Vorlauf-Fähnchen bis zum Ende-Fähnchen; Runde = Clip-Länge (taktgleich);
// Marke immer im Fähnchen-Bereich und = Stelle der klingenden Runde (Ton = Bild); Magnet „Loop-Ende minus Vorlauf“; „▸ einmal“ und Clips ohne Vorlauf wie bisher.
const {chromium, sleep, open, setup, openEd, geo} = require('./lib.cjs');
const wer = process.argv[2] || 'neu', W = +(process.argv[3] || 428), H = +(process.argv[4] || 926), how = process.argv[5] || 'touch';
let fail = 0, n = 0; const out = {wer, W, H, how, checks: []};
const ok = (name, c, x) => { n++; console.log((c ? 'OK     ' : 'FEHLER ') + name + (x !== undefined ? '  ' + JSON.stringify(x).slice(0, 600) : '')); if (!c) fail++; out.checks.push({name, ok: !!c, x}); };
const near = (a, b, e) => Math.abs(a - b) <= (e || 1e-6);

(async () => {
  const b = await chromium.launch();
  const {p, errs, T, M} = await open(b, wer, W, H);
  const tap = async (x, y) => { if (how === 'maus') { await p.mouse.click(x, y); } else { await T.down(x, y); await sleep(40); await T.up(); } };
  const drag = (x0, y0, x1, st) => how === 'maus' ? M.drag(x0, y0, x1, st) : T.drag(x0, y0, x1, st);
  // Mitschrift: jede Quelle der Aufnahme (Start, Stelle, Stopp) und jede gemalte Marke mit dem hörbaren Schlag desselben Bildes
  await p.evaluate(() => {
    window.__src = [];
    const st = AudioBufferSourceNode.prototype.start, sp = AudioBufferSourceNode.prototype.stop, cn = AudioNode.prototype.connect;
    AudioNode.prototype.connect = function (d) { try { if (d instanceof AudioParam) this.__env = 1; } catch (e) {} return cn.apply(this, arguments); };
    AudioBufferSourceNode.prototype.start = function (when, off) { try { if (!this.__env && this.buffer && this.buffer.duration > 7 && this.buffer.sampleRate >= 8000) { this.__r = {when, off: off || 0, stop: null}; __src.push(this.__r); } } catch (e) {} return st.apply(this, arguments); };
    AudioBufferSourceNode.prototype.stop = function (when) { try { if (this.__r) this.__r.stop = when == null ? this.context.currentTime : Math.max(when, this.context.currentTime); } catch (e) {} return sp.apply(this, arguments); };
    window.__ph = []; window.__bA = null;
    const of = window.vx1rFrame; window.vx1rFrame = function (bAud) { window.__bA = bAud; return of.apply(this, arguments); };
  });
  const s = await setup(p, {post: 1});
  await openEd(p, s.st);
  await p.evaluate(() => { VL3.shown = true; ED.roll.fitView('clip'); VTR.sig = ''; VL3.sig = ''; });
  await p.evaluate(() => { const o = ED.roll.playhead; ED.roll.playhead = function (bb, pre) { if (R.playing && window.__bA != null) __ph.push([__bA, bb]); return o.apply(this, arguments); }; });
  await sleep(400);
  const info = await p.evaluate(st => { const c = S.tracks[st].clips[0]; return {mode: vl2ModeOf(c), stored: c.vorlaufModus || null, slot: R.slot[st], lbl: document.querySelector('.vl3t') && document.querySelector('.vl3t').textContent, rg: vtrRange()}; }, s.st);
  out.info = info;
  const playXY = await p.evaluate(() => { const r = document.querySelector('#bPlay').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });

  // eine Wiedergabe: Play antippen, warten, Stopp; liefert Quellen (in Schlägen) und Marken
  async function run(ms, label) {
    await p.evaluate(() => { __src.length = 0; __ph.length = 0; VL2.log.length = 0; });
    await tap(playXY[0], playXY[1]);
    await sleep(ms);
    const r = await p.evaluate(st => {
      const sp = spb(), T0 = R.startTime, bt = t => (t - T0) / sp;
      return {sp, slot: R.slot[st], lead: P482.lead, src: __src.map(x => ({b: +bt(x.when).toFixed(4), off: +x.off.toFixed(4), e: x.stop == null ? null : +bt(x.stop).toFixed(4), when: x.when})),
        ph: __ph.slice(), log: VL2.log.slice(), rg: vtrRange()};
    }, s.st);
    await tap(playXY[0], playXY[1]); await sleep(1300);
    r.label = label; (out.runs = out.runs || []).push({label, src: r.src, lead: r.lead, rg: r.rg, phN: r.ph.length, log: r.log});
    return r;
  }
  // Marke gegen die neueste klingende Runde (Ton = Bild), Halt am Ende-Fähnchen in der Pause
  function bild(r, inS) {
    const rs = r.src.slice().sort((a, b) => a.b - b.b), E = r.rg.E, S = r.rg.S; let worst = 0, nn = 0, out0 = 0, hold = 0, wrap = 0, prev = null, maxB = -9;
    for (const [bA, bb] of r.ph) {
      if (bb == null || bb === -1 && bA < rs[0].b) { prev = null; continue; }
      let q = null; for (const x of rs) if (x.b <= bA + 1e-9) q = x;
      if (!q) continue;
      let exp = (q.off - inS) / r.sp + (bA - q.b); if (exp > E) { exp = E; hold++; }
      worst = Math.max(worst, Math.abs(exp - bb)); nn++;
      if (bb < S - 1e-6 || bb > E + 1e-6) out0++;
      if (prev != null && bb < prev - 1) wrap++;
      prev = bb; maxB = Math.max(maxB, bb);
    }
    return {worst: +worst.toFixed(5), n: nn, ausserhalb: out0, halt: hold, spruenge: wrap, maxB: +maxB.toFixed(3), S, E};
  }

  // ---------- A: Standard (Vorlauf erkannt, kein Schnitt): Transport-Play spielt den Clip, Runde = −1 … 10,6 Schläge, alle 8 Schläge ----------
  ok('Clip mit Vorlauf: Standard ist jetzt „↻ gefaltet“ (nicht gespeichert, nur Standard)', wer === 'basis' || (info.mode === 'gefaltet' && info.stored === null && /gefaltet/.test(info.lbl || '')), info);
  ok('Spur hatte keinen aktiven Clip (Ausgangslage)', info.slot === -1, info.slot);
  let r = await run(12600, 'A');
  out.A = {src: r.src, lead: r.lead};
  ok('▶ oben (' + how + ') bei offenem Gesang-Editor spielt genau diesen Clip', r.slot === 0, {slot: r.slot});
  if (wer !== 'basis') {
    const rs = r.src.slice().sort((a, b) => a.b - b.b);
    ok('A: Vorlauf vor dem Start (1 Schlag)', r.lead === 1, r.lead);
    ok('A: Runde 1 beginnt am Vorlauf-Fähnchen (Schlag −1, Aufnahme 1,5 s)', rs.length && near(rs[0].b, -1, 2e-3) && near(rs[0].off, 1.5, 1e-3), rs[0]);
    ok('A: Runde 2 und 3 beginnen wieder am Vorlauf (Schlag 7 und 15 = Loop-Ende minus Vorlauf, Aufnahme 1,5 s)', rs.length >= 3 && near(rs[1].b, 7, 2e-3) && near(rs[2].b, 15, 2e-3) && near(rs[1].off, 1.5, 1e-3) && near(rs[2].off, 1.5, 1e-3), rs.slice(0, 4));
    ok('A: taktgleich – Abstand der Runden genau 8 Schläge (Clip-Länge)', rs.length >= 3 && rs.every((x, k) => !k || near(x.b - rs[k - 1].b, 8, 2e-3)), rs.map(x => x.b));
    ok('A: jede Runde klingt bis zum Ende-Fähnchen = Ende der Wellenform (Schlag 10,6 nach ihrer 1)', rs.slice(0, 2).every(x => x.e != null && near(x.e - (x.b + 1), 10.6, .02)), rs.slice(0, 2).map(x => [x.b, x.e]));
    const bA = bild(r, 2); out.A.bild = bA;
    ok('A: Marke nie außerhalb der Fähnchen (−1 … 10,6)', bA.n > 60 && bA.ausserhalb === 0, bA);
    ok('A: Ton = Bild – Marke = Stelle der neuesten klingenden Runde (≤ 0,01 Schlag)', bA.n > 60 && bA.worst <= .01, bA);
    ok('A: Marke springt am Vorlauf der nächsten Runde zurück (≥ 2×)', bA.spruenge >= 2, bA);
  }

  // ---------- B: Magnet „Loop-Ende minus Vorlauf“ (Schlag 7) per ' + how + ', dann Runde lückenlos ----------
  await p.evaluate(() => { ED.roll.fitView('clip'); VTR.sig = ''; VL3.sig = ''; }); await sleep(400);
  let g = await geo(p);
  const x7 = (7 - g.x0) * g.ppb + g.main.l;
  // Hilfslinie während des Ziehens
  let guide = null;
  if (how === 'maus') { await p.mouse.move(g.eh.cx, g.eh.cy); await p.mouse.down(); for (let k = 1; k <= 10; k++) { await p.mouse.move(g.eh.cx + (x7 + 3 - g.ep.cx) * k / 10, g.eh.cy); await sleep(20); } }
  else { await T.down(g.eh.cx, g.eh.cy); for (let k = 1; k <= 10; k++) { await T.move(g.eh.cx + (x7 + 3 - g.ep.cx) * k / 10, g.eh.cy); await sleep(20); } }
  await sleep(150);
  guide = await p.evaluate(() => { const l = document.querySelector('.vtrr'), t = document.querySelector('.vtrrt'); if (!l) return null; const r = l.getBoundingClientRect(), q = t.getBoundingClientRect(), m = ED.roll.el.main.getBoundingClientRect(); return {hidden: l.hidden, x: r.left, txt: t.textContent, th: t.hidden, tl: q.left, tr: q.right, ml: m.left, mr: m.right}; });
  if (how === 'maus') await p.mouse.up(); else await T.up();
  await sleep(300);
  g = await geo(p);
  if (wer !== 'basis') {
    ok('B: Hilfslinie „nächste Runde“ beim Ziehen sichtbar an Schlag 7, Text ganz im Bild', guide && !guide.hidden && Math.abs(guide.x + 1 - x7) < 2.5 && guide.tl >= guide.ml - .5 && guide.tr <= guide.mr + .5, {guide, x7});
    ok('B: Ende rastet an „Loop-Ende minus Vorlauf“ ein (Aufnahme 5,5 s)', g.vt && near(g.vt.e, 5.5, 1e-4), {vt: g.vt, et: g.et});
    ok('B: Hilfslinie nach dem Loslassen weg', await p.evaluate(() => document.querySelector('.vtrr').hidden));
  }
  r = await run(9200, 'B');
  if (wer !== 'basis') {
    const rs = r.src.slice().sort((a, b) => a.b - b.b);
    ok('B: Runde endet genau dort, wo der Vorlauf der nächsten beginnt (lückenlos, ohne Überlappung)', rs.length >= 2 && rs[0].e != null && near(rs[0].e, rs[1].b, .02) && near(rs[1].b, 7, 2e-3), rs.slice(0, 3));
    const bB = bild(r, 2);
    ok('B: Marke im Bereich (−1 … 7) und = Klang', bB.n > 40 && bB.ausserhalb === 0 && bB.worst <= .01 && bB.maxB <= 7 + 1e-6, bB);
  }

  // ---------- C: Ende früher (Schlag 4) → Pause bis zum nächsten Vorlauf, Marke wartet am Ende-Fähnchen ----------
  await p.evaluate(() => { const x = vtrRef(); vtrSet(x.t, x.s, {e: 4}, 'test'); });
  r = await run(9200, 'C');
  if (wer !== 'basis') {
    const rs = r.src.slice().sort((a, b) => a.b - b.b);
    ok('C: Runde klingt −1 … 4, nächste ab 7 (Pause dazwischen)', rs.length >= 2 && near(rs[0].e, 4, .02) && near(rs[1].b, 7, 2e-3), rs.slice(0, 3));
    const bC = bild(r, 2);
    ok('C: Marke hält in der Pause am Ende-Fähnchen (nie dahinter) und läuft dann ab dem Vorlauf weiter', bC.halt > 5 && bC.ausserhalb === 0 && bC.worst <= .01 && bC.spruenge >= 1, bC);
  }

  // ---------- D: Vorlauf-Fähnchen auf 2 Schläge (1 s), Ende ganze Länge ----------
  await p.evaluate(() => { const x = vtrRef(); vtrSet(x.t, x.s, {e: null}, 'test'); vl3Set(x.t, x.s, 1); });
  r = await run(9200, 'D');
  if (wer !== 'basis') {
    const rs = r.src.slice().sort((a, b) => a.b - b.b);
    ok('D: Vorlauf 2 Schläge: Start bei −2, nächste Runde bei 6 (ab Aufnahme 1,0 s)', r.lead === 2 && rs.length >= 2 && near(rs[0].b, -2, 2e-3) && near(rs[1].b, 6, 2e-3) && rs.every(x => near(x.off, 1, 1e-3)), {lead: r.lead, rs: rs.slice(0, 3)});
    const bD = bild(r, 2);
    ok('D: Marke im Bereich (−2 … 10,6) und = Klang', bD.n > 40 && bD.ausserhalb === 0 && bD.worst <= .01, bD);
  }

  // ---------- E: „▸ einmal“ bleibt wählbar und wie bisher ----------
  const md = await p.evaluate(() => { const x = vtrRef(); vl2SetMode(x.t, x.s, 'einmal'); return {mode: vl2ModeOf(x.c), stored: x.c.vorlaufModus, clean: cleanClip(x.c).vorlaufModus, saved: (() => { try { return SQStore.buildProjectFile(S, null, VERSION).project ? 'p' : 'x'; } catch (e) { return 'err ' + e.message; } })()}; });
  ok('E: „▸ einmal“ gewählt und gespeichert (auch wenn gefaltet Standard wäre)', wer === 'basis' || (md.mode === 'einmal' && md.stored === 'einmal' && md.clean === 'einmal'), md);
  r = await run(9200, 'E');
  if (wer !== 'basis') {
    const rs = r.src.slice().sort((a, b) => a.b - b.b);
    ok('E: einmal: Vorlauf nur beim Start (−2), danach ab der 1 (Schlag 8, Aufnahme 2,0 s), Runde endet am Loop-Ende wie bisher', rs.length >= 2 && near(rs[0].b, -2, 2e-3) && near(rs[1].b, 8, 2e-3) && near(rs[1].off, 2, 1e-3) && near(rs[0].e, 8, .02), rs.slice(0, 3));
    const bE = bild(r, 2);
    ok('E: Marke im Bereich', bE.ausserhalb === 0, bE);
  }
  await p.evaluate(() => { const x = vtrRef(); vl2SetMode(x.t, x.s, 'gefaltet'); });

  ok('keine Konsolenfehler', errs.length === 0, errs.slice(0, 5));
  await p.screenshot({path: `${__dirname}/shot-${wer}-${W}x${H}-${how}.png`});
  out.fail = fail; out.n = n;
  require('fs').writeFileSync(`${__dirname}/res-${wer}-${W}x${H}-${how}.json`, JSON.stringify(out, null, 1));
  console.log(`${wer} ${W}x${H} ${how}: ${n - fail}/${n} OK`);
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
