// MK11 Klang-Abnahmen im Node-Offline (App-Worklet aus der neuen Datei)
const {render,load,sqmk}=require('./nrender.cjs');const A=require('./ana.cjs');
const W=load(process.argv[2]);const M=sqmk(W.html);const sr=48000;
const R={};let fails=0;const ok=(id,c,txt)=>{R[id]=(R[id]||[]);R[id].push((c?'OK ':'FEHLER ')+txt);if(!c)fails++;console.log((c?'  ok   ':'  FEHL ')+id+' '+txt);};
const base=f=>{const p=M.init();const T=p.t[0];f&&f(T,p);return M.normMk(p);};
const hold=(note,sec,vel)=>[[0,'on',note,vel==null?.8:vel],[sec-.05,'off',note]];
const md=(a,b)=>{let d=0;for(let i=0;i<a.l.length;i++)d=Math.max(d,Math.abs(a.l[i]-b.l[i]),Math.abs(a.r[i]-b.r[i]));return d;};
const lin=(a,b,wa,wb)=>{const l=new Float32Array(a.l.length),r=new Float32Array(a.l.length);for(let i=0;i<l.length;i++){l[i]=wa*a.l[i]+wb*b.l[i];r[i]=wa*a.r[i]+wb*b.r[i];}return{l,r};};
// ---- MK11-01 aus = bitgleich: separat (nt1, Werksklaenge)
// ---- MK11-02 Filter 2 allein (parallel, Balance 127) nach MK1-11: Steilheit, Werte an W-01, Resonanz-Spitze, Selbstoszillation
{const noise=T=>{T.mix.o1=0;T.mix.o2=0;T.mix.n=20;};const N=4096,bin=sr/N;
 const ref=render(W,{mk:base(T=>{noise(T);}),ev:hold(60,2.2),sec:2.2,seed:9}),Pr=A.welch(ref.l,9600,9600+96000,N);
 const resp=(mk)=>{const r=render(W,{mk,ev:hold(60,2.2),sec:2.2,seed:9}),P=A.welch(r.l,9600,9600+96000,N);
   const H=f=>{const k=f/bin,i=Math.floor(k),t=k-i;const h0=10*Math.log10(P[i]/Pr[i]),h1=10*Math.log10(P[i+1]/Pr[i+1]);return h0+(h1-h0)*t;};
   return f=>{let s=0,c=0;for(let x=f*.97;x<=f*1.03;x+=bin/4){s+=H(x);c++;}return s/c;};};
 const f2=(ty,cut,res)=>base(T=>{noise(T);T.f2.type=ty+1;T.f2.cut=cut;T.f2.res=res||0;T.fr=2;T.fbal=127;}),f1=(ty,cut,res)=>base(T=>{noise(T);T.f.type=ty;T.f.cut=cut;T.f.res=res||0;});
 const L=[];let good=true;const NAME=['24LPF','12LPF','12BPF','12HPF'],TGT=[-12,-6,null,-6],SL=[[22,26],[11,13],[5,7],[11,13]];
 for(const ty of[0,1,2,3]){
   for(const cut of[32,64,96]){if(ty===2)continue;const fc=20*Math.pow(1000,cut/127),H=resp(f2(ty,cut));let best=1e9;for(let f=fc*.95;f<=fc*1.05;f+=fc/200)best=Math.min(best,Math.abs(H(f)-TGT[ty]));
     if(best>.5)good=false;L.push(NAME[ty]+' '+cut+': '+H(fc).toFixed(2)+' dB');}
   const fc=20*Math.pow(1000,64/127),H=resp(f2(ty,64)),G=resp(f1(ty,64));
   const up=H(4*fc)-H(8*fc),dn=H(fc/4)-H(fc/8),s2=ty===3?dn:up,s1=ty===2?[up,dn]:[s2];
   for(const x of s1)if(x<SL[ty][0]||x>SL[ty][1])good=false;
   const dF=Math.max(...[fc/4,fc/2,fc,2*fc,4*fc].map(f=>Math.abs(H(f)-G(f))));if(dF>.5)good=false;
   L.push(NAME[ty]+' Steilheit '+s1.map(x=>x.toFixed(1)).join('/')+' dB/Okt, Abstand zu Filter 1 max '+dF.toFixed(2)+' dB');}
 {const fc=20*Math.pow(1000,64/127),H=resp(f2(0,64,127));let pk=-1e9;for(let f=fc*.8;f<=fc*1.25;f+=2)pk=Math.max(pk,H(f));const pb=H(fc/8);if(pk-pb<18)good=false;L.push('Reso 127 Spitze '+(pk-pb).toFixed(1)+' dB ueber Durchlass');}
 {const mk=base(T=>{T.mix.o1=0;T.mix.o2=0;T.mix.n=0;T.f2.type=1;T.f2.cut=64;T.f2.res=127;T.fr=2;T.fbal=127;});const r=render(W,{mk,ev:hold(60,6),sec:6,seed:1});
  const P=A.spec(r.l,r.l.length-32768-4800,32768);let k=1;for(let i=2;i<P.length;i++)if(P[i]>P[k])k=i;const f=k*sr/32768,fc=20*Math.pow(1000,64/127),b=A.bad(r);
  const lv=A.db(A.rms(r.l,r.l.length-48000,r.l.length-4800)*Math.SQRT2);let on=-1;for(let i=0;i<r.l.length;i+=480)if(A.rms(r.l,i,i+480)*Math.SQRT2>Math.pow(10,lv/20)*.5){on=i/sr;break;}
  if(Math.abs(f/fc-1)>.05||lv<-30||b.nan||b.pk>1||on>.2)good=false;L.push('Selbstoszillation '+f.toFixed(0)+' Hz (W-01 '+fc.toFixed(0)+'), '+lv.toFixed(1)+' dBFS, Anschwingen '+(on*1000).toFixed(0)+' ms, Spitze '+b.pk.toFixed(3)+', NaN '+b.nan);}
 ok('MK11-02',good,L.join(' · '));}
