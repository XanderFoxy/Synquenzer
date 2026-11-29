const { chromium } = require('playwright');
const G = '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/gt/';
(async () => {
  const b = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', `--use-file-for-fake-audio-capture=${G}werkzeug/fuehrung/ges3.wav`, '--autoplay-policy=no-user-gesture-required'] });
  const ctx = await b.newContext({ viewport: { width: 428, height: 926 }, hasTouch: true, isMobile: true, permissions: ['microphone'] });
  const p = await ctx.newPage();
  const cdp = await ctx.newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await p.goto('http://localhost:8961/app/' + (process.argv[2] || '#lied/the-wall/ueben/r1-2/1')); await p.waitForTimeout(2500);
  await cdp.send('Profiler.enable'); await cdp.send('Profiler.setSamplingInterval', { interval: 200 }); await cdp.send('Profiler.start');
  await p.locator(process.argv[3] || '.tr-start').tap(); await p.waitForTimeout(3000);
  const { profile } = await cdp.send('Profiler.stop');
  const self = new Map(), byId = new Map(profile.nodes.map((n) => [n.id, n]));
  const dt = profile.timeDeltas; const zaehl = new Map();
  profile.samples.forEach((id, i) => zaehl.set(id, (zaehl.get(id) || 0) + (dt[i] || 0)));
  for (const [id, us] of zaehl) { const n = byId.get(id); const k = `${n.callFrame.functionName || '(anonym)'} ${n.callFrame.url.split('/').pop()}:${n.callFrame.lineNumber + 1}`; self.set(k, (self.get(k) || 0) + us); }
  // längste zusammenhängende Strecke ohne Leerlauf
  let best = { d: 0 }, cur = null; const idle = new Set(profile.nodes.filter((n) => n.callFrame.functionName === '(idle)').map((n) => n.id));
  profile.samples.forEach((id, i) => { const d = dt[i] || 0; if (idle.has(id)) { if (cur && cur.d > best.d) best = cur; cur = null; } else { if (!cur) cur = { d: 0, ids: new Map() }; cur.d += d; cur.ids.set(id, (cur.ids.get(id) || 0) + d); } });
  if (cur && cur.d > best.d) best = cur;
  const stapel = (id) => { const eltern = new Map(); for (const n of profile.nodes) for (const c of n.children || []) eltern.set(c, n.id); const out = []; let x = id; while (x != null && out.length < 8) { const n = byId.get(x); out.push(`${n.callFrame.functionName || '(anonym)'}:${n.callFrame.lineNumber + 1}@${n.callFrame.url.split('/').pop()}`); x = eltern.get(x); } return out.join(' < '); };
  console.log('längste Strecke', (best.d / 1000).toFixed(0), 'ms:'); if (best.ids) for (const [id, us] of [...best.ids.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5)) console.log('   ', (us / 1000).toFixed(1), 'ms', stapel(id));
  console.log([...self.entries()].sort((a, b) => b[1] - a[1]).slice(0, 14).map(([k, us]) => `${(us / 1000).toFixed(1).padStart(7)} ms  ${k}`).join('\n'));
  await b.close();
})();
