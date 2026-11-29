import re,sys,os,subprocess
src=sys.argv[1];out=sys.argv[2];os.makedirs(out,exist_ok=True)
for f in os.listdir(out):os.remove(os.path.join(out,f))
s=open(src,encoding='utf-8').read()
n=0;bad=0
for m in re.finditer(r'<script([^>]*)>(.*?)</script>',s,re.S):
    attrs,body=m.group(1),m.group(2)
    if 'src=' in attrs and not body.strip():continue
    if 'application/json' in attrs or 'application/ld+json' in attrs:continue
    n+=1;idm=re.search(r'id="([^"]+)"',attrs);name='%02d-%s.js'%(n,idm.group(1) if idm else 'inline%d'%n)
    p=os.path.join(out,name);open(p,'w',encoding='utf-8').write(body)
    r=subprocess.run(['node','--check',p],capture_output=True,text=True)
    if r.returncode:bad+=1;print('FEHLER',name,r.stderr[:600])
print('Bloecke',n,'Fehler',bad)
