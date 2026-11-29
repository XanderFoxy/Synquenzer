const {chromium}=require('playwright');const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await chromium.launch();
for(const wer of['alt','alt','neu']){const ctx=await b.newContext({viewport:{width:428,height:926},deviceScaleFactor:1});const p=await ctx.newPage();
 await p.goto('http://127.0.0.1:8792/'+wer+'/index.html');await p.waitForFunction(()=>window.SYNQUENZER&&typeof S!=='undefined'&&S.tracks,null,{timeout:90000});await sleep(800);
 const r=await p.evaluate(async()=>{const ev=[[0,'on',48,.9],[0,'on',55,.7],[.05,'on',64,.8],[.5,'off',48],[.5,'off',55],[.6,'off',64]];
  const h=(buf)=>{let x=0x811c9dc5;for(const ch of[buf.l,buf.r]){const u=new Uint32Array(ch.slice().buffer);for(let i=0;i<u.length;i++){x^=u[i];x=Math.imul(x,0x01000193)>>>0;}}return x;};
  const rec=SYNTH_LIB.find(x=>x.id==='f-nass-quietsch');const o=[];for(let k=0;k<3;k++){const buf=await SYNQUENZER.mkRender(rec,ev,{sec:.8,seed:1});let e=0;for(const v of buf.l)e+=v*v;o.push([h(buf),+e.toFixed(4)]);}return {o,eng:rec.engine,keys:Object.keys(rec.p||{}).slice(0,12)};});
 console.log(wer,JSON.stringify(r));await ctx.close();}
await b.close();})();
