# 4.96.2: Falter schneller. python3 build.py <eingang 4.96.1> <ausgang>
import sys,hashlib,os
D=os.path.dirname(os.path.abspath(__file__))
src=open(sys.argv[1],'rb').read()
assert hashlib.md5(src).hexdigest()=='0b54465f2356e5f4977fd6f342bbdbb4','Eingang ist nicht 4.96.1'
h=src.decode('utf8')
a=h.index('<script type="text/plain" id="sq-worklet-src">');s=h.index('>',a)+1;e=h.index('</script>',s);wk=h[s:e]
anchor='MK_DPA1=1/(1+MK_DPG*(MK_DPG+Math.SQRT2)),MK_DPA2=MK_DPG*MK_DPA1,MK_DPA3=MK_DPG*MK_DPA2;\n'
assert wk.count(anchor)==1
wk=wk.replace(anchor,anchor+open(D+'/wk_falc.js').read())
i=wk.index('\nmkDrF(v,A){')+1;d=0
for j in range(wk.index('{',i),len(wk)):
    if wk[j]=='{':d+=1
    elif wk[j]=='}':
        d-=1
        if d==0:break
wk=wk[:i]+open(D+'/wk_fal.js').read().rstrip('\n')+wk[j+1:]
old='G=dty===3?1+2.8*Math.min(am,64)/64:1+15*am/127,Q=1+15*Math.max(0,am-64)/63,'
assert wk.count(old)==1
wk=wk.replace(old,'G=dty===3?1+2.8*(am<64?am:64)/64:1+15*am/127,Q=1+15*(am>64?am-64:0)/63,')
oc='if(dty===3)this.mkDrF(v,A);else this.mkDrC(v,A,dty);'
assert wk.count(oc)==1
wk=wk.replace(oc,'if(dty===3){if(v.dqA!==1||v.dqB!==1)this.mkDrQ(v,A);else this.mkDrF(v,A);}else this.mkDrC(v,A,dty);')
h=h[:s]+wk+h[e:]
assert h.count("const VERSION = '4.96.1';")==1
h=h.replace("const VERSION = '4.96.1';","const VERSION = '4.96.2';")
open(sys.argv[2],'wb').write(h.encode('utf8'))
print(hashlib.md5(h.encode('utf8')).hexdigest(),len(h.encode('utf8')))
