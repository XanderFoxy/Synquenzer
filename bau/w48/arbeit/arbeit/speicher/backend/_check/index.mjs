import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import postgres from "npm:postgres@3.4.4";
const VERSION = "1.1";
const BUCKET = "speicher";
const OEFFENTLICH = "https://dbdnsryoivvezspgydpx.supabase.co";
const MB = 1e3 * 1e3;
const GRENZE = {
  anfrage: 8 * MB,
  // Bytes je Anfrage
  eintrag: 2 * MB,
  // Bytes je JSON-Eintrag (als JSON-Text gemessen)
  eintraege_je_anfrage: 500,
  eintraege_je_code: 2e4,
  antwort: 16 * MB,
  // mehr -> "mehr": true, weiter mit "ab"
  datei: 50 * 1024 * 1024,
  // wie Bucket-Grenze
  dateien_je_anfrage: 100,
  gesamt_je_code: 800 * MB,
  // JSON + Dateien
  anfragen_je_minute: 120,
  // je Code
  neue_codes_je_stunde_ip: 10,
  neue_codes_je_stunde: 300,
  db_gesamt: 400 * MB,
  // Free-Plan: 500 MB Datenbank für das ganze Projekt
  dateien_gesamt: 900 * MB,
  // Free-Plan: 1 GB Datei-Speicher für das ganze Projekt, 10 % Puffer (wie Ton-Post)
  upload_gueltig_s: 7200,
  // Supabase: signierte Upload-URLs gelten 2 h
  holen_gueltig_s: 3600
};
const TYPEN = /* @__PURE__ */ new Set([
  "audio/mpeg",
  "audio/mp4",
  "audio/aac",
  "audio/wav",
  "audio/x-wav",
  "audio/wave",
  "audio/webm",
  "audio/ogg",
  "audio/flac",
  "audio/x-flac",
  "audio/x-m4a",
  "audio/opus",
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/heic",
  "image/heif",
  "image/avif",
  "video/mp4",
  "video/quicktime",
  "video/webm",
  "application/pdf",
  "application/json",
  "application/zip",
  "application/gzip",
  "application/octet-stream",
  "text/plain",
  "text/csv"
]);
const HERKUNFT = [
  /^https:\/\/([a-z0-9-]+\.)*[a-z0-9-]+\.pages\.dev$/,
  // Apps auf *.pages.dev (auch Vorschau-Adressen)
  /^https:\/\/xanderfoxy\.github\.io$/,
  /^http:\/\/localhost(:\d{1,5})?$/,
  /^http:\/\/127\.0\.0\.1(:\d{1,5})?$/
];
class Fehler extends Error {
  constructor(status, fehler, text, extra = {}) {
    super(text);
    this.status = status;
    this.fehler = fehler;
    this.text = text;
    this.extra = extra;
  }
}
const enc = new TextEncoder();
const hex = (b) => Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
const iso = (d) => (d instanceof Date ? d : new Date(String(d))).toISOString();
const kurz = (s) => s.length > 40 ? s.slice(0, 40) + "\u2026" : s;
const bereich = (a, b) => String.fromCharCode(a) + "-" + String.fromCharCode(b);
const UNSICHTBAR = new RegExp("[" + [
  [0, 31],
  [127, 159],
  [8203, 8207],
  [8232, 8238],
  [8288, 8303],
  [65279, 65279],
  [65529, 65531]
].map(([a, b]) => bereich(a, b)).join("") + "]");
const MB_TEXT = (n) => (n / MB).toLocaleString("de-DE", { maximumFractionDigits: 1 }) + " MB";
function corsKopf(origin) {
  if (!origin) return {};
  if (!HERKUNFT.some((r) => r.test(origin))) return null;
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "content-type, authorization, apikey, x-client-info, x-region",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };
}
function antwort(o, status, cors, roh) {
  return new Response(roh ?? JSON.stringify(o), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...cors }
  });
}
let _sql = null;
const db = () => _sql ??= postgres(Deno.env.get("SUPABASE_DB_URL"), { prepare: false, max: 2, idle_timeout: 20, connect_timeout: 10 });
let _pepper = null;
async function pepper(sql) {
  if (_pepper) return _pepper;
  const [r] = await sql`select decrypted_secret as s from vault.decrypted_secrets where name = 'speicher_pepper' limit 1`;
  if (!r?.s || String(r.s).length < 32) throw new Fehler(503, "nicht_eingerichtet", "Der Speicher ist noch nicht eingerichtet.");
  _pepper = await crypto.subtle.importKey("raw", enc.encode(String(r.s)), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return _pepper;
}
const hmac = async (k, text) => hex(new Uint8Array(await crypto.subtle.sign("HMAC", k, enc.encode(text))));
const ALPHA = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
function pruefzeichen(s) {
  let c = 0;
  for (const ch of s) c = (c * 32 + ALPHA.indexOf(ch)) % 1021;
  return ALPHA[c >> 5] + ALPHA[c & 31];
}
function normCode(x) {
  if (typeof x !== "string" || x.length > 80) return null;
  const s = x.toUpperCase().replace(/[\s\-_.\u2010-\u2015]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1").replace(/U/g, "V");
  if (!/^[0-9A-HJKMNP-TV-Z]{30}$/.test(s)) return null;
  return pruefzeichen(s.slice(0, 28)) === s.slice(28) ? s : null;
}
const zeigeCode = (s) => s.match(/.{5}/g).join("-");
function zufallsCode() {
  const b = crypto.getRandomValues(new Uint8Array(28));
  const k = Array.from(b, (x) => ALPHA[x & 31]).join("");
  return k + pruefzeichen(k);
}
const fehlMerk = /* @__PURE__ */ new Map();
function ipVon(req) {
  return (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || req.headers.get("cf-connecting-ip") || "?";
}
function fehlZaehlen(ip) {
  const jetzt = Date.now();
  const m = fehlMerk.get(ip);
  if (!m || m.bis < jetzt) {
    if (fehlMerk.size > 5e3) fehlMerk.clear();
    fehlMerk.set(ip, { n: 1, bis: jetzt + 6e4 });
  } else m.n++;
}
const zuVieleFehl = (ip) => {
  const m = fehlMerk.get(ip);
  return !!m && m.bis > Date.now() && m.n >= 30;
};
const drosselFehler = () => new Fehler(429, "drossel", "Zu viele Anfragen in kurzer Zeit \u2013 bitte einen Moment warten.", {
  warte_s: 60 - (/* @__PURE__ */ new Date()).getUTCSeconds()
});
async function zugang(sql, req, b) {
  const ip = ipVon(req);
  if (zuVieleFehl(ip)) throw drosselFehler();
  const code = normCode(b.code);
  if (!code) {
    fehlZaehlen(ip);
    throw new Fehler(400, "code_form", "Der Speicher-Code ist unvollst\xE4ndig oder hat einen Tippfehler (30 Zeichen, z. B. ABCDE-FGHJK-\u2026).");
  }
  const h = await hmac(await pepper(sql), "speicher-v1:" + code);
  const [r] = await sql`
    with c as (select code_hash from privat.speicher_code where code_hash = ${h}),
    u as (update privat.speicher_code set zuletzt = now()
          where code_hash = ${h} and zuletzt < now() - interval '1 day' returning 1),
    d as (insert into privat.speicher_drossel (schluessel, minute, n)
          select 'c:' || code_hash, date_trunc('minute', now()), 1 from c
          on conflict (schluessel, minute) do update set n = privat.speicher_drossel.n + 1
          returning n)
    select (select count(*) from c)::int as da, (select n from d) as n, (select count(*) from u)::int as u`;
  if (!r?.da) {
    fehlZaehlen(ip);
    throw new Fehler(403, "code", "Diesen Speicher-Code gibt es nicht. Bitte Zeichen f\xFCr Zeichen pr\xFCfen.");
  }
  if (Number(r.n) > GRENZE.anfragen_je_minute) throw drosselFehler();
  if (Math.random() < 0.01) nebenbei(aufraeumen(sql));
  return h;
}
function nebenbei(p) {
  const q = p.catch((e) => console.error("speicher nebenbei", e?.message || e));
  try {
    globalThis.EdgeRuntime?.waitUntil?.(q);
  } catch {
  }
}
async function aufraeumen(sql) {
  await sql`delete from privat.speicher_drossel where minute < now() - interval '2 hours'`;
  await sql`delete from privat.speicher_datei d where angemeldet < now() - interval '1 day'
    and not exists (select 1 from storage.objects o where o.bucket_id = ${BUCKET} and o.name = d.code_hash || '/' || d.app || '/' || d.name)`;
}
function pruefeApp(x) {
  if (typeof x !== "string" || !/^[a-z0-9][a-z0-9-]{0,39}$/.test(x)) {
    throw new Fehler(400, "app", "App-Name fehlt oder ist ung\xFCltig (a\u2013z, 0\u20139, Bindestrich, h\xF6chstens 40 Zeichen).");
  }
  return x;
}
function pruefeName(x) {
  if (typeof x !== "string" || x.length < 1 || x.length > 200 || UNSICHTBAR.test(x)) {
    throw new Fehler(400, "name", "Name fehlt oder ist ung\xFCltig (1\u2013200 sichtbare Zeichen).");
  }
  return x;
}
const DATEINAME = /^[A-Za-z0-9][A-Za-z0-9._-]{0,99}(\/[A-Za-z0-9][A-Za-z0-9._-]{0,99}){0,4}$/;
function pruefeDateiname(x) {
  if (typeof x !== "string" || x.length > 200 || !DATEINAME.test(x) || x.includes("..")) {
    throw new Fehler(400, "name", "Dateiname ung\xFCltig (A\u2013Z, a\u2013z, 0\u20139, Punkt, Strich, Unterstrich; Ordner mit /).");
  }
  return x;
}
function liste(x, max, f, was) {
  if (!Array.isArray(x) || x.length < 1) throw new Fehler(400, "eingabe", `${was}: Liste fehlt oder ist leer.`);
  if (x.length > max) throw new Fehler(400, "eingabe", `${was}: h\xF6chstens ${max} auf einmal.`);
  return [...new Set(x.map(f))];
}
function pruefeGeraet(x) {
  if (x === void 0 || x === null || x === "") return null;
  if (typeof x !== "string" || x.length > 60 || UNSICHTBAR.test(x)) throw new Fehler(400, "eingabe", "Ger\xE4te-Name ung\xFCltig (h\xF6chstens 60 Zeichen).");
  return x.trim() || null;
}
function pruefeTyp(x) {
  const t = typeof x === "string" ? x.split(";")[0].trim().toLowerCase() : "";
  if (!TYPEN.has(t)) throw new Fehler(400, "typ", "Dateityp nicht erlaubt (erlaubt: Audio, Bilder, Videos, PDF, JSON, ZIP, Text).");
  return t;
}
function zeit(x, jetzt, streng = false) {
  let t;
  if (x === void 0 || x === null) {
    if (streng) throw new Fehler(400, "eingabe", "Zeitstempel fehlt.");
    t = jetzt;
  } else if (typeof x === "number") t = x;
  else if (typeof x === "string" && x.length <= 40) t = Date.parse(x);
  else t = NaN;
  if (!Number.isFinite(t) || t < Date.UTC(2020, 0, 1)) throw new Fehler(400, "eingabe", "Zeitstempel ung\xFCltig.");
  if (!streng && t > jetzt + 5 * 6e4) t = jetzt;
  return new Date(t).toISOString();
}
async function platz(sql, h, app, namen, datei) {
  const pfad = datei ? `${h}/${app}/${datei}` : "";
  const [p] = await sql`
    select
      coalesce((select sum(groesse) from privat.speicher_stand where code_hash = ${h}), 0)::bigint as json,
      coalesce((select sum(groesse) from privat.speicher_stand where code_hash = ${h} and app = ${app} and name = any(${namen})), 0)::bigint as ersetzt,
      (select count(*) from privat.speicher_stand where code_hash = ${h} and app = ${app} and name = any(${namen}))::int as ersetzt_n,
      (select count(*) from privat.speicher_stand where code_hash = ${h})::int as anzahl,
      coalesce((select sum(coalesce((o.metadata->>'size')::bigint, 0)) from storage.objects o
                where o.bucket_id = ${BUCKET} and o.name like ${h + "/%"} and o.name <> ${pfad}), 0)::bigint as dateien,
      coalesce((select sum(d.groesse) from privat.speicher_datei d
                where d.code_hash = ${h} and d.angemeldet > now() - interval '3 hours'
                  and (d.code_hash || '/' || d.app || '/' || d.name) <> ${pfad}
                  and not exists (select 1 from storage.objects o where o.bucket_id = ${BUCKET}
                                  and o.name = d.code_hash || '/' || d.app || '/' || d.name)), 0)::bigint as reserviert,
      coalesce((select sum(coalesce((o.metadata->>'size')::bigint, 0)) from storage.objects o), 0)::bigint as alle_dateien,
      pg_database_size(current_database())::bigint as db`;
  return {
    json: Number(p.json),
    ersetzt: Number(p.ersetzt),
    ersetztN: Number(p.ersetzt_n),
    anzahl: Number(p.anzahl),
    dateien: Number(p.dateien) + Number(p.reserviert),
    alleDateien: Number(p.alle_dateien),
    db: Number(p.db)
  };
}
const vollFehler = (belegt) => new Fehler(413, "voll", `Dein Speicher ist voll: h\xF6chstens ${MB_TEXT(GRENZE.gesamt_je_code)} je Code (belegt: ${MB_TEXT(belegt)}).`, {
  belegt,
  grenze: GRENZE.gesamt_je_code
});
function dienstSchluessel() {
  let k = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
  if (!k) {
    try {
      const s = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}");
      k = s.default || Object.values(s)[0] || "";
    } catch {
    }
  }
  return k;
}
async function lager(methode, pfad, body2, extra = {}) {
  const basis = (Deno.env.get("SUPABASE_URL") || OEFFENTLICH) + "/storage/v1";
  const k = dienstSchluessel();
  const r = await fetch(basis + pfad, {
    method: methode,
    headers: { authorization: "Bearer " + k, apikey: k, "content-type": "application/json", ...extra },
    body: body2 === void 0 ? void 0 : JSON.stringify(body2)
  });
  const t = await r.text();
  if (!r.ok) throw new Error(`lager ${methode} ${r.status}: ${t.slice(0, 200)}`);
  return t ? JSON.parse(t) : null;
}
const oeffentlich = (rel) => OEFFENTLICH + "/storage/v1" + (rel.startsWith("/") ? rel : "/" + rel);
async function lagerLoeschen(pfade) {
  for (let a = 0; a < pfade.length; a += 500) await lager("DELETE", `/object/${BUCKET}`, { prefixes: pfade.slice(a, a + 500) });
}
async function neuerCode(sql, req) {
  const k = await pepper(sql);
  const ipS = "n:" + (await hmac(k, "ip:" + ipVon(req))).slice(0, 32);
  const [r] = await sql`
    with a as (insert into privat.speicher_drossel (schluessel, minute, n)
               values (${ipS}, date_trunc('minute', now()), 1), ('n:alle', date_trunc('minute', now()), 1)
               on conflict (schluessel, minute) do update set n = privat.speicher_drossel.n + 1 returning 1)
    select (select count(*) from a)::int as a,
      coalesce((select sum(n) from privat.speicher_drossel where schluessel = ${ipS} and minute > now() - interval '1 hour'), 0)::int as ip,
      coalesce((select sum(n) from privat.speicher_drossel where schluessel = 'n:alle' and minute > now() - interval '1 hour'), 0)::int as alle`;
  if (Number(r.ip) >= GRENZE.neue_codes_je_stunde_ip || Number(r.alle) >= GRENZE.neue_codes_je_stunde) {
    throw new Fehler(429, "drossel", "Gerade wurden zu viele neue Codes angelegt \u2013 bitte in einer Stunde nochmal.", { warte_s: 3600 });
  }
  for (let i = 0; i < 3; i++) {
    const code = zufallsCode();
    const h = await hmac(k, "speicher-v1:" + code);
    const neu = await sql`insert into privat.speicher_code (code_hash) values (${h}) on conflict do nothing returning 1`;
    if (neu.length) {
      nebenbei(aufraeumen(sql));
      return {
        ok: true,
        code: zeigeCode(code),
        hinweis: "Diesen Code gut aufheben (z. B. im Passwort-Manager). Wer ihn hat, kann die Daten lesen und \xE4ndern. Er wird nirgends im Klartext gespeichert und kann nicht wiederhergestellt werden."
      };
    }
  }
  throw new Error("kein freier Code");
}
async function pruefen(sql, h) {
  const [p] = await sql`
    select coalesce((select sum(groesse) from privat.speicher_stand where code_hash = ${h}), 0)::bigint as json,
      coalesce((select sum(coalesce((o.metadata->>'size')::bigint, 0)) from storage.objects o
                where o.bucket_id = ${BUCKET} and o.name like ${h + "/%"}), 0)::bigint as dateien`;
  return { ok: true, belegt: Number(p.json) + Number(p.dateien), grenze: GRENZE.gesamt_je_code };
}
async function auflisten(sql, h, b) {
  const app = b.app === void 0 || b.app === null ? null : pruefeApp(b.app);
  const zeilen = await sql`
    select app, name, groesse, geaendert, geraet, (wert is null) as geloescht from privat.speicher_stand
    where code_hash = ${h} ${app ? sql`and app = ${app}` : sql``} order by app, name`;
  const objekte = await sql`
    select name, coalesce((metadata->>'size')::bigint, 0) as groesse, metadata->>'mimetype' as typ,
      coalesce(updated_at, created_at) as geaendert
    from storage.objects where bucket_id = ${BUCKET} and name like ${(app ? `${h}/${app}/` : `${h}/`) + "%"} order by name`;
  const eintraege = zeilen.map((z) => ({
    app: z.app,
    name: z.name,
    groesse: z.groesse,
    geaendert: iso(z.geaendert),
    geraet: z.geraet ?? null,
    ...z.geloescht ? { geloescht: true } : {}
  }));
  const dateien = objekte.map((o) => {
    const rest = String(o.name).slice(h.length + 1);
    const i = rest.indexOf("/");
    return { app: rest.slice(0, i), name: rest.slice(i + 1), groesse: Number(o.groesse), typ: o.typ ?? null, geaendert: iso(o.geaendert) };
  });
  const belegt = eintraege.reduce((s, e) => s + Number(e.groesse), 0) + dateien.reduce((s, d) => s + d.groesse, 0);
  return { ok: true, eintraege, dateien, belegt, grenze: GRENZE.gesamt_je_code };
}
async function lesen(sql, h, b) {
  const app = pruefeApp(b.app);
  const namen = b.namen !== void 0 ? liste(b.namen, 1e3, pruefeName, "namen") : b.name !== void 0 ? [pruefeName(b.name)] : null;
  const seit = b.seit === void 0 || b.seit === null ? null : zeit(b.seit, Date.now(), true);
  const ab = b.ab === void 0 || b.ab === null ? null : pruefeName(b.ab);
  const weiterSeit = new Date(Date.now() - 3e4).toISOString();
  const zeilen = await sql`
    with k as (
      select name, groesse,
        sum(groesse + 200) over (order by name rows between unbounded preceding and current row) as summe,
        count(*) over () as alle
      from privat.speicher_stand
      where code_hash = ${h} and app = ${app}
        ${namen ? sql`and name = any(${namen})` : sql``}
        ${seit ? sql`and eingang > ${seit}` : sql``}
        ${ab ? sql`and name > ${ab}` : sql``}
    )
    select s.name, s.wert::text as w, s.geaendert, s.geraet, k.alle
    from k join privat.speicher_stand s on s.code_hash = ${h} and s.app = ${app} and s.name = k.name
    where k.summe - k.groesse - 200 < ${GRENZE.antwort}
    order by s.name`;
  const alle = zeilen.length ? Number(zeilen[0].alle) : 0;
  const mehr = zeilen.length < alle;
  const kopf = { ok: true, app, weiter_seit: weiterSeit, mehr };
  if (mehr) kopf.ab = zeilen[zeilen.length - 1].name;
  const teile = zeilen.map(
    (z) => `{"name":${JSON.stringify(z.name)},"wert":${z.w ?? "null"},"geaendert":"${iso(z.geaendert)}","geraet":${JSON.stringify(z.geraet ?? null)}` + (z.w === null ? `,"geloescht":true}` : "}")
  );
  return { roh: JSON.stringify(kopf).slice(0, -1) + `,"eintraege":[${teile.join(",")}]}` };
}
async function schreiben(sql, h, b) {
  const app = pruefeApp(b.app);
  const geraet = pruefeGeraet(b.geraet);
  const roh = Array.isArray(b.eintraege) ? b.eintraege : b.name !== void 0 ? [{ name: b.name, wert: b.wert, geaendert: b.geaendert }] : null;
  if (!roh || !roh.length) throw new Fehler(400, "eingabe", "Nichts zum Speichern (eintraege fehlt).");
  if (roh.length > GRENZE.eintraege_je_anfrage) throw new Fehler(400, "eingabe", `H\xF6chstens ${GRENZE.eintraege_je_anfrage} Eintr\xE4ge auf einmal.`);
  const jetzt = Date.now();
  const je = /* @__PURE__ */ new Map();
  for (const e of roh) {
    if (!e || typeof e !== "object") throw new Fehler(400, "eingabe", "Eintrag ung\xFCltig.");
    const name = pruefeName(e.name);
    if (e.wert === void 0) throw new Fehler(400, "eingabe", `Eintrag \u201E${kurz(name)}\u201C: wert fehlt.`);
    const w = JSON.stringify(e.wert);
    const s = enc.encode(w).byteLength;
    if (s > GRENZE.eintrag) {
      throw new Fehler(413, "eintrag_zu_gross", `Eintrag \u201E${kurz(name)}\u201C ist zu gro\xDF (${MB_TEXT(s)}, h\xF6chstens ${MB_TEXT(GRENZE.eintrag)}).`, {
        name,
        groesse: s,
        grenze: GRENZE.eintrag
      });
    }
    const g = zeit(e.geaendert, jetzt);
    const alt = je.get(name);
    if (!alt || alt.g <= g) je.set(name, { name, w, g, s });
  }
  const zeilen = [...je.values()];
  const namen = zeilen.map((z) => z.name);
  const neu = zeilen.reduce((a, z) => a + z.s, 0);
  const p = await platz(sql, h, app, namen, null);
  const nachher = p.json - p.ersetzt + neu + p.dateien;
  if (nachher > GRENZE.gesamt_je_code && neu > p.ersetzt) throw vollFehler(p.json + p.dateien);
  if (p.anzahl - p.ersetztN + zeilen.length > GRENZE.eintraege_je_code) {
    throw new Fehler(413, "voll", `Zu viele Eintr\xE4ge (h\xF6chstens ${GRENZE.eintraege_je_code} je Code).`);
  }
  if (p.db + neu > GRENZE.db_gesamt && neu > p.ersetzt) {
    throw new Fehler(507, "projekt_voll", "Der gemeinsame Speicher ist gerade voll. Deine Daten auf dem Ger\xE4t bleiben erhalten.");
  }
  const ok = await sql`
    insert into privat.speicher_stand as s (code_hash, app, name, wert, geaendert, groesse, geraet, eingang)
    select ${h}, ${app}, x.name, x.w::jsonb, x.g, x.s, ${geraet}, now()
    from jsonb_to_recordset(${sql.json(zeilen)}::jsonb) as x(name text, w text, g timestamptz, s int)
    on conflict (code_hash, app, name) do update
      set wert = excluded.wert, geaendert = excluded.geaendert, groesse = excluded.groesse, geraet = excluded.geraet, eingang = now()
      where s.geaendert < excluded.geaendert
    returning name`;
  const gespeichert = new Set(ok.map((r) => String(r.name)));
  const rest = namen.filter((n) => !gespeichert.has(n));
  const abgelehnt = rest.length ? (await sql`select name, geaendert from privat.speicher_stand where code_hash = ${h} and app = ${app} and name = any(${rest})`).map((r) => ({ name: r.name, geaendert: iso(r.geaendert), grund: "Server hat einen gleich alten oder neueren Stand" })) : [];
  return { ok: true, gespeichert: [...gespeichert], abgelehnt, belegt: nachher };
}
async function loeschen(sql, h, b) {
  const app = pruefeApp(b.app);
  const geraet = pruefeGeraet(b.geraet);
  const alle = b.alle === true;
  const namen = b.namen !== void 0 ? liste(b.namen, GRENZE.eintraege_je_anfrage, pruefeName, "namen") : b.name !== void 0 ? [pruefeName(b.name)] : [];
  const dateienAlle = b.dateien === true;
  const dateien = Array.isArray(b.dateien) ? liste(b.dateien, 1e3, pruefeDateiname, "dateien") : [];
  if (!alle && !namen.length && !dateienAlle && !dateien.length) {
    throw new Fehler(400, "eingabe", "Was soll gel\xF6scht werden? (namen, alle:true oder dateien)");
  }
  const endgueltig = b.endgueltig === true;
  const g = zeit(b.geaendert, Date.now());
  let eintraege = [];
  if (alle || namen.length) {
    const filter = alle ? sql`` : sql`and name = any(${namen})`;
    const r = endgueltig ? await sql`delete from privat.speicher_stand where code_hash = ${h} and app = ${app} ${filter} returning name` : await sql`update privat.speicher_stand set wert = null, groesse = 0, geaendert = ${g}, geraet = ${geraet}, eingang = now()
                  where code_hash = ${h} and app = ${app} ${filter} and wert is not null and geaendert < ${g} returning name`;
    eintraege = r.map((z) => String(z.name));
  }
  let weg = [];
  if (dateienAlle || dateien.length) {
    const pfade = dateienAlle ? (await sql`select name from storage.objects where bucket_id = ${BUCKET} and name like ${`${h}/${app}/%`}`).map((o) => String(o.name)) : dateien.map((n) => `${h}/${app}/${n}`);
    if (pfade.length) await lagerLoeschen(pfade);
    if (dateienAlle) await sql`delete from privat.speicher_datei where code_hash = ${h} and app = ${app}`;
    else await sql`delete from privat.speicher_datei where code_hash = ${h} and app = ${app} and name = any(${dateien})`;
    weg = pfade.map((p) => p.slice(h.length + app.length + 2));
  }
  return { ok: true, geloescht: eintraege, dateien_geloescht: weg, endgueltig };
}
async function dateiHochladen(sql, h, b) {
  const app = pruefeApp(b.app);
  const name = pruefeDateiname(b.name);
  const geraet = pruefeGeraet(b.geraet);
  const typ = pruefeTyp(b.typ);
  const groesse = b.groesse;
  if (typeof groesse !== "number" || !Number.isInteger(groesse) || groesse < 1) throw new Fehler(400, "eingabe", "Dateigr\xF6\xDFe (groesse in Byte) fehlt.");
  if (groesse > GRENZE.datei) {
    throw new Fehler(413, "datei_zu_gross", `Datei ist zu gro\xDF (${MB_TEXT(groesse)}, h\xF6chstens 50 MB je Datei).`, { grenze: GRENZE.datei });
  }
  const p = await platz(sql, h, app, [], name);
  if (p.json + p.dateien + groesse > GRENZE.gesamt_je_code) throw vollFehler(p.json + p.dateien);
  if (p.alleDateien + groesse > GRENZE.dateien_gesamt) {
    throw new Fehler(507, "projekt_voll", "Der gemeinsame Datei-Speicher ist gerade voll. Die Datei bleibt auf deinem Ger\xE4t.");
  }
  await sql`
    insert into privat.speicher_datei (code_hash, app, name, groesse, typ, geraet, angemeldet)
    values (${h}, ${app}, ${name}, ${groesse}, ${typ}, ${geraet}, now())
    on conflict (code_hash, app, name) do update
      set groesse = excluded.groesse, typ = excluded.typ, geraet = excluded.geraet, angemeldet = now()`;
  const r = await lager("POST", `/object/upload/sign/${BUCKET}/${h}/${app}/${name}`, {}, { "x-upsert": "true" });
  if (!r?.url) throw new Error("lager: keine Upload-URL");
  return {
    ok: true,
    url: oeffentlich(r.url),
    methode: "PUT",
    kopf: { "content-type": typ, "x-upsert": "true" },
    gueltig_s: GRENZE.upload_gueltig_s,
    grenze: GRENZE.datei
  };
}
async function dateiHolen(sql, h, b) {
  const app = pruefeApp(b.app);
  const einzeln = b.namen === void 0;
  const namen = einzeln ? [pruefeDateiname(b.name)] : liste(b.namen, GRENZE.dateien_je_anfrage, pruefeDateiname, "namen");
  const pfade = namen.map((n) => `${h}/${app}/${n}`);
  const objekte = await sql`
    select name, coalesce((metadata->>'size')::bigint, 0) as groesse, metadata->>'mimetype' as typ, coalesce(updated_at, created_at) as geaendert
    from storage.objects where bucket_id = ${BUCKET} and name = any(${pfade})`;
  const da = new Map(objekte.map((o) => [String(o.name), o]));
  if (einzeln && !da.size) throw new Fehler(404, "nicht_da", "Diese Datei gibt es im Speicher nicht.");
  const vorhanden = pfade.filter((p) => da.has(p));
  const urls = vorhanden.length ? await lager("POST", `/object/sign/${BUCKET}`, { expiresIn: GRENZE.holen_gueltig_s, paths: vorhanden }) : [];
  const urlJe = /* @__PURE__ */ new Map();
  for (const u of urls || []) if (u?.signedURL && u?.path) urlJe.set(String(u.path), oeffentlich(u.signedURL));
  const dateien = namen.map((n, i) => {
    const o = da.get(pfade[i]);
    const url = urlJe.get(pfade[i]);
    if (!o || !url) return { name: n, fehlt: true };
    return { name: n, url, groesse: Number(o.groesse), typ: o.typ ?? null, geaendert: iso(o.geaendert) };
  });
  if (einzeln) {
    if (!("url" in dateien[0])) throw new Error("lager: keine Download-URL");
    return { ok: true, ...dateien[0], gueltig_s: GRENZE.holen_gueltig_s };
  }
  return { ok: true, dateien, gueltig_s: GRENZE.holen_gueltig_s };
}
async function codeLoeschen(sql, h, b) {
  if (b.bestaetigen !== "ALLES LOESCHEN") {
    throw new Fehler(400, "bestaetigen", 'Zum endg\xFCltigen L\xF6schen aller Daten dieses Codes bestaetigen: "ALLES LOESCHEN" mitschicken.');
  }
  const pfade = (await sql`select name from storage.objects where bucket_id = ${BUCKET} and name like ${h + "/%"}`).map((o) => String(o.name));
  if (pfade.length) await lagerLoeschen(pfade);
  await sql`delete from privat.speicher_code where code_hash = ${h}`;
  await sql`delete from privat.speicher_drossel where schluessel = ${"c:" + h}`;
  return { ok: true, geloescht: true, dateien_geloescht: pfade.length };
}
async function body(req) {
  const leser = req.body?.getReader();
  if (!leser) throw new Fehler(400, "json", "Anfrage ist leer.");
  const teile = [];
  let n = 0;
  for (; ; ) {
    const { done, value } = await leser.read();
    if (done) break;
    n += value.byteLength;
    if (n <= GRENZE.anfrage) teile.push(value);
    else if (n > 64 * MB) {
      try {
        await leser.cancel();
      } catch {
      }
      break;
    }
  }
  if (n > GRENZE.anfrage) throw new Fehler(413, "anfrage_zu_gross", "Anfrage zu gro\xDF (h\xF6chstens 8 MB auf einmal).");
  const buf = new Uint8Array(n);
  let pos = 0;
  for (const t of teile) {
    buf.set(t, pos);
    pos += t.byteLength;
  }
  try {
    const o = JSON.parse(new TextDecoder().decode(buf));
    if (o && typeof o === "object" && !Array.isArray(o)) return o;
  } catch {
  }
  throw new Fehler(400, "json", "Anfrage ist kein g\xFCltiges JSON-Objekt.");
}
async function ausfuehren(sql, req, b) {
  const aktion = b.aktion;
  if (aktion === "neuer_code") return await neuerCode(sql, req);
  const bekannt = ["pruefen", "liste", "lesen", "schreiben", "loeschen", "datei_hochladen", "datei_holen", "code_loeschen"];
  if (typeof aktion !== "string" || !bekannt.includes(aktion)) {
    throw new Fehler(400, "aktion", "Unbekannte Aktion. Erlaubt: neuer_code, " + bekannt.join(", ") + ".");
  }
  const h = await zugang(sql, req, b);
  switch (aktion) {
    case "pruefen":
      return await pruefen(sql, h);
    case "liste":
      return await auflisten(sql, h, b);
    case "lesen":
      return await lesen(sql, h, b);
    case "schreiben":
      return await schreiben(sql, h, b);
    case "loeschen":
      return await loeschen(sql, h, b);
    case "datei_hochladen":
      return await dateiHochladen(sql, h, b);
    case "datei_holen":
      return await dateiHolen(sql, h, b);
    default:
      return await codeLoeschen(sql, h, b);
  }
}
const verbindungsFehler = (e) => /CONNECTION_(CLOSED|ENDED|DESTROYED)|ECONNRESET|terminat|Connection reset/i.test(String(e?.code || "") + " " + String(e?.message || ""));
Deno.serve(async (req) => {
  const cors = corsKopf(req.headers.get("origin"));
  if (cors === null) {
    return antwort({ ok: false, fehler: "herkunft", text: "Diese Seite darf den Speicher nicht benutzen." }, 403, {});
  }
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (req.method === "GET") {
    return antwort({ ok: true, dienst: "speicher", version: VERSION, grenzen: GRENZE, typen: [...TYPEN] }, 200, cors);
  }
  if (req.method !== "POST") return antwort({ ok: false, fehler: "methode", text: "Nur POST (oder GET f\xFCr die Kurzinfo)." }, 405, cors);
  try {
    const b = await body(req);
    let erg;
    try {
      erg = await ausfuehren(db(), req, b);
    } catch (e) {
      if (!verbindungsFehler(e)) throw e;
      try {
        await _sql?.end({ timeout: 1 });
      } catch {
      }
      _sql = null;
      erg = await ausfuehren(db(), req, b);
    }
    if (typeof erg.roh === "string") return antwort(null, 200, cors, erg.roh);
    return antwort(erg, 200, cors);
  } catch (e) {
    if (e instanceof Fehler) return antwort({ ok: false, fehler: e.fehler, text: e.text, ...e.extra }, e.status, cors);
    console.error("speicher", e?.message || e);
    return antwort({ ok: false, fehler: "server", text: "Server-Fehler \u2013 bitte gleich nochmal versuchen. Deine Daten auf dem Ger\xE4t bleiben erhalten." }, 500, cors);
  }
});
