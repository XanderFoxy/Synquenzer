const {open,launch,sleep}=require('./lib.cjs');
(async()=>{const b=await launch();
for(const [w,h] of [[428,926],[926,428]]){
const {p,errs,T}=await open(b,w,h);
await p.evaluate(async()=>{const Q=SYNQUENZER;ensureAudio();Q.selectTrack(0);Q.setEngine(0,'mk');Q.openEditor();});
await sleep(1200);
await p.evaluate(()=>{SYNQUENZER.mkSet(0,'mode',3);});await sleep(800);
await p.screenshot({path:`../shot-voc-${w}x${h}.png`});
// 16 bands view
const v=await p.evaluate(()=>{try{MKUI.P.bA='chl';MKUI.viewOpen('baender');return 'ok';}catch(e){return String(e);}});
await sleep(800);
const m=await p.evaluate(()=>{const out=[];for(const e of document.querySelectorAll('.mkb, .mkbcv, canvas.mkbcv, button')){const r=e.getBoundingClientRect();if(r.width&&r.height&&e.closest('.mkx, .mkv, .mkb')&&(r.width<44||r.height<44))out.push([e.className,Math.round(r.width),Math.round(r.height),(e.textContent||'').slice(0,20)]);}return out.slice(0,20);});
console.log(w+'x'+h,'view',v,'small targets',JSON.stringify(m));
await p.screenshot({path:`../shot-bands-${w}x${h}.png`});
console.log('errs',errs.slice(0,5));
await p.context().close();}
await b.close();})();
