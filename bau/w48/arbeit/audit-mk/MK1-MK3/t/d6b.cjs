const H=require('./h.cjs');const {mk,dB,ok,A,sr,mf,note,bhSpec,peakNear}=H;
for(const c1 of [0,40,127]){const sp=n=>{const r=note(mk((p,T)=>{T.a.gate=1;T.o1.w=4;T.o1.c1=c1;}),n,{sec:3});return bhSpec(r.l,r.l.length-65536-7200,65536);};
 const S2=sp(36),S4=sp(60);const f4=mf(60);const d=[];for(let k=2;k*f4<=4000;k++){const f=k*f4;if(f<400)continue;d.push(dB(peakNear(S4,f,65536,3).a)-dB(peakNear(S2,f,65536,3).a));}
 const mu=d.reduce((a,b)=>a+b)/d.length;const dev=Math.max(...d.map(x=>Math.abs(x-mu)));
 // third-octave band energy of harmonics only
 const band=[];for(let fc=400;fc<=4000;fc*=Math.pow(2,1/3)){const lo=fc/Math.pow(2,1/6),hi=fc*Math.pow(2,1/6);let e2=0,e4=0;for(let k=1;k*mf(36)<hi;k++){const f=k*mf(36);if(f>=lo){e2+=peakNear(S2,f,65536,3).a**2;}}for(let k=1;k*f4<hi;k++){const f=k*f4;if(f>=lo)e4+=peakNear(S4,f,65536,3).a**2;}if(e4>0)band.push(10*Math.log10(e4/e2));}
 const mb=band.reduce((a,b)=>a+b)/band.length;const db_=Math.max(...band.map(x=>Math.abs(x-mb)));
 ok('MK2-02a FORM '+c1,dev<=3,'Stimmwelle C2 vs C4, Teiltoene gleicher Frequenz 400-4000 Hz: max Abw '+dev.toFixed(2)+' dB; Terzband (nur Baender mit C4-Teilton) '+db_.toFixed(2)+' dB');}
