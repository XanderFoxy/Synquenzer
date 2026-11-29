#!/usr/bin/env python3
# MK12 + MK13 (Synquenzer 4.96.0): dritte Huellkurve, Formant-Oszillator, bis zu 8 Stimmen fuer die Engine MS 2000.
# Aufruf: python3 apply.py <eingang 4.95.0> <ausgang>
import sys, hashlib, os, re
src, dst = sys.argv[1], sys.argv[2]
H = os.path.dirname(os.path.abspath(__file__))
t = open(src, encoding='utf-8').read()
md5 = hashlib.md5(t.encode('utf-8')).hexdigest()
print('Eingang', md5, len(t.encode('utf-8')))

def rep(old, new, n=1):
    global t
    c = t.count(old)
    if c != n:
        raise SystemExit('Anker %dx statt %dx: %r' % (c, n, old[:90]))
    t = t.replace(old, new)

def part(name):
    return open(os.path.join(H, name), encoding='utf-8').read().rstrip('\n')

# ================================================================ Worklet (ASCII)
# --- MKW: Bandbreiten der Formant-Resonatoren, Pegelziel, Unison mit 8 Stimmen (W-15), Seq-Ziele EG 3
rep("vowB:[70,80,120,150],vowG:[1,1,1,1],vowOQ:.6,",
    "vowB:[70,80,120,150],vowG:[1,1,1,1],vowOQ:.6,\nfmtB:[80,90,120,150],fmtRms:.42,fmtBw:.5,fmtMax:4,")
rep("uni:(d,n)=>(n>=4?[-d/2,-d/6,d/6,d/2]:",
    "uni:(d,n)=>(n>4?Array.from({length:n},(_,i)=>-d/2+d*i/(n-1)):n>=4?[-d/2,-d/6,d/6,d/2]:")
rep("'p.0.i','p.1.i','p.2.i','p.3.i','f2.cut','f2.res','f2.eg','f2.kbd','drv.amt','fbal'],",
    "'p.0.i','p.1.i','p.2.i','p.3.i','f2.cut','f2.res','f2.eg','f2.kbd','drv.amt','fbal','e3.a','e3.d','e3.s','e3.r'],")
# --- Formant-Tabellen (Modul-Ebene, einmal je Kontext)
rep("MK_VMEAN=.714*.5+.286*2/Math.PI,MK_VG=1.26;",
    "MK_VMEAN=.714*.5+.286*2/Math.PI,MK_VG=1.26;\n" + part('wk_fmt.js'))
# --- Stimme: EG 3, Formant-Zustand
rep("this.dd=new Float64Array(18);this.cut2Hz=0;\n}",
    "this.dd=new Float64Array(18);this.cut2Hz=0;\nthis.e3=0;this.e3s=0;this.fz=new Float64Array(32);this.fzN=-1;this.sqE3=null;this.sqS3=-1;this.sqU3=0;this.sqO3=false;this.qE3=null;\n}")
rep("function mkClone(v){const c=Object.assign(new MkVoice(v.i),v);c.dz=v.dz.slice();c.dd=v.dd.slice();",
    "function mkClone(v){const c=Object.assign(new MkVoice(v.i),v);c.dz=v.dz.slice();c.dd=v.dd.slice();c.fz=v.fz.slice();c.sqE3=null;c.sqS3=-1;c.sqO3=false;")
rep("'tw','wn','vz1','vz2','rn','ns1','ns2','xL2','q1','q2','q3','q4','du','dv','dc','dT'])v[k]=c[k];",
    "'tw','wn','vz1','vz2','rn','ns1','ns2','xL2','q1','q2','q3','q4','du','dv','dc','dT','e3','e3s'])v[k]=c[k];")
rep("v.dz.set(c.dz);v.dd.set(c.dd);v.hA=-1;", "v.dz.set(c.dz);v.dd.set(c.dd);v.fz.set(c.fz);v.fzN=-1;v.hA=-1;")
rep("e2:{a:0,d:64,s:127,r:8,rst:1},\nl1:{w:2,ks:0,sync:0,f:64,note:6},l2:{w:2,ks:0,sync:0,f:64,note:6},f2:{",
    "e2:{a:0,d:64,s:127,r:8,rst:1},e3:{a:0,d:64,s:0,r:0,rst:1},\nl1:{w:2,ks:0,sync:0,f:64,note:6},l2:{w:2,ks:0,sync:0,f:64,note:6},f2:{")
rep("this.E1={};this.E2={};this.st={w1:0", "this.E1={};this.E2={};this.E3={};this.st={w1:0")
rep("mkEnvC(this.E2,W.atk(T.e2.a),W.dec(T.e2.d),W.sus(T.e2.s),W.dec(T.e2.r));\nconst pt=",
    "mkEnvC(this.E2,W.atk(T.e2.a),W.dec(T.e2.d),W.sus(T.e2.s),W.dec(T.e2.r));\nmkEnvC(this.E3,W.atk(T.e3.a),W.dec(T.e3.d),W.sus(T.e3.s),W.dec(T.e3.r));\nconst pt=")
