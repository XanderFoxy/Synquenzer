// Löst jede Übung jeder Lektion bis „Geschafft“ (428x926). Aufruf: node test-loeser.cjs [lektion-id,...]
const T = require('./test-gemein.cjs');
const fs = require('fs'); const path = require('path');

const klick = async (p, sel, opt = {}) => {
  const l = p.locator(sel).first();
  await l.waitFor({ state: 'visible', timeout: opt.timeout ?? 3000 });
  await l.evaluate((e) => e.scrollIntoView({ block: 'center' }));
  try { await l.click({ timeout: 1500 }); } catch (e) { if (opt.streng) throw e; NOT.push(sel + ' :: ' + (String(e.message).match(/<[^\n]*intercepts pointer events/) || ['?'])[0].slice(0, 160)); await l.dispatchEvent('click'); return 'dispatch'; }
  return 'ok';
};
const NOT = [];
const da = async (p, sel) => (await p.locator(sel).count()) > 0;

const LOESER = {
  async karten(p, t) { for (const k of t.karten) { await klick(p, `#ub .wahl button[data-j="${k.richtig}"]`); await klick(p, '#ub .kf .btn'); } },
  async sortieren(p, t) { for (let i = 0; i < t.karten.length; i++) await klick(p, `#ub .sortier button[data-i="${i}"]`); },
  async paare(p, t) { for (let i = 0; i < t.paare.length; i++) { await klick(p, `#ub .paare button[data-s="a"][data-i="${i}"]`); await klick(p, `#ub .paare button[data-s="b"][data-i="${i}"]`); } },
  async rechnen(p, t) { for (const a of t.aufgaben) { await p.fill('#re-in', String(a.wert).replace('.', ',')); await klick(p, '#ub [data-p]'); await klick(p, '#ub .kf .btn'); } },
  async platine(p, t) {
    for (let i = 0; i < t.zonen.length; i++) {
      const z = t.zonen[i];
      if (t.modus === 'finden') { if (z.fehler) await klick(p, `#ub .zone[data-i="${i}"]`); continue; }
      await klick(p, `#ub .zone[data-i="${i}"]`); await klick(p, `#ub .kf [data-w="${z.tabu ? 1 : 0}"]`);
    }
  },
  async messen(p, t) {
    for (let r = 0; r < t.runden; r++) {
      // erst zwei echte Messungen, dann Fehler melden und Segmente durchgehen
      await klick(p, '#ub g.tap[data-p]'); await p.locator('#ub g.tap[data-p]').last().dispatchEvent('click');
      await klick(p, '#ub [data-melden]');
      for (let j = 0; j < t.segmente.length; j++) {
        await klick(p, `#ub [data-seg="${j}"]`);
        if (await da(p, '#ub .kf .btn')) break;
      }
      await klick(p, '#ub .kf .btn');
    }
  },
  async chip(p, t) { for (const R of t.runden) { await klick(p, '#ub [data-pin="1"]', { streng: true }); await klick(p, `#ub [data-pin="${R.ziel}"]`, { streng: true }); await klick(p, '#ub .kf .btn'); } },
  async netz(p) { for (const i of [1, 2, 3, 4]) await klick(p, `#ub g.tap[data-i="${i}"]`, { streng: true }); },
  async loeten(p) {
    for (let n = 0; n < 10 && await da(p, '#ub [data-o]'); n++) { await klick(p, '#ub [data-o]'); await klick(p, '#ub .kf .btn'); }
    const k = p.locator('#ub [data-h]');
    for (let n = 0; n < 6 && !(await k.isDisabled()); n++) { await k.hover(); await p.mouse.down(); await p.waitForTimeout(2100); await p.mouse.up(); await p.waitForTimeout(100); }
  },
  async baum(p) {
    for (const b of [0, 1]) {
      await klick(p, `#ub [data-b="${b}"]`);
      for (let n = 0; n < 12 && !(await da(p, '#ub [data-z]')); n++) await klick(p, '#ub [data-a]');
      if (b === 0) await klick(p, '#ub [data-z]');
    }
  },
  async fall(p, t) { for (const F of t.faelle) { await klick(p, `#ub [data-s="${t.schritte.indexOf(F.treffer)}"]`); await klick(p, '#ub [data-w]'); } },
  async farbcode(p) {
    for (let n = 0; n < 20 && !(await da(p, '#ub .geschafft')); n++) {
      if (await da(p, '#ub [data-v]')) { await klick(p, '#ub [data-v]'); await klick(p, '#ub .kf .btn'); continue; }
      if (await da(p, '#ub [data-f]')) {
        await klick(p, '#ub [data-r="0"]', { streng: true });
        for (const f of ['braun', 'schwarz', 'rot']) await klick(p, `#ub [data-f="${f}"]`);
        await klick(p, '#ub [data-p]'); await klick(p, '#ub .kf .btn'); continue;
      }
    }
  },
  async multimeter(p, t) {
    const pos = (k) => klick(p, `#ub [data-pos="${k}"]`, { streng: true });
    for (const A of t.aufgaben) {
      const o = A.obj;
      if (o.typ === 'batterie') { await pos('V='); await klick(p, '#ub [data-a="anlegen"]'); if (A.mitlast) await klick(p, '#ub [data-a="last"]'); }
      if (o.typ === 'widerstand') { await pos('Ω'); await klick(p, '#ub [data-a="anlegen"]'); }
      if (o.typ === 'durchgang') { await pos('diode'); await klick(p, '#ub [data-a="anlegen"]'); }
      if (o.typ === 'diode') { await pos('diode'); await klick(p, '#ub [data-a="anlegen"]'); if (A.beide) await klick(p, '#ub [data-a="drehen"]'); }
      if (o.typ === 'strom') { await pos('mA'); await klick(p, '#ub [data-bu="mA"]', { streng: true }); await klick(p, '#ub [data-a="offen"]'); await klick(p, '#ub [data-a="luecke"]'); }
      if (o.typ === 'punkte') { await pos('V='); for (let i = 0; i < o.punkte.length; i++) await klick(p, `#ub [data-pk="${i}"]`); }
      if (A.frage) { await klick(p, `#ub .kf [data-f="${A.frage.richtig}"]`); await klick(p, '#ub .kf .fe .btn'); }
      await klick(p, '#ub .kf > .btn');
      // Strom-Lektion danach: Fehler-Demo (Sicherung) ausprobieren
    }
  }
};