// ---- MK11-03 seriell: F1 24LPF 1 kHz + F2 12HPF 200 Hz
{const noise=T=>{T.mix.o1=0;T.mix.o2=0;T.mix.n=20;};
 const ref=render(W,{mk:base(T=>{noise(T);}),ev:hold(60,2.2),sec:2.2,seed:9});
 const tst=render(W,{mk:base(T=>{noise(T);T.f.cut=72;T.f2.type=4;T.f2.cut=42;T.fr=1;}),ev:hold(60,2.2),sec:2.2,seed:9});
 const N=4096,Pr=A.welch(ref.l,9600,9600+96000,N),Pt=A.welch(tst.l,9600,9600+96000,N),bin=sr/N;
 const H=f=>{const k=f/bin,i=Math.floor(k),t=k-i;const h0=10*Math.log10(Pt[i]/Pr[i]),h1=10*Math.log10(Pt[i+1]/Pr[i+1]);return h0+(h1-h0)*t;};
 const sm=f=>{let s=0,c=0;for(let x=f*.97;x<=f*1.03;x+=bin/2){s+=H(x);c++;}return s/c;};
 const win=(f0,tgt)=>{let best=1e9,bf=0;for(let f=f0*.95;f<=f0*1.05;f+=1){const d=Math.abs(sm(f)-tgt);if(d<best){best=d;bf=f;}}return[best,bf];};
 const fc1=20*Math.pow(1000,72/127),fc2=20*Math.pow(1000,42/127);
 const[a1,f1]=win(1000,-12),[a2,f2]=win(200,-6),mid=sm(Math.sqrt(fc1*fc2));
 ok('MK11-03',a1<=.5&&a2<=.5&&mid>sm(fc1)+1&&mid>sm(fc2)+1,'seriell: bei '+f1.toFixed(0)+' Hz '+sm(f1).toFixed(2)+' dB (Ziel -12, Pol '+fc1.toFixed(0)+' Hz), bei '+f2.toFixed(0)+' Hz '+sm(f2).toFixed(2)+' dB (Ziel -6, Pol '+fc2.toFixed(0)+' Hz), Durchlass '+Math.sqrt(fc1*fc2).toFixed(0)+' Hz '+mid.toFixed(2)+' dB; Pol-Werte F1 '+sm(fc1).toFixed(2)+' F2 '+sm(fc2).toFixed(2));}
