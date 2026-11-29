// MK5 Arp Teil D: Clip durch den Arp (zwei Durchläufe gleich), Akkordwechsel, globaler Swing, Tick-Zeit mit 4 Arp-Spuren
const {launch,open,sleep}=require('./lib.cjs');
(async()=>{
const b=await launch();const {ctx,p,errs,T}=await open(b,428,926);
await T.tap(214,300);await sleep(300);
const out=await p.evaluate(async()=>{
const R={};const sl=ms=>new Promise(r=>setTimeout(r,ms));
try{if(AU.ctx&&AU.ctx.state!=='running')await AU.ctx.resume();}catch(e){}
const i=3;selectTrack(i);setEngine(i,'mk');await sl(1500);
const set=(path,v)=>SYNQUENZER.mkSet(i,path,v);
const nm=n=>['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'][n%12]+(Math.floor(n/12)-1);
set('arp.on',1);set('arp.res',1);set('arp.gate',50);set('arp.type',0);set('arp.range',1);set('arp.ks',1);
// 2-Takt-Akkord-Clip: C-E-G (Takt 1), F-A-C (Takt 2)
const notes=[];for(const n of[60,64,67])notes.push({t:0,d:3.9,n,v:.8});for(const n of[65,69,72])notes.push({t:4,d:3.9,n,v:.8});
SYNQUENZER.setClip(i,0,{len:2,notes});
for(let k=0;k<S.tracks.length;k++)if(k!==i){S.tracks[k].mute=true;}
SYNQUENZER.arpClear(i);
launchClip(i,0);SYNQUENZER.play();
const spb=60/S.bpm;await sl(Math.round((8*spb*2+8*spb*.5)*1000));
SYNQUENZER.stop();await sl(400);
const L=SYNQUENZER.arpLog(i);
const t0=L.length?L[0].t:0;
const bars=[];for(const e of L){const beat=(e.t-t0)/spb;const bar=Math.floor(beat/4+1e-6);(bars[bar]=bars[bar]||[]).push(nm(e.note));}
R['MK5-13 Arp je Takt (Takt 1..4)']=bars.slice(0,4).map(x=>x?x.join(' '):'-');
R['MK5-13 Durchlauf 1 = Durchlauf 2']=bars[0]&&bars[2]&&bars[1]&&bars[3]?(bars[0].join()===bars[2].join()&&bars[1].join()===bars[3].join()):null;
R['MK5-19 Takt 2 nur F-A-C']=bars[1]?bars[1].every(x=>/^(F4|A4|C5)$/.test(x)):null;
const nv=SYNQUENZER.mkScope(i);R['Stimmen nach Stopp']=nv&&nv.voices?nv.voices.length:-1;
// MK5-20 globaler Swing 30 %, Arp 1/16, W-35 = 0
const sw0=S.settings.swing;S.settings.swing=.3;
SYNQUENZER.arpClear(i);launchClip(i,0);SYNQUENZER.play();await sl(Math.round(4*spb*1000+400));SYNQUENZER.stop();await sl(300);
const L2=SYNQUENZER.arpLog(i);const d=[];for(let k=1;k<Math.min(L2.length,9);k++)d.push(+(1000*(L2[k].t-L2[k-1].t)).toFixed(1));
R['MK5-20 Song-Swing 30 %: Abstände ms']=d;R['MK5-20 swingOffset(0.25 Schlag) ms']=+(swingOffset(.25)*spb*1000).toFixed(2);R['Swing-Feld']=[sw0,S.settings.swing];
S.settings.swing=sw0;
return R;});
console.log(JSON.stringify(out,null,1));console.log('Konsolenfehler:',errs.length?errs:'keine');
await ctx.close();await b.close();
})().catch(e=>{console.error(e);process.exit(1);});
