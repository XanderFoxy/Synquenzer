// UI per Touch 428x926 und 926x428: EFFECTS, DELAY SYNC (ZEIT/NOTE ohne Sprung), ARP-Taste + LED, SEQ ON, SEQ EDIT + Regler = Schritt,
// SCHRITTE-Ansicht (Zug, Tipp ±1, Malen, zweiter Finger), ● REC mit echtem Reglerzug, Trefferzonen der MK4–6-Elemente, Fotos
const {launch,open,sleep}=require('./lib.cjs');
(async()=>{const b=await launch();const all={};
for(const [w,h] of [[428,926],[926,428]]){
const {ctx,p,errs,T,cdp}=await open(b,w,h);const R=[];const ok=(c,t)=>R.push((c?'ok ':'FEHLER ')+t);
await T.tap(w/2,h/3);await sleep(200);
const i=await p.evaluate(async()=>{try{if(AU.ctx&&AU.ctx.state!=='running')await AU.ctx.resume();}catch(e){}const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');openEditor();return i;});
for(let k=0;k<40;k++){await sleep(250);if(await p.evaluate(()=>{const x=window.MKUI&&MKUI.panelInfo&&MKUI.panelInfo();return !!x&&!!x.elements;}))break;}
await sleep(800);
const info=()=>p.evaluate(()=>MKUI.panelInfo());
const elOf=async id=>{const I=await info();return I.elements.find(x=>x.id===id);};
const vis=async id=>{const I=await info(),e=I.elements.find(x=>x.id===id),r=I.rahmen;if(!e||!e.px)return null;const cx=e.px.x+e.px.w/2,cy=e.px.y+e.px.h/2;return cx>r.x+2&&cx<r.x+r.w-2&&cy>r.y+2&&cy<r.y+r.h-2?{x:cx,y:cy,e}:null;};
const swipeHalf=async()=>{const I=await info(),r=I.rahmen;await T.down(r.x+r.w*.8,r.y+r.h*.5);for(let k=1;k<=8;k++){await T.move(r.x+r.w*.8-k*30,r.y+r.h*.5);await sleep(16);}await T.up();await sleep(500);};
const tapId=async id=>{let c=await vis(id);if(!c){await swipeHalf();c=await vis(id);}if(!c){const I=await info();if(I.haelfte){await swipeHalf();c=await vis(id);}}if(!c)throw new Error('nicht sichtbar: '+id);await T.tap(c.x,c.y);await sleep(180);return c;};
const g=path=>p.evaluate(([i,path])=>SQMK.mkPathGet(SYNQUENZER.mkGet(i),path),[i,path]);
const lcd=async()=>(await info()).lcd;
const zoneTxt=async ids=>{const I=await info();return ids.map(id=>{const e=I.elements.find(x=>x.id===id);return id+':'+(e&&e.zone?Math.round(e.zone.w)+'x'+Math.round(e.zone.h):e&&e.px?'(keine Zone, Bild '+Math.round(e.px.w)+'x'+Math.round(e.px.h)+')':'–');}).join(' ');};
try{
// Ansicht: ganz/halb
let I=await info();R.push('info Ansicht '+I.ansicht+(I.haelfte?' '+I.haelfte:''));
// ARP
await tapId('arp.on');ok(await g('arp.on')===1,'ARP ON/OFF per Tipp → arp.on '+await g('arp.on'));
const led=await p.evaluate(()=>{const L=[];return new Promise(r=>{let n=0;const t=setInterval(()=>{const e=document.querySelector('[data-id="arp.led"],.mkled[data-k="arp.led"]');try{L.push(PL.ui.led['arp.led'].className);}catch(x){L.push('?');}if(++n>=24){clearInterval(t);r(L);}},50);});});
ok(new Set(led).size>1,'Tempo-LED wechselt im Takt: '+[...new Set(led)].join(' / '));
await tapId('arp.on');
// EFFECTS: MOD/DELAY-Wahl + Regler 11/12
R.push('info Zonen MK4: '+await zoneTxt(['fx.sel','k11','k12']));
R.push('info Zonen MK5: '+await zoneTxt(['arp.on','arp.latch','arp.range','arp.type','arp.tempo','arp.gate']));
R.push('info Zonen MK6: '+await zoneTxt(['seq.on','seq.rec','sq.sel','k1','k8','k16','s1','s8']));
// SEQ ON + SEQ EDIT SELECT → Regler n = Schritt n
await tapId('seq.on');ok(await g('t.0.seq.on')===1,'SEQ ON/OFF → seq.on '+await g('t.0.seq.on'));
await tapId('sq.sel');let L=await lcd();const st=await p.evaluate(()=>MKUI.panelInfo().seqSel);ok(st===1,'SEQ EDIT SELECT → SEQ '+st+' ("'+L.join(' / ')+'")');
const k5=await vis('k5');if(k5){const v0=await g('t.0.seq.q.0.v.4');await T.dragY(k5.x,k5.y,k5.y-60,10);const v1=await g('t.0.seq.q.0.v.4');ok(v1!==v0,'Regler 5 im SEQ-EDIT: Schritt 5 '+v0+' → '+v1);await p.evaluate(()=>undo());await sleep(150);ok(await g('t.0.seq.q.0.v.4')===v0,'↶ Schritt 5 wieder '+v0);}else R.push('info k5 in dieser Hälfte nicht sichtbar');
// SCHRITTE-Ansicht
await p.evaluate(()=>MKUI.viewOpen('schritte'));await sleep(500);
let SI=await p.evaluate(()=>MKUI.stepsInfo());
if(!SI){ok(false,'SCHRITTE-Ansicht öffnet nicht');}else{
R.push('info SCHRITTE: Körper '+Math.round(SI.w)+'x'+Math.round(SI.h)+', Säule '+Math.round(SI.cols[0].w)+'x'+Math.round(SI.cols[0].h)+', Kopf-Tasten '+SI.keys.map(k=>k.k+' '+Math.round(k.w)+'x'+Math.round(k.h)).join(', '));
ok(SI.keys.every(k=>k.w>=44&&k.h>=44),'Kopf-Tasten ≥ 44×44');
const c3=SI.cols[2];const v0=await g('t.0.seq.q.0.v.2');
await T.dragY(c3.x+c3.w/2,c3.y+c3.h*.5,c3.y+c3.h*.15,8);const v1=await g('t.0.seq.q.0.v.2');ok(v1>v0,'Säule 3 ziehen: '+v0+' → '+v1);
await p.evaluate(()=>undo());await sleep(150);ok(await g('t.0.seq.q.0.v.2')===v0,'↶ Säule 3 wieder '+v0);
// Tipp über dem Balken: +1
SI=await p.evaluate(()=>MKUI.stepsInfo());const c6=SI.cols[5];const a0=await g('t.0.seq.q.0.v.5');await T.tap(c6.x+c6.w/2,c6.y+c6.h*.1);const a1=await g('t.0.seq.q.0.v.5');ok(a1===a0+1,'Tipp über dem Balken (Säule 6): '+a0+' → '+a1);
await T.tap(c6.x+c6.w/2,c6.y+c6.h*.9);const a2=await g('t.0.seq.q.0.v.5');ok(a2===a1-1,'Tipp unter dem Balken: '+a1+' → '+a2);
// Malen waagrecht über Säulen 9..12 (in P zweite Reihe)
SI=await p.evaluate(()=>MKUI.stepsInfo());const c9=SI.cols[8],c12=SI.cols[11];const pre=await p.evaluate(i=>SYNQUENZER.mkGet(i).t[0].seq.q[0].v.slice(),i);
await T.down(c9.x+c9.w/2,c9.y+c9.h*.2);for(let k=1;k<=12;k++){await T.move(c9.x+c9.w/2+(c12.x-c9.x)*k/12,c9.y+c9.h*.2);await sleep(16);}await T.up();await sleep(200);
const post=await p.evaluate(i=>SYNQUENZER.mkGet(i).t[0].seq.q[0].v.slice(),i);const ch=post.map((x,k)=>x!==pre[k]?k+1:0).filter(x=>x);ok(ch.length>=3,'waagrecht malen ändert Schritte '+ch.join(','));
const u=await p.evaluate(()=>{undo();return 1;});await sleep(150);const post2=await p.evaluate(i=>SYNQUENZER.mkGet(i).t[0].seq.q[0].v.slice(),i);ok(JSON.stringify(post2)===JSON.stringify(pre),'ein ↶ nimmt das Malen zurück');
// Zweiter Finger ignoriert
const c2=SI.cols[1];const b0=await g('t.0.seq.q.0.v.1');
await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:c3.x+c3.w/2,y:c3.y+c3.h*.5,id:1}]});await sleep(30);
await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:c3.x+c3.w/2,y:c3.y+c3.h*.5,id:1},{x:c2.x+c2.w/2,y:c2.y+c2.h*.5,id:2}]});await sleep(30);
for(let k=1;k<=6;k++){await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:c3.x+c3.w/2,y:c3.y+c3.h*.5,id:1},{x:c2.x+c2.w/2,y:c2.y+c2.h*(.5-k*.06),id:2}]});await sleep(16);}
await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await sleep(200);ok(await g('t.0.seq.q.0.v.1')===b0,'zweiter Finger ändert Säule 2 nicht ('+b0+' → '+await g('t.0.seq.q.0.v.1')+')');
await p.screenshot({path:'ui-schritte-'+w+'x'+h+'.png'});
// ● AUFN. in der Ansicht: springt zu GERÄT
const rk=SI.keys.find(k=>k.k==='rec');await T.tap(rk.x+rk.w/2,rk.y+rk.h/2);await sleep(400);
const view=await p.evaluate(()=>MKUI.panelInfo().view);const rec=await p.evaluate(()=>MKUI.panelInfo().rec);ok(!view||view==='geraet'||view==='',' ● AUFN. springt zurück zu GERÄT (view '+view+', rec '+JSON.stringify(rec)+')');
await p.evaluate(()=>MKUI.recCancel(''));await sleep(200);
}
// ● REC mit echtem Reglerzug (Cutoff) bei gehaltener Note
await p.evaluate(()=>{if(MKUI.panelInfo().view)MKUI.viewOpen('');});await sleep(300);
await p.evaluate(i=>{SYNQUENZER.mkSet(i,'t.0.seq.last',8);SYNQUENZER.mkSet(i,'t.0.seq.res',3);SYNQUENZER.mkSet(i,'t.0.seq.type',1);SYNQUENZER.mkSet(i,'t.0.seq.run',0);for(let k=0;k<16;k++)SYNQUENZER.mkSet(i,'t.0.seq.q.0.v.'+k,0);SYNQUENZER.mkSet(i,'t.0.seq.q.0.k',0);},i);
const before=await p.evaluate(i=>JSON.stringify(SYNQUENZER.mkGet(i)),i);
await p.evaluate(()=>SYNQUENZER.keyOn(60,.8,'k60'));await sleep(250);
await tapId('seq.rec');L=await lcd();R.push('info nach REC: '+L.join(' / '));
const fc=await vis('f.cut')||(await swipeHalf(),await vis('f.cut'));
if(fc){await T.down(fc.x,fc.y);for(let k=1;k<=60;k++){await T.move(fc.x,fc.y+k*1.5);await sleep(20);}await T.up();await sleep(600);}
await p.evaluate(()=>SYNQUENZER.keyOff(60,'k60'));await sleep(300);
const m=await p.evaluate(i=>SYNQUENZER.mkGet(i),i);ok(m.t[0].seq.q[0].k===11&&m.t[0].seq.q[0].v.some(x=>x!==0),'REC + CUTOFF-Zug: SEQ1 Ziel '+m.t[0].seq.q[0].k+', Werte '+m.t[0].seq.q[0].v.join(',')+', Cutoff '+m.t[0].f.cut+', TYP '+m.t[0].seq.type+' LAUF '+m.t[0].seq.run);
await p.evaluate(()=>undo());await sleep(200);const after=await p.evaluate(i=>JSON.stringify(SYNQUENZER.mkGet(i)),i);ok(after===before,'ein ↶ stellt den Stand vor der Aufnahme her');
// DELAY: TEMPO SYNC an/aus ohne Sprung der Elemente (Seite 23 im EDIT)
const pos0=JSON.stringify((await info()).elements.filter(e=>e.px).map(e=>[e.id,Math.round(e.px.x),Math.round(e.px.y)]));
await p.evaluate(i=>SYNQUENZER.mkSet(i,'dly.sync',1),i);await sleep(300);const pos1=JSON.stringify((await info()).elements.filter(e=>e.px).map(e=>[e.id,Math.round(e.px.x),Math.round(e.px.y)]));
ok(pos0===pos1,'DELAY TEMPO SYNC an: kein Element verschoben');
await p.screenshot({path:'ui-'+w+'x'+h+'.png'});
}catch(e){R.push('ABBRUCH '+e.message);}
ok(errs.length===0,'Konsolenfehler: '+(errs.length?errs.join(' | '):'keine'));
all[w+'x'+h]=R;console.log(w+'x'+h);for(const r of R)console.log('  '+r);await ctx.close();}
await b.close();})().catch(e=>{console.error(e);process.exit(1);});