// ---- MK11-04 parallel = Summe der Einzel-Renders; Balance 0/127
{const n=(b)=>base(T=>{T.mix.o2=80;T.o2.w=1;T.f.type=0;T.f.cut=60;T.f.res=40;T.f2.type=4;T.f2.cut=70;T.f2.res=30;T.fr=2;T.fbal=b;});
 const ev=[[0,'on',48,.8],[0,'on',55,.7],[.7,'off',48],[.7,'off',55]];
 const p=render(W,{mk:n(50),ev,sec:1,seed:4}),a=render(W,{mk:n(0),ev,sec:1,seed:4}),b=render(W,{mk:n(127),ev,sec:1,seed:4});
 const s=lin(a,b,1-50/127,50/127),d=md(p,s);
 const f1=render(W,{mk:base(T=>{T.mix.o2=80;T.o2.w=1;T.f.type=0;T.f.cut=60;T.f.res=40;}),ev,sec:1,seed:4});
 const d0=md(a,f1),e127=A.rms(b.l,0,b.l.length),dd=A.rms(lin(b,a,1,-1).l,0,b.l.length);
 ok('MK11-04',d<=1e-4&&d0<=1e-6,'parallel(50) - Summe max |d| '+d.toExponential(2)+'; Balance 0 = nur F1 (|d| '+d0.toExponential(1)+'), Balance 127 = nur F2 (Abstand zu F1 '+A.db(dd/A.rms(a.l,0,a.l.length)).toFixed(1)+' dB)');}
// ---- MK11-05 individuell
{const o1=T=>{T.mix.o1=127;T.mix.o2=0;},o2=T=>{T.mix.o1=0;T.mix.o2=127;T.o2.w=0;T.o2.semi=7;};
 const ev=hold(52,1);
 const a=render(W,{mk:base(T=>{o1(T);T.f.cut=90;}),ev,sec:1,seed:2}),b=render(W,{mk:base(T=>{o1(T);T.f.cut=90;T.f2.type=1;T.f2.cut=0;T.fr=3;}),ev,sec:1,seed:2});
 const la=A.rms(a.l,4800,48000),lb=A.rms(b.l,4800,48000);
 const c=render(W,{mk:base(T=>{o2(T);T.f.cut=0;T.f2.type=1;T.f2.cut=90;T.fr=3;}),ev,sec:1,seed:2}),d=render(W,{mk:base(T=>{o2(T);T.f.cut=90;}),ev,sec:1,seed:2});
 const lc=A.rms(c.l,4800,48000),ld=A.rms(d.l,4800,48000);
 const e=render(W,{mk:base(T=>{o2(T);T.f.cut=90;T.f2.type=1;T.f2.cut=0;T.fr=3;}),ev,sec:1,seed:2}),le=A.rms(e.l,4800,48000);
 ok('MK11-05',Math.abs(A.db(lb/la))<=.5&&Math.abs(A.db(lc/ld))<=.5&&A.db(le/ld)<-40,'OSZ1 mit F2 zu: '+A.db(lb/la).toFixed(2)+' dB; OSZ2 nur durch F2 (F1 zu): '+A.db(lc/ld).toFixed(2)+' dB; OSZ2 mit F2 zu: '+A.db(le/ld).toFixed(1)+' dB');}
