// Echte Prüfrunde: Übersicht (Code erzeugen/eingeben, #sync an Kacheln, Status) + speicher.js (speichern/laden, Spiegel,
// Offline-Warteschlange, Datei 1 MB, Übernahme, idbAusCloud) gegen das echte Backend. Testdaten werden am Ende gelöscht.
// Aufruf: node test.cjs [port]   (Fotos: test/fotos/, Pixeldichte 1)
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const HIER = __dirname, BASIS = path.join(HIER, '..'), PORT = +(process.argv[2] || 8795), URL0 = `http://localhost:${PORT}`;
const FOTOS = path.join(HIER, 'fotos'); fs.mkdirSync(FOTOS, { recursive: true });
const ADR = 'https://dbdnsryoivvezspgydpx.supabase.co/functions/v1/speicher?forceFunctionRegion=eu-central-1';

// Übersicht-Kopie für den Test: zwei Apps als angeschlossen markieren (sync), sonst unverändert
const ueb = fs.readFileSync(path.join(BASIS, 'uebersicht-neu/index.html'), 'utf8')
  .replace("{ id: 'kb', ", "{ id: 'kb', sync: 'kaninchenbau', ")
  .replace("{ id: 'weltkueche', ", "{ id: 'weltkueche', sync: 'weltkueche', ");
if (!ueb.includes("sync: 'kaninchenbau'") || !ueb.includes("sync: 'weltkueche'")) throw new Error('Test-Kopie: sync-Markierung nicht gesetzt');
const seite = s => fs.readFileSync(path.join(HIER, 'testseite.html'), 'utf8').replace('/SKRIPT', '/' + s);
const srv = http.createServer((q, r) => {
  const u = q.url.split('?')[0];
  const send = (typ, body) => { r.writeHead(200, { 'content-type': typ, 'cache-control': 'no-store' }); r.end(body); };
  if (u === '/uebersicht/' || u === '/uebersicht/index.html') return send('text/html; charset=utf-8', ueb);
  if (u === '/app/') return send('text/html; charset=utf-8', seite('speicher.js'));
  if (u === '/app-min/') return send('text/html; charset=utf-8', seite('speicher.min.js'));
  if (u === '/speicher.js' || u === '/speicher.min.js') return send('text/javascript; charset=utf-8', fs.readFileSync(path.join(BASIS, u.slice(1))));
  if (u === '/leer.html') return send('text/html; charset=utf-8', '<!doctype html><meta charset="utf-8"><title>leer</title>');
  r.writeHead(204); r.end(); // Versions-Dateien der Apps, Symbole usw.: leer (kein Konsolenfehler)
}).listen(PORT);

let ok = 0, fehl = 0; const zeilen = [];
const pruef = (wahr, was, extra) => { if (wahr) ok++; else fehl++; const z = `${wahr ? 'OK  ' : 'FEHL'} ${was}${extra !== undefined ? ' – ' + JSON.stringify(extra).slice(0, 220) : ''}`; zeilen.push(z); console.log(z); };
const konsole = [];
let offlinePhase = false;
function beobachte(p, name) {
  p.on('console', m => { if (m.type() === 'error') { const t = m.text(); if (offlinePhase && /ERR_INTERNET_DISCONNECTED|Failed to fetch|Failed to load resource/.test(t)) return; konsole.push(`${name}: ${t}`); } });
  p.on('pageerror', e => konsole.push(`${name} pageerror: ${e.message}`));
}
const warte = ms => new Promise(f => setTimeout(f, ms));
async function bis(p, fn, arg, ms = 15000) { try { await p.waitForFunction(fn, arg, { timeout: ms, polling: 150 }); return true; } catch (e) { return false; } }
// Direkt beim Backend nachsehen (aus einer Seite heraus, wie ein Browser)
const roh = (p, body) => p.evaluate(async ([adr, b]) => { const r = await fetch(adr, { method: 'POST', headers: { 'content-type': 'text/plain' }, body: JSON.stringify(b) }); return r.json(); }, [ADR, body]);

