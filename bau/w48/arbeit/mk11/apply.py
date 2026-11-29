#!/usr/bin/env python3
# MK11 (Synquenzer 4.95.0): zweites Filter, Routing, Verzerrer fuer die Engine MS 2000.
# Aufruf: python3 apply.py <eingang 4.94.0> <ausgang>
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

# ---------------------------------------------------------------- Worklet (ASCII)
rep("distG:(o1,o2,n)=>1+8*(o1+o2+n)/381,",
    "distG:(o1,o2,n)=>1+8*(o1+o2+n)/381,\ndrvG:a=>1+15*Math.max(0,Math.min(127,a))/127,\nfoldG:a=>1+2.8*Math.max(0,Math.min(64,a))/64,foldK:a=>1+15*Math.max(0,Math.min(127,a)-64)/63,")
rep("const MK_PSPAN=[24,63,127,127,127,127,63,127];", "const MK_PSPAN=[24,63,127,127,127,127,63,127,127,127];")
rep("l1:{w:2,ks:0,sync:0,f:64,note:6},l2:{w:2,ks:0,sync:0,f:64,note:6},",
    "l1:{w:2,ks:0,sync:0,f:64,note:6},l2:{w:2,ks:0,sync:0,f:64,note:6},f2:{type:0,cut:64,res:0,eg:0,vel:0,kbd:0,egs:1},fr:0,fbal:64,drv:{typ:0,amt:0},")
rep("const mkTh=x=>(x>=3?1:x<=-3?-1:x*(27+x*x)/(27+9*x*x));", "const mkTh=x=>(x>=3?1:x<=-3?-1:x*(27+x*x)/(27+9*x*x));\n" + part('wk_top.js'))
rep("this.lvl=0.1;this.pan=0.1;this.avel=0.1;this.akbd=0.1;this.tune=0.1;this.trans=0.1;this.semi=0.1;this.fine=0.1;this.vib=0.1;this.tu=0.1;}}",
    "this.lvl=0.1;this.pan=0.1;this.avel=0.1;this.akbd=0.1;this.tune=0.1;this.trans=0.1;this.semi=0.1;this.fine=0.1;this.vib=0.1;this.tu=0.1;\nthis.f2c=0.1;this.f2r=0.1;this.f2e=0.1;this.f2k=0.1;this.f2v=0.1;this.fb=0.1;this.da=0.1;}}")
rep("o.lvl=T.a.lvl;o.pan=T.a.pan;o.avel=T.a.vel;o.akbd=T.a.kbd;o.tune=T.tune;o.trans=T.trans;o.semi=T.o2.semi;o.fine=MKW.fine2(T.o2.tune);o.vib=T.vib;o.tu=T.o2.tune;",
    "o.lvl=T.a.lvl;o.pan=T.a.pan;o.avel=T.a.vel;o.akbd=T.a.kbd;o.tune=T.tune;o.trans=T.trans;o.semi=T.o2.semi;o.fine=MKW.fine2(T.o2.tune);o.vib=T.vib;o.tu=T.o2.tune;\no.f2c=T.f2.cut;o.f2r=T.f2.res;o.f2e=T.f2.eg;o.f2k=T.f2.kbd;o.f2v=T.f2.vel;o.fb=T.fbal;o.da=T.drv.amt;")
rep("s.tune=f(s.tune,t.tune);s.trans=f(s.trans,t.trans);s.semi=f(s.semi,t.semi);s.fine=f(s.fine,t.fine);s.vib=f(s.vib,t.vib);s.tu=f(s.tu,t.tu);",
    "s.tune=f(s.tune,t.tune);s.trans=f(s.trans,t.trans);s.semi=f(s.semi,t.semi);s.fine=f(s.fine,t.fine);s.vib=f(s.vib,t.vib);s.tu=f(s.tu,t.tu);\ns.f2c=f(s.f2c,t.f2c);s.f2r=f(s.f2r,t.f2r);s.f2e=f(s.f2e,t.f2e);s.f2k=f(s.f2k,t.f2k);s.f2v=f(s.f2v,t.f2v);s.fb=f(s.fb,t.fb);s.da=f(s.da,t.da);")