// ---- MK11-06 Verzerrer
{const sin=(typ,amt,f)=>base(T=>{T.o1.w=3;T.o1.c1=0;T.mix.o1=127;T.drv.typ=typ;T.drv.amt=amt;f&&f(T);});
 const ev=hold(60,1.2),N=1<<15,a0=9600,f0=440*Math.pow(2,(60-69)/12);
 const h3=r=>{const P=A.spec(r.l,a0,N,'bh');return 10*Math.log10(A.harm(P,f0,3,sr,N)/A.harm(P,f0,1,sr,N));};
 const off=render(W,{mk:sin(0,0),ev,sec:1.2,seed:1}),lo=A.rms(off.l,a0,a0+N);
 ok('MK11-06a',h3(off)<=-50,'aus: 3. Teilton '+h3(off).toFixed(1)+' dB');
 const s64=render(W,{mk:sin(1,64),ev,sec:1.2,seed:1});ok('MK11-06b',h3(s64)>=-30,'weich 64: 3. Teilton '+h3(s64).toFixed(1)+' dB');
 // hart: Klemmgrenze = K_h(g), Kette gemessen ueber "aus"
 const K=(t,a)=>{const g=1+15*a/127;let e=0;const n=128;for(let i=0;i<n;i++){const x=Math.sin((i+.5)/n*Math.PI/2)*g,y=t===1?x*(27+x*x)/(27+9*x*x)*(Math.abs(x)>=3?0:1)+(x>=3?1:0):t===2?Math.min(1,x):Math.sin(x);e+=y*y;}return Math.SQRT1_2/Math.sqrt(e/n);};
 {const hs=render(W,{mk:sin(2,64),ev,sec:1.2,seed:1});const pk0=lo*Math.SQRT2;const v=Array.from(hs.l.subarray(a0,a0+N)).map(Math.abs).sort((x,y)=>x-y),p50=v[Math.floor(v.length*.75)];
  const exp=pk0*K(2,64);ok('MK11-06c',Math.abs(A.db(p50/exp))<=.5,'hart 64: Plateau '+p50.toFixed(4)+' / erwartet '+exp.toFixed(4)+' ('+A.db(p50/exp).toFixed(2)+' dB; Klemme am Eingang 1/g = '+(1/(1+15*64/127)).toFixed(3)+', Ausgleich '+K(2,64).toFixed(3)+')');}
 {const cs={};for(let a=0;a<=127;a+=4){const r=render(W,{mk:sin(3,a),ev,sec:1.2,seed:1});cs[a]=A.centroid(r.l,a0,N,sr);}cs[127]=A.centroid(render(W,{mk:sin(3,127),ev,sec:1.2,seed:1}).l,a0,N,sr);
  const grob=[0,32,64,96,127].map(a=>cs[a]);let mg=true;for(let i=1;i<grob.length;i++)if(grob[i]<=grob[i-1])mg=false;
  const fa=Object.keys(cs).map(Number).sort((x,y)=>x-y),dips=[];for(let i=1;i<fa.length;i++)if(cs[fa[i]]<cs[fa[i-1]])dips.push(fa[i-1]+'->'+fa[i]+' '+Math.round((cs[fa[i]]/cs[fa[i-1]]-1)*100)+' %');
  R.falter={grob:grob.map(Math.round),fein:fa.map(a=>a+':'+Math.round(cs[a])),dips};
  console.log((dips.length?'  OFFEN ':'  ok   ')+'MK11-06d Falter M-SP grob (0/32/64/96/127) '+grob.map(x=>Math.round(x)).join(' < ')+' Hz '+(mg?'monoton':'NICHT monoton')+'; in 4er-Schritten '+(dips.length?'Rueckgaenge: '+dips.join(', '):'monoton'));if(!mg)fails++;}
{const L=[];let ok_=true;for(const t of[1,2,3])for(const a of[0,64,127]){const r=render(W,{mk:sin(t,a),ev,sec:1.2,seed:1}),d=A.db(A.rms(r.l,a0,a0+N)/lo);L.push(t+'/'+a+':'+d.toFixed(2));if(Math.abs(d)>2)ok_=false;}
  ok('MK11-06e',ok_,'Pegel gegen aus (Typ/Staerke: dB) '+L.join(' '));}
 {const saw=(t,a)=>base(T=>{T.o1.w=0;T.mix.o1=127;T.drv.typ=t;T.drv.amt=a;});const ev5=hold(72,1.6),f5=440*Math.pow(2,3/12);
  const ar=t=>[64,127].map(a=>A.alias(render(W,{mk:saw(t,a),ev:ev5,sec:1.6,seed:1}).l,f5,sr,9600));
  const r0=A.alias(render(W,{mk:saw(0,0),ev:ev5,sec:1.6,seed:1}).l,f5,sr,9600),h=ar(2),f=ar(3),s=ar(1);
  ok('MK11-06f',Math.max(...h)<=-40&&Math.max(...f)<=-30,'Saege C5 gefaltete Energie: ohne '+r0.toFixed(1)+' · hart 64/127 '+h.map(x=>x.toFixed(1)).join('/')+' · Falter '+f.map(x=>x.toFixed(1)).join('/')+' · weich '+s.map(x=>x.toFixed(1)).join('/')+' dB');}
}
// ---- MK11-07 Ziele
{const ev=hold(48,1.2);
 const a=render(W,{mk:base(T=>{T.f2.type=1;T.f2.cut=0;T.f2.res=60;T.fr=1;T.p[0]={s:7,d:8,i:63};}),ev,sec:1.2,seed:3,mw0:1});
 const b=render(W,{mk:base(T=>{T.f2.type=1;T.f2.cut=127;T.f2.res=60;T.fr=1;T.p[0]={s:7,d:8,i:0};}),ev,sec:1.2,seed:3,mw0:1});
 const c=render(W,{mk:base(T=>{T.drv.typ=2;T.drv.amt=0;T.p[0]={s:7,d:9,i:63};}),ev,sec:1.2,seed:3,mw0:1});
 const d=render(W,{mk:base(T=>{T.drv.typ=2;T.drv.amt=127;T.p[0]={s:7,d:9,i:0};}),ev,sec:1.2,seed:3,mw0:1});
 const z=render(W,{mk:base(T=>{T.f2.type=1;T.f2.cut=0;T.f2.res=60;T.fr=1;T.p[0]={s:7,d:8,i:0};}),ev,sec:1.2,seed:3,mw0:1});
 const q=render(W,{mk:base(T=>{T.f2.type=1;T.f2.cut=40;T.fr=1;T.seq.on=1;T.seq.q[0]={k:31,m:1,v:Array(16).fill(50)};}),ev,sec:1.2,seed:3});
 const q0=render(W,{mk:base(T=>{T.f2.type=1;T.f2.cut=90;T.fr=1;}),ev,sec:1.2,seed:3});
 const q1=render(W,{mk:base(T=>{T.f2.type=1;T.f2.cut=40;T.fr=1;}),ev,sec:1.2,seed:3});
 const seg=r=>({l:r.l.subarray(24000,48000),r:r.r.subarray(24000,48000)});
 const rel=(x,y)=>md(seg(x),seg(y))/A.bad(y).pk;
 ok('MK11-07',rel(a,b)<1e-4&&rel(c,d)<1e-4&&A.db(A.rms(z.l,9600,48000)/A.rms(b.l,9600,48000))<-20&&rel(q,q0)<1e-3&&rel(q1,q0)>.05,
   'Patch MOD-RAD->CUTOFF 2 (i 63 = +127) = F2-CUTOFF 127: '+rel(a,b).toExponential(1)+'; ->VERZERRER = STAERKE 127: '+rel(c,d).toExponential(1)+'; Seq FILTER-2-CUTOFF +50 = statisch 90: '+rel(q,q0).toExponential(1)+' (ohne Seq '+rel(q1,q0).toFixed(2)+')');}
