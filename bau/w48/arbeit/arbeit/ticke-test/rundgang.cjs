// Wie ich ticke: (1) alle inneren Links ab Start einsammeln (Breitensuche) – führt jeder Link auf eine echte Seite?
// (2) auf jeder Seite jeden Knopf antippen (Touch) – tut er etwas? Ergebnis: rundgang-<form>.json
// Aufruf: NODE_PATH=/opt/node-tools/node_modules node rundgang.cjs [basis] [hoch|quer|falt] [maxSeiten]
const { chromium } = require('playwright');
const fs = require('fs');
const BASIS = process.argv[2] || 'http://127.0.0.1:8783/';
const FORM = process.argv[3] || 'hoch';
const MAX = +(process.argv[4] || 60);
const VP = { hoch: { width: 428, height: 926 }, quer: { width: 926, height: 428 }, falt: { width: 760, height: 1000 } }[FORM];
const SEL = 'button:not([disabled]), [role="button"], summary, input[type=checkbox], input[type=radio], select';
const sichtbar = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden' && !e.closest('[hidden]') && (!e.checkVisibility || e.checkVisibility()); };

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: VP, hasTouch: true, isMobile: true, acceptDownloads: true });
  const fehler = [];
  const neueSeite = async () => { const p = await ctx.newPage(); p.on('pageerror', (e) => fehler.push(p.url() + ' ' + e.message)); p.on('console', (m) => { if (m.type() === 'error') fehler.push(p.url() + ' ' + m.text()); }); return p; };
  const p = await neueSeite();
  const lade = async (pg, route) => { await pg.goto('about:blank'); await pg.goto(BASIS + '?test=1#' + route); await pg.waitForTimeout(350); };
  const routeJetzt = (pg) => pg.evaluate(() => location.hash.replace(/^#/, '').split('?')[0]);

  // (1) Links
  const offen = ['start'], gesehen = new Set(['start']), tot = [], seiten = [];
  if (process.env.SEITEN) { offen.length = 0; seiten.push(...process.env.SEITEN.split(',')); }
  while (offen.length && seiten.length < MAX) {
    const r = offen.shift();
    await lade(p, r);
    const ist = await routeJetzt(p);
    const titel = await p.evaluate(() => (document.querySelector('#inhalt h2')?.textContent || '').trim().slice(0, 60));
    if (ist !== r.split('?')[0] && ist === 'start') { tot.push(r); continue; }
    if (/ging gerade nicht|gibt es nicht/i.test(titel)) tot.push(r + ' → ' + titel);
    seiten.push(r);
    const links = await p.evaluate(() => [...document.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute('href').slice(1)).filter(Boolean));
    for (const l of links) { const k = l.split('?')[0]; if (!gesehen.has(k)) { gesehen.add(k); offen.push(l); } }
  }
  fs.writeFileSync(__dirname + `/rundgang-${FORM}-seiten.json`, JSON.stringify({ seiten, tot }, null, 1));
  // (2) Knöpfe – 6 Seiten parallel
  const knoepfe = [];
  const warteschlange = [...seiten];
  const arbeiter = async (p) => { while (warteschlange.length) { const r = warteschlange.shift(); await seiteKnoepfe(p, r); fs.writeFileSync(__dirname + `/rundgang-${FORM}${process.env.SEITEN ? '-2' : ''}.json`, JSON.stringify({ seiten, tot, knoepfe }, null, 1)); } };
  const seiteKnoepfe = async (p, r) => {
    await lade(p, r);
    const n = await p.evaluate(({ SEL, s }) => { const f = new Function('return ' + s)(); return [...document.querySelectorAll(SEL)].filter(f).length; }, { SEL, s: sichtbar.toString() });
    for (let i = 0; i < n; i++) {
      await lade(p, r);
      const info = await p.evaluate(({ SEL, s, i }) => {
        const f = new Function('return ' + s)();
        const el = [...document.querySelectorAll(SEL)].filter(f)[i]; if (!el) return null;
        el.setAttribute('data-rg', '1'); const q = el.getBoundingClientRect();
        return { text: (el.getAttribute('aria-label') || el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 50), w: Math.round(q.width), h: Math.round(q.height), tag: el.tagName };
      }, { SEL, s: sichtbar.toString(), i });
      if (!info) continue;
      const vor = await p.evaluate(() => ({ html: document.body.innerHTML, hash: location.hash, ls: JSON.stringify(localStorage), dlg: !!document.querySelector('dialog[open]') }));
      const dl = p.waitForEvent('download', { timeout: 800 }).then(() => 'Download').catch(() => '');
      const fc = p.waitForEvent('filechooser', { timeout: 800 }).then(() => 'Dateiwahl').catch(() => '');
      let art = '';
      try { await p.locator('[data-rg]').tap({ timeout: 2000 }); } catch (e) { art = 'NICHT TIPPBAR ' + e.message.split('\n')[0].slice(0, 60); }
      await p.waitForTimeout(400);
      const nach = await p.evaluate(() => ({ html: document.body.innerHTML, hash: location.hash, ls: JSON.stringify(localStorage), dlg: !!document.querySelector('dialog[open]') }));
      const z = (await Promise.all([dl, fc])).filter(Boolean);
      if (!art) {
        const t = [];
        if (nach.hash !== vor.hash) t.push('Adresse ' + nach.hash.slice(0, 40));
        if (nach.dlg && !vor.dlg) t.push('Dialog');
        if (nach.ls !== vor.ls) t.push('Gespeichert');
        if (!t.length && nach.html !== vor.html) t.push('Anzeige');
        t.push(...z);
        art = t.length ? t.join(', ') : 'NICHTS';
      }
      knoepfe.push({ seite: r, ...info, art });
    }
  };
  await Promise.all([p, ...(await Promise.all([1, 2, 3, 4, 5].map(() => neueSeite())))].map(arbeiter));
  const nichts = knoepfe.filter((k) => /NICHTS|NICHT TIPPBAR/.test(k.art));
  const klein = knoepfe.filter((k) => (k.w < 44 || k.h < 44) && k.tag !== 'SUMMARY');
  fs.writeFileSync(__dirname + `/rundgang-${FORM}${process.env.SEITEN ? '-2' : ''}.json`, JSON.stringify({ seiten, tot, knoepfe }, null, 1));
  console.log(JSON.stringify({ form: FORM, seiten: seiten.length, tot, knoepfe: knoepfe.length, nichts, klein: klein.map((k) => `${k.seite}: ${k.text} ${k.w}×${k.h}`), fehler: fehler.slice(0, 20) }, null, 1));
  await b.close();
})();