rep("if(S.cut!==C[0]){C[0]=S.cut;",
    "S.f2c=s.f2c;S.f2r=s.f2r;S.f2e=s.f2e;S.f2k=s.f2k;S.f2v=s.f2v;S.fb=s.fb;S.da=s.da;\nif(S.cut!==C[0]){C[0]=S.cut;")
rep("this.vm=0;this.vaA=-1;this.vaB=0;",
    "this.vm=0;this.vaA=-1;this.vaB=0;\nthis.q1=0;this.q2=0;this.q3=0;this.q4=0;this.hA=-1;this.hB=0;this.jA=0;this.jB=0;this.bA=-1;this.bB=0;this.dgA=-1;this.dgB=1;this.dkA=1;this.dkB=1;this.dqA=1;this.dqB=1;this.du=0;this.dv=0;this.dc=1;this.dT=-1;this.dd=new Float64Array(18);this.cut2Hz=0;")
rep("function mkClone(v){const c=Object.assign(new MkVoice(v.i),v);c.dz=v.dz.slice();",
    "function mkClone(v){const c=Object.assign(new MkVoice(v.i),v);c.dz=v.dz.slice();c.dd=v.dd.slice();")
rep("'tw','wn','vz1','vz2','rn','ns1','ns2','xL2'])v[k]=c[k];",
    "'tw','wn','vz1','vz2','rn','ns1','ns2','xL2','q1','q2','q3','q4','du','dv','dc','dT'])v[k]=c[k];")
rep("v.dz.set(c.dz);if(c.sq)v.sq=c.sq.copy();",
    "v.dz.set(c.dz);v.dd.set(c.dd);v.hA=-1;v.bA=-1;v.dgA=-1;if(c.sq)v.sq=c.sq.copy();")
rep("this.wr=new Float64Array(CR);this.ob=new Float64Array(CR);this.o2b=new Float64Array(CR);", "this.wr=new Float64Array(CR);this.ob=new Float64Array(CR);this.o2b=new Float64Array(CR);this.fbA=new Float64Array(CR);this.fbB=new Float64Array(CR);this.fbD=new Float64Array(CR);this.fbX=new Float64Array(CR);")
rep("const MK_STRUCT={'o1.w':'w1','o2.w':'w2','o2.mod':'mod','f.type':'ft','a.gate':'gate'};",
    "const MK_STRUCT={'o1.w':'w1','o2.w':'w2','o2.mod':'mod','f.type':'ft','a.gate':'gate','f2.type':'f2t','fr':'fr','drv.typ':'dt'};")
rep("this.E1={};this.E2={};this.st={w1:0,w2:0,mod:0,ft:0,gate:0};",
    "this.E1={};this.E2={};this.st={w1:0,w2:0,mod:0,ft:0,gate:0,f2t:0,fr:0,dt:0};")
rep("return{w1:r(T.o1.w),w2:r(T.o2.w),mod:r(T.o2.mod),ft:r(T.f.type),gate:r(T.a.gate)};",
    "const f2t=mkCl(r(T.f2.type),0,4);return{w1:r(T.o1.w),w2:r(T.o2.w),mod:r(T.o2.mod),ft:r(T.f.type),gate:r(T.a.gate),f2t,fr:f2t>0?mkCl(r(T.fr),0,3):0,dt:mkCl(r(T.drv.typ),0,3)};")
rep("ns.w1!==oldSt.w1||ns.w2!==oldSt.w2||ns.mod!==oldSt.mod||ns.ft!==oldSt.ft||ns.gate!==oldSt.gate",
    "ns.w1!==oldSt.w1||ns.w2!==oldSt.w2||ns.mod!==oldSt.mod||ns.ft!==oldSt.ft||ns.gate!==oldSt.gate||ns.f2t!==oldSt.f2t||ns.fr!==oldSt.fr||ns.dt!==oldSt.dt")
