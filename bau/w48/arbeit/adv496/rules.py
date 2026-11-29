import re,sys,os,subprocess,json
p=sys.argv[1]; out=sys.argv[2]
s=open(p,encoding='utf-8').read()
r={}
r['MS2000_exact']=s.count('MS 2000')
r['ms2000_any']=re.findall(r'(?i)ms[ -]?2000',s)
r['live_true']=s.count('  live: true,')
r['brand_whole']=len(re.findall(r'(?i)micro ?korg|radias|dwgs',s))
m=re.search(r'MK_LABEL\s*=\s*[\'"]MS 2000[\'"]',s); r['mk_label']=bool(m)
# script blocks
blocks=re.findall(r'<script([^>]*)>(.*?)</script>',s,re.S)
os.makedirs(out,exist_ok=True)
errs=[]; am=''
for i,(attr,body) in enumerate(blocks):
    idm=re.search(r'id="([^"]+)"',attr); nm=idm.group(1) if idm else 'inline%d'%i
    if 'src=' in attr and not body.strip(): continue
    if 'application/json' in attr or 'importmap' in attr: continue
    f=os.path.join(out,'%02d-%s.js'%(i,nm)); open(f,'w',encoding='utf-8').write(body)
    pr=subprocess.run(['node','--check',f],capture_output=True,text=True)
    if pr.returncode: errs.append((nm,pr.stderr[:400]))
    if nm in('sq-mk-src','sq-mkrec-src'): am+=body
    if nm=='sq-worklet-src':
        for mm in re.finditer(r'/\*MK\{\*/(.*?)/\*\}MK\*/',body,re.S): am+=mm.group(1)
        try: body.encode('ascii'); r['worklet_ascii']=True
        except Exception as e: r['worklet_ascii']=str(e)[:200]
r['nblocks']=len(blocks); r['check_errs']=errs
r['am_len']=len(am)
r['am_brand']=re.findall(r'(?i)korg|micro ?korg|ms[ -]?2000|radias|dwgs|dw[ -]?[68]000|\bvox\b',am)
v=re.findall(r"VERSION\s*=\s*'([0-9.]+)'",s); r['VERSION']=v
print(json.dumps(r,ensure_ascii=False,indent=1))
