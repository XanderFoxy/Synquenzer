// Zusatz-Sonden 4.94: (a) Clip ohne Vorlauf unverändert, (b) Song: 2 Runden, dann Ende → Nachklang, (c) Matrix: Spur stoppt zum Takt → kein nächster Vorlauf. node probe2.cjs <wer>
const {chromium, sleep, open, setup, openEd} = require('./lib.cjs');
const wer = process.argv[2] || 'neu';
(async () => {
  const b = await chromium.launch();
  const {p, errs} = await open(b, wer, 428, 926);
  const hook = () => p.evaluate(() => {
    window.__src = [];
    const st = AudioBufferSourceNode.prototype.start, sp = AudioBufferSourceNode.prototype.stop, cn = AudioNode.prototype.connect;
    AudioNode.prototype.connect = function (d) { try { if (d instanceof AudioParam) this.__env = 1; } catch (e) {} return cn.apply(this, arguments); };
    AudioBufferSourceNode.prototype.start = function (when, off) { try { if (!this.__env && this.buffer && this.buffer.duration > 7) { this.__r = {when, off: off || 0, stop: null}; __src.push(this.__r); } } catch (e) {} return st.apply(this, arguments); };
    AudioBufferSourceNode.prototype.stop = function (when) { try { if (this.__r) this.__r.stop = when == null ? this.context.currentTime : Math.max(when, this.context.currentTime); } catch (e) {} return sp.apply(this, arguments); };
  });
  await hook();
  const dump = () => p.evaluate(() => { const sp = spb(), T0 = R.startTime, bt = t => +((t - T0) / sp).toFixed(3); return __src.map(x => [bt(x.when), +x.off.toFixed(3), x.stop == null ? null : bt(x.stop)]).sort((a, b) => a[0] - b[0]); });
  // (a) ohne Vorlauf
  const warm = async () => { await p.evaluate(() => { for (const id of Object.keys(S.takes)) { const a = {take: id, in: 2, out: 6, at: 0}; tkPlayBuf(id, a) || tkLoad(id); } }); await sleep(800); };
  let s = await setup(p, {post: 1, noPre: true});
  await p.evaluate(st => { R.slot[st] = 0; __src.length = 0; p482Arm(); play(); }, s.st);
  await sleep(8800); console.log('(a) ohne Vorlauf', JSON.stringify(await dump()), await p.evaluate(st => vl2ModeOf(S.tracks[st].clips[0]), s.st));
  await p.evaluate(() => stop()); await sleep(1300);
  // (c) mit Vorlauf: Spur stoppt zum nächsten Takt
  s = await setup(p, {post: 1});
  await warm(); await p.evaluate(st => { R.slot[st] = 0; __src.length = 0; VL2.log.length = 0; p482Arm(); play(); }, s.st);
  await sleep(1700); await p.evaluate(st => launch(st, -1), s.st); await sleep(4200);
  console.log('(c) Stopp zum Takt', JSON.stringify(await dump()), JSON.stringify(await p.evaluate(() => VL2.log.filter(x => x.kind !== 'take'))));
  await p.evaluate(() => stop()); await sleep(1300);
  // (b) Song: Takt 0–3 Clip (2 Runden), Takt 4–5 leer
  await p.evaluate(st => {
    const sg = songEnsure(); sg.bars = 6; for (let t = 0; t < sg.lanes.length; t++) sg.lanes[t] = []; while (sg.lanes.length < NT()) sg.lanes.push([]);
    sg.lanes[st] = [{bar: 0, slot: 0}, {bar: 4, slot: -1}]; if (sg.vox) sg.vox = []; UI.dirty.song = true;
    __src.length = 0; G3.log.length = 0; VL2.log.length = 0; songPlayStart(0);
  }, s.st);
  await sleep(12500);
  console.log('(b) Song', JSON.stringify(await dump()), 'lead', await p.evaluate(() => R.g10aLead), JSON.stringify(await p.evaluate(() => G3.log.concat(VL2.log).map(x => [x.kind, x.B != null ? x.B : x.C, x.sec != null ? x.sec : x.E]))));
  await p.evaluate(() => { if (R.playing) stop(); }); await sleep(500);
  console.log('Fehler', errs);
  await b.close();
})();
