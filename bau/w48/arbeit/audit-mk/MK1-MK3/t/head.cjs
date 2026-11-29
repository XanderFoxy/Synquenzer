const {open,sleep,chromium}=require('./blib.cjs');
(async()=>{const b=await chromium.launch();
 for(const [w,h] of [[428,926],[390,844],[375,667],[320,568],[926,428]]){const {ctx,p}=await open(b,'www',w,h);
 await p.evaluate(()=>{const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');openEditor();});await sleep(1500);
 const r=await p.evaluate(()=>{const out=[];document.querySelectorAll('button').forEach(e=>{const q=e.getBoundingClientRect();if(q.width>0&&q.top<130&&/^(VA|FM|WT|MS)/.test(e.textContent.trim())){const a=getComputedStyle(e,'::after');out.push({t:e.textContent.trim(),html:e.innerHTML.slice(0,80),x:Math.round(q.left),w:Math.round(q.width),h:Math.round(q.height),afterH:a.height,afterTop:a.top});}});
   const nm=[...document.querySelectorAll('#synthSheet *')].find(e=>e.children.length===0&&/SYNTH 1/.test(e.textContent));return{out,name:nm?nm.getBoundingClientRect().width:null};});
 console.log(w+'x'+h,JSON.stringify(r));await ctx.close();}
 await b.close();})();
