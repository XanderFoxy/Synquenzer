// Adversariale Kurzprüfung 4.94 (Gesang-Fähnchen im Transport): Tempo-Wechsel, Clip-Wechsel, Clip-Länge, Song mitten im Bereich, Song-Loop-Wrap.
// node adv1.cjs <W> <H>
const {chromium, sleep, open, setup, openEd} = require('./lib.cjs');
const W = +(process.argv[2] || 428), H = +(process.argv[3] || 926), WER = process.argv[4] || 'neu';
let fail = 0, n = 0;
const ok = (name, c, x) => { n++; console.log((c ? 'OK     ' : 'FEHLER ') + name + (x !== undefined ? '  ' + JSON.stringify(x).slice(0, 700) : '')); if (!c) fail++; };
const near = (a, b, e) => Math.abs(a - b) <= (e || 1e-6);
(async () => {
  const b = await chromium.launch();
  const {p, errs} = await open(b, WER, W, H);
  await p.evaluate(() => {
    window.__src = [];
    const st = AudioBufferSourceNode.prototype.start, sp = AudioBufferSourceNode.prototype.stop, cn = AudioNode.prototype.connect;
    AudioNode.prototype.connect = function (d) { try { if (d instanceof AudioParam) this.__env = 1; } catch (e) {} return cn.apply(this, arguments); };
    AudioBufferSourceNode.prototype.start = function (when, off) { try { if (!this.__env && this.buffer && this.buffer.duration > 7 && this.buffer.sampleRate >= 8000) { this.__r = {when, off: off || 0, stop: null, bpm: S.bpm, st: R.startTime}; __src.push(this.__r); } } catch (e) {} return st.apply(this, arguments); };
    AudioBufferSourceNode.prototype.stop = function (when) { try { if (this.__r) this.__r.stop = when == null ? this.context.currentTime : Math.max(when, this.context.currentTime); } catch (e) {} return sp.apply(this, arguments); };
  });
  // Quellen in Schlägen der AKTUELLEN Zeitachse (nach Tempo-Wechsel: neue startTime/spb)
  const dump = () => p.evaluate(() => { const sp = spb(), T0 = R.startTime, bt = t => +((t - T0) / sp).toFixed(3); return __src.map(x => ({b: bt(x.when), off: +x.off.toFixed(3), e: x.stop == null ? null : bt(x.stop), t: +x.when.toFixed(3), te: x.stop == null ? null : +x.stop.toFixed(3)})).sort((a, b) => a.t - b.t); });
  const warm = async () => { await p.evaluate(() => { for (const id of Object.keys(S.takes)) { const a = {take: id, in: 2, out: 6, at: 0}; tkPlayBuf(id, a) || tkLoad(id); } }); await sleep(800); };
  const waitBeat = async (bb, maxMs) => { const t0 = Date.now(); while (Date.now() - t0 < (maxMs || 20000)) { const x = await p.evaluate(() => R.playing ? t2b(AU.ctx.currentTime) : -99); if (x >= bb) return x; await sleep(20); } return null; };

  // ---------- T: Tempo-Wechsel 120 → 90 mitten in Runde 1 (Matrix) ----------
  let s = await setup(p, {post: 1}); await warm();
  await p.evaluate(st => { R.slot[st] = 0; __src.length = 0; VL2.log.length = 0; p482Arm(); play(); }, s.st);
  await waitBeat(4.2); await p.evaluate(() => setBpm(90));
  await waitBeat(24.5, 25000);
  let d = await dump(); const sp90 = 60 / 90, pre = .5;
  // Runde 2: C = 8 → Vorlauf ab 8 − 0,5 s/0,667 = 7,25; Runde 3: 15,25
  const r2 = d.find(x => x.b > 6 && x.b < 9), r3 = d.find(x => x.b > 14 && x.b < 17);
  ok('T: nach Tempo-Wechsel beginnt Runde 2 am Vorlauf (Schlag 8 − 0,5 s = 7,25 bei 90 BPM, Aufnahme 1,5 s)', r2 && near(r2.b, 8 - pre / sp90, .01) && near(r2.off, 1.5, 2e-3), {r2, d});
  ok('T: Runde 3 ebenso (15,25), Abstand 8 Schläge', r3 && near(r3.b, 16 - pre / sp90, .01) && near(r3.off, 1.5, 2e-3), r3);
  ok('T: keine doppelte Quelle je Runde', d.filter(x => x.b > 6 && x.b < 9).length === 1 && d.filter(x => x.b > 14 && x.b < 17).length === 1, d.map(x => x.b));
  ok('T: Runde 2 klingt bis zum Ende-Fähnchen (Wellenform-Ende 7,3 s ⇒ 8 + 5,3 s/0,667 = 15,95)', r2 && r2.e != null && near(r2.e, 8 + 5.3 / sp90, .05), r2);
  await p.evaluate(() => { stop(); setBpm(120); }); await sleep(1300);

  // ---------- K: Clip-Wechsel (Loop-Wechsel) während der Vorlauf der nächsten Runde schon klingt ----------
  s = await setup(p, {post: 1}); await warm();
  // zweiter Clip in derselben Spur (gleicher Take, ohne Vorlauf: at 0, vl3s 0, Modus aus)
  await p.evaluate(st => { const c0 = S.tracks[st].clips[0]; S.tracks[st].clips[1] = {len: 2, key: S.key, notes: [], audio: Object.assign({}, c0.audio), vorlaufModus: 'aus'}; clipChanged(st, 1); }, s.st);
  await p.evaluate(st => { R.slot[st] = 0; __src.length = 0; VL2.log.length = 0; p482Arm(); play(); }, s.st);
  await waitBeat(7.3); await p.evaluate(st => launch(st, 1), s.st); // Vorlauf von Runde 2 klingt seit 7,0
  await waitBeat(12); d = await dump();
  const k2 = d.find(x => near(x.b, 7, .02));
  ok('K: Wechsel während des Vorlaufs: Vorlauf der Runde 2 wird sofort weich beendet (kein Gesang des alten Clips über die 1 des neuen)', k2 && k2.e != null && k2.e < 7.6, {k2, d});
  const k1 = d.find(x => near(x.b, -1, .02));
  ok('K: Runde 1 des alten Clips endet beim Wechsel (Schlag 8 + 50-ms-Blende)', d.filter(x => x.b < 7 && x.off < 5.9).every(x => x.e != null && x.e <= 8.15), d);
  const kn = d.find(x => near(x.b, 8, .02));
  ok('K: neuer Clip beginnt an der 1 (Schlag 8, Aufnahme 2,0 s)', kn && near(kn.off, 2, 2e-3), kn);
  await p.evaluate(() => stop()); await sleep(1300);

  // ---------- K2: Clip-Wechsel VOR dem Vorlauf (Schlag 5): kein Vorlauf der alten Runde 2 ----------
  s = await setup(p, {post: 1}); await warm();
  await p.evaluate(st => { const c0 = S.tracks[st].clips[0]; S.tracks[st].clips[1] = {len: 2, key: S.key, notes: [], audio: Object.assign({}, c0.audio), vorlaufModus: 'aus'}; clipChanged(st, 1); }, s.st);
  await p.evaluate(st => { R.slot[st] = 0; __src.length = 0; VL2.log.length = 0; p482Arm(); play(); }, s.st);
  await waitBeat(5); await p.evaluate(st => launch(st, 1), s.st);
  await waitBeat(12); d = await dump();
  ok('K2: Wechsel vor dem Vorlauf: keine Vorlauf-Quelle bei Schlag 7', !d.some(x => near(x.b, 7, .05)), d);
  await p.evaluate(() => stop()); await sleep(1300);

  // ---------- Z: Clip-Länge ändern während der Wiedergabe (2 → 4 Takte, Loop-Länge) ----------
  s = await setup(p, {post: 1}); await warm();
  await p.evaluate(st => { R.slot[st] = 0; __src.length = 0; VL2.log.length = 0; p482Arm(); play(); }, s.st);
  await waitBeat(3); await p.evaluate(st => { const c = S.tracks[st].clips[0]; c.len = 4; clipChanged(st, 0); if (R.playing) tkTrackResync(st); }, s.st);
  await waitBeat(18); d = await dump();
  ok('Z: Loop 4 Takte: kein Vorlauf bei Schlag 7, nächste Runde am Vorlauf bei 15 (16 − 1)', !d.some(x => near(x.b, 7, .05)) && d.some(x => near(x.b, 15, .02) && near(x.off, 1.5, 2e-3)), d);
  await p.evaluate(st => { stop(); S.tracks[st].clips[0].len = 2; clipChanged(st, 0); }, s.st); await sleep(1300);

  // ---------- S: Song ab Takt 2 (mitten im Bereich, 2. Runde) ----------
  s = await setup(p, {post: 1}); await warm();
  await p.evaluate(st => {
    const sg = songEnsure(); sg.bars = 6; for (let t = 0; t < sg.lanes.length; t++) sg.lanes[t] = []; while (sg.lanes.length < NT()) sg.lanes.push([]);
    sg.lanes[st] = [{bar: 0, slot: 0}, {bar: 4, slot: -1}]; if (sg.vox) sg.vox = []; if (sg.loop) sg.loop.on = false; UI.dirty.song = true;
    __src.length = 0; G3.log.length = 0; VL2.log.length = 0; songPlayStart(2);
  }, s.st);
  await waitBeat(9.5); d = await dump();
  const lead = await p.evaluate(() => ({g10: R.g10aLead, sb: R.schedBeat}));
  const s1 = d[0];
  ok('S: Song ab Takt 2: erste Quelle beginnt am Vorlauf (Schlag −1, Aufnahme 1,5 s) oder an der 1 (0, 2,0 s) – nie mitten im Vorlauf', !d.some(x => x.off > 1.5 + 3e-3 && x.off < 2 - 3e-3 && x.b < 0) && d.some(x => (near(x.b, -1, .02) && near(x.off, 1.5, 3e-3)) || (near(x.b, 0, .02) && near(x.off, 2, 3e-3))), {s1, lead, d});
  await p.evaluate(() => { if (R.playing) stop(); }); await sleep(1300);

  // ---------- SL: Song-Loop Takt 0–4 (Clip 2 Takte), Wrap: Runde nach dem Wrap mit Vorlauf ----------
  await p.evaluate(st => {
    const sg = S.song; sg.loop = Object.assign(sg.loop || {}, {on: true, a: 0, b: 4}); UI.dirty.song = true;
    __src.length = 0; G3.log.length = 0; VL2.log.length = 0; songPlayStart(0);
  }, s.st);
  await waitBeat(26, 30000); d = await dump();
  const sl = await p.evaluate(() => ({log: VL2.log.concat(G3.log).slice(-30), sp: R.songPlay && {off: R.songPlay.off, wrapAt: R.songPlay.wrapAt}}));
  ok('SL: Song-Loop: in jedem Durchgang Runden mit Vorlauf (Aufnahme 1,5 s) – 4 Starts bis Schlag 26 (−1, 7, 15, 23)', [-1, 7, 15, 23].every(bb => d.some(x => near(x.b, bb, .03) && near(x.off, 1.5, 3e-3))), {d, sl});
  ok('SL: keine Doppel-Quellen (zwei Starts zur selben Zeit)', d.every((x, k) => !k || !near(x.t, d[k - 1].t, 1e-3)), d.map(x => x.b));
  await p.evaluate(() => { if (R.playing) stop(); if (S.song.loop) S.song.loop.on = false; }); await sleep(800);

  ok('keine Konsolenfehler', errs.length === 0, errs.slice(0, 6));
  console.log(`adv1 ${W}x${H}: ${n - fail}/${n} OK`);
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
