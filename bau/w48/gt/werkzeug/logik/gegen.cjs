// Gegenprüfung: Xanders Fehlerfälle in Varianten nachspielen (Unterbrechung ohne Spur-Ende, nur Ton weg, stumme Spur,
// Unterbrechung in der Pause zwischen Durchgängen, beim Vorbereiten, Mehrfachtippen, doppelte Unterbrechung + Neuladen, Atem).
// Aufruf: node gegen.cjs [szenario,szenario,…]
const { chromium } = require('playwright');
const G = '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/gt/';
const U = 'http://localhost:8961/app/';
const PROFIL = { tief: 46, hoch: 58, kern: [49, 58], typ: 'Bariton (Schätzung)', uebergaenge: [54, 58], quelle: 'profil' };
const NUR = (process.argv[2] || '').split(',').filter(Boolean);

async function neu(b, opt = {}) {
  const ctx = await b.newContext({ viewport: { width: 428, height: 926 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1, colorScheme: 'dark', permissions: ['microphone'] });
  await ctx.addInitScript((p) => {
    if (!localStorage.getItem('gt.stimme')) localStorage.setItem('gt.stimme', JSON.stringify(p));
    window.__ctxe = []; window.__stroeme = [];
    const AC = window.AudioContext; window.AudioContext = function (...a) { const c = new AC(...a); window.__ctxe.push(c); return c; }; window.AudioContext.prototype = AC.prototype;
    const md = navigator.mediaDevices, gum = md.getUserMedia.bind(md);
    md.getUserMedia = async (c) => { const s = await gum(c); window.__stroeme.push(s); return s; };
    let vis = 'visible';
    Object.defineProperty(document, 'visibilityState', { get: () => vis, configurable: true });
    Object.defineProperty(document, 'hidden', { get: () => vis === 'hidden', configurable: true });
    window.__sichtbar = (v) => { vis = v ? 'visible' : 'hidden'; document.dispatchEvent(new Event('visibilitychange')); window.dispatchEvent(new Event(v ? 'pageshow' : 'pagehide')); };
    window.__stumm = (an) => { for (const s of window.__stroeme) for (const t of s.getAudioTracks()) { Object.defineProperty(t, 'muted', { get: () => an, configurable: true }); t.dispatchEvent(new Event(an ? 'mute' : 'unmute')); } };
    // Wake Lock als Attrappe: zählt, wie viele Sperren gerade gehalten werden (bei „hidden“ gibt das System sie frei)
    window.__wl = 0; const offen = new Set();
    Object.defineProperty(navigator, 'wakeLock', { configurable: true, value: { request: async () => { if (vis !== 'visible') throw new DOMException('hidden', 'NotAllowedError'); const s = new EventTarget(); s.released = false; s.release = async () => { if (s.released) return; s.released = true; offen.delete(s); window.__wl = offen.size; s.dispatchEvent(new Event('release')); }; offen.add(s); window.__wl = offen.size; return s; } } });
    document.addEventListener('visibilitychange', () => { if (vis === 'hidden') for (const s of [...offen]) s.release(); });
    window.__lt = []; try { new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__lt.push(Math.round(e.duration)); }).observe({ type: 'longtask', buffered: true }); } catch (e) { /* egal */ }
  }, PROFIL);
  const p = await ctx.newPage();
  const fehler = [];
  p.on('pageerror', (e) => fehler.push('pageerror: ' + e.message));
  p.on('console', (m) => { if (m.type() === 'error') fehler.push('console: ' + m.text()); });
  if (opt.cpu) { const c = await ctx.newCDPSession(p); await c.send('Emulation.setCPUThrottlingRate', { rate: opt.cpu }); }
  return { ctx, p, fehler };
}
const zustand = async (p) => ({
  chips: await p.locator('.tr-chip').allInnerTexts().then((a) => a.map((x) => x.replace(/\n/g, ' '))),
  durch: await p.locator('.tr-durch').first().innerText(), phase: await p.locator('.tr-phase').first().innerText(),
  knopf: await p.locator('.tr-start-text').first().innerText(), vonVorn: await p.locator('.tr-vonvorn').first().isVisible(),
  hinweis: (await p.locator('.tr-hinweis').first().innerText()).slice(0, 90),
  ctx: await p.evaluate(() => window.__ctxe.map((c) => c.state).join(',')), stroeme: await p.evaluate(() => window.__stroeme.length), wach: await p.evaluate(() => window.__wl),
});
const schneller = async (p, n = 14) => { for (let i = 0; i < n; i++) { const k = p.locator('.tr-tempo button[aria-label="Schneller"]').first(); if (await k.isDisabled()) break; await k.tap(); } };
const warte = async (p, f, max = 60000) => { const t0 = Date.now(); while (Date.now() - t0 < max) { if (await f()) return true; await p.waitForTimeout(100); } return false; };
const inDurchgang = (p, k, phase) => warte(p, async () => new RegExp(`Durchgang ${k}/`).test(await p.locator('.tr-durch').first().innerText()) && (!phase || phase.test(await p.locator('.tr-phase').first().innerText())));
const naechsterFertig = async (p, n0) => { await warte(p, async () => (await p.locator('.tr-chip').count()) > n0 || (await p.locator('.tr-erg').count()) > 0, 90000); return p.evaluate(() => window.__gtLetzte && { gesamt: window.__gtLetzte.e && window.__gtLetzte.e.gesamt, frames: window.__gtLetzte.frames, toene: window.__gtLetzte.stimme.length }); };

