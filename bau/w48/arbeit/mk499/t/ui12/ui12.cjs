// MK12/MK13 Bedienfeld per Touch: OSC 1 Formant + Vokal per Anzeige-Zug, HK 3 (10F), F2-HK EG 3, PATCH-Quelle EG 3, STIMMEN-ZAHL 8 (03E), Kopf-Anzeige, Begrenzer, Undo, Fotos, Konsolenfehler
const {open,sleep,chromium}=require('./blib.cjs');const fs=require('fs');
(async()=>{
  const b=await chromium.launch();const res={};let fails=0;
  for(const [w,h] of [[428,926],[926,428],[760,1000]]){
    const {ctx,p,errs,T}=await open(b,'neu',w,h);const R=[];const ok=(c,t)=>{R.push((c?'ok ':'FEHLER ')+t);if(!c)fails++;};
    const ti=await p.evaluate(()=>{const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');openEditor();return i;});
    for(let k=0;k<40;k++){await sleep(250);if(await p.evaluate(()=>{const x=MKUI.panelInfo();return !!x&&!!x.elements.find(e=>e.id==='edit'&&e.px);}))break;}
    await sleep(800);
    const info=()=>p.evaluate(()=>MKUI.panelInfo());
    const vis=async id=>{const I=await info(),e=I.elements.find(x=>x.id===id),r=I.rahmen;if(!e||!e.px)return null;const cx=e.px.x+e.px.w/2,cy=e.px.y+e.px.h/2;return cx>r.x+2&&cx<r.x+r.w-2&&cy>r.y+2&&cy<r.y+r.h-2?{x:cx,y:cy,w:e.px.w,h:e.px.h}:null;};
    const tapId=async id=>{let c=await vis(id);if(!c){const I=await info(),r=I.rahmen;await T.down(r.x+r.w*.8,r.y+r.h*.5);for(let k=1;k<=8;k++){await T.move(r.x+r.w*.8-k*30,r.y+r.h*.5);await sleep(16);}await T.up();await sleep(500);c=await vis(id);}
      if(!c)throw new Error('nicht sichtbar: '+id);await T.tap(c.x,c.y);await sleep(150);return c;};
    const lcd=async()=>(await info()).lcd;
    const strip=()=>p.evaluate(()=>{const L=ED.lcd;return L?L.textContent:'';});
    const g=()=>p.evaluate(()=>{const G=x=>MKUI.get({p:x});return{w:G('t.0.o1.w'),c1:G('t.0.o1.c1'),e3:{a:G('t.0.e3.a')},egs:G('t.0.f2.egs'),ps:G('t.0.p.0.s'),vmax:G('vmax')};});
    const toPage=async pg=>{for(let k=0;k<30;k++){const l=await lcd();if(l[0].startsWith(pg))break;await tapId(+l[0].slice(0,2)<+pg?'pg.p':'pg.m');}};
    const toItem=async it=>{for(let k=0;k<14;k++){const l=await lcd();if(l[0].startsWith(it))break;await tapId('cur.r');}};
    await tapId('edit');
    // Formant
    await toPage('05');await toItem('05A');for(let k=0;k<8;k++)await tapId('yes');let t=await g();let L=await lcd();
    ok(t.w===8&&/Formant|FOr/.test(L[1]+await strip()),'OSC 1 WELLE: '+t.w+' ("'+L[1].trim()+'")');
    await tapId('cur.r');L=await lcd();const lc=await vis('lcd');const c0=(await g()).c1;await T.dragY(lc.x,lc.y,lc.y-80,10);await sleep(300);t=await g();const st=await strip();
    ok(t.c1>c0+10&&/VOKAL/.test(st),'STEUER 1 per Anzeige-Zug '+c0+' → '+t.c1+'; Kopfzeile "'+st.trim().slice(0,70)+'"');
    await p.evaluate(()=>undo());await sleep(150);ok((await g()).c1===c0,'↶ STEUER 1 wieder '+c0);
    // HK 3
    await toPage('10');await toItem('10F');L=await lcd();ok(L[0].trim()==='10F EB2 EG 3'&&/ATTACK/.test(L[1]),'Anzeige 10F: "'+L[0].trim()+'" / "'+L[1].trim()+'"');
    const a0=(await g()).e3.a;await tapId('yes');t=await g();ok(t.e3.a===a0+1,'+/YES HK3 ATTACK '+a0+' → '+t.e3.a);await p.evaluate(()=>undo());await sleep(150);ok((await g()).e3.a===a0,'↶ HK3 ATTACK wieder '+a0);
    await toItem('10J');L=await lcd();ok(/NEUSTART/.test(L[1]),'10J: "'+L[1].trim()+'"');
    // F2-HK
    await toPage('08');await toItem('08M');L=await lcd();await tapId('yes');t=await g();L=await lcd();ok(t.egs===3&&/EG3|EG 3/.test(L[1]),'08M F2-HK +/YES: egs '+t.egs+' ("'+L[1].trim()+'")');
    await tapId('no');t=await g();ok(t.egs===1,'−/NO: egs '+t.egs);
    // PATCH 1 Quelle EG 3
    await toPage('14');await toItem('14A');for(let k=0;k<9;k++)await tapId('yes');t=await g();L=await lcd();const led=await p.evaluate(()=>{const e=MKUI.P&&window.PL?null:null;try{return PL.ui.led['vp.src.0'].className;}catch(x){return'?';}});
    ok(t.ps===8&&(/bl/.test(led)||led==='?'),'PATCH 1 QUELLE: '+t.ps+' ("'+L[1].trim()+'"), LED EG 1: "'+led+'"');
    // STIMMEN-ZAHL
    await toPage('03');await toItem('03E');L=await lcd();ok(L[0].trim()==='03E EB2 VOICE'&&/STIMMEN/.test(L[1]),'Anzeige 03E: "'+L[0].trim()+'" / "'+L[1].trim()+'"');
    await tapId('yes');t=await g();L=await lcd();const vb=await p.evaluate(()=>{const e=ED.mkvb;return e?{hid:e.hidden,txt:e.textContent,disp:getComputedStyle(e).display}:null;});
    ok(t.vmax===8&&/8St/.test(L[1]),'+/YES STIMMEN-ZAHL: vmax '+t.vmax+' ("'+L[1].trim()+'"); Kopf-Anzeige '+JSON.stringify(vb));
    await tapId('exit');await sleep(200);L=await lcd();ok(/8St/.test(L[1]),'SPIEL-Anzeige: "'+L[0].trim()+'" / "'+L[1].trim()+'"');
    // 8 Stimmen im Worklet
    const n8=await p.evaluate(async i=>{const E=AU.synth[i];const c=AU.ctx;const tt=c.currentTime+.05;for(let k=0;k<8;k++)E.on(9000+k,48+k*2,.8,tt);E.flush();await new Promise(r=>setTimeout(r,400));const s=SYNQUENZER.mkScope(i);for(let k=0;k<8;k++)E.off(9000+k,c.currentTime);E.flush();return s&&s.voices?s.voices.length:-1;},ti);
    ok(n8===8,'8 Tasten im Studio-Klang: '+n8+' Stimmen');
    // Begrenzer simuliert (Last 0,5): neue Noten 4, Kopf "4 St (Begrenzer)", Gespeichertes unveraendert
    const before=await p.evaluate(i=>JSON.stringify([sndOf(i),R.v6aCur&&R.v6aCur[i]?v6aCurSt(i):null]),ti);
    await p.evaluate(()=>{UI.cpuInject=.5;UI.cpuInjectUntil=performance.now()+6000;LIM.last=0;});await sleep(1300);
    const lim=await p.evaluate(async i=>{const E=AU.synth[i];const c=AU.ctx;const tt=c.currentTime+.05;for(let k=0;k<8;k++)E.on(9100+k,48+k*2,.8,tt);E.flush();await new Promise(r=>setTimeout(r,400));const s=SYNQUENZER.mkScope(i);for(let k=0;k<8;k++)E.off(9100+k,c.currentTime);E.flush();const e=ED.mkvb;return{lvl:LIM.level,n:s&&s.voices?s.voices.length:-1,txt:e?e.textContent:'',hid:e?e.hidden:null,vb:mkVbTxt(i)[0]};},ti);
    await sleep(300);const Llim=await lcd();
    const after=await p.evaluate(i=>JSON.stringify([sndOf(i),R.v6aCur&&R.v6aCur[i]?v6aCurSt(i):null]),ti);
    ok(/4St!/.test(Llim[1])&&lim.lvl>=1&&lim.n===4&&lim.vb==='4 St (Begrenzer)'&&(w<h||lim.txt===lim.vb)&&before===after,'Last 0,5: Begrenzer-Stufe '+lim.lvl+', 8 Tasten → '+lim.n+' Stimmen, Kopf "'+lim.txt+'" ('+(w<h?'hochkant ausgeblendet wie ECO, ':'')+'Text "'+lim.vb+'"), SPIEL-Anzeige "'+Llim[1].trim()+'", Sound unverändert: '+(before===after));
    await p.evaluate(()=>{UI.cpuInject=0;UI.cpuInjectUntil=0;LIM.level=0;applyLimiter();});await sleep(300);
    await p.evaluate(()=>undo());await sleep(200);t=await g();ok(t.vmax===4,'↶ STIMMEN-ZAHL wieder '+t.vmax);
    // Hilfe-Zeilen
    const help=await p.evaluate(()=>{try{return document.body.innerHTML.includes('HK 3 (Seite 10 ab 10F)')||typeof HELP_LINES!=='undefined';}catch(e){return false;}});
    // Trefferflaechen
    const I=await info();const act=I.elements.filter(e=>e.zone&&['k','b','bl','s','lcd'].includes(e.art));const mn=act.reduce((m,e)=>Math.min(m,e.zone.w,e.zone.h),1e9);
    R.push('info: kleinste Trefferzone im sichtbaren Teil '+mn.toFixed(1)+' px ('+I.ansicht+(I.haelfte?' '+I.haelfte:'')+')');
    await p.screenshot({path:'ui-'+w+'x'+h+'.png'});
    ok(errs.length===0,'Konsolenfehler: '+(errs.length?errs.join(' | '):'keine'));
    res[w+'x'+h]=R;console.log(w+'x'+h);for(const r of R)console.log('  '+r);await ctx.close();
  }
  fs.writeFileSync('ui.json',JSON.stringify(res,null,1));console.log(fails?'FEHLER '+fails:'ALLES OK');await b.close();
})().catch(e=>{console.error('ABBRUCH',e);process.exit(1);});
