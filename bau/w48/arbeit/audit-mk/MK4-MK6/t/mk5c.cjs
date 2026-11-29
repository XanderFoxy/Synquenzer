// MK5 Arp Teil C: Dual/Split mit tb, Aufräumen per arpLog, Clips zwei Durchläufe, Transport steht 4 s, Stopp
const {launch,open,sleep}=require('./lib.cjs');
(async()=>{
const b=await launch();const {ctx,p,errs,T}=await open(b,428,926);
await T.tap(214,300);await sleep(300);
const out=await p.evaluate(async()=>{
const R={};const sl=ms=>new Promise(r=>setTimeout(r,ms));
try{if(AU.ctx&&AU.ctx.state!=='running')await AU.ctx.resume();}catch(e){}
const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');await sl(1500);
const set=(path,v)=>SYNQUENZER.mkSet(i,path,v);
const clear=()=>SYNQUENZER.arpClear(i);
const log=()=>SYNQUENZER.arpLog(i);
const nm=n=>['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'][n%12]+(Math.floor(n/12)-1);
const on=(ns)=>{for(const n of ns)SYNQUENZER.keyOn(n,.8,'k'+n);};const off=(ns)=>{for(const n of ns)SYNQUENZER.keyOff(n,'k'+n);};
set('arp.on',1);set('arp.res',1);set('arp.gate',100);set('arp.latch',0);set('arp.ks',1);set('arp.type',0);set('arp.range',1);
// Dual Ziel T1: Stimmen je Timbre (tb 2 = T2)
{set('mode',1);set('tv',1);set('arp.tgt',1);await sl(200);clear();on([60,64,67]);await sl(400);const samp=[];for(let k=0;k<6;k++){const s=SYNQUENZER.mkScope(i);samp.push(s&&s.voices?s.voices.map(v=>(v.tb===2?'T2:':'T1:')+nm(v.note)).sort().join(' '):'?');await sl(70);}off([60,64,67]);await sl(400);
R['MK5-11 Dual Ziel T1']=samp;
set('arp.tgt',0);await sl(100);clear();on([60,64,67]);await sl(400);const s2=[];for(let k=0;k<4;k++){const s=SYNQUENZER.mkScope(i);s2.push(s&&s.voices?s.voices.map(v=>(v.tb===2?'T2:':'T1:')+nm(v.note)).sort().join(' '):'?');await sl(70);}off([60,64,67]);await sl(400);
R['MK5-11 Dual Ziel Both']=s2;
set('mode',2);set('split',60);set('arp.tgt',1);set('arp.range',3);await sl(200);clear();on([48,52,55,72]);await sl(1400);const t2=new Set(),t1=new Set();for(let k=0;k<14;k++){const s=SYNQUENZER.mkScope(i);if(s&&s.voices)for(const v of s.voices)(v.tb===2?t2:t1).add(nm(v.note));await sl(50);}off([48,52,55,72]);await sl(300);
R['MK5-11 Split Ziel T1 OKT3 (Tasten C3 E3 G3 + C5)']={T1:[...t1].join(' '),T2:[...t2].join(' '),arpMax:nm(Math.max(...log().map(e=>e.note)))};
set('mode',0);set('arp.tgt',0);set('arp.range',1);await sl(200);}
// MK5-20 Transport steht: 4 s halten ohne Lücke
{clear();on([60,64,67]);await sl(4300);off([60,64,67]);await sl(300);const L=log();let gap=0;for(let k=1;k<L.length;k++)gap=Math.max(gap,L[k].t-L[k-1].t);R['MK5-20 4 s halten: Noten, größter Abstand ms']=[L.length,+(gap*1000).toFixed(1),+(1000*(L[L.length-1].t-L[0].t)).toFixed(0)];}
// MK5-15 Aufräumen über arpLog (Latch)
{const res={};const t=async(name,act)=>{set('arp.on',1);set('arp.latch',1);on([60,64,67]);await sl(300);off([60,64,67]);clear();await sl(450);const pre=log().length;clear();await act();await sl(450);const n=log().length;clear();await sl(400);res[name]=[pre,n,log().length];if(S.tracks[i].sound.engine!=='mk'){setEngine(i,'mk');await sl(1200);}set('arp.latch',0);set('arp.on',1);await sl(200);};
await t('Arp aus',async()=>set('arp.on',0));
await t('Panik',async()=>{panic();});
await t('Spur stumm',async()=>{S.tracks[i].mute=true;if(typeof applyMute==='function')applyMute(i);if(typeof muteChanged==='function')muteChanged(i);});S.tracks[i].mute=false;
await t('Engine-Wechsel VA',async()=>{setEngine(i,'analog');});
R['MK5-15 [vorher 450 ms, nach Aktion 450 ms, danach 400 ms]']=res;}
// Stopp mit laufendem Song
{set('arp.on',1);set('arp.latch',1);SYNQUENZER.play();await sl(500);on([60,64,67]);await sl(400);off([60,64,67]);await sl(600);const n0=log().length;SYNQUENZER.stop();await sl(500);clear();await sl(500);R['MK5-15 Stopp (Latch): Noten nach Stopp']=[n0,log().length];set('arp.latch',0);}
return R;});
console.log(JSON.stringify(out,null,1));console.log('Konsolenfehler:',errs.length?errs:'keine');
await ctx.close();await b.close();
})().catch(e=>{console.error(e);process.exit(1);});
