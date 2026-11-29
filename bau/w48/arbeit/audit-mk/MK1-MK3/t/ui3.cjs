const {open,sleep,chromium}=require('./blib.cjs');
(async()=>{const b=await chromium.launch();
 for(const [w,h] of [[926,428],[428,926]]){const {ctx,p,errs,T}=await open(b,'www',w,h);
 const ti=await p.evaluate(()=>{const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');openEditor();return i;});
 for(let k=0;k<40;k++){await sleep(250);if(await p.evaluate(()=>!!MKUI.panelInfo()))break;}await sleep(800);
 await p.evaluate(()=>MKUI.view({ansicht:'spiel'}));await sleep(800);
 const wh=await p.evaluate(()=>[...document.querySelectorAll('.mkwheel')].map(e=>{const q=e.getBoundingClientRect();const cx=q.left+q.width/2,cy=q.top+q.height/2;const top=document.elementFromPoint(cx,cy);return{x:Math.round(q.left),y:Math.round(q.top),w:Math.round(q.width),h:Math.round(q.height),inWheel:!!top&&e.contains(top)};}));
 console.log(w+'x'+h,'SPIEL Raeder',JSON.stringify(wh));
 const vis=wh.filter(q=>q.inWheel&&q.w>0);if(vis.length){const bw=vis[0],cx=bw.x+bw.w/2,cy=bw.y+bw.h/2;await T.down(cx,cy);for(let k=1;k<=12;k++){await T.move(cx,cy-k*bw.h/20);await sleep(20);}await sleep(60);const v1=await p.evaluate(i=>SYNQUENZER.mkWheel(i,'bend'),ti);await T.up();await sleep(120);const v2=await p.evaluate(i=>SYNQUENZER.mkWheel(i,'bend'),ti);console.log('  BEND oben',v1,'120 ms nach Loslassen',v2);}
 // zwei Finger: Rad + Taste
 const keys=await p.evaluate(()=>{const S_=MKUI.P.sp;return S_?Object.keys(S_.keys):null;});console.log('  SPIEL-Tasten',JSON.stringify(keys));
 await p.screenshot({path:'ui3-spiel-'+w+'x'+h+'.png'});await ctx.close();}
 await b.close();})();
