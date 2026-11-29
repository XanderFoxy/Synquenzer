const H=require('./h.cjs');const {mk,note,partials,dB,ok,mf,A,sr,strongest,al:AL}=H;
const gate=(p,T)=>{T.a.gate=1;T.f.type=0;T.f.cut=127;};
// MK1-04 Saege
{const p=mk((p,T)=>{gate(p,T);T.o1.w=0;});const r=note(p,48);const f=mf(48),P=partials(r.l,f,20);let worst=0;for(let k=1;k<=20;k++){const d=dB(P[k-1]/P[0])-dB(1/k);worst=Math.max(worst,Math.abs(d));}
 ok('MK1-04a',worst<=.5,'Saege C3 Teiltoene 1-20 vs 1/n: max Abw '+worst.toFixed(2)+' dB');
 const r7=note(mk((p,T)=>{gate(p,T);}),96);const al=AL(r7.l,mf(96));ok('MK1-04b',al<=-50,'Saege C7 gefaltete Energie '+al.toFixed(1)+' dB');
 const r1=note(mk((p,T)=>{gate(p,T);T.o1.c1=127;}),48);const Q=partials(r1.l,f,8);const odd=Math.max(dB(Q[0]),dB(Q[2]),dB(Q[4]),dB(Q[6]))-dB(Q[1]);ok('MK1-04c',odd<=-40,'Saege C1=127 ungerade TT rel. 2. TT: '+odd.toFixed(1)+' dB');
 const r64=note(mk((p,T)=>{gate(p,T);T.o1.c1=64;}),48);const Q64=partials(r64.l,f,2);const d64=dB(P[0])-dB(Q64[0]);ok('MK1-04d',Math.abs(d64-6)<=1,'Saege C1=64 1. TT '+d64.toFixed(2)+' dB unter C1=0');}
// MK1-05 Puls
{const f=mf(48);const r0=note(mk((p,T)=>{gate(p,T);T.o1.w=1;}),48);const P=partials(r0.l,f,10);const ev_=Math.max(dB(P[1]),dB(P[3]),dB(P[5]),dB(P[7]))-dB(P[0]);ok('MK1-05a',ev_<=-40,'Puls C1=0 gerade TT '+ev_.toFixed(1)+' dB');
 const r64=note(mk((p,T)=>{gate(p,T);T.o1.w=1;T.o1.c1=64;T.f.cut=127;}),48);
 // duty from sign over steady region
 let pos=0,n=0;const x=r64.l;let mu=0;for(let i=x.length-48000;i<x.length-4800;i++)mu+=x[i];mu/=43200;let mx=-1e9,mn=1e9;for(let i=x.length-48000;i<x.length-4800;i++){mx=Math.max(mx,x[i]);mn=Math.min(mn,x[i]);}const th=(mx+mn)/2;for(let i=x.length-48000;i<x.length-4800;i++){n++;if(x[i]>th)pos++;}
 const duty=Math.min(pos/n,1-pos/n)*100;ok('MK1-05b',Math.abs(duty-24.8)<=1,'Puls C1=64 Tastverhaeltnis '+duty.toFixed(2)+' %');
 const r127=note(mk((p,T)=>{gate(p,T);T.o1.w=1;T.o1.c1=127;}),48);const rm=dB(A.rms(r127.l,24000,r127.l.length-4800));ok('MK1-05c',rm<=-60,'Puls C1=127 RMS '+rm.toFixed(1)+' dBFS');
 const r7=note(mk((p,T)=>{gate(p,T);T.o1.w=1;}),96);const al=AL(r7.l,mf(96));ok('MK1-05e',al<=-50,'Puls C7 gefaltete Energie '+al.toFixed(1)+' dB');}
// MK1-06 Dreieck
{const f=mf(48);const r0=note(mk((p,T)=>{gate(p,T);T.o1.w=2;}),48);const P=partials(r0.l,f,5);const d3=dB(P[2]/P[0]);ok('MK1-06a',Math.abs(d3+19.1)<=.5,'Dreieck 3. TT '+d3.toFixed(2)+' dB');
 const r1=note(mk((p,T)=>{gate(p,T);T.o1.w=2;T.o1.c1=127;}),48);const s=strongest(r1.l,null,null,40,5000);ok('MK1-06b',Math.abs(s.f-3*f)<1.5,'Dreieck C1=127 staerkster TT bei '+s.f.toFixed(1)+' Hz (3f='+(3*f).toFixed(1)+')');
 const r7=note(mk((p,T)=>{gate(p,T);T.o1.w=2;}),96);const al=AL(r7.l,mf(96));ok('MK1-06c',al<=-50,'Dreieck C7 gefaltete Energie '+al.toFixed(1)+' dB');}
