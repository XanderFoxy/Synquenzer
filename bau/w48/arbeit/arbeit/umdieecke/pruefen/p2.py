import json,glob,re
D='app/daten/'
pat=re.compile(r'strom|volt|230|netzteil|steckdose|akku|batter|lithium|feuer|flamm|brand|kerze|zünd|explo|chemi|säure|lauge|chlor|ammoniak|peroxid|druck|gas|trockeneis|co2|spiritus|lötk|löte|thermit|magnes|knall|böll|rauch|giftig|natronlauge|abfluss|bleich|aceton|benzin|feuerzeug|kurzschluss|heizdraht|mikrowelle|glüh|funk|wlan|vpn|hack|umgeh|crack|jailbreak|root|imei|sim|gratis|kostenlos|trick.*abo|probeabo|kündig',re.I)
out=[]
for f in sorted(glob.glob(D+'k-*.json')):
  d=json.load(open(f))
  for k in d['kn']:
    txt=' '.join(str(k.get(x,'')) for x in ('t','z','u','k','s','w','g','sh','eh'))
    if k['gf']!='keine' or pat.search(txt):
      s=k.get('s') or []
      out.append(f"## {k['id']} [{k['gf']}{'/'+k['gfo'] if k.get('gfo') else ''}] {k['t']}\nK: {k['k']}\nS: {' | '.join(s) if isinstance(s,list) else s}\nSH: {k.get('sh','')}\n")
open('pruefen/gefahr-auszug.txt','w').write('\n'.join(out))
print(len(out))
