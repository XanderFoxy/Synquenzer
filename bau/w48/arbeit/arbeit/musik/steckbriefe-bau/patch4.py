p='s2_titel.py'; s=open(p).read()
s=s.replace(r"""return bool(re.search(r'\{\{\s*(Begriffsklärung|disambiguation|dab|hndis|geodis|surname|given name)', wt or '', re.I))""",
            r"""return bool(re.search(r'\{\{\s*(Begriffsklärung|disambiguation|dab|hndis|geodis|surname|given name)\s*(\||\}\})', wt or '', re.I))""")
open(p,'w').write(s)
import json
t=json.load(open('titel.json'))
for k,v in t.items():
    if not v.get('de') or not v.get('en'): v['fertig']=False
json.dump(t,open('titel.json','w'),ensure_ascii=False,indent=0)
print(sum(1 for v in t.values() if not v['fertig']))
