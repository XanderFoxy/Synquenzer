const H=require('./h.cjs');const {mk,dB,ok,A,sr,render,W,mf,partials,strongest,note,al:AL,bhSpec,peakNear}=H;
const md=(a,b)=>{let d=0;for(let i=0;i<a.l.length;i++)d=Math.max(d,Math.abs(a.l[i]-b.l[i]),Math.abs(a.r[i]-b.r[i]));return d;};
function zc(x,a,b){const t=[];for(let i=a+1;i<b;i++)if(x[i-1]<0&&x[i]>=0)t.push(i-1+(-x[i-1])/(x[i]-x[i-1]));const f=[];for(let k=1;k<t.length;k++)f.push([t[k]/sr,sr/(t[k]-t[k-1])]);return f;}
const g=(T)=>{T.a.gate=1;};
// MK2-01 Sinus x
{const f=mf(48);const r0=note(mk((p,T)=>{g(T);T.o1.w=3;}),48);const P=partials(r0.l,f,6);const thd=dB(Math.sqrt(P.slice(1).reduce((s,a)=>s+a*a,0))/P[0]);ok('MK2-01a',thd<=-60,'X-MOD 0: Klirr '+thd.toFixed(1)+' dB');
 const r64=note(mk((p,T)=>{g(T);T.o1.w=3;T.o1.c1=64;T.o2.w=2;T.o2.semi=12;}),48);const Q=partials(r64.l,f,5);const c0=A.centroid(r0.l,40000,16384,sr),c64=A.centroid(r64.l,40000,16384,sr);
 ok('MK2-01b',dB(Q[2]/Q[0])>=-20&&Math.log2(c64/c0)>=1/3,'X-MOD 64, OSZ2 Dreieck +12: Seitenband 3f '+dB(Q[2]/Q[0]).toFixed(1)+' dB, M-SP +'+Math.log2(c64/c0).toFixed(2)+' Okt');
 const rl=render(W,{mk:mk((p,T)=>{g(T);T.o1.w=3;T.o1.c1=30;T.o1.c2=127;T.o2.w=2;T.o2.semi=12;T.l1.w=2;T.l1.f=30;}),ev:[[0,'on',48,.8],[5.9,'off',48]],sec:6});
 const lv=[];for(let a=4800;a+8192<rl.l.length-4800;a+=2400){const S=bhSpec(rl.l,a,8192);const c=peakNear(S,f,8192,2).a,s=peakNear(S,3*f,8192,2).a;lv.push(dB(s/c));}ok('MK2-01c',Math.max(...lv)-Math.min(...lv)>=10,'X-LFO 127: Seitenband schwankt um '+(Math.max(...lv)-Math.min(...lv)).toFixed(1)+' dB');
 let nan=0;for(const mod of [1,3]){const a=note(mk((p,T)=>{g(T);T.o1.w=3;T.o1.c1=90;T.o2.mod=mod;T.o2.semi=7;T.mix.o2=100;}),48,{seed:3}),b=note(mk((p,T)=>{g(T);T.o1.w=3;T.o1.c1=90;T.o2.mod=mod;T.o2.semi=7;T.mix.o2=100;}),48,{seed:3});nan+=A.bad(a).nan;if(md(a,b)!==0)nan+=1000;}ok('MK2-01d',nan===0,'Sinus x mit Ring / Ring+Sync deterministisch, ohne NaN ('+nan+')');}
// MK2-02 Stimmwelle
{const env=(n)=>{const r=note(mk((p,T)=>{g(T);T.o1.w=4;T.o1.c1=40;}),n,{sec:3});const P=A.welch(r.l,9600,r.l.length-7200,16384);const bin=sr/16384;const tot=P.reduce((a,b)=>a+b,0);const out=[];for(let fc=400;fc<=4000;fc*=Math.pow(2,1/3)){let e=0,c=0;for(let k=Math.ceil(fc/Math.pow(2,1/6)/bin);k<=fc*Math.pow(2,1/6)/bin;k++){e+=P[k];c++;}out.push(10*Math.log10(e/tot+1e-30));}return out;};
 const e2=env(36),e4=env(60);const d=e2.map((v,i)=>v-e4[i]);const mu=d.reduce((a,b)=>a+b)/d.length;const dev=Math.max(...d.map(x=>Math.abs(x-mu)));ok('MK2-02a',dev<=3,'Stimmwelle Huelle C2 vs C4 (Terzbaender 400-4000): max Abw '+dev.toFixed(2)+' dB');
 const c0=A.centroid(note(mk((p,T)=>{g(T);T.o1.w=4;}),48).l,40000,16384,sr),c1=A.centroid(note(mk((p,T)=>{g(T);T.o1.w=4;T.o1.c1=127;}),48).l,40000,16384,sr);ok('MK2-02b',Math.abs(Math.log2(c1/c0))>=1/3,'FORM 0->127 M-SP '+Math.log2(c1/c0).toFixed(2)+' Okt');
 const r7=note(mk((p,T)=>{g(T);T.o1.w=4;}),96);ok('MK2-02c',AL(r7.l,mf(96))<=-50,'Stimmwelle C7 gefaltete Energie '+AL(r7.l,mf(96)).toFixed(1)+' dB');}