// ---- MK11-08 Umschalten bei klingender Note (SXF): M-KLICK (Hochpass 4. Ordnung 4 kHz, 2-ms-Fenster gegen Median) und M-EINBRUCH (10-ms-RMS gegen den leiseren Klang)
{const hp=x=>{const y=Float64Array.from(x);for(let st=0;st<2;st++){const g=Math.tan(Math.PI*4000/sr),k=Math.SQRT2,a1=1/(1+g*(g+k)),a2=g*a1,a3=g*a2;let i1=0,i2=0;for(let i=0;i<y.length;i++){const v0=y[i],v3=v0-i2,v1=a1*i1+a2*v3,v2=i2+a2*i1+a3*v3;i1=2*v1-i1;i2=2*v2-i2;y[i]=v0-k*v1-v2;}}return y;};
 const med=a=>{const b=a.slice().sort((x,y)=>x-y);return b[b.length>>1];};
 const sw=(path,v1,notes,f)=>{const mk=base(T=>{T.mix.o2=60;T.o2.w=1;T.f.cut=80;T.f2.type=1;T.f2.cut=70;T.fr=1;T.drv.amt=60;f&&f(T);});
  const ev=[];for(const n of notes){ev.push([0,'on',n,.8]);ev.push([1.35,'off',n]);}
  const r=render(W,{mk,ev,sec:1.4,seed:6,at:[[.6,{mkSet:{['t.0.'+path]:v1}}]]});
  const x=r.l,i0=Math.round(.6*sr/128)*128,h=hp(x),wE=(a,n)=>{let e=0;for(let i=a;i<a+n;i++)e+=h[i]*h[i];return 10*Math.log10(e/n+1e-30);};
  const W2=96,pre=[],post=[];for(let a=i0-14400;a<i0-480;a+=W2)pre.push(wE(a,W2));for(let a=i0+4800;a<i0+19200;a+=W2)post.push(wE(a,W2));
  const ref=notes.length>1?Math.max(med(pre),med(post)):Math.max(Math.max(...pre),Math.max(...post));let worst=-1e9;for(let a=i0-W2;a<i0+2400;a+=W2/2){const e=wE(a,W2);if(e>-80)worst=Math.max(worst,e);}
  const rw=(a)=>A.rms(x,a,a+480),mp=[],mq=[];for(let a=i0-14400;a<i0-960;a+=240)mp.push(rw(a));for(let a=i0+4800;a<i0+19200;a+=240)mq.push(rw(a));
  const quiet=Math.min(med(mp),med(mq));let mn=1e9;for(let a=i0-240;a<i0+2400;a+=120)mn=Math.min(mn,rw(a));
  return{klick:worst-ref,ein:A.db(mn/quiet),path,v1,n:notes.join('+')};};
 const L=[];for(const notes of[[74,79],[48]]){L.push(sw('fr',2,notes),sw('fr',3,notes),sw('fr',0,notes),sw('f2.type',4,notes),sw('f2.type',3,notes),sw('f2.type',0,notes),
   sw('drv.typ',1,notes,T=>{T.drv.typ=0;T.f2.type=0;T.f.cut=110;}),sw('drv.typ',2,notes,T=>{T.drv.typ=0;T.f2.type=0;T.f.cut=110;}),sw('drv.typ',3,notes,T=>{T.drv.typ=0;T.f2.type=0;T.f.cut=110;}),sw('drv.typ',0,notes,T=>{T.drv.typ=3;T.f2.type=0;T.f.cut=110;}),sw('fr',2,notes,T=>{T.f.cut=110;T.f2.type=4;T.f2.cut=60;}));}
 let good=true;for(const s of L)if(s.klick>6||s.ein<-3)good=false;
 const wk=L.reduce((a,b)=>b.klick>a.klick?b:a),we=L.reduce((a,b)=>b.ein<a.ein?b:a);
 ok('MK11-08',good,L.length+' Wechsel (ROUTING, F2-TYP, DRIVE-TYP; D5+G5 gegen Median, C3 gegen lautestes Fenster): M-KLICK schlechtester '+wk.klick.toFixed(1)+' dB ('+wk.path+'->'+wk.v1+' '+wk.n+'), M-EINBRUCH schlechtester '+we.ein.toFixed(1)+' dB ('+we.path+'->'+we.v1+' '+we.n+')');
 R.mk1108=L.map(s=>s.path+'->'+s.v1+' '+s.n+': '+s.klick.toFixed(1)+' / '+s.ein.toFixed(1));}
