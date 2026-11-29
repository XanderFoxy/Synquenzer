// Song-Loop-Wrap und Song-Start mitten im Bereich: node adv2.cjs <wer>
const {chromium, sleep, open, setup} = require('./lib.cjs');
const wer = process.argv[2] || 'neu';
let fail = 0, n = 0;
const ok = (name, c, x) => { n++; console.log((c ? 'OK     ' : 'FEHLER ') + name + (x !== undefined ? '  ' + JSON.stringify(x).slice(0, 900) : '')); if (!c) fail++; };
const near = (a, b, e) => Math.abs(a - b) <= (e || 1e-6);
(async () => {
  const b = await chromium.launch();
  const {p, errs} = await open(b, wer, 428, 926);
  await p.evaluate(() => {
    window.__src = [];
    const st = AudioBufferSourceNode.prototype.start, sp = AudioBufferSourceNode.prototype.stop, cn = AudioNode.prototype.connect;
    AudioNode.prototype.connect = function (d) { try { if (d instanceof AudioParam) this.__env = 1; } catch (e) {} return cn.apply(this, arguments); };
    AudioBufferSourceNode.prototype.start = function (when, off) { try { if (!this.__env && this.buffer && this.buffer.duration > 7 && this.buffer.sampleRate >= 8000) { this.__r = {when, off: off || 0, stop: null}; __src.push(this.__r); } } catch (e) {} return st.apply(this, arguments); };
    AudioBufferSourceNode.prototype.stop = function (when) { try { if (this.__r) this.__r.stop = when == null ? this.context.currentTime : Math.max(when, this.context.currentTime); } catch (e) {} return sp.apply(this, arguments); };
  });
  const dump = () => p.evaluate(() => { const sp = spb(), T0 = R.startTime, bt = t => +((t - T0) / sp).toFixed(3); return __src.map(x => ({b: bt(x.when), off: +x.off.toFixed(3), e: x.stop == null ? null : bt(x.stop)})).sort((a, b) => a.b - b.b); });
  const warm = async () => { await p.evaluate(() => { for (const id of Object.keys(S.takes)) { const a = {take: id, in: 2, out: 6, at: 0}; tkPlayBuf(id, a) || tkLoad(id); } }); await sleep(800); };
  const waitBeat = async (bb, maxMs) => { const t0 = Date.now(); while (Date.now() - t0 < (maxMs || 30000)) { const x = await p.evaluate(() => R.playing ? t2b(AU.ctx.currentTime) : -99); if (x >= bb) return x; await sleep(20); } return null; };
  const s = await setup(p, {post: 1}); await warm();
  const song = (lane, loop, bar0) => p.evaluate(({st, lane, loop, bar0}) => {
    const sg = songEnsure(); sg.bars = 8; for (let t = 0; t < sg.lanes.length; t++) sg.lanes[t] = []; while (sg.lanes.length < NT()) sg.lanes.push([]);
    sg.lanes[st] = lane; if (sg.vox) sg.vox = []; sg.loop = Object.assign(sg.loop || {}, loop); UI.dirty.song = true;
    __src.length = 0; G3.log.length = 0; VL2.log.length = 0; songPlayStart(bar0);
  }, {st: s.st, lane, loop, bar0});
  const halt = async () => { await p.evaluate(() => { if (R.playing) stop(); }); await sleep(1300); };
  // L1: Loop 0–4, Spur nur Takt 0–4
  await song([{bar: 0, slot: 0}, {bar: 4, slot: -1}], {on: true, a: 0, b: 4}, 0);
  await waitBeat(33.5); let d = await dump(); await halt();
  const pass = (d, bb) => d.filter(x => near(x.b, bb, .03) && near(x.off, 1.5, 3e-3));
  ok('L1 Song-Loop (Spur endet am Loop-Ende): jede Runde ab dem Vorlauf (−1, 7, 15, 23, 31)', [-1, 7, 15, 23, 31].every(bb => pass(d, bb).length === 1), d);
  ok('L1: keine Runde ohne Vorlauf (Aufnahme 2,0 s an der 1)', !d.some(x => near(x.off, 2, 3e-3)), d);
  const tl = d.find(x => near(x.b, 7, .03));
  ok('L1: letzte Runde vor dem Rücksprung klingt bis zum Ende-Fähnchen (≈ 18,6)', tl && d.some(x => x.e != null && near(x.e, 18.6, .06) && x.b <= 16.01 && x.b >= 7 - .01), d);
  // L2: Loop 0–4, Spur läuft bis Takt 8 weiter
  await song([{bar: 0, slot: 0}, {bar: 8, slot: -1}], {on: true, a: 0, b: 4}, 0);
  await waitBeat(33.5); d = await dump(); await halt();
  ok('L2 Song-Loop (Spur läuft über das Loop-Ende): jede Runde ab dem Vorlauf (−1, 7, 15, 23, 31), kein abgeschnittener Vorlauf', [-1, 7, 15, 23, 31].every(bb => pass(d, bb).length === 1) && d.every(x => x.e == null || x.e - x.b > 2), d);
  ok('L2: keine Runde ohne Vorlauf', !d.some(x => near(x.off, 2, 3e-3)), d);
  // L3: Loop aus, Song läuft durch (Kontrolle: unverändert 2 Bereiche-Runden, Ende mit Nachklang)
  await song([{bar: 0, slot: 0}, {bar: 4, slot: -1}], {on: false, a: 0, b: 4}, 0);
  await waitBeat(20); d = await dump(); await halt();
  ok('L3 ohne Loop: Runden −1 und 7 mit Vorlauf, keine weitere, Ende ≈ 18,6', d.length >= 2 && pass(d, -1).length === 1 && pass(d, 7).length === 1 && !d.some(x => x.b > 8 && x.off < 5) && d.some(x => x.e != null && near(x.e, 18.6, .06)), d);
  // S: Start ab Takt 2 (mitten im Bereich)
  await song([{bar: 0, slot: 0}, {bar: 4, slot: -1}], {on: false, a: 0, b: 4}, 2);
  await waitBeat(4); d = await dump(); await halt();
  ok('S Start ab Takt 2: keine Quelle beginnt mitten im Vorlauf (nur Nachklang der Vorrunde oder ab der 1)', !d.some(x => x.off > 1.5 + 3e-3 && x.off < 2 - 3e-3), d);
  // M: Start ab Takt 4 hinter dem Loop (Loop 0–2): kein Rücksprung, Spur ab Takt 4
  await song([{bar: 0, slot: 0}, {bar: 4, slot: 0}, {bar: 6, slot: -1}], {on: true, a: 0, b: 2}, 4);
  await waitBeat(10); d = await dump(); await halt();
  ok('M Start hinter dem Loop: Runde ab Takt 4 klingt (ab 0)', d.some(x => x.b > -1.1 && x.b < .05), d);
  ok('keine Konsolenfehler', errs.length === 0, errs.slice(0, 6));
  console.log(`adv2 ${wer}: ${n - fail}/${n} OK`);
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
