// Most-Wanted-Push mit Prüf-Link (Xander 29.11.2026: „Sofortalarm auch für Filme, die ich schon habe“). Der Radar kennt die
// Sammlung nicht und soll sie nie kennen: der Push führt auf die Seite (#film=…), die auf dem iPhone prüft. Ausgedachte Titel.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { sofortNachricht, pruefLink, plane } from '../benachrichtigen.mjs';

const HIER = dirname(fileURLToPath(import.meta.url));
const cfgDatei = JSON.parse(await readFile(join(HIER, '..', '..', 'config.json'), 'utf8'));
// Prüf-Link ist per Schalter abschaltbar (Standard aus, bis Xander zustimmt) – die Tests prüfen ihn eingeschaltet.
const cfg = { ...cfgDatei, ntfy: { ...cfgDatei.ntfy, mostWantedPruefen: true } };
const mw = (extra = {}) => ({
  id: 'film-abc', kategorie: 'filme', titel: 'Testfilm Eins (1993) für 3,99 €', zeile: 'Kaufen 3,99 € · Most Wanted: Testreihe', soGehts: 'In der TV-App kaufen.',
  link: 'https://itunes.apple.com/de/movie/x/id1990100001?uo=4', wert: 93, sofort: true, grund: 'Most Wanted zum Alarm-Preis',
  extra: { filmId: 'itunes:1990100001', typ: 'film', jahr: 1993, gruppe: 'most', filmTitel: 'Testfilm Eins', ...extra },
});

test('Most-Wanted-Push: Tippen öffnet die Seite mit Apple-Nummer, Titel und Jahr (nur öffentliche Angaben), Apple als zweiter Knopf', () => {
  const msg = sofortNachricht(mw(), cfg);
  const basis = cfg.seite.replace(/#.*$/, '');
  assert.equal(msg.click, `${basis}#film=itunes%3A1990100001&titel=Testfilm+Eins&jahr=1993`);
  const q = new URLSearchParams(new URL(msg.click).hash.slice(1));
  assert.deepEqual([...q.keys()], ['film', 'titel', 'jahr'], 'nur Film-Angaben im Link – nichts aus einer Sammlung');
  assert.equal(q.get('film'), 'itunes:1990100001'); assert.equal(q.get('titel'), 'Testfilm Eins'); assert.equal(q.get('jahr'), '1993');
  assert.match(msg.message, /Schon in deiner Sammlung\? Tippen – Mein Vorteil prüft es auf deinem iPhone\./);
  assert.match(msg.message, /So geht's: In der TV-App kaufen\./);
  assert.deepEqual(msg.actions.map(a => [a.label, a.url]), [['In Mein Vorteil prüfen', msg.click], ['Bei Apple öffnen', mw().link]]);
  assert.ok(msg.actions.length <= 3, 'ntfy: höchstens 3 Knöpfe');
});

test('Andere Pushes unverändert; ohne Apple-Nummer, ohne https-Seite oder abgeschaltet: wie vorher direkt zu Apple', () => {
  const wunsch = { ...mw(), extra: { ...mw().extra, gruppe: 'wunsch' } };
  const m = sofortNachricht(wunsch, cfg);
  assert.equal(m.click, wunsch.link);
  assert.deepEqual(m.actions.map(a => a.label), ['Öffnen', 'Alle Vorteile']);
  assert.doesNotMatch(m.message, /Sammlung/);
  assert.equal(pruefLink(mw({ filmId: '' }), cfg), null);
  assert.equal(pruefLink(mw({ filmId: 'javascript:alert(1)' }), cfg), null);
  assert.equal(pruefLink(mw(), { ...cfg, seite: 'http://x/' }), null);
  const aus = { ...cfg, ntfy: { ...cfg.ntfy, mostWantedPruefen: false } };
  assert.equal(sofortNachricht(mw(), aus).click, mw().link);
  // Staffel ohne Jahr, Titel mit Sonderzeichen: sauber kodiert
  const st = pruefLink(mw({ filmId: 'itunes:1990100101', typ: 'staffel', jahr: null, filmTitel: 'Testserie & Co, Staffel 1' }), cfg);
  assert.equal(new URLSearchParams(new URL(st).hash.slice(1)).get('titel'), 'Testserie & Co, Staffel 1');
  assert.ok(!/jahr=/.test(st));
});

test('plane(): Most-Wanted-Sofortpush trägt den Prüf-Link, Tageslimit und Dedupe wie gehabt', () => {
  const p = plane({ eintraege: [mw()], zustand: { gemeldet: {} }, cfg, jetzt: new Date('2026-11-29T11:00:00Z') });
  assert.equal(p.sofort.length, 1);
  assert.match(p.sofort[0].msg.click, /\/mein-vorteil\/#film=itunes%3A1990100001/);
});
