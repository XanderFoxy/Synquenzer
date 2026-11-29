const {open,launch,sleep}=require('./lib.cjs');
(async()=>{const b=await launch();
for(const [w,h] of [[428,926],[926,428]]){
const {p,errs,T}=await open(b,w,h);
const r=await p.evaluate(async()=>{const Q=SYNQUENZER,sl=ms=>new Promise(r=>setTimeout(r,ms));const out={};ensureAudio();await sl(500);
 Q.selectTrack(0);Q.setEngine(0,'mk');mkLoad();await sl(500);
 const u0=Q.undoInfo?Q.undoInfo():null;
 Q.loadPreset(0,'f-mk-k801');await sl(400);
 out.k801=(({name,origin,bank,slot,engine})=>({name,origin,bank,slot,engine}))(Q.getSound(0));out.k801hold=Q.getSound(0).p.mk.voc.hold;
 Q.undo();await sl(200);out.afterUndo=Q.getSound(0).name;
 // render levels of genre vocoder bank without mic
 const rms=(x,a,b)=>{let e=0;for(let i=a;i<b;i++)e+=x[i]*x[i];return Math.sqrt(e/(b-a));};
 out.lv8=[];for(let s=1;s<=16;s+=3){const snd=factorySound('f-mk-k8'+String(s).padStart(2,'0'));const rr=await Q.mkRender(snd,[[0,'on',48,.8],[0,'on',55,.8],[0,'on',60,.8],[1.8,'off',48],[1.8,'off',55],[1.8,'off',60]],{sec:2});out.lv8.push([s,+(20*Math.log10(rms(rr.l,24000,86000)+1e-12)).toFixed(1)]);}
 // A-H bank H vocoders level
 out.lvH=[];for(let s=9;s<=14;s++){const snd=factorySound('f-mk-h'+String(s).padStart(2,'0'));const rr=await Q.mkRender(snd,[[0,'on',48,.8],[0,'on',55,.8],[0,'on',60,.8],[1.8,'off',48],[1.8,'off',55],[1.8,'off',60]],{sec:2});out.lvH.push([s,snd.name,snd.p.mk.mode,+(20*Math.log10(rms(rr.l,24000,86000)+1e-12)).toFixed(1)]);}
 // bank/slot persistence
 const s1=factorySound('f-mk-k305');s1.bank=3;s1.slot=5;const n1=SQStore.normalizeSound(JSON.parse(JSON.stringify(s1)));out.bankslot=[n1.bank,n1.slot,n1.kp,n1.kslot];
 // panel: select A..H program via MKF.select
 out.sel=MKF.select(0,2,5);await sl(300);out.selName=Q.getSound(0).name;out.cur=MKF.cur(0)&&MKF.cur(0).text;
 // library
 Q.openBrowser(0);await sl(800);
 out.chips=[...document.querySelectorAll('.brcats button')].map(b=>b.textContent.trim()).slice(0,30);
 out.rows=(Q.browserRows()||[]).length;
 return out;});
console.log(w+'x'+h,JSON.stringify(r));
await p.screenshot({path:`../shot-lib-${w}x${h}.png`});
// tap a genre chip VOCODER if exists
const g=await p.evaluate(()=>{const bt=[...document.querySelectorAll('.brcats button')].find(b=>/VOCODER/i.test(b.textContent));if(!bt)return null;const r=bt.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2,r.width,r.height];});
if(g){await T.tap(g[0],g[1]);await sleep(700);const rows=await p.evaluate(()=>SYNQUENZER.browserRows().map(x=>x.name).slice(0,20));console.log('VOCODER chip',JSON.stringify(g),rows.join(','));await p.screenshot({path:`../shot-lib-voc-${w}x${h}.png`});}
console.log('errs',errs.slice(0,5));
await p.context().close();}
await b.close();})();
