const {open,sleep,chromium}=require('./blib.cjs');const fs=require('fs');
(async()=>{
  const b=await chromium.launch();const out={};
  for(const [w,h] of [[428,926],[926,428]]){
    const {ctx,p,errs,T}=await open(b,'www',w,h);
    const api=await p.evaluate(()=>['mkGet','mkSet','mkRender','mkScope','mkInfo','mkWheel','mkPanel','perfProbe','arpLog'].map(k=>k+':'+typeof SYNQUENZER[k]));
    const info0=await p.evaluate(()=>SYNQUENZER.mkInfo&&SYNQUENZER.mkInfo());
    const ti=await p.evaluate(()=>{const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');openEditor();return i;});
    for(let k=0;k<40;k++){await sleep(250);if(await p.evaluate(()=>{const x=MKUI.panelInfo();return !!x;}))break;}
    await sleep(1200);
    await p.screenshot({path:'look-'+w+'x'+h+'.png'});
    const I=await p.evaluate(()=>{const x=SYNQUENZER.mkPanel();return x?{fmt:x.fmt,ansicht:x.ansicht,haelfte:x.haelfte,modus:x.modus,timbre:x.timbre,keys:Object.keys(x),hasZones:'zones' in x,sel:x.sel,shift:x.shift,nEl:x.elements.length,sections:x.sections.map(s=>s.title)}:null;});
    // header engine buttons
    const head=await p.evaluate(()=>{const r=[];document.querySelectorAll('#synthSheet button, #synthSheet .chip').forEach(e=>{const q=e.getBoundingClientRect();if(q.width>0&&q.top<120&&/VA|FM|WT|MS|▾/.test(e.textContent))r.push({t:e.textContent.trim().slice(0,20),x:Math.round(q.left),y:Math.round(q.top),w:Math.round(q.width),h:Math.round(q.height),sw:e.scrollWidth,cw:e.clientWidth});});return r;});
    // wheels
    const wh=await p.evaluate(()=>{const r=[];document.querySelectorAll('#kbArea *').forEach(e=>{const c=(e.className&&e.className.baseVal!==undefined)?e.className.baseVal:e.className;if(/whl|wheel|rad|mkw/i.test(c||'')){const q=e.getBoundingClientRect();if(q.width>0)r.push({c,x:Math.round(q.left),y:Math.round(q.top),w:Math.round(q.width),h:Math.round(q.height)});}});return r.slice(0,10);});
    const tabs=await p.evaluate(()=>{const r=[];document.querySelectorAll('#synthSheet [data-tab], #synthSheet .tab, #synthSheet .rb').forEach(e=>{const q=e.getBoundingClientRect();if(q.width>0&&q.height>0)r.push(e.textContent.trim().slice(0,16)+' '+Math.round(q.width)+'x'+Math.round(q.height));});return r.slice(0,20);});
    const info1=await p.evaluate(()=>SYNQUENZER.mkInfo&&SYNQUENZER.mkInfo());
    out[w+'x'+h]={api,info0,info1,I,head,wh,tabs,errs};
    await ctx.close();
  }
  console.log(JSON.stringify(out,null,1));await b.close();
})().catch(e=>{console.error('ABBRUCH',e);process.exit(1);});
