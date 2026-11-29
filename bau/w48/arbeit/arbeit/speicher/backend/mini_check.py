# Kurzprüfung nach Änderungen: Code anlegen, schreiben, lesen, Code löschen (keine Reste).
import json, urllib.request
U = "https://dbdnsryoivvezspgydpx.supabase.co/functions/v1/speicher?forceFunctionRegion=eu-central-1"
def api(b):
    r = urllib.request.Request(U, data=json.dumps(b).encode(), method="POST", headers={"content-type": "application/json", "origin": "http://localhost:8080"})
    try:
        with urllib.request.urlopen(r, timeout=30) as a: return a.status, json.loads(a.read())
    except urllib.error.HTTPError as e: return e.code, json.loads(e.read())
s, j = api({"aktion": "neuer_code"}); c = j["code"]; print("neuer_code", s)
print("schreiben", api({"aktion": "schreiben", "code": c, "app": "test-speicher", "name": "x", "wert": {"ok": 1}})[0])
s, j = api({"aktion": "lesen", "code": c, "app": "test-speicher"}); print("lesen", s, j["eintraege"][0]["wert"])
print("code_loeschen", api({"aktion": "code_loeschen", "code": c, "bestaetigen": "ALLES LOESCHEN"})[0])
print("danach", api({"aktion": "pruefen", "code": c})[0])