// MK1-07 OSZ2
{const f=mf(57);const sp=(semi,tune)=>{const r=note(mk((p,T)=>{gate(p,T);T.o1.w=2;T.mix.o1=0;T.mix.o2=127;T.o2.w=2;T.o2.semi=semi;T.o2.tune=tune;}),57,{sec:3.5});return strongest(r.l,null,1<<17,50,8000).f;};
 const f12=sp(12,0);ok('MK1-07a',Math.abs(1200*Math.log2(f12/(2*f)))<=1,'Halbton +12: '+(1200*Math.log2(f12/f)).toFixed(2)+' ct');
 const base=sp(0,0);const rows=[[1,.5,.5],[24,300,2],[48,1200,2],[63,2400,3]];for(const [t,c,tol] of rows){const ff=sp(0,t);const ct=1200*Math.log2(ff/base);ok('MK1-07b'+t,Math.abs(ct-c)<=tol,'Fein +'+t+': '+ct.toFixed(2)+' ct (soll '+c+')');}}
// MK1-08 Ring
{const f1=440;const r=note(mk((p,T)=>{gate(p,T);T.o1.w=2;T.o2.w=2;T.o2.semi=6;T.o2.mod=1;T.mix.o1=0;T.mix.o2=127;}),69,{sec:2});const P=H.bhSpec(r.l,r.l.length-65536,65536);const f2=f1*Math.pow(2,.5);
 const pk=[];const bin=sr/65536;for(let k=2;k<P.length-1;k++)if(P[k]>P[k-1]&&P[k]>P[k+1])pk.push([P[k],k*bin]);pk.sort((a,b)=>b[0]-a[0]);
 const t2=pk.slice(0,2).map(q=>q[1]).sort((a,b)=>a-b);const ok1=Math.abs(t2[0]-(f2-f1))<2*bin&&Math.abs(t2[1]-(f1+f2))<2*bin;
 const top=pk[0][0],a440=H.peakNear(P,440,65536,2).a,af2=H.peakNear(P,f2,65536,2).a;ok('MK1-08',ok1&&dB(a440/top)<=-30&&dB(af2/top)<=-30,'Ring: Spitzen '+t2.map(v=>v.toFixed(1)).join(',')+' (soll '+(f2-f1).toFixed(1)+','+(f1+f2).toFixed(1)+'), 440 Hz '+dB(a440/top).toFixed(1)+' dB, f2 '+dB(af2/top).toFixed(1)+' dB');}
// MK1-09 Sync
{const r=note(mk((p,T)=>{gate(p,T);T.o1.w=0;T.o2.w=0;T.o2.semi=7;T.o2.mod=2;T.mix.o1=0;T.mix.o2=127;}),48,{sec:3.5});const s=strongest(r.l,null,1<<17,50,200);ok('MK1-09a',Math.abs(1200*Math.log2(s.f/mf(48)))<=1,'Sync Grundton '+s.f.toFixed(2)+' (f1 '+mf(48).toFixed(2)+')');
 let worst=-999;for(const sm of [1,7,13,19])for(const md of [2,3]){const q=note(mk((p,T)=>{gate(p,T);T.o1.w=0;T.o2.w=0;T.o2.semi=sm;T.o2.mod=md;T.mix.o1=0;T.mix.o2=127;}),84);worst=Math.max(worst,AL(q.l,mf(84)));}
 ok('MK1-09c',worst<=-50,'Sync/Ring+Sync C6 Halbton 1..19 gefaltete Energie schlechtester '+worst.toFixed(1)+' dB');
 const c0=A.centroid(note(mk((p,T)=>{gate(p,T);T.o2.mod=2;T.mix.o1=0;T.mix.o2=127;}),48).l,40000,16384,sr),c12=A.centroid(note(mk((p,T)=>{gate(p,T);T.o2.mod=2;T.o2.semi=12;T.mix.o1=0;T.mix.o2=127;}),48).l,40000,16384,sr);ok('MK1-09b',Math.log2(c12/c0)>=1/3,'Sync Halbton 0->12 M-SP +'+Math.log2(c12/c0).toFixed(2)+' Okt');}
// MK1-10 Rauschen
{const r=note(mk((p,T)=>{gate(p,T);T.mix.o1=0;T.mix.n=127;}),60,{sec:3});const P=A.welch(r.l,4800,r.l.length-4800,8192);const bin=sr/8192;const lv=[];for(let fc=100;fc<=16000;fc*=Math.pow(2,1/3)){const a=fc/Math.pow(2,1/6),b=fc*Math.pow(2,1/6);let e=0,n=0;for(let k=Math.ceil(a/bin);k<=b/bin;k++){e+=P[k];n++;}lv.push(10*Math.log10(e/n));}
 const m=lv.reduce((a,b)=>a+b)/lv.length;const dev=Math.max(...lv.map(v=>Math.abs(v-m)));ok('MK1-10',dev<=2,'Rauschen Terzband-Abweichung max '+dev.toFixed(2)+' dB (100..16k)');}
console.log('FEHLER',H.fails);
