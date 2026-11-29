// Teil F, FP-DSP fuer MK11-MK13: Denormale (60 s Stille nach Vollaussteuerung durch jeden neuen Weg, Stimme bleibt an),
// NaN/Inf bei Extremwerten (20 s), Filter-Stabilitaet mit -6-dBFS-Rauschen (20 s, Spitze <= +6 dBFS)
const {load,sqmk}=require('./wkload.cjs');
const {performance}=require('perf_hooks');
const W=load(process.argv[2]);const M=sqmk(W.html);const sr=48000;
const P=W.procs['dirigent-analog'];
const base=f=>{const p=M.init();const T=p.t[0];f&&f(T,p);return M.normMk(p);};
function run(mk,o){
  W.ctx.currentFrame=0;W.ctx.currentTime=0;
  const node=new P({processorOptions:{patch:{eng:3},mk}});node.port._on=()=>{};
  node.onMsg({mkSeed:1});node.onMsg({mkWheel:{mw0:0,reset:true}});node.onMsg({tempo:{bpm:120,start:null}});
  const ev=[];let id=1;for(const n of o.notes){ev.push([0,1,id++,n,1,-1,0]);}
  node.onMsg({ev});
  const N=Math.round(o.sec*sr/128)*128,oL=new Float32Array(128),oR=new Float32Array(128);
  const win=new Float64Array(Math.ceil(o.sec));let nan=0,pk=0;const at=(o.at||[]).slice();let ai=0;
  for(let f=0;f<N;f+=128){
    while(ai<at.length&&Math.round(at[ai][0]*sr/128)*128<=f){node.onMsg(at[ai][1]);ai++;}
    W.ctx.currentFrame=f;W.ctx.currentTime=f/sr;
    const t0=performance.now();node.process([[]],[[oL,oR]]);win[Math.floor(f/sr)]+=performance.now()-t0;
    for(let i=0;i<128;i++){const a=oL[i],b=oR[i];if(!isFinite(a)||!isFinite(b))nan++;else pk=Math.max(pk,Math.abs(a),Math.abs(b));}
  }
  // Subnormale in Stimmen-Zustaenden zaehlen (alle Zahlen und Float-Arrays je Stimme)
  let den=0,act=0;
  const scan=(o,d)=>{if(!o||d>2)return;for(const k in o){const v=o[k];if(typeof v==='number'){if(v!==0&&Math.abs(v)<2.2250738585072014e-308)den++;}
    else if(v instanceof Float64Array||v instanceof Float32Array){const lim=v instanceof Float32Array?1.1754943508222875e-38:2.2250738585072014e-308;for(const x of v)if(x!==0&&Math.abs(x)<lim)den++;}
    else if(v&&typeof v==='object'&&!Array.isArray(v)&&d<1)scan(v,d+1);}};
  for(const tm of node.mk.tm)for(const v of tm.V){if(v.on)act++;scan(v,0);}
  return {win,nan,pk,den,act};
}
const mute={'t.0.mix.o1':0,'t.0.mix.o2':0,'t.0.mix.n':0};
const S=T=>{T.mix.o1=127;T.mix.o2=127;T.mix.n=127;T.o2.w=0;T.o2.semi=7;T.e2.s=127;T.e2.r=127;T.e1.s=127;T.f.res=127;T.f.cut=90;};
const CF=[
 ['F2 24LPF seriell Reso127',T=>{S(T);T.f2.type=1;T.f2.res=127;T.f2.cut=80;T.fr=1;}],
 ['F2 12LPF parallel Reso127',T=>{S(T);T.f2.type=2;T.f2.res=127;T.f2.cut=80;T.fr=2;T.fbal=64;}],
 ['F2 12BPF individuell Reso127',T=>{S(T);T.f2.type=3;T.f2.res=127;T.f2.cut=80;T.fr=3;}],
 ['F2 12HPF seriell Reso127',T=>{S(T);T.f2.type=4;T.f2.res=127;T.f2.cut=40;T.fr=1;}],
 ['Drive weich 127',T=>{S(T);T.drv.typ=1;T.drv.amt=127;}],
 ['Drive hart 127',T=>{S(T);T.drv.typ=2;T.drv.amt=127;}],
 ['Drive Falter 127',T=>{S(T);T.drv.typ=3;T.drv.amt=127;}],
 ['Formant + F2 seriell + Falter',T=>{S(T);T.o1.w=8;T.o1.c1=64;T.o1.c2=127;T.l1.f=127;T.f2.type=1;T.f2.res=127;T.fr=1;T.drv.typ=3;T.drv.amt=127;}],
];
const mode=process.argv[3]||'all';
if(mode==='all'||mode==='den'){
 console.log('== Denormale: 2 s Vollaussteuerung (Saege+Saege+Rauschen, Akkord), dann Mixer 0 bei gehaltener Note, 60 s; Last je 1-s-Fenster / erste stille Sekunde');
 for(const[n,f]of CF){
   const rs=[];for(let k=0;k<3;k++)rs.push(run(base(f),{notes:[36,48,60,72],sec:63,at:[[2,{mkSet:mute}]]}));
   const w=rs[0].win.map((_,j)=>Math.min(...rs.map(r=>r.win[j]))); // Minimum aus 3 Laeufen je Fenster
   const ref=w[3],rat=[];for(let j=4;j<62;j++)rat.push(w[j]/ref);
   const mx=Math.max(...rat),med=rat.slice().sort((a,b)=>a-b)[rat.length>>1];
   console.log((mx<=1.1?'  ok   ':'  PRUEF ')+n+': erste stille Sekunde '+ref.toFixed(1)+' ms, Fenster 4-62 max x'+mx.toFixed(2)+' median x'+med.toFixed(2)+', Stimmen aktiv '+rs[0].act+', subnormale Zustaende '+rs[0].den+', NaN '+rs[0].nan);
 }
}
if(mode==='all'||mode==='ext'){
 console.log('== NaN/Inf bei Extremwerten (alle Regler auf Anschlag, 20 s)');
 const ext=(T,p)=>{T.mix.o1=127;T.mix.o2=127;T.mix.n=127;T.o1.c1=127;T.o1.c2=127;T.o2.mod=3;T.o2.semi=24;T.o2.tune=63;T.f.res=127;T.f.cut=127;T.f.eg=63;T.f.kbd=63;T.f.vel=63;
   T.a.dist=1;T.a.lvl=127;T.a.kbd=63;T.e1.a=0;T.e1.d=0;T.l1.f=127;T.l2.f=127;T.f2.res=127;T.f2.cut=127;T.f2.eg=63;T.f2.kbd=63;T.f2.vel=63;T.drv.amt=127;T.e3.a=0;T.e3.d=0;T.e3.s=127;
   T.p=[{s:8,d:8,i:63},{s:2,d:9,i:63},{s:8,d:2,i:63},{s:3,d:4,i:63}];p.vmax=8;};
 let all=0;
 for(const w of[0,3,4,8])for(const ft of[1,2,3,4])for(const fr of[1,2,3])for(const dt of[1,3]){
   const r=run(base((T,p)=>{ext(T,p);T.o1.w=w;T.f2.type=ft;T.fr=fr;T.f2.egs=3;T.drv.typ=dt;}),{notes:[24,36,48,60,72,84,96,108],sec:w===8&&ft===1&&fr===1?20:4});
   if(r.nan||r.pk>8){console.log('  FEHL w'+w+' ft'+ft+' fr'+fr+' dt'+dt+' NaN '+r.nan+' Spitze '+r.pk.toFixed(2));all++;}
 }
 // ein Fall ueber volle 20 s je Welle
 let pk=0,nan=0;for(const w of[0,3,4,8]){const r=run(base((T,p)=>{ext(T,p);T.o1.w=w;T.f2.type=1;T.fr=2;T.f2.egs=3;T.drv.typ=3;}),{notes:[24,36,48,60,72,84,96,108],sec:20});pk=Math.max(pk,r.pk);nan+=r.nan;}
 console.log((all===0&&nan===0?'  ok   ':'  FEHL ')+'96 Kombinationen (Welle 0/3/4/8 × F2-Typ × Routing × Falter/weich, 8 Stimmen C1…C8, alles auf Anschlag): Ausreisser '+all+'; 20-s-Laeufe NaN '+nan+', Spitze '+pk.toFixed(2));
}
if(mode==='all'||mode==='stab'){
 console.log('== Filter-Stabilitaet: Rauschen -6 dBFS durch Filter 2 / Formant-Resonatoren, Reso 127, 20 s');
 // Rauschen ueber den Mixer, Pegel so, dass am Filter-Eingang ~ -6 dBFS: mix.n wird hier fest auf 127 gesetzt und der Pegel gemessen
 for(const[n,f]of[
   ['F2 24LPF seriell Reso127 C8-Lage, Cutoff 127',T=>{T.mix.o1=0;T.mix.n=127;T.f2.type=1;T.f2.res=127;T.f2.cut=127;T.fr=1;}],
   ['F2 12BPF parallel Reso127 Cutoff 127, Keytrack +63',T=>{T.mix.o1=0;T.mix.n=127;T.f2.type=3;T.f2.res=127;T.f2.cut=127;T.f2.kbd=63;T.fr=2;T.fbal=127;}],
   ['F2 12HPF individuell Reso127 Cutoff 0',T=>{T.mix.o1=0;T.mix.n=127;T.f2.type=4;T.f2.res=127;T.f2.cut=0;T.fr=3;}],
   ['F2 seriell, F2-HK EG3 +63, LFO-Patch auf Cutoff 2 (50-Hz-LFO)',T=>{T.mix.o1=0;T.mix.n=127;T.f2.type=1;T.f2.res=127;T.f2.cut=64;T.f2.eg=63;T.f2.egs=3;T.fr=1;T.l1.f=127;T.p[0]={s:2,d:8,i:63};}],
   ['Formant C8, STEUER 2 127, LFO 1 schnell',T=>{T.o1.w=8;T.o1.c1=64;T.o1.c2=127;T.l1.f=127;T.mix.n=127;}],
 ]){const r=run(base(f),{notes:[108],sec:20});console.log((r.nan===0&&r.pk<=2?'  ok   ':'  FEHL ')+n+': NaN '+r.nan+', Spitze '+(20*Math.log10(r.pk+1e-30)).toFixed(1)+' dBFS');}
}
