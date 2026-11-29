const {open,sleep,chromium}=require('./blib.cjs');
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
 for(const [w,h] of [[926,428],[428,926]]){const {ctx,p,errs}=await open(b,'www',w,h);
 await p.evaluate(()=>SYNQUENZER.newProject({init:true}));await sleep(1000);await p.mouse.click(w/2,h/2);await sleep(300);
 await p.evaluate(()=>{UI.forceNative=true;});
 const ti=await p.evaluate(()=>{const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');openEditor();try{syncEngine(i,true);}catch(e){}return i;});
 await sleep(1500);
 const r=await p.evaluate(async i=>{if(!AU.ctx)ensureAudio();await new Promise(r=>setTimeout(r,400));const E=AU.synth[i];const eco=trackEco(i);
   const txt=[...document.querySelectorAll('#synthSheet *, #edHead *, .sh-head *')].filter(e=>e.children.length===0&&/ECO/.test(e.textContent||'')).map(e=>{const q=e.getBoundingClientRect();return e.textContent.trim().slice(0,40)+' '+Math.round(q.width)+'x'+Math.round(q.height)+(getComputedStyle(e).display==='none'||q.width===0?' (unsichtbar)':'');});
   const strip=ED.lcd?ED.lcd.textContent:'';return{eco,E:E?Object.getPrototypeOf(E).constructor.name:null,txt,strip:strip.slice(0,120)};},ti);
 console.log(w+'x'+h,JSON.stringify(r));await ctx.close();}
 await b.close();})().catch(e=>{console.error('ABBRUCH',e);process.exit(1);});