// MK2-05 Rauschen-Osz
{const pk=(n,c1)=>{const r=note(mk((p,T)=>{g(T);T.o1.w=6;T.o1.c1=c1;T.o1.c2=127;}),n,{sec:4});const P=A.welch(r.l,9600,r.l.length-7200,32768);let b=1;for(let k=2;k<P.length;k++)if(P[k]>P[b])b=k;return b*sr/32768;};
 const c3=pk(48,24),c5=pk(72,24),c36=pk(48,36);const e3=1200*Math.log2(c3/mf(48)),e5=1200*Math.log2(c5/mf(72)),e36=1200*Math.log2(c36/mf(60));ok('MK2-05a',Math.abs(e3)<=20&&Math.abs(e5)<=20&&Math.abs(e36)<=20,'RESO 127 CUTOFF 24: C3 '+e3.toFixed(1)+' ct, C5 '+e5.toFixed(1)+' ct; CUTOFF 36: '+e36.toFixed(1)+' ct gg. Oktave hoeher (Welch-Raster 1,5 Hz)');
 const r=note(mk((p,T)=>{g(T);T.o1.w=6;T.o1.c1=24;T.o1.c2=0;}),72,{sec:4});const P=A.welch(r.l,9600,r.l.length-7200,8192);const bin=sr/8192;const bd=(a,b)=>{let e=0,n=0;for(let k=Math.ceil(a/bin);k<=b/bin;k++){e+=P[k];n++;}return 10*Math.log10(e/n);};const f=mf(72);
 const s=bd(4*f*.97,4*f*1.03)-bd(8*f*.97,8*f*1.03);const peak=bd(f*.95,f*1.05)-bd(f/4*.95,f/4*1.05);ok('MK2-05b',s>=11&&s<=13&&peak<=1,'RESO 0: Steilheit '+s.toFixed(1)+' dB/Okt, Spitze bei f gg. f/4 '+peak.toFixed(1)+' dB');}
