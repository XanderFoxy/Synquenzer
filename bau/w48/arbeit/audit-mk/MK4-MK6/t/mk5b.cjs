// MK5 Arp Teil B: Key Sync, Transport, Tempo, Ziel (Dual/Split), Aufräumen, ECO, Random-Seed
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
const nv=()=>{const s=SYNQUENZER.mkScope(i);return s&&s.voices?s.voices.length:-1;};
set('arp.on',1);set('arp.res',1);set('arp.gate',50);set('arp.latch',0);set('arp.ks',1);set('arp.type',0);set('arp.range',1);
// MK5-09 erste Note nach Tastendruck (Transport steht)
{const d=[];for(let k=0;k<5;k++){clear();const t0=AU.ctx.currentTime;on([60,64,67]);await sl(500);off([60,64,67]);await sl(300);const L=log();if(L.length)d.push(+(1000*(L[0].t-t0)).toFixed(1));}
R['MK5-09 erste Arp-Note nach keyOn ms']=d;}
// MK5-07 Key Sync an: neuer Akkord nach alle los beginnt mit N1
{clear();on([60,64,67]);await sl(560);off([60,64,67]);await sl(150);on([62,65,69]);await sl(500);off([62,65,69]);await sl(300);const L=log();const firstD=L.find(e=>e.note===62||e.note===65||e.note===69);
R['MK5-07 KS an: erste Note des 2. Akkords']=firstD?nm(firstD.note)+' c='+firstD.c:null;}
// MK5-10 Tempo-Wechsel mitten im Lauf
{const bpm0=S.bpm;clear();on([60,64,67]);await sl(700);setBpm?setBpm(90):(S.bpm=90);await sl(900);off([60,64,67]);await sl(300);const L=log();const d=[];for(let k=1;k<L.length;k++)d.push(+(1000*(L[k].t-L[k-1].t)).toFixed(1));
R['MK5-10 Abstände ms (Tempo '+bpm0+' → 90)']=d;if(typeof setBpm==='function')setBpm(bpm0);else S.bpm=bpm0;await sl(200);}
// MK5-02 Random: Seed gleich -> gleiche Folge (zwei Läufe, Key Sync an)
{set('arp.type',4);set('arp.res',0);const runs=[];for(let r=0;r<2;r++){clear();on([60,62,64,65]);await sl(1500);off([60,62,64,65]);await sl(300);runs.push(log().map(e=>e.note).slice(0,12).join(','));}
R['MK5-02 Random zwei Läufe']=runs;set('arp.type',0);set('arp.res',1);}
// MK5-11 Ziel: Dual + T1, Split + T1 + OKTAVEN 3
{set('mode',1);set('arp.tgt',1);await sl(200);clear();on([60,64,67]);await sl(400);const samp=[];for(let k=0;k<6;k++){const s=SYNQUENZER.mkScope(i);samp.push(s&&s.voices?s.voices.map(v=>'T'+(v.t+1)+':'+v.note).sort().join(' '):'?');await sl(70);}off([60,64,67]);await sl(400);
R['MK5-11 Dual Ziel T1 Stimmen (Proben)']=samp;
set('mode',2);set('split',60);set('arp.tgt',1);set('arp.range',3);await sl(200);clear();on([48,52,55]);await sl(1400);const t2=[];for(let k=0;k<10;k++){const s=SYNQUENZER.mkScope(i);if(s&&s.voices)for(const v of s.voices)if(v.t===1)t2.push(v.note);await sl(60);}off([48,52,55]);await sl(300);
const L=log();R['MK5-11 Split Ziel T1 OKT 3: höchste Arp-Note / T2-Stimmen']=[nm(Math.max(...L.map(e=>e.note))),t2.length];
set('mode',0);set('arp.tgt',0);set('arp.range',1);await sl(200);}
// MK5-15 Aufräumen: Arp aus, Panik, Engine-Wechsel
{const res={};
on([60,64,67]);await sl(500);set('arp.on',0);await sl(300+150);off([60,64,67]);await sl(400);res['Arp aus (Tasten gelöst)']=nv();
set('arp.on',1);set('arp.latch',1);on([60,64,67]);await sl(300);off([60,64,67]);await sl(400);const before=nv();set('arp.on',0);await sl(500);res['Latch + Arp aus: Stimmen vorher/nachher']=[before,nv()];
set('arp.on',1);on([60,64,67]);await sl(300);off([60,64,67]);await sl(300);if(typeof panic==='function')panic();await sl(500);res['Latch + Panik']=nv();clear();await sl(400);res['Latch + Panik: neue Arp-Noten']=log().length;
set('arp.latch',0);
R['MK5-15']=res;}
// MK5-22 ECO
{set('arp.on',1);set('arp.latch',0);UI.forceNative=true;if(typeof syncEngine==='function')try{syncEngine(i);}catch(e){R.syncErr=String(e);}await sl(800);clear();on([60,64,67]);await sl(900);off([60,64,67]);await sl(300);const L=log();R['MK5-22 ECO arpLog n']=L.length;R['MK5-22 ECO trackEco']=typeof trackEco==='function'?trackEco(i):null;
R['MK5-22 ECO Noten']=L.slice(0,6).map(e=>nm(e.note)).join(' ');UI.forceNative=false;try{syncEngine(i);}catch(e){}await sl(500);}
return R;});
console.log(JSON.stringify(out,null,1));console.log('Konsolenfehler:',errs.length?errs:'keine');
await ctx.close();await b.close();
})().catch(e=>{console.error(e);process.exit(1);});
