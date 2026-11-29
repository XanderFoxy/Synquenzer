// Hilfen für den Fähnchen-Test (Synquenzer 4.93): Seite öffnen, Test-WAV erzeugen und als Gesang-Take einsetzen, Gesang-Editor öffnen
const {chromium} = require('playwright');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const port = 8792;

// Test-WAV (16 bit mono 48 kHz): 2 s Vorlauf-Takt (Auftakt-Ton mit Klick ab 1,5 s), 4 s Ton mit Klick auf jedem Schlag, 1 s Nachlauf, 0,3 s Stille
function makeWav(o) {
  o = o || {};
  const sr = 48000, post = o.post == null ? 1 : o.post, n = Math.round((6 + post + .3) * sr), y = new Float32Array(n);
  const click = (t0, amp) => { const s = Math.round(t0 * sr); for (let j = 0; j < 240 && s + j < n; j++) y[s + j] += amp * Math.exp(-j / 40) * (j % 2 ? -1 : 1); };
  const tone = (t0, t1, f, amp) => { const a = Math.round(t0 * sr), b = Math.round(t1 * sr); for (let i = a; i < b && i < n; i++) { const t = (i - a) / sr, e = Math.min(1, t / .01) * Math.min(1, (b - i) / sr / .02); y[i] += amp * e * Math.sin(2 * Math.PI * f * t); } };
  tone(1.5, 1.96, 330, .25); click(1.5, .6);                       // Auftakt im Vorlauf
  tone(2, 6, 220, .2); for (let k = 0; k < 8; k++) click(2 + k * .5, .7);   // 4 s Ton mit Klicks
  if (post > 0) { const a = Math.round(6 * sr), b = Math.round((6 + post) * sr); for (let i = a; i < b; i++) { const t = (i - a) / sr; y[i] += .18 * Math.exp(-t / (post * .45)) * Math.sin(2 * Math.PI * 220 * t); } }
  const pcm = new Int16Array(n); for (let i = 0; i < n; i++) pcm[i] = Math.max(-32767, Math.min(32767, Math.round(y[i] * 32767)));
  const buf = Buffer.alloc(44 + n * 2);
  buf.write('RIFF', 0); buf.writeUInt32LE(36 + n * 2, 4); buf.write('WAVE', 8); buf.write('fmt ', 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(sr, 24); buf.writeUInt32LE(sr * 2, 28); buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) buf.writeInt16LE(pcm[i], 44 + i * 2);
  return buf;
}

async function open(b, wer, w, h) {
  const ctx = await b.newContext({viewport: {width: w, height: h}, hasTouch: true, isMobile: false, deviceScaleFactor: 1});
  const p = await ctx.newPage(), errs = [];
  p.on('pageerror', e => errs.push('pageerror ' + e.message));
  p.on('console', m => { if (m.type() === 'error') errs.push('console.error ' + m.text()); });
  p.on('response', r => { if (r.status() >= 400) errs.push('http ' + r.status() + ' ' + r.url()); });
  await p.goto('http://127.0.0.1:' + port + '/' + wer + '/index.html');
  await p.waitForFunction(() => window.SYNQUENZER && typeof S !== 'undefined' && S.tracks && typeof vl3Mount === 'function', null, {timeout: 90000});
  await sleep(1200);
  const cdp = await ctx.newCDPSession(p);
  const pt = (x, y) => [{x, y, id: 1, radiusX: 4, radiusY: 4, force: 1}];
  const T = {
    down: (x, y) => cdp.send('Input.dispatchTouchEvent', {type: 'touchStart', touchPoints: pt(x, y)}),
    move: (x, y) => cdp.send('Input.dispatchTouchEvent', {type: 'touchMove', touchPoints: pt(x, y)}),
    up: () => cdp.send('Input.dispatchTouchEvent', {type: 'touchEnd', touchPoints: []}),
    async drag(x0, y0, x1, steps) { await this.down(x0, y0); for (let k = 1; k <= steps; k++) { await this.move(x0 + (x1 - x0) * k / steps, y0); await sleep(16); } await this.up(); await sleep(250); },
  };
  const M = {
    async drag(x0, y0, x1, steps) { await p.mouse.move(x0, y0); await p.mouse.down(); for (let k = 1; k <= steps; k++) { await p.mouse.move(x0 + (x1 - x0) * k / steps, y0); await sleep(16); } await p.mouse.up(); await sleep(250); },
  };
  return {ctx, p, errs, T, M};
}

