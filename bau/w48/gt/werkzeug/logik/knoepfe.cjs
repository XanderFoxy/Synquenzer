// Jeden sichtbaren Knopf/Link je Seite antippen (Touch, frisch geladen): tut er etwas? Links: Ziel öffnet ohne Fehler?
const { chromium } = require('playwright');
const G = '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/gt/';
const U = 'http://localhost:8961/app/';
const PROFIL = { tief: 46, hoch: 58, kern: [49, 58], typ: 'Bariton (Schätzung)', uebergaenge: [54, 58], quelle: 'profil' };
const SEITEN = (process.argv[2] || '#start,#einsingen/the-wall,#uebungen,#uebung/vokal-leiter,#uebung/atem-448,#uebung/koerper-lockern,#stimme,#lied/the-wall,#lied/the-wall/weg,#lied/the-wall/ueben,#lied/the-wall/ueben/r1-2/1,#mitsingen/the-wall,#warmup/the-wall,#verlauf,#neu').split(',');
(async () => {
  const b = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', `--use-file-for-fake-audio-capture=${G}werkzeug/fuehrung/ges3.wav`, '--autoplay-policy=no-user-gesture-required'] });
  const ctx = await b.newContext({ viewport: { width: 428, height: 926 }, hasTouch: true, isMobile: true, colorScheme: 'dark', permissions: ['microphone'] });
  await ctx.addInitScript((p) => {
    if (!localStorage.getItem('gt.stimme')) localStorage.setItem('gt.stimme', JSON.stringify(p));
    if (!localStorage.getItem('gt.verlauf')) localStorage.setItem('gt.verlauf', JSON.stringify([{ art: 'uebung', uebung: 'vokal-leiter', titel: 'Vokal-Leiter', prozent: 72, datum: Date.now() - 3600e3 }]));
    window.__wirkung = 0;
    const st = AudioScheduledSourceNode.prototype.start; AudioScheduledSourceNode.prototype.start = function (...a) { window.__wirkung++; return st.apply(this, a); };
    const md = navigator.mediaDevices, gum = md.getUserMedia.bind(md); md.getUserMedia = (c) => { window.__wirkung++; return gum(c); };
    window.confirm = () => false; window.alert = () => {};
    addEventListener('DOMContentLoaded', () => { new MutationObserver((l) => { window.__wirkung += l.length; }).observe(document.body, { subtree: true, childList: true, attributes: true, characterData: true }); });
  }, PROFIL);
  const p = await ctx.newPage(); const fehler = [];
  p.on('pageerror', (e) => fehler.push('pageerror: ' + e.message)); p.on('console', (m) => { if (m.type() === 'error') fehler.push('console: ' + m.text()); });
  p.on('dialog', (d) => d.dismiss().catch(() => {}));
  const tot = [], links = [], gesamt = { knoepfe: 0, links: 0 };
  for (const seite of SEITEN) {
    await p.goto(U + seite); await p.waitForTimeout(900);
    const ziele = await p.evaluate(() => [...document.querySelectorAll('#ansicht button, #ansicht a[href], #ansicht summary, #ansicht label, .kopf a, .leiste a')].map((e, i) => {
      const r = e.getBoundingClientRect(); e.dataset.pruef = String(i);
      return { i, tag: e.tagName, text: (e.getAttribute('aria-label') || e.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40), href: e.getAttribute('href'), sichtbar: r.width > 0 && r.height > 0 && !e.closest('[hidden]'), dis: !!e.disabled, w: Math.round(r.width), h: Math.round(r.height) };
    }));
    const sicht = ziele.filter((z) => z.sichtbar && !z.dis);
    for (const z of sicht) {
      if (z.tag === 'A' && z.href && z.href.startsWith('#')) { links.push({ seite, ...z }); continue; }
      if (z.tag === 'A') continue;
      gesamt.knoepfe++;
      await p.goto(U + seite); await p.waitForTimeout(700);
      await p.evaluate(() => { [...document.querySelectorAll('#ansicht button, #ansicht a[href], #ansicht summary, #ansicht label, .kopf a, .leiste a')].forEach((e, i) => { e.dataset.pruef = String(i); }); });
      const el = p.locator(`[data-pruef="${z.i}"]`);
      if (!(await el.count()) || !(await el.isVisible())) continue;
      const vorH = await p.evaluate(() => location.hash);
      await p.evaluate(() => { window.__wirkung = 0; });
      try { await el.scrollIntoViewIfNeeded({ timeout: 1500 }); await p.evaluate(() => { window.__wirkung = 0; }); await el.tap({ timeout: 2500, force: true }); } catch (e) { tot.push({ seite, ...z, grund: 'nicht antippbar' }); continue; }
      await p.waitForTimeout(450);
      const w = await p.evaluate(() => window.__wirkung), nachH = await p.evaluate(() => location.hash);
      if (!w && vorH === nachH) tot.push({ seite, text: z.text, tag: z.tag, grund: 'keine Wirkung' });
    }
  }
  // Links: Ziel öffnen
  const gesehen = new Set();
  for (const l of links) {
    if (gesehen.has(l.href)) continue; gesehen.add(l.href); gesamt.links++;
    await p.goto(U + l.href); await p.waitForTimeout(700);
    const t = await p.locator('#ansicht').innerText();
    if (/ließ sich gerade nicht öffnen|nicht gefunden|gibt es nicht/i.test(t)) tot.push({ seite: l.seite, text: l.text, href: l.href, grund: 'Ziel fehlt: ' + t.slice(0, 60).replace(/\s+/g, ' ') });
  }
  console.log(`geprüft: ${gesamt.knoepfe} Knöpfe, ${gesamt.links} verschiedene Links auf ${SEITEN.length} Seiten`);
  console.log(tot.length ? 'AUFFÄLLIG:\n' + tot.map((x) => `  ${x.seite} · ${x.tag || 'A'} „${x.text}“ ${x.href || ''} → ${x.grund}`).join('\n') : 'alle Knöpfe und Links tun etwas');
  console.log(fehler.length ? 'FEHLER:\n' + [...new Set(fehler)].join('\n') : 'keine Konsolenfehler');
  await b.close();
})().catch((e) => { console.error('ABBRUCH', e); process.exit(1); });
