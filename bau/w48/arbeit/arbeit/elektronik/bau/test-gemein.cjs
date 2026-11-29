// Gemeinsame Test-Hilfen: Server starten, Browser, Fehler sammeln, Tippflächen messen.
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
const APP = path.join(__dirname, '..', 'app');
const PRUEF = path.join(__dirname, 'pruef');
const PORT = 8000 + Math.floor(Math.random() * 900);
const BASE = `http://127.0.0.1:${PORT}/`;
const KEY = 'elektronik-werkstatt.v1';
const ALLES = { v: 1, lek: { 'sicherheit-zuerst': { u: [true], q: 3, t: 1 } }, abz: {}, einst: { ruhig: false, alles: true, ton: false }, sicherOk: { D: 1, E: 1 }, letzte: null };
async function server() {
  const p = spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1', '--directory', APP], { stdio: 'ignore' });
  for (let i = 0; i < 50; i++) { try { const r = await fetch(BASE); if (r.ok) return p; } catch {} await new Promise((r) => setTimeout(r, 100)); }
  throw new Error('Server startet nicht');
}
function fehlerSammler(page, liste, name) {
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') liste.push(`[${name}] console.${m.type()}: ${m.text()}`); });
  page.on('pageerror', (e) => liste.push(`[${name}] pageerror: ${e.message}`));
  page.on('requestfailed', (r) => liste.push(`[${name}] requestfailed: ${r.url()} ${r.failure()?.errorText}`));
}
async function kleineZiele(page) {
  return page.evaluate(() => {
    const out = [];
    for (const el of document.querySelectorAll('button, a[href], input, select, summary, [role=button], [tabindex="0"]')) {
      const r = el.getBoundingClientRect(); const cs = getComputedStyle(el);
      if (!r.width || !r.height || cs.visibility === 'hidden' || el.closest('[hidden]') || el.closest('dialog:not([open])')) continue;
      if (el.type === 'hidden') continue;
      const inline = el.tagName === 'A' && cs.display === 'inline' && el.closest('p, li, .hinweis-box div, dd');
      const klein = r.height < 43.5 || r.width < 43.5;
      if (klein && !(el.type === 'range' && r.height >= 30)) out.push({ t: el.tagName.toLowerCase() + (el.type ? ':' + el.type : '') + (el.className ? '.' + String(el.className).split(' ')[0] : ''), txt: (el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 30), w: Math.round(r.width), h: Math.round(r.height), inline: !!inline });
    }
    return out;
  });
}
async function ueberlauf(page) { return page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth); }
module.exports = { chromium, server, fehlerSammler, kleineZiele, ueberlauf, BASE, KEY, ALLES, PRUEF, APP };
