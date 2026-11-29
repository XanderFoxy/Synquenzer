// Bitgleich 4.98.0 → 4.99.0 (ohne eigene Wellen): mkRender je Klang, max |Δ|
const {open,sleep,chromium}=require('./lib.cjs');
const N=+(process.argv[2]||40);
async function renderAll(b,wer){
const {ctx,p,errs}=await open(b,wer,428,926);
await p.evaluate(()=>SYNQUENZER.newProject({init:true}));await sleep(800);
await p.evaluate(()=>{const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');mkLoad();});await sleep(1500);
const out=await p.evaluate(async N=>{
let z=4242;const rnd=()=>{z=(z*1103515245+12345)>>>0;return z/4294967296;},I=(a,b)=>a+Math.floor(rnd()*(b-a+1)),pk=a=>a[Math.floor(rnd()*a.length)];
const base=JSON.parse(JSON.stringify(sndOf(R.selT)));const res=[];
for(let n=0;n<N;n++){const s=JSON.parse(JSON.stringify(base)),m=s.p.mk;
m.mode=pk([0,0,0,1,2]);for(const t of m.t){t.o1.w=pk([0,1,2,3,5,5,5,6]);t.o1.c2=I(0,127);t.o1.c1=I(0,127);t.f.cut=I(30,127);t.f.res=I(0,90);t.o2.w=I(0,2);t.mix.o2=I(0,100);t.l1.f=I(0,127);}
if(n%5===0){m.t[0].o1.w=5;m.t[0].o1.c2=pk([0,20,68,118,126]);}
m.mfx.dep=pk([0,0,64,127]);m.mfx.type=I(0,2);m.dly.dep=pk([0,0,50]);
s.p.mk=SQMK.normMk(m);
const ev=[[0,'on',48,100],[0,'on',55,90],[.4,'on',67,80],[.9,'off',48,0],[.9,'off',55,0],[1.1,'off',67,0]];
const r=await SYNQUENZER.mkRender(s,ev,{sec:1.4,sr:48000,seed:7});
let h=0;const L=r.l,Rr=r.r,a=[];for(let i=0;i<L.length;i+=97)a.push(L[i],Rr[i]);res.push(Array.from(L.subarray(0,48000*1.4)).concat(Array.from(Rr.subarray(0,48000*1.4))).filter((_,i)=>i%7===0));}
return res;},N);
await ctx.close();return{out,errs};}
(async()=>{const b=await chromium.launch();
const A=await renderAll(b,'alt'),B=await renderAll(b,'neu');let mx=0,nz=0;
for(let i=0;i<A.out.length;i++){let m=0;for(let j=0;j<A.out[i].length;j++){const d=Math.abs(A.out[i][j]-B.out[i][j]);if(d>m)m=d;}if(m>mx)mx=m;if(m>0)nz++;}
const en=A.out.map(x=>Math.sqrt(x.reduce((s,v)=>s+v*v,0)/x.length));
console.log((mx===0?'ok ':'FEHLER ')+'bitgleich 4.98.0 → 4.99.0: '+A.out.length+' Zufallsklänge (je 5. mit Speicherwelle), max |Δ| = '+mx+', abweichend '+nz+' · Pegel '+Math.min(...en).toExponential(1)+'…'+Math.max(...en).toExponential(1));
console.log('Fehler alt '+A.errs.length+' neu '+B.errs.length+(B.errs.length?': '+B.errs.join(' | '):''));
await b.close();process.exit(mx===0&&!B.errs.length?0:1);})();
