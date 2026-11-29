const {launch,open,sleep}=require('./lib.cjs');
(async()=>{const b=await launch();
for(const [w,h] of [[428,926],[926,428]]){const {ctx,p,errs,T}=await open(b,w,h);await T.tap(w/2,h/3);
await p.evaluate(()=>{const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');openEditor();});
for(let k=0;k<40;k++){await sleep(250);if(await p.evaluate(()=>{const x=window.MKUI&&MKUI.panelInfo&&MKUI.panelInfo();return !!x&&!!x.elements;}))break;}
await sleep(800);
const I=await p.evaluate(()=>{const x=MKUI.panelInfo();return {keys:Object.keys(x),ansicht:x.ansicht,haelfte:x.haelfte,rahmen:x.rahmen,lcd:x.lcd,n:x.elements.length,els:x.elements.map(e=>e.id+(e.px?'@'+Math.round(e.px.x)+','+Math.round(e.px.y)+' '+Math.round(e.px.w)+'x'+Math.round(e.px.h):'')+(e.zone?' z'+Math.round(e.zone.w)+'x'+Math.round(e.zone.h):''))};});
console.log(w+'x'+h,JSON.stringify({keys:I.keys,ansicht:I.ansicht,haelfte:I.haelfte,rahmen:I.rahmen,lcd:I.lcd,n:I.n}));console.log(I.els.join(' | '));
await p.screenshot({path:'p-'+w+'x'+h+'.png'});console.log('errs',errs);await ctx.close();}
await b.close();})();
