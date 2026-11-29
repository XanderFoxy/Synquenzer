#!/usr/bin/env python3
"""Echte Testrunde gegen die Edge Function 'speicher'. Legt einen Test-Code an und löscht am Ende alles wieder.
Aufruf: python3 -I test_runde.py [--region]   (Ergebnis: test-ergebnis.txt neben dieser Datei)
Der Test-Code wird nicht in Dateien geschrieben."""
import hashlib, json, os, random, sys, time, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor

BASIS = "https://dbdnsryoivvezspgydpx.supabase.co/functions/v1/speicher"
URL = BASIS + ("?forceFunctionRegion=eu-central-1" if "--region" in sys.argv else "")
GUT = "https://kaninchenbau.pages.dev"
BOESE = "https://boese-seite.example.com"
APP = "test-speicher"
ALPHA = "0123456789ABCDEFGHJKMNPQRSTVWXYZ"
zeilen, fehler, zeiten = [], [], []


def pz(s):
    c = 0
    for ch in s:
        c = (c * 32 + ALPHA.index(ch)) % 1021
    return ALPHA[c >> 5] + ALPHA[c & 31]


def anfrage(methode, url, body=None, kopf=None, origin=GUT, roh=None):
    h = {"content-type": "application/json"}
    if origin:
        h["origin"] = origin
    h.update(kopf or {})
    daten = roh if roh is not None else (json.dumps(body).encode() if body is not None else None)
    req = urllib.request.Request(url, data=daten, method=methode, headers=h)
    t = time.time()
    try:
        with urllib.request.urlopen(req, timeout=40) as r:
            status, text, hk = r.status, r.read(), dict(r.headers)
    except urllib.error.HTTPError as e:
        status, text, hk = e.code, e.read(), dict(e.headers)
    except (TimeoutError, OSError) as e:
        status, text, hk = 0, json.dumps({"_ausnahme": type(e).__name__}).encode(), {}
    ms = (time.time() - t) * 1000
    return status, text, {k.lower(): v for k, v in hk.items()}, ms


def api(body, origin=GUT, roh=None):
    s, t, hk, ms = anfrage("POST", URL, body, origin=origin, roh=roh)
    zeiten.append(ms)
    try:
        j = json.loads(t or b"null")
    except Exception:
        j = {"_roh": t[:200].decode("utf-8", "replace")}
    return s, j, hk, ms


def pruef(name, bedingung, info=""):
    zeilen.append(("OK  " if bedingung else "FEHL") + f" {name}" + (f"  [{info}]" if info else ""))
    if not bedingung:
        fehler.append(name)


