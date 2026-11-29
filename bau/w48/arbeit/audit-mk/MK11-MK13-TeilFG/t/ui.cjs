// Audit MK11-MK13 Oberflaeche: alle neuen Eintraege per Touch, LCD-Texte, Ueberlauf, Trefferflaechen, Kopf-Anzeige, M-SKIZZE, Hilfe, Fehler
const {open,sleep,chromium}=require('./blib.cjs');const fs=require('fs');
const FORMATS=(process.argv[2]||'428x926,926x428,375x667,320x568,844x390,667x375,844x1180').split(',').map(s=>s.split('x').map(Number));
(async()=>{
  const b=await chromium.launch();const out={};
  for(const [w,h] of FORMATS){
    const {ctx,p,errs,T}=await open(b,'MK11-MK13-TeilFG',w,h);const R={fmt:w+'x'+h,items:{},notes:[]};
    try{
    const ti=await p.evaluate(()=>{const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');openEditor();return i;});
    for(let k=0;k<40;k++){await sleep(250);if(await p.evaluate(()=>{const x=MKUI.panelInfo();return !!x&&!!x.elements.find(e=>e.id==='edit'&&e.px);}))break;}
    await sleep(800);
    const info=()=>p.evaluate(()=>MKUI.panelInfo());
    const vis=async id=>{const I=await info(),e=I.elements.find(x=>x.id===id),r=I.rahmen;if(!e||!e.px)return null;const cx=e.px.x+e.px.w/2,cy=e.px.y+e.px.h/2;return cx>r.x+2&&cx<r.x+r.w-2&&cy>r.y+2&&cy<r.y+r.h-2?{x:cx,y:cy,w:e.px.w,h:e.px.h,z:e.zone}:null;};
    const tapId=async id=>{let c=await vis(id);if(!c){const I=await info(),r=I.rahmen;await T.down(r.x+r.w*.8,r.y+r.h*.5);for(let k=1;k<=8;k++){await T.move(r.x+r.w*.8-k*30,r.y+r.h*.5);await sleep(16);}await T.up();await sleep(500);c=await vis(id);}
      if(!c){const I=await info(),r=I.rahmen;await T.down(r.x+r.w*.2,r.y+r.h*.5);for(let k=1;k<=8;k++){await T.move(r.x+r.w*.2+k*30,r.y+r.h*.5);await sleep(16);}await T.up();await sleep(500);c=await vis(id);}
      if(!c)throw new Error('nicht sichtbar: '+id);await T.tap(c.x,c.y);await sleep(130);return c;};
    const lcd=async()=>(await info()).lcd;
    const strip=()=>p.evaluate(()=>{const L=ED.lcd;return L?{t:L.textContent,ov:L.scrollWidth>L.clientWidth+1,sw:L.scrollWidth,cw:L.clientWidth}:null;});
    const toPage=async pg=>{for(let k=0;k<30;k++){const l=await lcd();if(l[0].startsWith(pg))return true;await tapId(+l[0].slice(0,2)<+pg?'pg.p':'pg.m');}return false;};
    const toItem=async it=>{for(let k=0;k<16;k++){const l=await lcd();if(l[0].startsWith(it))return true;await tapId('cur.r');}return false;};
    await tapId('edit');
    const L={'07':['07D','07E','07F','07G'],'08':['08G','08H','08I','08J','08K','08L','08M'],'10':['10F','10G','10H','10I','10J'],'03':['03E']};
    for(const pg of Object.keys(L)){await toPage(pg);for(const it of L[pg]){const okI=await toItem(it);const l=await lcd(),s=await strip();R.items[it]={ok:okI,l1:l[0],l2:l[1],strip:s&&s.t.slice(0,90),ov:s&&s.ov};}}
    // Formant waehlen und STEUER 1 ziehen
    await toPage('05');await toItem('05A');for(let k=0;k<8;k++)await tapId('yes');
    const w8=await p.evaluate(()=>MKUI.get({p:'t.0.o1.w'}));await tapId('cur.r');const lc=await vis('lcd');await T.dragY(lc.x,lc.y,lc.y-80,10);await sleep(300);
    const sF=await strip(),lF=await lcd();R.items['05A/05B Formant']={w:w8,l1:lF[0],l2:lF[1],strip:sF&&sF.t.slice(0,90),ov:sF&&sF.ov};
    // STIMMEN-ZAHL 8 -> Kopf-Anzeige
    await toPage('03');await toItem('03E');await tapId('yes');await sleep(200);
    const vb=await p.evaluate(()=>{const e=ED.mkvb;if(!e)return null;const r=e.getBoundingClientRect();return{hid:e.hidden,txt:e.textContent,disp:getComputedStyle(e).display,w:r.width,ov:e.scrollWidth>e.clientWidth+1};});
    await tapId('exit');await sleep(250);const lS=await lcd();R.kopf={vmax:await p.evaluate(()=>MKUI.get({p:'vmax'})),mkvb:vb,spiel:lS};
    // Trefferflaechen im sichtbaren Teil
    const I=await info();const act=I.elements.filter(e=>e.zone&&['k','b','bl','s','lcd'].includes(e.art));
    const small=act.filter(e=>e.zone.w<43.5||e.zone.h<43.5).map(e=>e.id+' '+e.zone.w.toFixed(0)+'x'+e.zone.h.toFixed(0));
    R.treffer={n:act.length,min:act.reduce((m,e)=>Math.min(m,e.zone.w,e.zone.h),1e9).toFixed(1),klein:small.slice(0,8),ansicht:I.ansicht,haelfte:I.haelfte};
    // M-SKIZZE: mkPanel().zones
    R.mkPanel=await p.evaluate(()=>{try{const x=SYNQUENZER.mkPanel();return{fmt:x&&x.fmt,zones:x&&x.zones?x.zones.map(z=>z.id).slice(0,30):null,keys:x?Object.keys(x):null};}catch(e){return 'Fehler '+e.message;}});
    // Ueberlauf im Blattkopf (Engine-Knoepfe, Name)
    R.kopfUeberlauf=await p.evaluate(()=>{const o=[];document.querySelectorAll('#sheet .sh-head *, .sh-head *').forEach(e=>{const cs=getComputedStyle(e);if(cs.display==='none'||!e.offsetParent)return;if(e.children.length===0&&e.scrollWidth>e.clientWidth+1&&cs.overflow!=='visible')o.push((e.className||e.tagName)+':'+e.textContent.slice(0,20));});return o.slice(0,10);});
    await p.screenshot({path:'ui-'+w+'x'+h+'.png'});
    await p.evaluate(()=>undo());
    }catch(e){R.abbruch=String(e.message||e);try{await p.screenshot({path:'ui-err-'+w+'x'+h+'.png'});}catch(_){}}
    R.fehler=errs.slice(0,10);
    out[w+'x'+h]=R;console.log(JSON.stringify(R));await ctx.close();
  }
  fs.writeFileSync('ui.json',JSON.stringify(out,null,1));await b.close();
})().catch(e=>{console.error('ABBRUCH',e);process.exit(1);});