const SZ = {
  async nurWeg(b) { // nur Seite weg + zurück (Spur bleibt „live“, Ton nicht angehalten)
    const { p, fehler } = await neu(b);
    await p.goto(U + '#uebung/vokal-leiter'); await p.waitForSelector('.tr-start'); await schneller(p);
    await p.locator('.tr-start').tap(); await inDurchgang(p, 2, /Jetzt du/);
    const vor = await zustand(p);
    await p.evaluate(() => window.__sichtbar(false)); await p.waitForTimeout(1200); await p.evaluate(() => window.__sichtbar(true)); await p.waitForTimeout(400);
    const pause = await zustand(p);
    await p.locator('.tr-start').tap(); await p.waitForTimeout(500);
    const nach = await zustand(p);
    const letzte = await naechsterFertig(p, pause.chips.length);
    return { vor, pause, nach, letzte, chipsEnde: (await zustand(p)).chips, fehler };
  },
  async nurTon(b) { // Mitteilungston/Anruf: Ton „unterbrochen“, Seite bleibt sichtbar
    const { p, fehler } = await neu(b);
    await p.goto(U + '#uebung/vokal-leiter'); await p.waitForSelector('.tr-start'); await schneller(p);
    await p.locator('.tr-start').tap(); await inDurchgang(p, 2, /Jetzt du/);
    await p.evaluate(async () => { for (const c of window.__ctxe) await c.suspend(); }); await p.waitForTimeout(800);
    const pause = await zustand(p);
    await p.locator('.tr-start').tap(); await p.waitForTimeout(500);
    const nach = await zustand(p);
    const letzte = await naechsterFertig(p, pause.chips.length);
    return { pause, nach, letzte, fehler };
  },
  async stumm(b) { // iOS stummt die Spur (mute), bleibt aber „live“
    const { p, fehler } = await neu(b);
    await p.goto(U + '#uebung/vokal-leiter'); await p.waitForSelector('.tr-start'); await schneller(p);
    await p.locator('.tr-start').tap(); await inDurchgang(p, 2, /Jetzt du/);
    await p.evaluate(() => window.__stumm(true)); await p.waitForTimeout(800);
    const pause = await zustand(p);
    await p.locator('.tr-start').tap(); await p.waitForTimeout(500);
    const nach = await zustand(p);
    const letzte = await naechsterFertig(p, pause.chips.length);
    return { pause, nach, letzte, fehler };
  },
  async luecke(b) { // Unterbrechung genau in der Pause zwischen zwei Durchgängen
    const { p, fehler } = await neu(b);
    await p.goto(U + '#uebung/vokal-leiter'); await p.waitForSelector('.tr-start'); await schneller(p);
    await p.locator('.tr-start').tap();
    await warte(p, async () => /weiter/.test(await p.locator('.tr-phase').first().innerText()), 60000);
    const vor = await zustand(p);
    await p.evaluate(() => window.__sichtbar(false)); await p.waitForTimeout(1600); await p.evaluate(() => window.__sichtbar(true)); await p.waitForTimeout(300);
    const pause = await zustand(p);
    await p.locator('.tr-start').tap(); await p.waitForTimeout(600);
    const nach = await zustand(p);
    const letzte = await naechsterFertig(p, pause.chips.length);
    return { vor, pause, nach, letzte, chipsEnde: (await zustand(p)).chips, fehler };
  },
  async vorbereiten(b) { // Unterbrechung, solange das Mikrofon noch geholt wird
    const { p, fehler } = await neu(b);
    await p.goto(U + '#uebung/vokal-leiter'); await p.waitForSelector('.tr-start'); await schneller(p);
    await p.locator('.tr-start').tap(); await p.evaluate(() => window.__sichtbar(false)); await p.waitForTimeout(800);
    await p.evaluate(() => window.__sichtbar(true)); await p.waitForTimeout(500);
    const pause = await zustand(p);
    await p.locator('.tr-start').tap(); await p.waitForTimeout(800);
    const nach = await zustand(p);
    const letzte = await naechsterFertig(p, 0);
    return { pause, nach, letzte, fehler };
  },
  async mehrfach(b) { // schnelles Mehrfachtippen auf Start (5×), dann Ablauf
    const { p, fehler } = await neu(b, { cpu: 4 });
    await p.goto(U + '#uebung/vokal-leiter'); await p.waitForSelector('.tr-start'); await schneller(p);
    for (let i = 0; i < 5; i++) await p.locator('.tr-start').tap({ noWaitAfter: true, force: true });
    await p.waitForTimeout(1500);
    const a = await zustand(p);
    const letzte = await naechsterFertig(p, 0);
    const z = await zustand(p);
    // jetzt mitten im Durchgang 3× schnell: Stopp / Fortsetzen / Stopp
    await inDurchgang(p, 2, /Jetzt du|Hör zu/);
    for (let i = 0; i < 3; i++) await p.locator('.tr-start').tap({ noWaitAfter: true, force: true });
    await p.waitForTimeout(700);
    const c = await zustand(p);
    return { a, letzte, z, c, lt: await p.evaluate(() => window.__lt), fehler };
  },
  async neuladen(b) { // Unterbrechung, in der Pause noch einmal weg, dann lädt das iPhone neu
    const { p, fehler } = await neu(b);
    await p.goto(U + '#uebung/vokal-leiter'); await p.waitForSelector('.tr-start'); await schneller(p);
    await p.locator('.tr-start').tap(); await inDurchgang(p, 2, /Jetzt du/);
    await p.evaluate(() => window.__sichtbar(false)); await p.waitForTimeout(300); await p.evaluate(() => window.__sichtbar(true));
    await p.evaluate(() => window.__sichtbar(false)); await p.waitForTimeout(300);
    await p.reload(); await p.waitForSelector('.tr-start'); await p.waitForTimeout(600);
    const pause = await zustand(p);
    await p.locator('.tr-start').tap(); await p.waitForTimeout(800);
    const nach = await zustand(p);
    const letzte = await naechsterFertig(p, pause.chips.length);
    return { pause, nach, letzte, fehler };
  },
  async atem(b) { // Atem 4-4-8: Halten-Text, Unterbrechung beim Halten, Fortsetzen
    const { p, fehler } = await neu(b);
    await p.goto(U + '#uebung/atem-448'); await p.waitForSelector('.tr-start'); await schneller(p);
    await p.locator('.tr-start').tap();
    await warte(p, async () => /Halten|halten/.test(await p.locator('.tr-jetzt-t').first().innerText()), 60000);
    const halten = await p.locator('.tr-jetzt-t').first().innerText();
    await p.evaluate(() => window.__sichtbar(false)); await p.waitForTimeout(800); await p.evaluate(() => window.__sichtbar(true)); await p.waitForTimeout(300);
    const pause = await zustand(p);
    await p.locator('.tr-start').tap(); await p.waitForTimeout(600);
    const nach = await zustand(p);
    const letzte = await naechsterFertig(p, pause.chips.length);
    return { halten: halten.replace(/\n/g, ' | '), pause, nach, letzte, chipsEnde: (await zustand(p)).chips, fehler };
  },
  async wachUhr(b) { // Warm-up-Uhr und Mitsingen: Bildschirm bleibt an, solange sie laufen
    const { p, fehler } = await neu(b);
    await p.goto(U + '#warmup/the-wall'); await p.waitForTimeout(1200);
    const k = p.locator('#ansicht button', { hasText: 'Zeit starten' }).first();
    await k.tap(); await p.waitForTimeout(1300);
    const uhrAn = await p.evaluate(() => window.__wl);
    await p.evaluate(() => window.__sichtbar(false)); await p.waitForTimeout(300); const uhrWeg = await p.evaluate(() => window.__wl);
    await p.evaluate(() => window.__sichtbar(true)); await p.waitForTimeout(300); const uhrZurueck = await p.evaluate(() => window.__wl);
    await p.locator('#ansicht button', { hasText: 'Pause' }).first().tap(); await p.waitForTimeout(200);
    const uhrPause = await p.evaluate(() => window.__wl);
    await p.goto(U + '#mitsingen/the-wall'); await p.waitForTimeout(500);
    await warte(p, async () => !(await p.locator('.ms-steuer .rund-knopf, #ansicht .rund-knopf').first().isDisabled()), 30000);
    const pk = p.locator('#ansicht .rund-knopf').first();
    await pk.tap({ force: true }); await p.waitForTimeout(1200); const msAn = await p.evaluate(() => window.__wl);
    await p.evaluate(() => window.__sichtbar(false)); await p.waitForTimeout(300); await p.evaluate(() => window.__sichtbar(true)); await p.waitForTimeout(300);
    const msNachWeg = await p.evaluate(() => window.__wl);
    const label = await pk.getAttribute('aria-label');
    await pk.tap({ force: true }); await p.waitForTimeout(800); const msWieder = await p.evaluate(() => window.__wl);
    await pk.tap({ force: true }); await p.waitForTimeout(300); const msPause = await p.evaluate(() => window.__wl);
    return { uhrAn, uhrWeg, uhrZurueck, uhrPause, msAn, msNachWeg, labelNachWeg: label, msWieder, msPause, fehler };
  },
  async blip(b) { // kurzes Umschalten (< 0,3 s, z. B. beim Mikrofon-Holen) darf die Übung nicht anhalten
    const { p, fehler } = await neu(b);
    await p.goto(U + '#uebung/vokal-leiter'); await p.waitForSelector('.tr-start'); await schneller(p);
    await p.locator('.tr-start').tap(); await inDurchgang(p, 1, /Jetzt du/);
    await p.evaluate(async () => { for (const c of window.__ctxe) { await c.suspend(); setTimeout(() => c.resume(), 80); } }); await p.waitForTimeout(700);
    const z = await zustand(p);
    const letzte = await naechsterFertig(p, 0);
    return { z, letzte, fehler };
  },
  async msTon(b) { // Mitsingen: Anruf/Mitteilungston hält den Ton an, Seite bleibt sichtbar
    const { p, fehler } = await neu(b);
    await p.goto(U + '#mitsingen/the-wall'); await p.waitForTimeout(500);
    await warte(p, async () => !(await p.locator('#ansicht .rund-knopf').first().isDisabled()), 30000);
    const pk = p.locator('#ansicht .rund-knopf').first();
    await pk.tap({ force: true }); await p.waitForTimeout(2500);
    const zeitVor = await p.evaluate(() => window.__ctxe.map((c) => c.currentTime.toFixed(2)).join(','));
    await p.evaluate(async () => { for (const c of window.__ctxe) if (c.state === 'running') await c.suspend(); }); await p.waitForTimeout(500);
    const pause = { label: await pk.getAttribute('aria-label'), status: await p.locator('.ms-status').first().innerText().catch(() => ''), wach: await p.evaluate(() => window.__wl), ctx: await p.evaluate(() => window.__ctxe.map((c) => c.state).join(',')) };
    await pk.tap({ force: true }); await p.waitForTimeout(800);
    const nach = { label: await pk.getAttribute('aria-label'), wach: await p.evaluate(() => window.__wl), ctx: await p.evaluate(() => window.__ctxe.map((c) => c.state).join(',')) };
    return { zeitVor, pause, nach, fehler };
  },
};
(async () => {
  const b = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', `--use-file-for-fake-audio-capture=${G}werkzeug/fuehrung/ges3.wav`, '--autoplay-policy=no-user-gesture-required'] });
  for (const [name, f] of Object.entries(SZ)) {
    if (NUR.length && !NUR.includes(name)) continue;
    try { console.log(name, JSON.stringify(await f(b), null, 1)); } catch (e) { console.log(name, 'ABBRUCH', e.message.split('\n')[0]); }
  }
  await b.close();
})().catch((e) => { console.error('ABBRUCH', e); process.exit(1); });