// MK2-06 Patches
{const P0=(fn)=>mk((p,T)=>{g(T);T.p=[{s:0,d:0,i:0},{s:2,d:4,i:0},{s:3,d:0,i:0},{s:4,d:5,i:0}];fn(p,T);});
 // Tonhoehe +63 mit LFO1 Rechteck
 {const r=render(W,{mk:P0((p,T)=>{T.o1.w=3;T.l1.w=1;T.l1.f=40;T.p[0]={s:2,d:0,i:63};}),ev:[[0,'on',60,.8],[3.9,'off',60]],sec:4});const f=zc(r.l,4800,r.l.length-4800).map(q=>1200*Math.log2(q[1]/mf(60)));ok('MK2-06a',Math.abs(Math.max(...f)-2400)<=10&&Math.abs(Math.min(...f)+2400)<=10,'Tonhoehe +63 LFO1 Rechteck: '+Math.min(...f).toFixed(1)+' .. '+Math.max(...f).toFixed(1)+' ct');}
 // Cutoff +63 EG2
 {const r=render(W,{mk:P0((p,T)=>{T.f.cut=40;T.p[0]={s:1,d:4,i:63};T.e2.a=0;T.e2.d=64;T.e2.s=0;}),ev:[[0,'on',60,.8]],sec:.5,at:[[0,{mkScope:1}]]});let mx=0;for(const m of r.msgs)if(m.mkScope)for(const v of m.mkScope.voices)mx=Math.max(mx,v.cutMax||v.cutHz);const units=127*Math.log(mx/20)/Math.log(1000)-40;ok('MK2-06b',Math.abs(units-87)<=1||Math.abs(units-127)<=1,'Cutoff +63 EG2 Gipfel: +'+units.toFixed(1)+' Cutoff-Einheiten (geklemmt bei 127: Start 40)');}
 {const r=render(W,{mk:P0((p,T)=>{T.f.cut=0;T.f.type=0;T.p[0]={s:1,d:4,i:63};T.e2.a=0;T.e2.d=64;T.e2.s=0;}),ev:[[0,'on',60,.8]],sec:.5,at:[[0,{mkScope:1}]]});let mx=0;for(const m of r.msgs)if(m.mkScope)for(const v of m.mkScope.voices)mx=Math.max(mx,v.cutMax||v.cutHz);const units=127*Math.log(mx/20)/Math.log(1000);ok('MK2-06b2',Math.abs(units-127)<=1,'Cutoff 0 + Patch EG2 +63: Gipfel '+units.toFixed(1)+' (soll +127)');}
 // Pan LFO2
 {const r=render(W,{mk:P0((p,T)=>{T.o1.w=3;T.l2.w=2;T.l2.f=40;T.p[0]={s:3,d:6,i:63};}),ev:[[0,'on',60,.8],[3.9,'off',60]],sec:4});let mn=0,mx=0;for(let a=4800;a<r.l.length-9600;a+=480){const v=dB(A.rms(r.r,a,a+480)/A.rms(r.l,a,a+480));mn=Math.min(mn,v);mx=Math.max(mx,v);}ok('MK2-06c',mn<=-40&&mx>=40,'Pan +63 LFO2: R/L von '+mn.toFixed(1)+' bis '+mx.toFixed(1)+' dB');}
 // LFO2-Freq +63 EG1 (sustain 127 -> konstant am Gipfel), Sync an -> bitgleich
 {const mkp=(sync,i)=>P0((p,T)=>{T.o1.w=3;T.vib=20;T.l2.w=2;T.l2.f=40;T.l2.sync=sync;T.e1.a=0;T.e1.d=0;T.e1.s=127;T.p[0]={s:0,d:7,i};});
  const r=render(W,{mk:mkp(0,63),ev:[[0,'on',96,.8],[3.9,'off',96]],sec:4,mw0:1});const fz=zc(r.l,4800,r.l.length-4800);const c=fz.map(q=>[q[0],Math.log2(q[1])]);const mu=c.reduce((s,q)=>s+q[1],0)/c.length;const up=[];for(let k=1;k<c.length;k++)if(c[k-1][1]<mu&&c[k][1]>=mu)up.push(c[k][0]);const fr=(up.length-1)/(up[up.length-1]-up[0]);
  const want=.05*Math.pow(2,10*(40+127)/127);const want2=.05*Math.pow(2,10*127/127);ok('MK2-06d',Math.abs(fr/Math.min(want,want2*99)-1)<=.05||Math.abs(fr/want2-1)<=.05,'LFO2-Freq +63 EG1: '+fr.toFixed(2)+' Hz (W-08 bei 40+127: '+want.toFixed(1)+', geklemmt 127: '+want2.toFixed(1)+')');
  const a=render(W,{mk:mkp(1,63),ev:[[0,'on',60,.8],[1.9,'off',60]],sec:2,mw0:1}),b=render(W,{mk:mkp(1,0),ev:[[0,'on',60,.8],[1.9,'off',60]],sec:2,mw0:1});ok('MK2-06e',md(a,b)===0,'LFO2-Freq-Patch mit Tempo Sync an: bitgleich wirkungslos, |Δ| '+md(a,b));}
 // OSZ1-Steuer Keytrack -> Pulsbreite
 {const duty=n=>{const r=note(mk((p,T)=>{g(T);T.o1.w=1;T.o1.c1=20;T.p=[{s:5,d:2,i:63},{s:2,d:4,i:0},{s:3,d:0,i:0},{s:4,d:5,i:0}];}),n);const x=r.l;let mx=-9,mn=9;for(let i=24000;i<72000;i++){mx=Math.max(mx,x[i]);mn=Math.min(mn,x[i]);}const th=(mx+mn)/2;let pos=0;for(let i=24000;i<72000;i++)if(x[i]>th)pos++;return Math.min(pos,48000-pos)/48000*100;};
  const d1=duty(36),d2=duty(84);ok('MK2-06f',Math.abs(d1-d2)>=3,'OSZ1-Steuer Keytrack: Tastverhaeltnis C2 '+d1.toFixed(1)+' % / C6 '+d2.toFixed(1)+' %');}
 // Intensitaet 0 bitgleich, 4 Patches addieren
 {const ev=[[0,'on',60,.9],[.05,'on',67,.5],[.8,'off',60],[.8,'off',67]];const a=render(W,{mk:P0((p,T)=>{T.f.cut=60;}),ev,sec:1}),b=render(W,{mk:P0((p,T)=>{T.f.cut=60;T.p=[{s:2,d:4,i:0},{s:0,d:0,i:0},{s:4,d:6,i:0},{s:5,d:7,i:0}];}),ev,sec:1});ok('MK2-06g',md(a,b)===0,'Intensitaet 0 = kein Patch, |Δ| '+md(a,b));
  const one=render(W,{mk:P0((p,T)=>{T.o1.w=3;T.p=[{s:4,d:0,i:16},{s:2,d:4,i:0},{s:3,d:0,i:0},{s:4,d:5,i:0}];}),ev:[[0,'on',60,1],[1.9,'off',60]],sec:2}),four=render(W,{mk:P0((p,T)=>{T.o1.w=3;T.p=[0,1,2,3].map(()=>({s:4,d:0,i:16}));}),ev:[[0,'on',60,1],[1.9,'off',60]],sec:2});
  const f1=strongest(one.l,4800,65536,100,2000).f,f4=strongest(four.l,4800,65536,100,2000).f;const c1=1200*Math.log2(f1/mf(60)),c4=1200*Math.log2(f4/mf(60));ok('MK2-06h',Math.abs(c4-4*c1)<=5,'4 Patches Anschlag->Tonhoehe addieren: 1x '+c1.toFixed(1)+' ct, 4x '+c4.toFixed(1)+' ct');}}
console.log('FEHLER',H.fails);
