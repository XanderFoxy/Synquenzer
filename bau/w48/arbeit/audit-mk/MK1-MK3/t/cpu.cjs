const H=require('./h.cjs');const {render,W,mk,A}=H;
const evs=n=>{const e=[];const ns=[48,55,60,64].slice(0,n);ns.forEach((x,k)=>e.push([0,'on',x,.8]));for(let t=.5;t<10;t+=.5)ns.forEach(x=>{e.push([t-.01,'off',x]);e.push([t,'on',x,.8]);});return e;};
const am=mk((p,T)=>{T.o1.w=1;T.o1.c1=40;T.o2.w=0;T.o2.mod=2;T.o2.semi=7;T.mix.o2=100;T.mix.n=40;T.f.res=100;T.f.cut=80;T.a.dist=1;T.l1.f=70;T.o1.c2=30;T.vib=20;});
const runs=[];for(let r=0;r<5;r++){const va1=render(W,{eng:0,patch:{},ev:evs(1),sec:10}),am1=render(W,{mk:am,ev:evs(1),sec:10}),am4=render(W,{mk:am,ev:evs(4),sec:10});runs.push([va1.cpu,am1.cpu,am4.cpu,A.rms(va1.l,48000,96000)]);}
const med=i=>runs.map(r=>r[i]).sort((a,b)=>a-b)[2];
console.log('VA 1 Stimme '+med(0).toFixed(0)+' ms (RMS '+runs[0][3].toExponential(2)+'), AM 1 Stimme '+med(1).toFixed(0)+' ms = '+(med(1)/med(0)).toFixed(2)+' x VA, AM 4 Stimmen '+med(2).toFixed(0)+' ms = '+(med(2)/med(0)).toFixed(2)+' x VA (Median 5 Laeufe, 10 s Audio)');
