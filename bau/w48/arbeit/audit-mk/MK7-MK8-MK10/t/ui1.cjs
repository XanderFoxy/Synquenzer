const {open,launch,sleep}=require('./lib.cjs');
(async()=>{const b=await launch();
for(const [w,h] of [[428,926],[926,428]]){
const {p,errs,T}=await open(b,w,h);
const t=await p.evaluate(()=>{const Q=window.SYNQUENZER;const i=S.tracks.findIndex(x=>x.kind==='synth');Q.selectTrack&&Q.selectTrack(i);Q.setEngine(i,'mk');Q.openEditor();return i;});
await sleep(1500);
const info=await p.evaluate(()=>{const P=window.SYNQUENZER.mkPanel();return P?Object.assign({},P,{zones:(P.zones||[]).length}):null;});
console.log(w+'x'+h,JSON.stringify(info));
await p.screenshot({path:`../shot-panel-${w}x${h}.png`});
const txt=await p.evaluate(()=>{const e=document.querySelector('#sheet, .sheet, .sh-body');return e?e.innerText.slice(0,800):document.body.innerText.slice(0,400);});
console.log(txt.replace(/\n+/g,' | ').slice(0,800));
console.log('errs',errs.slice(0,5));
await p.context().close();
}
await b.close();})();
