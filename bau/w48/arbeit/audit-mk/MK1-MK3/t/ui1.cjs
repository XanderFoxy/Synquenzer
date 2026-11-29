const {open,sleep,chromium}=require('./blib.cjs');
(async()=>{
  const b=await chromium.launch();const all={};
  for(const [w,h] of [[926,428],[428,926]]){
    const {ctx,p,errs,T}=await open(b,'www',w,h);const R=[];const log=s=>R.push(s);
    const ti=await p.evaluate(()=>{const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');openEditor();return i;});
    for(let k=0;k<40;k++){await sleep(250);if(await p.evaluate(()=>!!MKUI.panelInfo()))break;}await sleep(1000);
    // Raeder
    const wh=await p.evaluate(()=>[...document.querySelectorAll('#kbArea .mkwheel')].map(e=>{const q=e.getBoundingClientRect();return{x:q.left,y:q.top,w:q.width,h:q.height,vis:getComputedStyle(e).display!=='none'&&q.width>0};}));
    log('Raeder: '+JSON.stringify(wh.map(q=>[Math.round(q.x),Math.round(q.y),Math.round(q.w),Math.round(q.h),q.vis])));
    const keyR=await p.evaluate(()=>{const k=document.querySelector('#kbArea .key, #kbArea [data-n], #kbArea canvas');if(!k)return null;const q=k.getBoundingClientRect();return{x:q.left,y:q.top,w:q.width,h:q.height};});
    log('erste Taste/Tastatur links bei x='+(keyR&&Math.round(keyR.x)));
    const h0=await p.evaluate(i=>({h:SQStore.soundHash(sndOf(i)),u:UNDO.length}),ti);
    if(wh.length>=2&&wh[0].vis){const bw=wh[0],cx=bw.x+bw.w/2,cy=bw.y+bw.h/2;await T.down(cx,cy);const vals=[];for(let k=1;k<=10;k++){await T.move(cx,cy-k*(bw.h/2)/10-2);await sleep(20);}await sleep(80);vals.push(await p.evaluate(i=>SYNQUENZER.mkWheel(i,'bend'),ti));await T.up();await sleep(50);vals.push(await p.evaluate(i=>SYNQUENZER.mkWheel(i,'bend'),ti));await sleep(150);vals.push(await p.evaluate(i=>SYNQUENZER.mkWheel(i,'bend'),ti));
      log('BEND-Zug nach oben: oben '+vals[0]+', 50 ms nach Loslassen '+vals[1]+', 200 ms '+vals[2]);
      const mw=wh[1],mx=mw.x+mw.w/2,my=mw.y+mw.h-4;await T.down(mx,my);for(let k=1;k<=12;k++){await T.move(mx,my-k*(mw.h)/10);await sleep(20);}await T.up();await sleep(200);log('MOD-Zug ganz hoch, nach Loslassen: '+await p.evaluate(i=>SYNQUENZER.mkWheel(i,'mod'),ti));}
    const h1=await p.evaluate(i=>({h:SQStore.soundHash(sndOf(i)),u:UNDO.length}),ti);log('Rad: soundHash gleich '+(h0.h===h1.h)+', Undo gleich '+(h0.u===h1.u));
    // Timbre
    await p.evaluate(i=>SYNQUENZER.mkSet(i,'mode',1),ti);await sleep(200);const seq=[];for(let k=0;k<4;k++){await p.evaluate(()=>MKUI.press('tim'));await sleep(80);seq.push(await p.evaluate(()=>{const x=SYNQUENZER.mkPanel();return x.timbre+'|'+(MKUI.PL.ui&&MKUI.PL.ui.led?['tim.led.0','tim.led.1'].map(id=>MKUI.PL.ui.led[id]&&MKUI.PL.ui.led[id]._s||'-').join(','):'?');}));}
    log('TIMBRE-Tipps (Dual): '+seq.join(' -> '));
    // SHIFT? Solo?
    log('SHIFT-Taste im Bedienfeld: '+await p.evaluate(()=>MKUI.ELS.some(e=>/shift/i.test(e.id)||/SHIFT/.test(e.t||'')))+'; Solo-Weg im UI: '+await p.evaluate(()=>/solo/i.test(Object.keys(MKUI).join(','))));
    // OKT
    const okt=[];for(let k=0;k<5;k++){await p.evaluate(()=>MKUI.press('oct.u'));okt.push(await p.evaluate(i=>S.tracks[i].kbOct,ti));}for(let k=0;k<8;k++){await p.evaluate(()=>MKUI.press('oct.d'));okt.push(await p.evaluate(i=>S.tracks[i].kbOct,ti));}
    log('OKT ▲x5 ▼x8: '+okt.join(','));await p.evaluate(i=>{S.tracks[i].kbOct=4;},ti);
    // Trefferflaechen (Ansicht ganz)
    const I=await p.evaluate(()=>SYNQUENZER.mkPanel());const act=I.elements.filter(e=>e.zone&&['k','b','bl','s','lcd'].includes(e.art));const mn=act.map(e=>[e.id,Math.min(e.zone.w,e.zone.h)]).sort((a,b)=>a[1]-b[1]);
    log('Ansicht '+I.ansicht+(I.haelfte?' '+I.haelfte:'')+', z='+I.z+': '+act.length+' Bedienelemente sichtbar, kleinste Trefferzone '+mn.slice(0,4).map(q=>q[0]+' '+q[1].toFixed(1)).join(', ')+' px; < 44 px: '+mn.filter(q=>q[1]<44).length);
    const imgs=act.map(e=>[e.id,Math.min(e.px.w,e.px.h)]).sort((a,b)=>a[1]-b[1]);log('kleinstes Bild (Kappe/Taste): '+imgs.slice(0,3).map(q=>q[0]+' '+q[1].toFixed(1)).join(', ')+' px');
    // Zoom auf FILTER
    await p.evaluate(()=>MKUI.view({ansicht:'zoom',halt:4}));await sleep(700);const Z=await p.evaluate(()=>SYNQUENZER.mkPanel());const actZ=Z.elements.filter(e=>e.zone&&['k','b','bl','s','lcd'].includes(e.art));const mz=actZ.map(e=>Math.min(e.zone.w,e.zone.h)).sort((a,b)=>a-b);
    log('Zoom FILTER (z='+Z.z+'): '+actZ.length+' Elemente, kleinste Trefferzone '+(mz[0]||0).toFixed(1)+' px, < 44: '+mz.filter(v=>v<44).length);
    await p.screenshot({path:'ui1-zoom-'+w+'x'+h+'.png'});
    await p.evaluate(()=>MKUI.view({ansicht:'ganz'}));await sleep(400);
    // VA-Spur: keine Raeder
    await p.evaluate(i=>{setEngine(i,'analog');},ti);await sleep(600);const whVA=await p.evaluate(()=>[...document.querySelectorAll('#kbArea .mkwheel')].filter(e=>e.getBoundingClientRect().width>0).length);log('VA-Spur: sichtbare Raeder '+whVA);
    log('Konsolenfehler: '+(errs.length?errs.join(' | '):'keine'));
    all[w+'x'+h]=R;await ctx.close();
  }
  for(const k in all){console.log(k);for(const r of all[k])console.log('  '+r);}await b.close();
})().catch(e=>{console.error('ABBRUCH',e);process.exit(1);});
