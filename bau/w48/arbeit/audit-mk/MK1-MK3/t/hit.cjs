const {open,sleep,chromium}=require('./blib.cjs');
(async()=>{const b=await chromium.launch();
 for(const [w,h] of [[926,428],[428,926]]){const {ctx,p}=await open(b,'www',w,h);
 await p.evaluate(()=>{const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');openEditor();});for(let k=0;k<40;k++){await sleep(250);if(await p.evaluate(()=>!!MKUI.panelInfo()))break;}await sleep(600);
 const out=[];
 for(const view of [{ansicht:'ganz',haelfte:'links'},{ansicht:'ganz',haelfte:'rechts'}].concat([1,2,3,4,5,6,7,8,9,10,11,12,13].map(n=>({ansicht:'zoom',halt:n})))){
  await p.evaluate(v=>MKUI.view(v),view);await sleep(500);
  const I=await p.evaluate(()=>SYNQUENZER.mkPanel());const r=I.rahmen;const act=I.elements.filter(e=>e.zone&&['k','b','bl','s','lcd'].includes(e.art)&&e.px.x>=r.x&&e.px.x+e.px.w<=r.x+r.w&&e.px.y>=r.y&&e.px.y+e.px.h<=r.y+r.h);
  const sm=act.filter(e=>Math.min(e.zone.w,e.zone.h)<44);out.push((view.ansicht==='zoom'?'Zoom '+view.halt:'ganz '+(I.haelfte||''))+': '+act.length+' ganz sichtbar, <44 px: '+sm.length+(sm.length?' (min '+Math.min(...sm.map(e=>Math.min(e.zone.w,e.zone.h))).toFixed(0)+')':''));}
 console.log(w+'x'+h+'\n  '+out.join('\n  '));await ctx.close();}
 await b.close();})();