// Labor: gezielte Aktionen für Ohm und Kreis; sonst alle Regler und Knöpfe bewegen (bedienbar, keine Fehler).
async function labor(p, t) {
  if (t.preset === 'kreis') {
    await klick(p, '#ub [data-g="a"]', { streng: true }); await klick(p, '#ub [data-g="b"]', { streng: true }); await klick(p, '#ub [data-g="s"]', { streng: true });
    await klick(p, '#ub [data-g="a"]', { streng: true }); await klick(p, '#ub [data-g="a"]', { streng: true }); await klick(p, '#ub [data-g="s"]', { streng: true });
    return 'gezielt';
  }
  if (t.preset === 'ohm') {
    const setz = (k, v) => p.$eval(`#r-${k}`, (e, v) => { e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, v);
    await setz('I', 1);
    const op = await p.$eval('#o-gl', (g) => +g.getAttribute('opacity'));
    await klick(p, '#ub [data-f="U"]'); await setz('R', 24); await setz('R', 48);
    await klick(p, '#ub [data-f="I"]'); await setz('U', 6); await klick(p, '#ub [data-f="U"]'); await setz('I', 0.25);
    return 'gezielt lampe=' + op.toFixed(2);
  }
  const regler = await p.$$('#ub input[type=range]:not([disabled])');
  for (const r of regler) await r.evaluate((e) => { for (const v of [e.min, e.max, (+e.min + +e.max) / 2]) { e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); } });
  const knoepfe = await p.$$('#ub button:not([disabled]), #ub g.tap');
  for (const k of knoepfe.slice(0, 12)) { try { await k.click({ timeout: 800 }); } catch { try { await k.dispatchEvent('click'); } catch {} } }
  return `bewegt regler=${regler.length} knoepfe=${knoepfe.length}`;
}

(async () => {
  const srv = await T.server();
  const fehler = []; const bericht = [];
  const b = await T.chromium.launch();
  try {
    const ctx = await b.newContext({ viewport: { width: 428, height: 926 }, deviceScaleFactor: 1, serviceWorkers: 'block' });
    await ctx.addInitScript(([k, z]) => { try { if (!sessionStorage.getItem('init')) { localStorage.setItem(k, JSON.stringify(z)); sessionStorage.setItem('init', '1'); } } catch {} }, [T.KEY, T.ALLES]);
    const p = await ctx.newPage(); T.fehlerSammler(p, fehler, 'loeser');
    await p.goto(T.BASE); await p.waitForSelector('.pfad');
    const lek = [];
    for (const m of 'abcde') lek.push(...JSON.parse(fs.readFileSync(path.join(T.APP, 'daten', `modul-${m}.json`))).lektionen);
    const nur = process.argv[2] ? process.argv[2].split(',') : null;
    for (const l of lek) {
      if (nur && !nur.includes(l.id)) continue;
      for (let k = 0; k < l.uebung.length; k++) {
        const t = l.uebung[k];
        await p.evaluate(() => { location.hash = '#/'; }); await p.waitForSelector('.pfad');
        await p.evaluate((h) => { location.hash = h; }, `#/l/${l.id}/ueben`);
        await p.waitForSelector('#ub');
        if (k > 0) await p.click(`.teil-tabs button[data-k="${k}"]`);
        await p.waitForSelector('#ub .ub-innen > *', { timeout: 5000 });
        let info = '';
        try {
          if (t.e === 'labor') info = await labor(p, t);
          else await LOESER[t.e](p, t);
          if (t.e !== 'labor' || /gezielt/.test(info)) await p.waitForSelector('#ub .geschafft', { timeout: 3000 });
          if (NOT.length) { bericht.push('  NOTKLICK: ' + NOT.join(' || ')); NOT.length = 0; }
          bericht.push(`OK   ${l.nr} ${l.id} T${k + 1} ${t.e}${t.preset ? ':' + t.preset : ''} ${info}`);
        } catch (e) {
          bericht.push(`FAIL ${l.nr} ${l.id} T${k + 1} ${t.e}${t.preset ? ':' + t.preset : ''} ${info} ${String(e.message).split('\n')[0]}`);
          await p.screenshot({ path: path.join(T.PRUEF, `fail-${l.nr}-${k + 1}.png`), fullPage: true });
        }
      }
    }
    // Fortschritt gespeichert?
    const z = await p.evaluate((k) => JSON.parse(localStorage.getItem(k)), T.KEY);
    bericht.push(`Gespeichert: ${Object.keys(z.lek).length} Lektionen mit Eintrag, Abzeichen: ${Object.keys(z.abz).join(',')}`);
  } finally { await b.close(); srv.kill(); }
  const txt = bericht.join('\n') + '\n\nFEHLER:\n' + fehler.join('\n');
  fs.writeFileSync(path.join(T.PRUEF, 'loeser.txt'), txt);
  console.log(txt);
})();
