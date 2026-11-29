# bilder.py: Personenbilder + Lizenzen ueber de-WP-API (mit langen Pausen)
import json,urllib.request,urllib.parse,time,sys
UA={"User-Agent":"fanlexikon-recherche/1.0 (research script)"}
def api(params):
    q=urllib.parse.urlencode(dict(params,format="json"))
    for i in range(8):
        try: return json.load(urllib.request.urlopen(urllib.request.Request("https://de.wikipedia.org/w/api.php?"+q,headers=UA),timeout=30))
        except Exception as e: print("warte",i,e,flush=True); time.sleep(10+10*i)
pers=["Sonja Zietlow","Gundis Zámbó","Siegfried Böhmke","Alexa Hennig von Lange","Wolfgang Binder (Moderator)","Jürgen Blaschke","Kevin Gillis"]
d=api({"action":"query","prop":"pageimages","piprop":"name","titles":"|".join(pers),"redirects":"1"})
files=[]
for p in d["query"]["pages"].values():
    print("SEITE",p["title"],p.get("pageimage")); 
    if p.get("pageimage"): files.append("Datei:"+p["pageimage"])
time.sleep(5)
out=[]
if files:
    d=api({"action":"query","prop":"imageinfo","iiprop":"url|extmetadata","titles":"|".join(files)})
    for p in d["query"]["pages"].values():
        ii=p.get("imageinfo",[{}])[0]; m=ii.get("extmetadata",{})
        g=lambda k:m.get(k,{}).get("value","")
        r={"datei":p["title"],"url":ii.get("url","").split("?")[0],"seite":ii.get("descriptionurl"),"lizenz":g("LicenseShortName"),"lizenz_url":g("LicenseUrl"),"urheber":g("Artist"),"datum":g("DateTimeOriginal")}
        out.append(r); print(r)
json.dump(out,open(sys.argv[1],"w"),ensure_ascii=False,indent=1)
