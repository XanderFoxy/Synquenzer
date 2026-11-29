import json,glob,collections,re,sys
D='app/daten/'
c=collections.Counter(); fw_s=[]; vs_nosh=[]
for f in sorted(glob.glob(D+'k-*.json')):
  d=json.load(open(f))
  for k in d['kn']:
    c[k['gf']]+=1
    if k['gf']=='finger_weg' and k.get('s'): fw_s.append((f,k['id']))
    if k['gf'] not in ('keine','finger_weg') and not k.get('sh'): vs_nosh.append((f,k['id'],k['gf']))
print(c); print('fw mit Schritten',fw_s); print('vorsicht ohne sh',vs_nosh)