(async () => {
  const browser = await chromium.launch();
  const neu = vp => browser.newContext({ viewport: vp || { width: 428, height: 926 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
  let code = null, nachsehen = null;
  try {
    // ---------- 1) Übersicht: ohne Code ----------
    const A = await neu(); const pa = await A.newPage(); beobachte(pa, 'Übersicht');
    await pa.goto(URL0 + '/uebersicht/'); await pa.waitForSelector('.kachel');
    const knopf = await pa.locator('#sp-knopf').boundingBox();
    pruef(knopf && knopf.width >= 44 && knopf.height >= 44, 'Speicher-Knopf oben ≥ 44 px', knopf);
    pruef(await pa.locator('#sp-zeile').isVisible(), 'Zeile „Speicher einrichten“ sichtbar (ohne Code)');
    const zb = await pa.locator('#sp-zeile').boundingBox(); pruef(zb && zb.height >= 44, 'Zeile ≥ 44 px hoch', zb);
    pruef(await pa.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'kein seitliches Scrollen (hochkant)');
    pruef(!(await pa.locator('.kachel[data-id="kb"] .k-link').getAttribute('href')).includes('sync'), 'ohne Code: Kachel ohne #sync');
    await pa.screenshot({ path: path.join(FOTOS, '01-uebersicht-ohne-code.png') });
    await pa.locator('#sp-zeile').tap();
    pruef(await bis(pa, () => document.querySelector('#blatt').open && location.hash === '#speicher'), 'Zeile öffnet Blatt #speicher');
    for (const sel of ['[data-sp="neu"]', '#sp-feld', '[data-sp-verbinden]', '#blatt [data-zu]']) {
      const b = await pa.locator(sel).boundingBox(); pruef(b && b.height >= 44 && b.width >= 44, `Tippfläche ${sel} ≥ 44 px`, b && [Math.round(b.width), Math.round(b.height)]);
    }
    await warte(400); await pa.screenshot({ path: path.join(FOTOS, '02-blatt-ohne-code.png') });

    // ---------- 2) Code erzeugen ----------
    await pa.locator('[data-sp="neu"]').tap();
    pruef(await bis(pa, () => !!document.querySelector('.sp-code')), 'Code erzeugt und angezeigt');
    const zeig = await pa.locator('.sp-code-zeile .kopie').getAttribute('data-kopie');
    code = zeig.replace(/-/g, '');
    pruef(/^[0-9A-HJKMNP-TV-Z]{5}(-[0-9A-HJKMNP-TV-Z]{5}){5}$/.test(zeig), 'Code im Format 6×5', zeig.slice(0, 5) + '…');
    pruef(await pa.evaluate(() => localStorage.getItem('speicher-code')) === code, 'Code im Merker (localStorage speicher-code)');
    pruef((await pa.locator('.sp-hinweis').innerText()).includes('Wie ein Passwort aufbewahren'), 'Hinweis „Wie ein Passwort aufbewahren …“');
    pruef(await bis(pa, () => /0 von 2 Apps gesichert/.test(document.querySelector('.sp-stand b')?.textContent || '')), 'Status über liste: 0 von 2 Apps gesichert');
    await pa.screenshot({ path: path.join(FOTOS, '03-blatt-mit-code.png') });
    const kop = await pa.locator('.sp-code-zeile .kopie').boundingBox(); pruef(kop.height >= 44, 'Kopieren ≥ 44 px', kop.height);
    // Kacheln: angeschlossene mit #sync (nur Fragment, nie Query), andere ohne
    await pa.locator('#blatt [data-zu]').tap(); await bis(pa, () => !document.querySelector('#blatt').open);
    const hkb = await pa.locator('.kachel[data-id="kb"] .k-link').getAttribute('href');
    const hwk = await pa.locator('.kachel[data-id="weltkueche"] .k-link').getAttribute('href');
    const hsy = await pa.locator('.kachel[data-id="synq"] .k-link').getAttribute('href');
    pruef(hkb === 'https://kaninchenbau.pages.dev/#sync=' + code, 'Kachel Kaninchenbau: Link mit #sync=CODE', hkb.replace(code, 'CODE'));
    pruef(hwk.endsWith('#sync=' + code) && !hwk.includes('?'), 'Kachel Weltküche: #sync, keine Query');
    pruef(!hsy.includes('sync'), 'nicht angeschlossene App (Synquenzer) ohne Code im Link', hsy);
    await pa.locator('.kachel[data-id="kb"] .k-info').tap(); await bis(pa, () => document.querySelector('#blatt').open);
    pruef((await pa.locator('#blatt .oeffnen').getAttribute('href')).endsWith('#sync=' + code), 'Blatt der App: Öffnen-Knopf mit #sync');
    pruef(!(await pa.locator('#blatt .kopie').getAttribute('data-kopie')).includes('sync'), 'Blatt der App: Kopieren-Adresse OHNE Code');
    await pa.locator('#blatt [data-zu]').tap(); await bis(pa, () => !document.querySelector('#blatt').open);
    const punkt = await pa.locator('#sp-knopf .sp-punkt').getAttribute('class');
    pruef(/teil/.test(punkt), 'Punkt am Knopf: gelb (nicht alle gesichert)', punkt);
    pruef(!(await pa.locator('#sp-zeile').isVisible()), 'Zeile „einrichten“ verschwindet mit Code');
    nachsehen = pa;

    // ---------- 3) Test-App über den Kachel-Link (#sync) auf „Gerät B“ ----------
    const B = await neu(); const pb = await B.newPage(); beobachte(pb, 'App-B');
    await pb.goto(URL0 + '/app/#sync=' + code);
    await pb.evaluate(() => window.bereit);
    pruef(await pb.evaluate(() => location.hash === '' && !location.href.includes('sync')), '#sync sofort aus der Adresse entfernt');
    pruef(await pb.evaluate(() => Speicher.code()) === zeig, 'App kennt den Code aus dem Link');
    pruef(await pb.evaluate(() => localStorage.getItem('speicher-code')) === code, 'App merkt sich den Code (localStorage)');
    const t0 = Date.now();
    await pb.evaluate(() => Speicher.speichere('notizen', { text: 'hallo Welt', n: 1, liste: [1, 2, 3] }));
    await pb.evaluate(() => localStorage.setItem('tk.einst', '{"thema":"dunkel"}')); // Spiegel: läuft von selbst mit
    pruef(await bis(pb, () => Speicher.status().zustand === 'gesichert' && Speicher.status().offen === 0), 'Status „gesichert“ nach Speichern (entprellt)');
    console.log('   Speichern bis gesichert:', Date.now() - t0, 'ms (inkl. 300 ms Entprellen)');
    const st = await roh(pb, { aktion: 'lesen', code, app: 'kaninchenbau', namen: ['notizen', 'tk.einst'] });
    const jn = {}; (st.eintraege || []).forEach(e => { jn[e.name] = e.wert; });
    pruef(jn.notizen && jn.notizen.text === 'hallo Welt', 'Backend hat „notizen“', jn.notizen);
    pruef(jn['tk.einst'] === '{"thema":"dunkel"}', 'Backend hat Spiegel-Schlüssel tk.einst', jn['tk.einst']);
    const abz = await pb.evaluate(() => { const h = [...document.body.children].find(e => e.shadowRoot && e.shadowRoot.querySelector('.k')); const b = h && h.shadowRoot.querySelector('.k').getBoundingClientRect(); return b && { w: b.width, h: b.height, t: h.shadowRoot.querySelector('.t').textContent }; });
    pruef(abz && abz.w >= 44 && abz.h >= 44 && abz.t === 'gesichert', 'Status-Abzeichen gezeichnet, ≥ 44 px, „gesichert“', abz);
    await pb.screenshot({ path: path.join(FOTOS, '04-app-gesichert.png') });

    // ---------- 4) „Gerät C“: leeres Gerät holt alles ----------
    const C = await neu(); const pc = await C.newPage(); beobachte(pc, 'App-C');
    await pc.goto(URL0 + '/app/#sync=' + code);
    await pc.evaluate(() => window.bereit);
    pruef(await bis(pc, () => localStorage.getItem('tk.einst') === '{"thema":"dunkel"}'), 'leeres Gerät: Spiegel-Schlüssel aus der Cloud in localStorage');
    const w = await pc.evaluate(() => Speicher.lade('notizen'));
    pruef(w && w.text === 'hallo Welt' && w.liste.length === 3, 'Speicher.lade auf zweitem Gerät', w);
    pruef(await pc.evaluate(() => EREIGNISSE.some(e => e[0] === 'aenderung' && e[1] === 'notizen')), 'Ereignis „aenderung“ aus der Cloud');
    // Änderung auf C kommt bei B als Ereignis an
    await pc.evaluate(() => Speicher.speichere('notizen', { text: 'von C', n: 2, liste: [] }, { sofort: true }));
    await bis(pc, () => Speicher.status().offen === 0);
    await pb.evaluate(() => Speicher.abgleich());
    pruef(await pb.evaluate(() => EREIGNISSE.some(e => e[0] === 'aenderung' && e[1] === 'notizen' && e[2] && e[2].text === 'von C')), 'Gerät B bekommt die Änderung von C');
    pruef((await pb.evaluate(() => Speicher.lade('notizen', { lokal: true }))).text === 'von C', 'B lokal jetzt „von C“');

    // ---------- 5) Offline-Warteschlange (IndexedDB) ----------
    offlinePhase = true;
    await B.setOffline(true);
    await pb.evaluate(() => Speicher.speichere('offline-test', { x: 42 }));
    pruef(await bis(pb, () => Speicher.status().zustand === 'offline', null, 8000), 'offline: Status „offline – wird nachgeholt“', await pb.evaluate(() => Speicher.status()));
    await pb.screenshot({ path: path.join(FOTOS, '05-app-offline.png') });
    await pb.close(); // Seite zu, solange offline: der Stand muss in der Warteschlange (IndexedDB) überleben
    await B.setOffline(false);
    offlinePhase = false;
    const pb2 = await B.newPage(); beobachte(pb2, 'App-B2');
    await pb2.goto(URL0 + '/app/'); await pb2.evaluate(() => window.bereit);
    pruef(await bis(pb2, () => Speicher.status().offen === 0 && Speicher.status().zustand === 'gesichert'), 'nach Neustart online: Warteschlange nachgeholt');
    const off = await roh(pb2, { aktion: 'lesen', code, app: 'kaninchenbau', name: 'offline-test' });
    pruef(off.eintraege && off.eintraege[0] && off.eintraege[0].wert.x === 42, 'Backend hat den Offline-Stand', off.eintraege && off.eintraege[0]);

    // ---------- 6) Datei 1 MB hoch und auf C wieder runter ----------
    const hoch = await pb2.evaluate(async () => {
      const u = new Uint8Array(1048576); for (let i = 0; i < u.length; i += 65536) crypto.getRandomValues(u.subarray(i, i + 65536));
      const sha = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', u)), x => x.toString(16).padStart(2, '0')).join('');
      const t = performance.now(); const r = await Speicher.datei.hoch('test/eins.bin', new Blob([u], { type: 'application/octet-stream' }));
      return { r, sha, ms: Math.round(performance.now() - t) };
    });
    pruef(hoch.r.gesichert === true && hoch.r.groesse === 1048576, 'Datei 1 MB hochgeladen', { ...hoch.r, ms: hoch.ms });
    const runter = await pc.evaluate(async () => {
      const t = performance.now(); const b = await Speicher.datei.hole('test/eins.bin'); const u = new Uint8Array(await b.arrayBuffer());
      return { n: u.length, ms: Math.round(performance.now() - t), sha: Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', u)), x => x.toString(16).padStart(2, '0')).join('') };
    });
    pruef(runter.n === 1048576 && runter.sha === hoch.sha, 'Datei auf Gerät C geholt, sha256 gleich', { n: runter.n, ms: runter.ms });

    // ---------- 7) Übernahme vorhandener Daten (alte Adresse) + idbAusCloud ----------
    const D = await neu(); const pd = await D.newPage(); beobachte(pd, 'App-D');
    await pd.goto(URL0 + '/leer.html');
    await pd.evaluate(() => new Promise((ok, nein) => {
      localStorage.setItem('kb.liste', JSON.stringify(['a', 'b']));
      localStorage.setItem('tk.einst', '{"thema":"hell"}'); // älterer Gerätestand – die Cloud hat schon einen anderen
      const r = indexedDB.open('testdb', 1);
      r.onupgradeneeded = () => { r.result.createObjectStore('sachen'); };
      r.onsuccess = () => { const t = r.result.transaction('sachen', 'readwrite');
        t.objectStore('sachen').put({ titel: 'Lied', wann: new Date('2026-11-01T10:00:00Z'), ton: new Blob([new Uint8Array(3000).fill(7)], { type: 'audio/wav' }) }, 'lied-1');
        t.objectStore('sachen').put({ titel: 'Zwei' }, 2);
        t.oncomplete = () => { r.result.close(); ok(); }; t.onerror = () => nein(t.error); };
      r.onerror = () => nein(r.error);
    }));
    await pd.goto(URL0 + '/app/?spiegel=0#sync=' + code); await pd.evaluate(() => window.bereit);
    const erg = await pd.evaluate(() => Speicher.uebernehmeLokal({ localStorage: ['kb.*', 'tk.*'], indexedDB: [{ db: 'testdb', store: 'sachen' }] }));
    pruef(erg.hochgeladen === 3 && erg.dateien === 1 && erg.behalten === 1, 'Übernahme: 3 hoch (kb.liste + 2 IDB), 1 Datei, 1 behalten', erg);
    await bis(pd, () => Speicher.status().offen === 0, null, 20000);
    const nochmal = await pd.evaluate(() => Speicher.uebernehmeLokal({ localStorage: ['kb.*', 'tk.*'], indexedDB: [{ db: 'testdb', store: 'sachen' }] }));
    pruef(!!nochmal.schon, 'Übernahme läuft je Quelle nur einmal', nochmal);
    const tk = await roh(pd, { aktion: 'lesen', code, app: 'kaninchenbau', name: 'tk.einst' });
    pruef(tk.eintraege[0].wert === '{"thema":"dunkel"}', 'Cloud-Stand NICHT mit älterem Gerätestand überschrieben', tk.eintraege[0].wert);
    const li = await roh(pd, { aktion: 'liste', code, app: 'kaninchenbau' });
    pruef(li.eintraege.some(e => /^~alt\/.+\/tk\.einst$/.test(e.name)), 'Gerätestand liegt daneben als ~alt/…/tk.einst (geht nicht verloren)');
    const zur = await pc.evaluate(async () => { const a = await Speicher.idbAusCloud({ db: 'testdb', store: 'sachen' });
      const l = a.find(x => x.schluessel === 'lied-1'), z = a.find(x => x.schluessel === 2);
      return { n: a.length, datum: l && l.wert.wann instanceof Date && l.wert.wann.toISOString(), blob: l && l.wert.ton instanceof Blob && l.wert.ton.size, typ: l && l.wert.ton.type, zwei: z && z.wert.titel };
    });
    pruef(zur.n === 2 && zur.datum === '2026-11-01T10:00:00.000Z' && zur.blob === 3000 && zur.zwei === 'Zwei', 'idbAusCloud auf Gerät C: Datum, Datei (Blob), Zahl-Schlüssel zurück', zur);

    // ---------- 8) Übersicht: Status jetzt 1 von 2 ----------
    await pa.locator('#sp-knopf').tap();
    pruef(await bis(pa, () => /1 von 2 Apps gesichert/.test(document.querySelector('.sp-stand b')?.textContent || '')), 'Übersicht: 1 von 2 Apps gesichert');
    const zeileKb = await pa.locator('.sp-apps li', { hasText: 'Kaninchenbau' }).innerText();
    pruef(/gesichert · /.test(zeileKb), 'Zeile Kaninchenbau „gesichert · Größe · Zeit“', zeileKb.replace(/\n/g, ' | '));
    pruef(/noch nichts/.test(await pa.locator('.sp-apps li', { hasText: 'Weltküche' }).innerText()), 'Zeile Weltküche „noch nichts in der Cloud“');
    await pa.screenshot({ path: path.join(FOTOS, '06-blatt-status.png'), fullPage: false });
    await pa.setViewportSize({ width: 926, height: 428 });
    await warte(300);
    pruef(await pa.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'kein seitliches Scrollen (quer)');
    await pa.screenshot({ path: path.join(FOTOS, '07-quer-blatt.png') });
    await pa.locator('#blatt [data-zu]').tap(); await bis(pa, () => !document.querySelector('#blatt').open);
    await pa.screenshot({ path: path.join(FOTOS, '08-quer-start.png') });
    await pa.setViewportSize({ width: 760, height: 1000 });
    await pa.locator('#sp-knopf').tap(); await bis(pa, () => document.querySelector('#blatt').open);
    await warte(300);
    pruef(await pa.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'kein seitliches Scrollen (aufgeklappt 760×1000)');
    await pa.screenshot({ path: path.join(FOTOS, '09-aufgeklappt-blatt.png') });

    // ---------- 9) Übersicht auf neuem Gerät: Code eingeben (Tippfehler wird erkannt) ----------
    const E = await neu(); const pe = await E.newPage(); beobachte(pe, 'Übersicht-E');
    await pe.goto(URL0 + '/uebersicht/#speicher'); await bis(pe, () => document.querySelector('#blatt').open);
    const falsch = zeig.slice(0, 3) + (zeig[3] === 'A' ? 'B' : 'A') + zeig.slice(4);
    await pe.locator('#sp-feld').fill(falsch.toLowerCase());
    await pe.locator('#sp-feld').dispatchEvent('input');
    pruef(/stimmt ein Zeichen nicht/.test(await pe.locator('#sp-meldung').innerText()), 'Tippfehler wird vor dem Senden erkannt');
    await pe.locator('#sp-feld').fill(code.toLowerCase().replace(/(.{5})/g, '$1 ').trim()); // klein, mit Leerzeichen
    await pe.locator('#sp-feld').dispatchEvent('input');
    pruef(/Passt/.test(await pe.locator('#sp-meldung').innerText()), 'richtiger Code (klein, mit Leerzeichen) wird erkannt');
    await pe.locator('[data-sp-verbinden]').tap();
    pruef(await bis(pe, () => !!document.querySelector('.sp-code')), 'Code eingegeben → verbunden');
    pruef(await bis(pe, () => /1 von 2 Apps gesichert/.test(document.querySelector('.sp-stand b')?.textContent || '')), 'zweites Gerät sieht denselben Stand');
    // Abmelden auf diesem Gerät
    await pe.locator('details.sp-mehr summary').tap();
    await pe.locator('[data-sp="vergiss"]').tap();
    pruef(await bis(pe, () => !!document.querySelector('[data-sp="neu"]') && localStorage.getItem('speicher-code') === null), 'Abmelden: Code auf diesem Gerät vergessen');
    await pe.locator('#blatt [data-zu]').tap(); await bis(pe, () => !document.querySelector('#blatt').open);
    await pe.setViewportSize({ width: 926, height: 428 }); await warte(300);
    pruef(await pe.locator('#sp-zeile').isVisible() && await pe.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'quer ohne Code: Zeile sichtbar, kein seitliches Scrollen');
    await pe.screenshot({ path: path.join(FOTOS, '10-quer-ohne-code.png') });

    // ---------- 10) kleine Fassung (speicher.min.js): gleicher Weg in kurz ----------
    const F = await neu(); const pf = await F.newPage(); beobachte(pf, 'App-min');
    await pf.goto(URL0 + '/app-min/#sync=' + code); await pf.evaluate(() => window.bereit);
    const wm = await pf.evaluate(() => Speicher.lade('notizen'));
    pruef(wm && wm.text === 'von C', 'speicher.min.js: lädt denselben Stand', wm);
    await pf.evaluate(() => Speicher.speichere('min-test', 1, { sofort: true }));
    pruef(await bis(pf, () => Speicher.status().zustand === 'gesichert' && !Speicher.status().offen), 'speicher.min.js: speichert');

    // ---------- 11) Verschlüsselung im Browser (Option verschluesseln) ----------
    const G = await neu(); const pg = await G.newPage(); beobachte(pg, 'App-geheim');
    await pg.goto(URL0 + '/app/?geheim=1&spiegel=0#sync=' + code); await pg.evaluate(() => window.bereit);
    await pg.evaluate(() => Speicher.speichere('tagebuch', { satz: 'nur fuer mich' }, { sofort: true }));
    await bis(pg, () => Speicher.status().zustand === 'gesichert' && !Speicher.status().offen);
    const gs = await roh(pg, { aktion: 'lesen', code, app: 'test-geheim', name: 'tagebuch' });
    const gw = gs.eintraege && gs.eintraege[0] && gs.eintraege[0].wert;
    pruef(gw && gw.$sv === 1 && !JSON.stringify(gw).includes('nur fuer mich'), 'verschluesseln: Server sieht nur Zeichensalat', gw && Object.keys(gw));
    const H = await neu(); const ph = await H.newPage(); beobachte(ph, 'App-geheim-2');
    await ph.goto(URL0 + '/app/?geheim=1&spiegel=0#sync=' + code); await ph.evaluate(() => window.bereit);
    const gl = await ph.evaluate(() => Speicher.lade('tagebuch'));
    pruef(gl && gl.satz === 'nur fuer mich', 'verschluesseln: zweites Gerät liest Klartext', gl);
  } catch (e) {
    pruef(false, 'Ablauf abgebrochen', String(e && e.stack || e).slice(0, 400));
  } finally {
    pruef(konsole.length === 0, 'keine Konsolenfehler', konsole.slice(0, 6)); // vor dem Aufräumen (danach meldet der Speicher absichtlich 403)
    // ---------- Aufräumen: Testcode mit allen Daten und Dateien löschen ----------
    if (code && nachsehen) {
      try {
        const w = await roh(nachsehen, { aktion: 'code_loeschen', code, bestaetigen: 'ALLES LOESCHEN' });
        pruef(w.ok && w.geloescht, 'Aufräumen: Testcode + Daten gelöscht', w);
        const p = await roh(nachsehen, { aktion: 'pruefen', code });
        pruef(!p.ok && p.fehler === 'code', 'Testcode danach ungültig', p.fehler);
      } catch (e) { pruef(false, 'Aufräumen fehlgeschlagen – Code von Hand löschen', String(e)); }
    }
    await browser.close(); srv.close();
    fs.writeFileSync(path.join(HIER, 'ergebnis.txt'), `${new Date().toISOString()} · ${ok} OK, ${fehl} FEHL\n` + zeilen.join('\n') + '\n');
    console.log(`\n${ok} OK, ${fehl} FEHL`);
    process.exit(fehl ? 1 : 0);
  }
})();