// WAV in der Seite lesen und als Gesang-Clip (Szene 1, 2 Takte, Vorlauf 1 Schlag = 0,5 s) einsetzen
async function setup(p, o) {
  o = o || {};
  const wav = Array.from(makeWav(o));
  return p.evaluate(({wav, o}) => {
    setBpm(120);
    const r0 = tkWavRead(Uint8Array.from(wav)), pcm = r0.pcm, sr = r0.sr || 48000;
    for (let i = 0; i < NT(); i++) S.tracks[i].clips = S.tracks[i].clips.map(() => null);
    const r = tkAddPcmTake(pcm, sr, 'import'), id = r.id, st = tkEnsureTrack([]);
    const a = tkNormAudio({take: id, in: 2, out: 6, at: 0});
    const m = S.takes[id];
    if (!o.noPre) { m.vorlauf = {in: 2, takte: 1, ersterEinsatz: .5}; m.pre = {in: 2, sec: .5}; }
    if (o.post !== 0) m.post = {out: 6, sec: o.post == null ? 1 : o.post};
    S.tracks[st].clips[0] = {len: 2, key: S.key, notes: [], audio: a};
    if (o.mode) S.tracks[st].clips[0].vorlaufModus = o.mode;
    clipChanged(st, 0); UI.dirty.all = UI.dirty.grid = true;
    return {st, id, sr, n: pcm.length, dur: pcm.length / sr, bpm: S.bpm};
  }, {wav, o});
}

async function openEd(p, st) {
  await p.evaluate(st => vx1rOpen({t: st, s: 0}), st);
  for (let k = 0; k < 60; k++) { await sleep(250); if (await p.evaluate(() => VX1E.clip && VX1E.clip.notes.length > 0 && !!document.querySelector('.vtro'))) break; }
  await sleep(1300);
}

// Lage der Fähnchen (Bildschirm-Koordinaten) und Zustand
const geo = p => p.evaluate(() => {
  const o = document.querySelector('.vtro'), f = ED.roll.fol(), cm = ED.roll.el.main.getBoundingClientRect();
  const R = e => { if (!e || e.hidden || (e.closest('[hidden]'))) return null; const r = e.getBoundingClientRect(); return {l: r.left, r: r.right, t: r.top, b: r.bottom, w: r.width, h: r.height, cx: r.left + r.width / 2, cy: r.top + r.height / 2}; };
  const v = document.querySelector('.vl3o');
  const c = S.tracks[ED.rollAt.t].clips[ED.rollAt.s], a = c.audio;
  return {x0: f.x0, ppb: f.ppb, W: f.W, main: {l: cm.left, r: cm.right, t: cm.top, b: cm.bottom},
    eh: o ? R(o.querySelector('.vtrh.e')) : null, ep: o ? R(o.querySelector('.vtrp.e')) : null, et: o ? o.querySelector('.vtrt.e').textContent : null,
    efull: o ? o.classList.contains('full') : null, ah: o ? R(o.querySelector('.vtrh.a')) : null,
    vh: v && !v.hidden ? R(v.querySelector('.vl3h')) : null, vp: v && !v.hidden ? R(v.querySelector('.vl3p')) : null,
    vt: a.vt ? JSON.parse(JSON.stringify(a.vt)) : null, vl3s: c.vl3s, v3e: a.v3e, mode: c.vorlaufModus || 'einmal', inS: a.in, outS: a.out};
});
module.exports = {chromium, sleep, open, setup, openEd, geo, makeWav, port};