rep("ns.w1!==s0.w1||ns.w2!==s0.w2||ns.mod!==s0.mod||ns.ft!==s0.ft||ns.gate!==s0.gate",
    "ns.w1!==s0.w1||ns.w2!==s0.w2||ns.mod!==s0.mod||ns.ft!==s0.ft||ns.gate!==s0.gate||ns.f2t!==s0.f2t||ns.fr!==s0.fr||ns.dt!==s0.dt")
rep("c.d=Math.max(0,Math.min(7,Math.round(P[k].d)));", "c.d=Math.max(0,Math.min(9,Math.round(P[k].d)));")
rep("d=Math.max(0,Math.min(7,Math.round(t.d))),same", "d=Math.max(0,Math.min(9,Math.round(t.d))),same")
rep("let xP=0,xO2=0,xC1=0,xN=0,xCut=0,xAmp=0,xPan=0,xL2=0;", "let xP=0,xO2=0,xC1=0,xN=0,xCut=0,xAmp=0,xPan=0,xL2=0,xC2=0,xDr=0;")
rep("case 6:xPan+=a;break;default:xL2+=a;}", "case 6:xPan+=a;break;case 8:xC2+=a;break;case 9:xDr+=a;break;default:xL2+=a;}")
rep("const MK_SQN=31,", "const MK_SQN=37,")
rep("H.o[31]=q.m===0?x:a;", "H.o[MK_SQN]=q.m===0?x:a;")
rep("this.vw2=mkCl(T.o1.c2+Math.round(so[31]),0,127);", "this.vw2=mkCl(T.o1.c2+Math.round(so[MK_SQN]),0,127);")
rep("else if(tg>=27)this.sqPm|=1<<(tg-27);", "else if(tg>=27&&tg<=30)this.sqPm|=1<<(tg-27);")
rep("'e1.a','e1.d','e1.s','e1.r','e2.a','e2.d','e2.s','e2.r','l1.f','l2.f','p.0.i','p.1.i','p.2.i','p.3.i'],",
    "'e1.a','e1.d','e1.s','e1.r','e2.a','e2.d','e2.s','e2.r','l1.f','l2.f','p.0.i','p.1.i','p.2.i','p.3.i','f2.cut','f2.res','f2.eg','f2.kbd','drv.amt','fbal'],")
rep("let dx=v.dx,ga=a0,gb=(a1-a0)/CR,fg=v.fadeG,fd=v.fade>0?1/v.fadeN:0,fi=v.fin,pa=pl0,pb=(pl-pl0)/CR,qa=pr0,qb=(pr-pr0)/CR;\nfor(let n=0;n<CR;n++){\ngg+=dg;kk+=dk;",
    "let dx=v.dx,ga=a0,gb=(a1-a0)/CR,fg=v.fadeG,fd=v.fade>0?1/v.fadeN:0,fi=v.fin,pa=pl0,pb=(pl-pl0)/CR,qa=pr0,qb=(pr-pr0)/CR;\nconst f2t=st.f2t|0,fr2=f2t>0?st.fr|0:0,dty=st.dt|0;\nif(fr2>0||dty>0){this.mkF2(v,Sm,so,kt,xC2,xDr,fr2,f2t,dty,g1,g2,gn,mx);s1=v.s1;s2=v.s2;s3=v.s3;s4=v.s4;sr=v.sr|0;nz=v.rng|0;}\nelse for(let n=0;n<CR;n++){\ngg+=dg;kk+=dk;")
rep("\noscIn(N,m0,m,ob,wr){", "\n" + part('wk_f2.js') + "\noscIn(N,m0,m,ob,wr){")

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