rep("if(k1==='e1'||k1==='e2'||k1==='l1'", "if(k1==='e1'||k1==='e2'||k1==='e3'||k1==='l1'")
rep("}else if(retrig){\nif(T.e1.rst>=.5){v.e1=0;}if(T.e2.rst>=.5){v.e2=0;v.aA=-1;}",
    "}else if(retrig){\nif(T.e1.rst>=.5){v.e1=0;}if(T.e2.rst>=.5){v.e2=0;v.aA=-1;}if(T.e3.rst>=.5)v.e3=0;")
rep("if(fresh||retrig){v.e1s=1;v.e2s=1;", "if(fresh||retrig){v.e1s=1;v.e2s=1;v.e3s=1;")
rep("if(retrig){if(T.e1.rst>=.5)v.e1=0;if(T.e2.rst>=.5){v.e2=0;v.aA=-1;}v.e1s=1;v.e2s=1;",
    "if(retrig){if(T.e1.rst>=.5)v.e1=0;if(T.e2.rst>=.5){v.e2=0;v.aA=-1;}if(T.e3.rst>=.5)v.e3=0;v.e1s=1;v.e2s=1;v.e3s=1;")
rep("release(v){v.gate=false;if(v.e1s)v.e1s=4;if(v.e2s)v.e2s=4;}", "release(v){v.gate=false;if(v.e1s)v.e1s=4;if(v.e2s)v.e2s=4;if(v.e3s)v.e3s=4;}")
rep("v.e1=mkEnvB(E1,v.e1s,v.e1);v.e1s=MK_ST;v.e2=mkEnvB(E2,v.e2s,v.e2);v.e2s=MK_ST;",
    "v.e1=mkEnvB(E1,v.e1s,v.e1);v.e1s=MK_ST;v.e2=mkEnvB(E2,v.e2s,v.e2);v.e2s=MK_ST;v.e3=mkEnvB(this.sqOn&&(this.sqEg&4)?v.qE3:this.E3,v.e3s,v.e3);v.e3s=MK_ST;")
# Patch-Quelle 8 = EG 3
rep("s===6?this.bend:this.modw;", "s===6?this.bend:s===8?v.e3:this.modw;")
rep("c.s=Math.max(0,Math.min(7,Math.round(P[k].s)));", "c.s=Math.max(0,Math.min(8,Math.round(P[k].s)));")
rep("s=Math.max(0,Math.min(7,Math.round(t.s))),", "s=Math.max(0,Math.min(8,Math.round(t.s))),")
# Filter 2 folgt wahlweise EG 3
rep("let cn=MK_C2A+ck*MK_CUTU+W.kbdHt(kt,kb)+v.e1*W.egHt(eg)+", "let cn=MK_C2A+ck*MK_CUTU+W.kbdHt(kt,kb)+(this.T.f2.egs>=2?v.e3:v.e1)*W.egHt(eg)+")
# Seq-Ziele 37-40 = EG 3 (A, D, S, R); Sonder-Stelle der Speicherwellen-Wahl rueckt auf 41
rep("const MK_SQN=37,", "const MK_SQN=41,")
rep("else if(tg>=27&&tg<=30)this.sqPm|=1<<(tg-27);}", "else if(tg>=27&&tg<=30)this.sqPm|=1<<(tg-27);else if(tg>=37&&tg<=40)this.sqEg|=4;}")
rep("v.qE2=this.sqEg&2?this.sqEnv(v,1,so):this.E2;", "v.qE2=this.sqEg&2?this.sqEnv(v,1,so):this.E2;v.qE3=this.sqEg&4?this.sqEnv3(v,so):this.E3;")
# Formant-Oszillator = OSZ 1 Welle 8 (auch Vocoder-Traeger)
rep("if(w1===3){for(let n=0;n<N;n++){t+=dt1;let wrap=-1;if(t>=1){t-=1;wrap=t/dt1;}wr[n]=wrap;ob[n]=t;}v.t1=t;return;}",
    "if(w1===3){for(let n=0;n<N;n++){t+=dt1;let wrap=-1;if(t>=1){t-=1;wrap=t/dt1;}wr[n]=wrap;ob[n]=t;}v.t1=t;return;}\nif(w1===8){this.oscFmt(v,N,dt1,m,ob,wr);return;}")
rep("\noscIn(N,m0,m,ob,wr){", "\n" + part('wk_osc8.js') + "\noscIn(N,m0,m,ob,wr){")
rep("eg1:v.e1,eg2:v.st&&v.st.gate?v.gt:v.e2,", "eg1:v.e1,eg2:v.st&&v.st.gate?v.gt:v.e2,eg3:v.e3,")

