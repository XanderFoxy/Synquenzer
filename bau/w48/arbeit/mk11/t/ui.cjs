// MK11 Bedienfeld per Touch: EDIT -> Seite 08 -> 08G F2-TYP (+/YES), 08H per Anzeige-Zug, Seite 07 DRIVE; Undo; Fotos; Konsolenfehler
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
    const mk=()=>p.evaluate(()=>{const g=x=>MKUI.get({p:'t.0.'+x});return{f2:{type:g('f2.type'),cut:g('f2.cut')},fr:g('fr'),drv:{typ:g('drv.typ'),amt:g('drv.amt')}};});
    await tapId('edit');
    for(let k=0;k<30;k++){const l=await lcd();if(l[0].startsWith('08'))break;await tapId(+l[0].slice(0,2)<8?'pg.p':'pg.m');}
    for(let k=0;k<12;k++){const l=await lcd();if(l[0].startsWith('08G'))break;await tapId('cur.r');}
    let L=await lcd();ok(L[0].trim()==='08G EB2 FILTER'&&/F2-TYP/.test(L[1])&&/aus/.test(L[1]),'Anzeige 08G: "'+L[0]+'" / "'+L[1]+'"');
    const u0=await p.evaluate(()=>UNDO&&UNDO.length!=null?UNDO.length:(typeof undoStack!=='undefined'?undoStack.length:-1)).catch(()=>-1);
    await tapId('yes');await sleep(200);L=await lcd();let t=await mk();
    ok(t.f2.type===1&&t.fr===1,'+/YES: F2-TYP '+t.f2.type+' (24LPF), ROUTING '+t.fr+' (automatisch seriell); Anzeige "'+L[1]+'"');
    await p.evaluate(()=>undo());await sleep(200);t=await mk();ok(t.f2.type===0&&t.fr===0,'ein ↶ nimmt F2-TYP und ROUTING zusammen zurück ('+t.f2.type+'/'+t.fr+')');
    await tapId('yes');await tapId('cur.r');L=await lcd();ok(L[0].trim()==='08H EB2 FILTER'&&/F2-CUTOF/.test(L[1]),'Anzeige 08H: "'+L[0]+'" / "'+L[1]+'"');
    const c0=(await mk()).f2.cut,lc=await vis('lcd');
    await T.dragY(lc.x,lc.y,lc.y-90,10);await sleep(300);t=await mk();L=await lcd();
    ok(t.f2.cut>c0+20&&Number.isInteger(t.f2.cut),'Anzeige senkrecht gezogen: F2-CUTOFF '+c0+' -> '+t.f2.cut+' ("'+L[1]+'")');
    await p.evaluate(()=>undo());await sleep(150);ok((await mk()).f2.cut===c0,'↶ nach dem Zug: F2-CUTOFF wieder '+c0);
    for(let k=0;k<6;k++){const l=await lcd();if(l[0].startsWith('08K'))break;await tapId('cur.r');}
    L=await lcd();ok(L[0].trim()==='08K EB3 FILTER','Ebene 3: "'+L[0]+'" / "'+L[1]+'"');
    await tapId('pg.m');L=await lcd();ok(L[0].startsWith('07A'),'PAGE − : "'+L[0]+'"');
    for(let k=0;k<4;k++){const l=await lcd();if(l[0].startsWith('07D'))break;await tapId('cur.r');}
    for(let k=0;k<3;k++)await tapId('yes');t=await mk();L=await lcd();ok(t.drv.typ===3&&L[0].trim()==='07D EB2 MIXER'&&/Falter/.test(L[1]),'DRIVE-TYP Falter: "'+L[0]+'" / "'+L[1]+'"');
    await tapId('cur.r');const a0=(await mk()).drv.amt;await T.dragY(lc.x,lc.y,lc.y-60,8);await sleep(300);t=await mk();L=await lcd();ok(t.drv.amt>a0,'DRIVE per Zug '+a0+' -> '+t.drv.amt+' ("'+L[1]+'")');
    await tapId('cur.r');await tapId('yes');await tapId('yes');t=await mk();L=await lcd();ok(t.fr===3,'ROUTING individuell: "'+L[1]+'"');
    // Patch-Ziel CUTOFF 2 ueber DESTINATION-Taste
    const pd=await p.evaluate(i=>{const s=SYNQUENZER.mkGet(i);return s.t[0].p[0].d;},ti);
    // Hoeren: kurzer Offline-Render des Spurklangs
    const rr=await p.evaluate(async i=>{const s=deep(sndOf(MKUI.P.i));const g=x=>MKUI.get({p:'t.0.'+x});const T=s.p.mk.t[0];T.f2.type=g('f2.type');T.f2.cut=g('f2.cut');T.fr=g('fr');T.drv.typ=g('drv.typ');T.drv.amt=g('drv.amt');const o=await SYNQUENZER.mkRender(s,[[0,'on',48,.8],[.8,'off',48]],{sec:1.2});let pk=0,nan=0;for(const x of o.l){if(x!==x)nan++;else pk=Math.max(pk,Math.abs(x));}return{pk,nan};},ti);
    ok(rr.nan===0&&rr.pk>0.01&&rr.pk<1.2,'Render des bearbeiteten Klangs: Spitze '+rr.pk.toFixed(3)+', NaN '+rr.nan);
    // Trefferflaechen der Platte (unveraendert): kleinste aktive Zone
    const I=await info();const act=I.elements.filter(e=>e.zone&&['k','b','bl','s','lcd'].includes(e.art));const mn=act.reduce((m,e)=>Math.min(m,e.zone.w,e.zone.h),1e9);
    R.push('info: kleinste Trefferzone im sichtbaren Teil '+mn.toFixed(1)+' px ('+I.ansicht+(I.haelfte?' '+I.haelfte:'')+', z '+I.z+')');
    await p.screenshot({path:'ui-'+w+'x'+h+'.png'});
    ok(errs.length===0,'Konsolenfehler: '+(errs.length?errs.join(' | '):'keine'));
    res[w+'x'+h]=R;console.log(w+'x'+h);for(const r of R)console.log('  '+r);
    res[w+'x'+h].pi=await p.evaluate(()=>[MKUI.P.i,R.selT]);await ctx.close();
  }
  fs.writeFileSync('ui.json',JSON.stringify(res,null,1));console.log(fails?'FEHLER '+fails:'ALLES OK');await b.close();
})().catch(e=>{console.error('ABBRUCH',e);process.exit(1);});
