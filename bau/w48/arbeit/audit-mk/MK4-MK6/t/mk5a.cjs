// MK5 Arp: Muster, Random, Zeit, Gate, Swing, Step-Arp, Latch, Key Sync, Trigger – live im Browser über arpLog
const {launch,open,sleep}=require('./lib.cjs');
(async()=>{
const b=await launch();const {ctx,p,errs,T}=await open(b,428,926);
await T.tap(214,300);await sleep(300);
const out=await p.evaluate(async()=>{
const R={};const sl=ms=>new Promise(r=>setTimeout(r,ms));
try{if(AU.ctx&&AU.ctx.state!=='running')await AU.ctx.resume();}catch(e){}
const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');await sl(1500);
R.ctx=AU.ctx?AU.ctx.state:'none';R.track=i;
const set=(path,v)=>SYNQUENZER.mkSet(i,path,v);
const clear=()=>SYNQUENZER.arpClear(i);
const log=()=>SYNQUENZER.arpLog(i);
const nm=n=>['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'][n%12]+(Math.floor(n/12)-1);
async function hold(notes,ms){for(const n of notes)SYNQUENZER.keyOn(n,.8,'k'+n);await sl(ms);for(const n of notes)SYNQUENZER.keyOff(n,'k'+n);await sl(300);}
set('arp.on',1);set('arp.res',1);set('arp.gate',50);set('arp.latch',0);set('arp.ks',1);set('arp.swing',0);set('arp.last',8);set('arp.steps',255);
R.sample=null;
// MK5-01 Muster
const pat={};
for(const [ty,tn] of[[0,'Up'],[1,'Down'],[2,'Alt 1'],[3,'Alt 2'],[5,'Trigger']])for(const rg of[1,2,3,4]){
set('arp.type',ty);set('arp.range',rg);clear();await hold([60,64,67],2600);const L=log();if(!R.sample)R.sample=L.slice(0,3);
const seq=[];let lastT=-1;for(const e of L){if(Math.abs(e.t-lastT)<1e-4){seq[seq.length-1]+='+'+nm(e.note);}else seq.push(nm(e.note));lastT=e.t;}
pat[tn+' R'+rg]=seq.slice(0,16).join(' ');}
R['MK5-01']=pat;
// MK5-02 Random 4 Töne
set('arp.type',4);set('arp.range',1);set('arp.res',0);clear();await hold([60,62,64,65],4200);let L=log();const cnt={};for(const e of L)cnt[e.note]=(cnt[e.note]||0)+1;R['MK5-02 Random n']=L.length;R['MK5-02 Random Anteile']=Object.fromEntries(Object.entries(cnt).map(([k,v])=>[nm(+k),+(100*v/L.length).toFixed(1)]));
// MK5-03 Zeit: Abstände je Auflösung bei 120 BPM
const tim={};for(let r=0;r<6;r++){set('arp.type',0);set('arp.res',r);clear();await hold([60,64,67],1800);L=log();const d=[];for(let k=1;k<L.length;k++)d.push(+(1000*(L[k].t-L[k-1].t)).toFixed(2));
const exp=[1/24,1/16,1/12,1/8,1/6,1/4][r]*4*60/S.bpm*1000;tim[['1/24','1/16','1/12','1/8','1/6','1/4'][r]]={exp:+exp.toFixed(2),got:[Math.min(...d),Math.max(...d)]};}
R['MK5-03 Abstände ms (min,max)']=tim;R.bpm=S.bpm;
// MK5-04 Gate
const gt={};set('arp.res',1);for(const g of[0,50,100]){set('arp.gate',g);clear();await hold([60,64,67],1200);L=log();gt[g]=L.slice(1,4).map(e=>+(e.dur*1000).toFixed(2));}
R['MK5-04 Gate dur ms']=gt;set('arp.gate',50);
// MK5-05 Swing 1/8
const sw={};set('arp.res',3);for(const s of[50,-50,0]){set('arp.swing',s);clear();await hold([60,64,67],2200);L=log();const d=[];for(let k=1;k<Math.min(L.length,7);k++)d.push(+(1000*(L[k].t-L[k-1].t)).toFixed(1));sw[s]=d;}
R['MK5-05 Swing Abstände ms']=sw;set('arp.swing',0);
// MK5-06 Step-Arp: LÄNGE 4, Schritt 2 aus
set('arp.res',1);set('arp.type',0);set('arp.range',1);set('arp.last',4);set('arp.steps',255&~2);clear();await hold([60,64,67],2200);L=log();
R['MK5-06 Schritte']=L.slice(0,10).map(e=>e.step+':'+nm(e.note)).join(' ');
set('arp.steps',0);clear();await hold([60,64,67],800);R['MK5-06 alle aus n']=log().length;set('arp.steps',255);set('arp.last',8);
// MK5-12 Trigger 6 Tasten
set('arp.type',5);clear();await hold([48,52,55,60,64,67],900);L=log();const t0=L.length?L[0].t:0;R['MK5-12 Trigger erster Schritt']=L.filter(e=>Math.abs(e.t-t0)<1e-4).map(e=>nm(e.note)).join(' ');
// MK5-08 Latch
set('arp.type',0);set('arp.latch',1);clear();for(const n of[60,64,67])SYNQUENZER.keyOn(n,.8,'k'+n);await sl(400);for(const n of[60,64,67])SYNQUENZER.keyOff(n,'k'+n);await sl(800);
const la1=log().length;await sl(500);const la2=log().length;
SYNQUENZER.keyOn(62,.8,'k62');await sl(400);SYNQUENZER.keyOff(62,'k62');clear();await sl(700);const la3=[...new Set(log().map(e=>nm(e.note)))].join(',');
SYNQUENZER.keyOn(65,.8,'k65');await sl(200);SYNQUENZER.keyOn(69,.8,'k69');await sl(300);clear();await sl(500);const la4=[...new Set(log().map(e=>nm(e.note)))].join(',');SYNQUENZER.keyOff(65,'k65');SYNQUENZER.keyOff(69,'k69');
set('arp.latch',0);await sl(50);clear();await sl(400);const la5=log().length;
R['MK5-08 Latch']={laeuftWeiter:la2>la1,neueTasteErsetzt:la3,ergaenzt:la4,nachLatchAus:la5};
await sl(500);
return R;});
console.log(JSON.stringify(out,null,1));console.log('Konsolenfehler:',errs.length?errs:'keine');
await ctx.close();await b.close();
})().catch(e=>{console.error(e);process.exit(1);});