# --- MK13: STIMMEN-ZAHL vmax 4|8, Teilung 2+6/4+4/6+2, Begrenzer-Stufe 1 -> 4, Regel MK13-05 (mk8off)
rep("for(let u=0;u<n;u++){const v=this.free();this.start(v,best,from,false);v.isLine=true;v.udet=off[u];v.ug=n>1? .5:1;}",
    "for(let u=0;u<n;u++){const v=this.free();this.start(v,best,from,false);v.isLine=true;v.udet=off[u];v.ug=n>4?.3535533905932738:n>1? .5:1;}")
rep("this.sc=new Float64Array(12);this.scOn=false;this.lim_=0;this.solo_=0;",
    "this.sc=new Float64Array(12);this.scOn=false;this.lim_=0;this.solo_=0;this.vmax=4;this.v8off_=0;")
rep("get limS(){return this.limS_|0;}", "get v8off(){return this.v8off_|0;}\nset v8off(x){x=x?1:0;if(x===this.v8off_)return;this.v8off_=x;this.recap(true);}\nget limS(){return this.limS_|0;}")
rep("this.mode=r(pm.mode,0,3,this.mode);this.tv=r(pm.tv,0,2,this.tv);",
    "this.mode=r(pm.mode,0,3,this.mode);this.tv=r(pm.tv,0,2,this.tv);if(typeof pm.vmax==='number'&&isFinite(pm.vmax))this.vmax=pm.vmax>=6?8:4;")
rep("const A=this.tm[0],B=this.tm[1],L=this.lim_,LS=this.limS_|0,ch=[false,false];\nconst set=",
    "const A=this.tm[0],B=this.tm[1],L=this.lim_,LS=this.limS_|0,ch=[false,false],V=this.vmax===8&&L<1&&!this.v8off_?8:4;\nconst set=")
rep("if(!this.dual()){set(A,0,L>=2?2:4,LS>=1?2:4,as(A));set(B,1,L>=2?2:4,LS>=1?2:4,as(B));return ch;}",
    "if(!this.dual()){set(A,0,L>=2?2:V,LS>=1?2:V,as(A));set(B,1,L>=2?2:V,LS>=1?2:V,as(B));return ch;}")
rep("if(a===0||b===0){na=a===0?1:a===1?3:2;nb=b===0?1:b===1?3:2;}\nelse{na=[1,2,3][this.tv];nb=4-na;}",
    "if(a===0||b===0){na=a===0?1:a===1?V-1:V/2;nb=b===0?1:b===1?V-1:V/2;}\nelse{na=(V===8?[2,4,6]:[1,2,3])[this.tv];nb=V-na;}")
rep("const ea=(n,x)=>(n<=1?0:x),cu=n=>Math.min(n,LS>=1?2:4);", "const ea=(n,x)=>(n<=1?0:x),cu=n=>Math.min(n,LS>=1?2:V);")
rep("else if(q.length===1&&(q[0]==='mode'||q[0]==='tv'||q[0]==='split'||q[0]==='scale'||q[0]==='skey'))tp[q[0]]=v;}",
    "else if(q.length===1&&(q[0]==='mode'||q[0]==='tv'||q[0]==='split'||q[0]==='scale'||q[0]==='skey'||q[0]==='vmax'))tp[q[0]]=v;}")
rep("mkLimS:0,\npolyH:0,", "mkLimS:0,\nmk8off:0,\npolyH:0,")
rep("if('mkLimS'in o)this.mk.limS=P.mkLimS|0;", "if('mkLimS'in o)this.mk.limS=P.mkLimS|0;\nif('mk8off'in o)this.mk.v8off=P.mk8off|0;")

exec(open(os.path.join(H, 'apply_main.py'), encoding='utf-8').read())

# ---------------------------------------------------------------- Pflicht
w0 = t.index('<script type="text/plain" id="sq-worklet-src">'); w1 = t.index('</script>', w0)
wk = t[w0:w1]
bad = [c for c in wk if ord(c) > 126 or (ord(c) < 32 and c not in '\n\r\t')]
if bad:
    raise SystemExit('Worklet nicht ASCII: %r' % (''.join(sorted(set(bad)))[:40]))
ms = re.findall(r'ms[ -]?2000', t, re.I)
if ms != ['MS 2000']:
    raise SystemExit('MS 2000 Treffer: %r' % ms)
if re.search(r'micro ?korg|radias|dwgs', t, re.I):
    raise SystemExit('verbotenes Geraetewort')
if t.count('  live: true,') != 1:
    raise SystemExit('live: true nicht 1x')
open(dst, 'w', encoding='utf-8').write(t)
print('Ausgang', hashlib.md5(t.encode('utf-8')).hexdigest(), len(t.encode('utf-8')))