def main():
    # 1 Kurzinfo + CORS
    s, t, hk, ms = anfrage("GET", URL)
    j = json.loads(t)
    pruef("GET Kurzinfo", s == 200 and j.get("dienst") == "speicher", f"{s}, {ms:.0f} ms")
    s, t, hk, _ = anfrage("OPTIONS", URL, kopf={"access-control-request-method": "POST", "access-control-request-headers": "content-type"})
    pruef("OPTIONS erlaubte Herkunft", s == 204 and hk.get("access-control-allow-origin") == GUT, str(s))
    for o in ["https://xanderfoxy.github.io", "http://localhost:5173", "https://abc123.mein-vorteil.pages.dev"]:
        s, t, hk, _ = anfrage("OPTIONS", URL, origin=o)
        pruef(f"OPTIONS {o}", s == 204 and hk.get("access-control-allow-origin") == o, str(s))
    s, t, hk, _ = anfrage("OPTIONS", URL, origin=BOESE)
    pruef("OPTIONS falsche Herkunft -> 403", s == 403 and "access-control-allow-origin" not in hk, str(s))
    s, j, hk, _ = api({"aktion": "neuer_code"}, origin=BOESE)
    pruef("POST falsche Herkunft -> 403 herkunft", s == 403 and j.get("fehler") == "herkunft", str(s))
    s, j, hk, _ = api({"aktion": "neuer_code"}, origin="https://pages.dev.boese.com")
    pruef("POST Täuschung pages.dev.boese.com -> 403", s == 403, str(s))

    # 2 Code anlegen
    s, j, hk, ms = api({"aktion": "neuer_code"})
    code = j.get("code", "")
    pruef("neuer_code", s == 200 and len(code) == 35 and code.count("-") == 5, f"{s}, {ms:.0f} ms, Form {len(code)} Zeichen")
    s, j, _, ms = api({"aktion": "pruefen", "code": code.lower().replace("-", " ")})
    pruef("pruefen (klein + Leerzeichen)", s == 200 and j.get("ok"), f"{s}, {ms:.0f} ms")

    # 3 falsche Codes
    s, j, _, _ = api({"aktion": "pruefen", "code": "ABCDE-FGHJK"})
    pruef("zu kurzer Code -> 400 code_form", s == 400 and j.get("fehler") == "code_form", str(s))
    k = list(code.replace("-", ""))
    k[3] = "Z" if k[3] != "Z" else "Y"
    s, j, _, _ = api({"aktion": "pruefen", "code": "".join(k)})
    pruef("Tippfehler -> 400 code_form", s == 400 and j.get("fehler") == "code_form", str(s))
    fremd = "".join(random.choice(ALPHA) for _ in range(28))
    s, j, _, _ = api({"aktion": "pruefen", "code": fremd + pz(fremd)})
    pruef("unbekannter Code -> 403 code", s == 403 and j.get("fehler") == "code", str(s))
    s, j, _, _ = api({"aktion": "lesen", "app": APP})
    pruef("ohne Code -> 400", s == 400, str(s))
    s, j, _, _ = api({"aktion": "gibtsnicht", "code": code})
    pruef("unbekannte Aktion -> 400 aktion", s == 400 and j.get("fehler") == "aktion", str(s))
    s, j, _, _ = api(None, roh=b"{kaputt")
    pruef("kaputtes JSON -> 400 json", s == 400 and j.get("fehler") == "json", str(s))

    # 4 schreiben / lesen
    t0 = int(time.time() * 1000)
    s, j, _, ms = api({"aktion": "schreiben", "code": code, "app": APP, "geraet": "Test",
                       "name": "zustand", "wert": {"a": 1, "text": "Grüße – ✓"}, "geaendert": t0})
    pruef("schreiben einzeln", s == 200 and j.get("gespeichert") == ["zustand"], f"{s}, {ms:.0f} ms")
    s, j, _, ms = api({"aktion": "schreiben", "code": code, "app": APP, "eintraege": [
        {"name": "liste", "wert": [1, 2, 3], "geaendert": t0},
        {"name": "zahl", "wert": 42, "geaendert": t0},
        {"name": "nullwert", "wert": None, "geaendert": t0},
        {"name": "proj:1", "wert": {"titel": "x" * 1000}, "geaendert": t0}]})
    pruef("schreiben Stapel (4)", s == 200 and len(j.get("gespeichert", [])) == 4, f"{s}, {ms:.0f} ms")
    s, j, _, ms = api({"aktion": "lesen", "code": code, "app": APP})
    werte = {e["name"]: e for e in j.get("eintraege", [])}
    pruef("lesen alle", s == 200 and len(werte) == 5 and werte["zustand"]["wert"]["text"] == "Grüße – ✓"
          and werte["nullwert"]["wert"] is None and "geloescht" not in werte["nullwert"] and werte["zahl"]["wert"] == 42,
          f"{s}, {ms:.0f} ms")
    weiter = j.get("weiter_seit")
    s, j, _, _ = api({"aktion": "lesen", "code": code, "app": APP, "namen": ["zahl", "fehlt"]})
    pruef("lesen namen", s == 200 and [e["name"] for e in j["eintraege"]] == ["zahl"], str(s))
    s, j, _, _ = api({"aktion": "schreiben", "code": code, "app": APP, "name": "zahl", "wert": 41, "geaendert": t0 - 60000})
    pruef("älterer Stand wird abgelehnt", s == 200 and j["gespeichert"] == [] and j["abgelehnt"][0]["name"] == "zahl", str(s))
    s, j, _, _ = api({"aktion": "schreiben", "code": code, "app": APP, "name": "zahl", "wert": 43, "geaendert": t0 + 1000})
    pruef("neuerer Stand gewinnt", s == 200 and j["gespeichert"] == ["zahl"], str(s))
    s, j, _, _ = api({"aktion": "lesen", "code": code, "app": APP, "seit": weiter})
    namen = [e["name"] for e in j.get("eintraege", [])]
    pruef("lesen seit (mit 30 s Überlappung)", s == 200 and "zahl" in namen, f"{namen}")
    s, j, _, _ = api({"aktion": "schreiben", "code": code, "app": APP, "name": "zukunft", "wert": 1,
                      "geaendert": t0 + 86400000})
    s2, j2, _, _ = api({"aktion": "lesen", "code": code, "app": APP, "name": "zukunft"})
    g = j2["eintraege"][0]["geaendert"] if j2.get("eintraege") else ""
    pruef("Uhr in der Zukunft -> Serverzeit", s == 200 and g and g < time.strftime("%Y-%m-%dT%H:%M:%S", time.gmtime(time.time() + 600)), g)

    # 5 Grenzen
    gross = {"x": "a" * (2 * 1000 * 1000)}
    s, j, _, _ = api({"aktion": "schreiben", "code": code, "app": APP, "name": "gross", "wert": gross})
    pruef("Eintrag > 2 MB -> 413 eintrag_zu_gross", s == 413 and j.get("fehler") == "eintrag_zu_gross", str(s))
    fast = {"x": "a" * (1990 * 1000)}
    s, j, _, ms = api({"aktion": "schreiben", "code": code, "app": APP, "name": "fast2mb", "wert": fast})
    pruef("Eintrag 1,99 MB geht", s == 200 and j.get("gespeichert") == ["fast2mb"], f"{s}, {ms:.0f} ms")
    roh = json.dumps({"aktion": "schreiben", "code": code, "app": APP, "name": "x", "wert": "a" * (8 * 1000 * 1000 + 10)}).encode()
    s, j, _, _ = api(None, roh=roh)
    pruef("Anfrage > 8 MB -> 413", s == 413, f"{s} {j.get('fehler')}")
    s, j, _, _ = api({"aktion": "schreiben", "code": code, "app": "Falsch App", "name": "x", "wert": 1})
    pruef("falscher App-Name -> 400 app", s == 400 and j.get("fehler") == "app", str(s))
    s, j, _, _ = api({"aktion": "schreiben", "code": code, "app": APP, "name": "a​b", "wert": 1})
    pruef("unsichtbares Zeichen im Namen -> 400", s == 400 and j.get("fehler") == "name", str(s))

    # 6 Dateien
    inhalt = os.urandom(150_000)
    s, j, _, ms = api({"aktion": "datei_hochladen", "code": code, "app": APP, "name": "aufnahmen/take-1.wav",
                       "groesse": len(inhalt), "typ": "audio/wav"})
    pruef("datei_hochladen", s == 200 and j.get("url", "").startswith("https://dbdnsryoivvezspgydpx.supabase.co/storage/v1/"), f"{s}, {ms:.0f} ms")
    if s == 200:
        s2, t2, _, ms2 = anfrage("PUT", j["url"], roh=inhalt, kopf=j["kopf"], origin=GUT)
        pruef("PUT auf signierte URL", s2 == 200, f"{s2}, {ms2:.0f} ms, {t2[:120]!r}" if s2 != 200 else f"{s2}, {ms2:.0f} ms")
    s, j, _, _ = api({"aktion": "datei_hochladen", "code": code, "app": APP, "name": "boese.html", "groesse": 10, "typ": "text/html"})
    pruef("HTML nicht erlaubt -> 400 typ", s == 400 and j.get("fehler") == "typ", str(s))
    s, j, _, _ = api({"aktion": "datei_hochladen", "code": code, "app": APP, "name": "riesig.wav", "groesse": 60 * 1024 * 1024, "typ": "audio/wav"})
    pruef("Datei > 50 MB -> 413 datei_zu_gross", s == 413 and j.get("fehler") == "datei_zu_gross", str(s))
    s, j, _, _ = api({"aktion": "datei_hochladen", "code": code, "app": APP, "name": "../ausbruch.wav", "groesse": 10, "typ": "audio/wav"})
    pruef("Pfad mit .. -> 400 name", s == 400 and j.get("fehler") == "name", str(s))
    # falscher Typ beim Hochladen (angemeldet als Bild, gesendet als HTML)
    s, j, _, _ = api({"aktion": "datei_hochladen", "code": code, "app": APP, "name": "bild.png", "groesse": 20, "typ": "image/png"})
    if s == 200:
        s2, t2, _, _ = anfrage("PUT", j["url"], roh=b"<script>alert(1)</script>", kopf={"content-type": "text/html", "x-upsert": "true"})
        pruef("Speicher lehnt HTML beim PUT ab", s2 >= 400, str(s2))
    s, j, _, ms = api({"aktion": "liste", "code": code, "app": APP})
    d = {x["name"]: x for x in j.get("dateien", [])}
    pruef("liste (Einträge + Dateien)", s == 200 and "aufnahmen/take-1.wav" in d and d["aufnahmen/take-1.wav"]["groesse"] == len(inhalt)
          and len(j.get("eintraege", [])) == 7 and "bild.png" not in d, f"{s}, {ms:.0f} ms, belegt {j.get('belegt')}")
    s, j, _, ms = api({"aktion": "datei_holen", "code": code, "app": APP, "name": "aufnahmen/take-1.wav"})
    pruef("datei_holen", s == 200 and j.get("url"), f"{s}, {ms:.0f} ms")
    if s == 200:
        s2, t2, hk2, ms2 = anfrage("GET", j["url"], origin=None)
        pruef("Download gleich Upload (sha256)", s2 == 200 and hashlib.sha256(t2).hexdigest() == hashlib.sha256(inhalt).hexdigest(), f"{s2}, {ms2:.0f} ms")
    s, j, _, _ = api({"aktion": "datei_holen", "code": code, "app": APP, "namen": ["aufnahmen/take-1.wav", "fehlt.wav"]})
    pruef("datei_holen mehrere", s == 200 and j["dateien"][0].get("url") and j["dateien"][1].get("fehlt"), str(s))
    s, j, _, _ = api({"aktion": "datei_holen", "code": code, "app": APP, "name": "fehlt.wav"})
    pruef("fehlende Datei -> 404", s == 404 and j.get("fehler") == "nicht_da", str(s))

    # 7 löschen
    s, j, _, _ = api({"aktion": "loeschen", "code": code, "app": APP, "namen": ["zustand"]})
    pruef("loeschen (Grabstein)", s == 200 and j.get("geloescht") == ["zustand"], str(s))
    s, j, _, _ = api({"aktion": "lesen", "code": code, "app": APP, "name": "zustand"})
    pruef("gelöscht sichtbar für andere Geräte", s == 200 and j["eintraege"][0].get("geloescht") is True and j["eintraege"][0]["wert"] is None, str(s))
    s, j, _, _ = api({"aktion": "loeschen", "code": code, "app": APP, "dateien": ["aufnahmen/take-1.wav"]})
    pruef("Datei löschen", s == 200 and j.get("dateien_geloescht") == ["aufnahmen/take-1.wav"], str(s))
    s, j, _, _ = api({"aktion": "datei_holen", "code": code, "app": APP, "name": "aufnahmen/take-1.wav"})
    pruef("gelöschte Datei -> 404", s == 404, str(s))
    s, j, _, _ = api({"aktion": "loeschen", "code": code, "app": APP, "alle": True, "endgueltig": True})
    pruef("alle endgültig löschen", s == 200 and len(j.get("geloescht", [])) == 7, f"{s} {len(j.get('geloescht', []))}")

    # 8 Drossel (120 je Minute je Code)
    def eins(_):
        return api({"aktion": "pruefen", "code": code})[0]
    with ThreadPoolExecutor(8) as ex:
        st = list(ex.map(eins, range(130)))
    pruef("Drossel greift (429)", st.count(429) >= 1, f"200: {st.count(200)}, 429: {st.count(429)}")

    # 9 Code löschen
    s, j, _, _ = api({"aktion": "code_loeschen", "code": code})
    pruef("code_loeschen ohne Bestätigung -> 400", s in (400, 429) and j.get("fehler") in ("bestaetigen", "drossel"), str(s))
    for _ in range(70):  # bis die Drossel-Minute vorbei ist
        s, j, _, _ = api({"aktion": "code_loeschen", "code": code, "bestaetigen": "ALLES LOESCHEN"})
        if s != 429:
            break
        time.sleep(2)
    pruef("code_loeschen", s == 200 and j.get("geloescht") is True, f"{s} {j}")
    s, j, _, _ = api({"aktion": "pruefen", "code": code})
    pruef("Code danach ungültig -> 403", s == 403, str(s))

    zs = sorted(zeiten)
    zeilen.append(f"Antwortzeiten ({len(zs)} Anfragen, {'eu-central-1 erzwungen' if '--region' in sys.argv else 'Standard-Region'}): "
                  f"Median {zs[len(zs)//2]:.0f} ms, 90 % {zs[int(len(zs)*0.9)]:.0f} ms, min {zs[0]:.0f} ms")
    zeilen.append(f"ERGEBNIS: {len([z for z in zeilen if z.startswith('OK')])} OK, {len(fehler)} Fehler {fehler}")


if __name__ == "__main__":
    try:
        main()
    finally:
        aus = os.path.join(os.path.dirname(os.path.abspath(__file__)), "test-ergebnis" + ("-region" if "--region" in sys.argv else "") + ".txt")
        with open(aus, "w") as f:
            f.write(time.strftime("%Y-%m-%d %H:%M UTC", time.gmtime()) + "\n" + "\n".join(zeilen) + "\n")
        print("\n".join(zeilen))