// ---- Sauberkeit: NaN, Denormale, Spitzen fuer viele Kombinationen
{let nan=0,den=0,pk=0,cnt=0;
 for(const t of[1,2,3,4])for(const fr of[1,2,3])for(const d of[0,1,2,3]){const r=render(W,{mk:base(T=>{T.mix.o2=100;T.mix.n=40;T.o2.w=2;T.f.res=127;T.f2.type=t;T.f2.res=127;T.f2.cut=50;T.f2.eg=63;T.e1.d=40;T.fr=fr;T.drv.typ=d;T.drv.amt=127;}),ev:[[0,'on',36,1],[0,'on',84,1],[.4,'off',36],[.4,'off',84]],sec:2,seed:8});
   const b=A.bad(r);nan+=b.nan;den+=b.den;pk=Math.max(pk,b.pk);cnt++;
   const nd=r.node.mk.tm[0].V;for(const v of nd){for(const k of['q1','q2','q3','q4','du'])if(v[k]!==0&&Math.abs(v[k])<1e-30)den++;for(const x of v.dd)if(x!==0&&Math.abs(x)<1e-30)den++;}}
 ok('SAUBER',nan===0&&den===0&&pk<4,cnt+' Kombinationen (Reso 127, Drive 127): NaN '+nan+', Denormale '+den+', Spitze '+pk.toFixed(2)+' (nach 1,6 s Stille geprueft)');}
console.log(fails?'FEHLER '+fails:'ALLES OK');
require('fs').writeFileSync('nt2.json',JSON.stringify(R,null,1));
