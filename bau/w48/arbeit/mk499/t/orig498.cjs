// 4.98.0 Ansicht ORIGINAL: Touch-Test je Format – Zonen (M-SKIZZE), Trefferflaechen, Beschriftung, Bedienung, gleiche p.mk-Felder wie die Platte, Undo, Umschalten, Fotos
const {open,sleep,chromium}=require('./lib.cjs');const fs=require('fs');
const FOTO='/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/mk499/fotos/orig498-';
const ZT={HL:[0,0,10,136],HR:[710,0,10,136],Z1:[14,0,44,44],Z2:[62,0,44,44],Z3:[14,46,92,44],Z4:[112,0,52,44],Z5:[176,0,44,44],Z6:[270,0,16,44],Z7:[294,0,92,44],Z8:[294,46,92,44],
Z9:[112,46,176,44],Z10:[14,92,352,44],Z11:[392,0,64,136],Z12:[462,0,240,44],Z13:[462,46,244,90]};
const iou=(a,b)=>{const x0=Math.max(a[0],b[0]),y0=Math.max(a[1],b[1]),x1=Math.min(a[0]+a[2],b[0]+b[2]),y1=Math.min(a[1]+a[3],b[1]+b[3]);const i=Math.max(0,x1-x0)*Math.max(0,y1-y0);return i/(a[2]*a[3]+b[2]*b[3]-i);};
const FMT=(process.argv[2]||'428x926,428x746,926x428,667x375,760x1000').split(',').map(x=>x.split('x').map(Number));
(async()=>{
const b=await chromium.launch();let fails=0;const res={};
for(const [w,h] of FMT){
const full=(w===428&&h===926)||(w===926&&h===428);
const {ctx,p,errs,T}=await open(b,'neu',w,h,{dsf:2});const R=[];const ok=(c,t)=>{R.push((c?'ok ':'FEHLER ')+t);if(!c)fails++;};
await p.evaluate(()=>SYNQUENZER.newProject({init:true}));await sleep(1200);
const ti=await p.evaluate(()=>{const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');openEditor();return i;});
for(let k=0;k<40;k++){await sleep(250);if(await p.evaluate(()=>typeof MKUI!=='undefined'&&!!MKUI.panelInfo()))break;}
await sleep(600);
const box=sel=>p.evaluate(s=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2,w:r.width,h:r.height};},sel);
const tapSel=async sel=>{const r=await box(sel);if(!r)throw new Error('fehlt '+sel);await T.tap(r.x,r.y);await sleep(250);return r;};
const I=()=>p.evaluate(()=>MKUI.panelInfo());
const E=async()=>{const x=await I();const m={};for(const e of x.orig.els)m[e.id]=e;return m;};
const tap=async id=>{const m=await E();const e=m[id];if(!e)throw new Error('kein Element '+id);await T.tap(e.x+e.w/2,e.y+e.h/2);await sleep(260);return e;};
const drag=async(id,dy,steps)=>{const m=await E();const e=m[id];if(!e)throw new Error('kein Element '+id);const x=e.x+e.w/2,y=e.y+e.h/2;await T.down(x,y);steps=steps||12;for(let k=1;k<=steps;k++){await T.move(x,y+dy*k/steps);await sleep(18);}await T.up();await sleep(300);};
const pv=path=>p.evaluate(([i,q])=>SQMK.mkPathGet(sndOf(i).p.mk,q),[ti,path]);
const nU=()=>p.evaluate(()=>UNDO.length);
const undo=async()=>{await p.evaluate(()=>undo());await sleep(450);};
const hash=()=>p.evaluate(i=>JSON.stringify(sndOf(i)),ti);
const popPick=async sel=>{for(let k=0;k<10;k++){const r=await box(sel);if(r){await T.tap(r.x,r.y);await sleep(350);return r;}await sleep(100);}throw new Error('Pop fehlt '+sel);};
// Reiter ORIGINAL per Touch
await tapSel('#synthSheet .sh-tabs .tab[data-tab="orig"]');await sleep(900);
let X=await I();ok(X&&X.orig&&X.orig.mode,'Reiter ORIGINAL offen: '+(X&&X.fmt)+' · Skala '+(X&&X.orig&&X.orig.s.toFixed(3)));
const tabs=await p.evaluate(()=>[...document.querySelectorAll('#synthSheet .sh-tabs .tab')].map(b=>({t:b.textContent,w:b.getBoundingClientRect().width,h:b.getBoundingClientRect().height,o:b.scrollWidth>b.clientWidth+.5||b.getBoundingClientRect().right>window.innerWidth+.5})));
ok(tabs.length===4&&tabs.every(t=>!t.o)&&tabs.every(t=>t.h>=44),'Reiter '+tabs.map(t=>t.t+' '+Math.round(t.w)+'×'+Math.round(t.h)+(t.o?' ÜBERLAUF':'')).join(' · '));
const hdr=await p.evaluate(()=>{const o=[];for(const e of document.querySelectorAll('#synthSheet .mkqh > *, #synthSheet .sh-r1 > *, #synthSheet .sh-r2 > *')){const r=e.getBoundingClientRect();if(r.width>0&&e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).overflow!=='hidden')o.push(e.className+' '+e.scrollWidth+'>'+e.clientWidth);}return o;});
ok(hdr.length===0,'Kopfzeile ohne Überlauf'+(hdr.length?': '+hdr.join(' | '):''));
const mode=X.orig.mode;
const halves=mode==='PH'||mode==='LH'?['A','B']:[null];
for(const hv of halves){
if(hv){if(X.orig.half!==hv){await tap('h'+hv);await sleep(500);}X=await I();ok(X.orig.half===hv,'Halb-Ansicht '+hv+' per Tipp auf '+(hv==='A'?'LINKS':'RECHTS'));}
X=await I();
// Trefferflaechen und Ueberlappung
const act=X.orig.els.filter(e=>/^(vol|k\d|bank|w[12]|arp|okd|oku|side|write|shift|tim|n\d|m[12A]|h[AB])$/.test(e.id));
const small=act.filter(e=>e.w<43.5||e.h<43.5);
let ov=[];for(let i=0;i<act.length;i++)for(let j=i+1;j<act.length;j++){const a=act[i],c=act[j];const ix=Math.min(a.x+a.w,c.x+c.w)-Math.max(a.x,c.x),iy=Math.min(a.y+a.h,c.y+c.h)-Math.max(a.y,c.y);if(ix>.6&&iy>.6)ov.push(a.id+'/'+c.id);}
ok(small.length===0&&ov.length===0,(hv?hv+': ':'')+act.length+' Bedienelemente ≥ 44×44, kleinste '+Math.min(...act.map(e=>Math.min(e.w,e.h))).toFixed(1)+' px'+(small.length?' ZU KLEIN '+small.map(e=>e.id+' '+e.w.toFixed(0)+'×'+e.h.toFixed(0)).join(','):'')+(ov.length?' ÜBERLAPPUNG '+ov.join(','):''));
const lab=X.orig.labels.filter(l=>l.sw>l.cw+.5);ok(lab.length===0,(hv?hv+': ':'')+X.orig.labels.length+' Beschriftungen ohne Abschneiden'+(lab.length?': '+lab.map(l=>l.t+' '+l.sw+'>'+l.cw).join(','):''));
const scr=await p.evaluate(()=>({sx:document.scrollingElement.scrollWidth>window.innerWidth+1,sy:document.scrollingElement.scrollHeight>window.innerHeight+1}));ok(!scr.sx&&!scr.sy,'keine Seite scrollt');
// Zonen: Reihenfolge, L1 IoU
const Z={};for(const z of X.zones)Z[z.id]=z;
const cx=z=>Z[z]?Z[z].x+Z[z].w/2:NaN,cy=z=>Z[z]?Z[z].y+Z[z].h/2:NaN;
if(mode==='L1'){const s=X.orig.s;const bad=[];for(const k in ZT){const z=Z[k];if(!z){bad.push(k+' fehlt');continue;}const v=iou([z.x/s,z.y/s,z.w/s,z.h/s],ZT[k]);if(v<.7)bad.push(k+' '+v.toFixed(2));}
ok(!bad.length,'M-SKIZZE L1: alle 15 Zonen IoU ≥ 0,7'+(bad.length?' – '+bad.join(','):' (je 1,00)'));}
const ord=[];const lt=(a,b_)=>{if(Z[a]&&Z[b_]&&!(cx(a)<cx(b_)))ord.push(a+'<'+b_);},ab=(a,b_)=>{if(Z[a]&&Z[b_]&&!(cy(a)<cy(b_)))ord.push(a+' über '+b_);};
for(const[a,c]of[['Z1','Z2'],['Z2','Z4'],['Z4','Z5'],['Z5','Z6'],['Z6','Z7'],['Z11','Z12'],['HL','Z1'],['Z12','HR']])lt(a,c);
if(mode==='LH'){for(const[a,c]of[['Z1','Z3'],['Z4','Z9'],['Z12','Z13']])ab(a,c);for(const[a,c]of[['Z7','Z8'],['Z3','Z10'],['Z10','Z9']])lt(a,c);}
else{for(const[a,c]of[['Z1','Z3'],['Z7','Z8'],['Z4','Z9'],['Z12','Z13']])ab(a,c);if(Z.Z10&&Z.Z3&&!(Z.Z10.y>=Z.Z3.y+Z.Z3.h-1))ord.push('Z10 nicht unten');}
if(Z.Z12&&Z.Z13&&Z.Z13.y-(Z.Z12.y+Z.Z12.h)>4.5)ord.push('Z13 nicht direkt unter Z12');
if(Z.RAD&&Z.Z1&&mode==='L1'&&h<w&&!(Z.RAD.y>Z.Z10.y))ord.push('Räder nicht unter dem Körper');
ok(!ord.length,(hv?hv+': ':'')+'Reihenfolge wie die Skizze ('+X.zones.map(z=>z.id).join(' ')+')'+(ord.length?' – '+ord.join(', '):''));
if(mode!=='PH'&&mode!=='LH'||hv==='B'){const m=await E();const mr=[];for(const k of[1,2]){if(m['m'+k]&&m['w'+k]&&Math.abs((m['m'+k].y+m['m'+k].h/2)-(m['w'+k].y+m['w'+k].h/2))>4.5)mr.push('m'+k);}ok(!mr.length,'Matrix-Zeilen auf Höhe ihres Drehschalters'+(mr.length?' – '+mr:''));}
if(h<w){const kb=await p.evaluate(()=>{const a=EL.kbArea.getBoundingClientRect(),wh=document.getElementById('mkWh'),r=wh&&!wh.hidden?wh.getBoundingClientRect():null,bd=document.querySelector('.mko').getBoundingClientRect();
const keys=[...EL.kbArea.querySelectorAll('.wk,.white,[data-note]')].map(e=>e.getBoundingClientRect()).filter(q=>q.width>0);return{a:[a.left,a.top,a.width,a.height],wh:r?[r.left,r.top,r.width,r.height]:null,bodyBottom:bd.bottom,vis:getComputedStyle(EL.kbArea).visibility,keys:keys.length};});
ok(kb.vis!=='hidden'&&kb.a[1]>=kb.bodyBottom-1&&kb.a[3]>=100&&kb.wh&&kb.wh[2]>=88,'quer: Tastatur und Räder frei unter dem Körper (Tastatur ab y '+Math.round(kb.a[1])+', '+Math.round(kb.a[3])+' px hoch, Räder '+(kb.wh?Math.round(kb.wh[2])+'×'+Math.round(kb.wh[3]):'fehlen')+')');}
await p.screenshot({path:FOTO+'orig-'+w+'x'+h+(hv?'-'+hv:'')+'-spiel.png'});
}
// ab hier Bedienung (in der Halb-Ansicht auf RECHTS bzw. LINKS wechseln, wo das Element liegt)
const need=async id=>{let m=await E();if(m[id])return;const X2=await I();if(X2.orig.half==='A'&&m.hB){await tap('hB');}else if(m.hA){await tap('hA');}await sleep(400);m=await E();if(!m[id])throw new Error('Element nicht erreichbar '+id);};
// SPIEL: CUTOFF
await need('k1');let u0=await nU(),c0=await pv('t.0.f.cut');await drag('k1',70);let c1=await pv('t.0.f.cut');
X=await I();ok(c1<c0&&await nU()===u0+1&&X.sel.wahl===0,'SPIEL Regler 1 CUTOFF '+c0+' → '+c1+' (t.0.f.cut, 1 Undo)');
const plateCut=await p.evaluate(()=>MKUI.get(MKUI.KN.cut));ok(plateCut===c1,'Platte liest denselben Wert: '+plateCut);
await undo();ok(await pv('t.0.f.cut')===c0,'↶ CUTOFF wieder '+c0);
if(full){
// SPIEL ATTACK schiebt beide Huellkurven
const a1=await pv('t.0.e1.a'),a2=await pv('t.0.e2.a');await drag('k3',-50);const b1=await pv('t.0.e1.a'),b2=await pv('t.0.e2.a');
ok(b1-a1===b2-a2&&b2>a2,'SPIEL ATTACK: F-HK '+a1+'→'+b1+', A-HK '+a2+'→'+b2+' (gleiches Δ)');await undo();
}
// EDIT-WAHL 1 per Tipp: Liste, FILTER
await need('w1');const hs0=await hash();u0=await nU();await tap('w1');await sleep(300);
const rows=await p.evaluate(()=>[...document.querySelectorAll('.pop.mkomx .orw')].map(b=>b.getBoundingClientRect().height));
ok(rows.length===12&&rows.every(x=>x>=44),'EDIT-WAHL 1 Tipp: Matrix-Liste mit SPIEL + 11 Zeilen ≥ 44 px (kleinste '+Math.min(...rows).toFixed(0)+')');
await popPick('.pop.mkomx .orw[data-p="6"]');X=await I();let m=await E();
ok(X.sel.wahl===1&&X.sel.pos===6&&m.l1.led==='on'&&m.l2.led===''&&JSON.stringify(X.orig.keys)===JSON.stringify(['ftp','cut','res','feg','fkb']),'FILTER: LED 1 an, LED 2 aus, Regler = TYP · CUTOFF · RESONANZ · HK-INT · KEYTRACK');
ok(await hash()===hs0&&await nU()===u0,'Wahl ändert den Sound nicht, kein Undo');
await need('k4');const e0=await pv('t.0.f.eg');await drag('k4',-60);const e1=await pv('t.0.f.eg');ok(e1!==e0,'FILTER Regler 4 HK-INT '+e0+' → '+e1+' (t.0.f.eg)');
X=await I();ok(/HK-INT/.test(await p.evaluate(()=>ED.lcd?ED.lcd.textContent:'')),'LCD-Zeile: "'+(await p.evaluate(()=>ED.lcd?ED.lcd.textContent:'')).slice(0,60)+'"');
await undo();ok(await pv('t.0.f.eg')===e0,'↶ HK-INT wieder '+e0);
// Drehschalter ziehen rastet je Stellung
await need('w1');{m=await E();const e=m.w1,x=e.x+e.w/2,y=e.y+e.h/2;await T.down(x,y);for(let k=1;k<=10;k++){await T.move(x,y-k*4.6);await sleep(20);}await T.up();await sleep(300);}
X=await I();ok(X.sel.wahl===1&&X.sel.pos===8,'WAHL 1 ziehen 46 px: Stellung 6 → '+X.sel.pos+' (AMP)');
await p.evaluate(()=>MKUI.orig.set({wahl:1,pos:6}));
// SHIFT Ebene 2 / 3
await need('shift');await tap('shift');X=await I();m=await E();
ok(X.shift===2&&m.shift.led==='on'&&/^(WAHL 1 · )?EB2 FILTER/.test(X.orig.mx[0]?X.orig.mx[0][0]:X.orig.mx[2][0])&&X.orig.keys[0]==='fvel','SHIFT: Ebene 2, LED an, Matrix "'+(X.orig.mx[0]||X.orig.mx[2])[0]+'", Regler 1 = ANSCHLAG');
await need('k3');const f20=await pv('t.0.f2.cut');await drag('k3',-60);const f21=await pv('t.0.f2.cut');ok(f21!==f20,'Ebene 2 Regler 3 F2-CUTOFF '+f20+' → '+f21+' (t.0.f2.cut)');await undo();
await need('shift');await tap('shift');X=await I();m=await E();ok(X.shift===3&&/bl/.test(m.shift.led)&&X.orig.keys.slice(0,3).join()==='f2K,f2V,f2H','SHIFT zweimal: Ebene 3 (F2-KEYTR. · F2-ANSCHL. · F2-HK), LED blinkt');
await need('k1');const k0=await pv('t.0.f2.kbd');await drag('k1',-50);const k1v=await pv('t.0.f2.kbd');ok(k1v!==k0,'Ebene 3 Regler 1 F2-KEYTR. '+k0+' → '+k1v);await undo();
await need('shift');await tap('shift');X=await I();ok(X.shift===0,'SHIFT dritter Tipp: aus');
if(full){
// MIXER Ebene 2: DRIVE; F-HK Ebene 2: HK 3; STIMME Ebene 2: STIMMEN-ZAHL; OSZ 1 Formant
await p.evaluate(()=>MKUI.orig.set({wahl:1,pos:5}));await need('shift');await tap('shift');X=await I();ok(X.orig.keys.join()==='drvT,drvA,fr,fbal,','MIXER Ebene 2: DRIVE-TYP · DRIVE · ROUTING · F-BALANCE');
await need('k2');const d0=await pv('t.0.drv.amt');await drag('k2',-60);ok(await pv('t.0.drv.amt')>d0,'DRIVE '+d0+' → '+await pv('t.0.drv.amt'));await undo();
await p.evaluate(()=>MKUI.orig.set({wahl:1,pos:7}));await need('shift');await tap('shift');X=await I();ok(X.orig.keys[0]==='e3a'&&/HK 3/.test((X.orig.mx[0]||X.orig.mx[2])[0]),'F-HK Ebene 2 = HK 3 ("'+(X.orig.mx[0]||X.orig.mx[2])[0]+'")');
await need('k1');const h30=await pv('t.0.e3.a');await drag('k1',-60);ok(await pv('t.0.e3.a')>h30,'HK 3 ATTACK '+h30+' → '+await pv('t.0.e3.a'));await undo();
await p.evaluate(()=>MKUI.orig.set({wahl:1,pos:1}));await need('shift');await tap('shift');X=await I();ok(X.orig.keys[3]==='oVmx','STIMME Ebene 2 Regler 4 = STIMMEN-ZAHL');
await need('k4');await drag('k4',-30);ok(await pv('vmax')===8,'STIMMEN-ZAHL → '+await pv('vmax'));await undo();ok(await pv('vmax')===4,'↶ STIMMEN-ZAHL 4');
await p.evaluate(()=>MKUI.orig.set({wahl:1,pos:3}));await need('k1');u0=await nU();await tap('k1');await sleep(300);
await popPick('.pop .plist button[data-v="8"]');ok(await pv('t.0.o1.w')===8&&await nU()===u0+1,'OSZ 1 Tipp auf WELLE: Liste → Formant (t.0.o1.w = 8, 1 Undo)');await undo();
// SHIFT + OKT ▲ = letzter Wert +1
await p.evaluate(()=>MKUI.orig.set({wahl:1,pos:6}));await need('k2');await drag('k2',30);const cA=await pv('t.0.f.cut');u0=await nU();
await need('shift');await tap('shift');await need('oku');await tap('oku');ok(await pv('t.0.f.cut')===cA+1&&await nU()===u0+1&&(await I()).shift===0,'SHIFT + OKT ▲: CUTOFF '+cA+' → '+(await pv('t.0.f.cut'))+', 1 Undo, SHIFT aus');
// OKT ▲ ohne SHIFT
const o0=await p.evaluate(i=>S.tracks[i].kbOct||4,ti);await tap('oku');const o1=await p.evaluate(i=>S.tracks[i].kbOct||4,ti);m=await E();
ok(o1===Math.min(7,o0+1),'OKT ▲: tr.kbOct '+o0+' → '+o1+(m.oku?' (LED '+m.oku.led+')':''));await tap('okd');
// SHIFT + SEITE
await need('shift');await tap('shift');await need('side');await tap('side');X=await I();ok(X.sel.wahl===2,'SHIFT + SEITE: andere EDIT-WAHL ('+X.sel.wahl+' · '+X.sel.pos+')');
// EDIT-WAHL 2 MOD-FX TIEFE
await need('k3');const md0=await pv('mfx.dep');await drag('k3',-60);ok(await pv('mfx.dep')!==md0,'WAHL 2 MOD-FX Regler 3 TIEFE '+md0+' → '+await pv('mfx.dep'));await undo();
// ARP B: LAENGE und Schritt-Tasten
await p.evaluate(()=>MKUI.orig.set({wahl:2,pos:9}));await need('k4');const L0=await pv('arp.last');await drag('k4',40);const L1v=await pv('arp.last');ok(L1v<L0,'ARP B Regler 4 LÄNGE '+L0+' → '+L1v);
await need('n2');const st0=await pv('arp.steps');u0=await nU();await tap('n2');const st1=await pv('arp.steps');m=await E();
ok((st0^st1)===2&&await nU()===u0+1,'Schritt-Taste 2: arp.steps '+st0+' → '+st1+' (LED "'+m.n2.led+'"), 1 Undo');await undo();await undo();
// Programm: BANK 3, SEITE B, Taste 4
await need('bank');await tap('bank');await popPick('.pop.mkopop .plist button[data-b="3"]');await need('side');await tap('side');X=await I();ok(X.orig.bank===3&&X.orig.side==='B','BANK-Liste → 3 '+X.orig.bank+', SEITE → '+X.orig.side+' (LED '+(await E()).side.led+')');
await need('n4');u0=await nU();await tap('n4');await sleep(900);X=await I();m=await E();
const nm=await p.evaluate(i=>sndOf(i).name,ti);
ok(X.orig.prog==='B.34'&&await nU()===u0+1&&m.n4.led==='on'&&X.sel.wahl===0,'Taste 4 lädt B.34 „'+nm+'“ (Anzeige '+X.orig.disp+', LED 4 an, 1 Undo, SPIEL)');
await p.evaluate(()=>MKUI.orig.set({wahl:1,pos:6}));await need('n4');await tap('n4');X=await I();ok(X.sel.wahl===0,'Tipp auf die leuchtende Taste: zurück zu SPIEL');
await undo();X=await I();ok(X.orig.prog!=='B.34','↶ Programm zurück ('+X.orig.prog+')');
// TIMBRE: Schicht, T2, beide, Solo
await p.evaluate(()=>MKUI.orig.set({wahl:1,pos:1}));await need('k2');await tap('k2');await popPick('.pop .plist button[data-v="1"]');ok(await pv('mode')===1,'STIMME Regler 2 EINZELN/SCHICHT → Schicht (mode 1)');
await need('tim');await tap('tim');X=await I();ok(X.timbre===2,'TIMBRE: T2');
await p.evaluate(()=>MKUI.orig.set({wahl:1,pos:6}));await need('k2');let q0=[await pv('t.0.f.cut'),await pv('t.1.f.cut')];await drag('k2',40);let q1=[await pv('t.0.f.cut'),await pv('t.1.f.cut')];
ok(q1[0]===q0[0]&&q1[1]!==q0[1],'T2: CUTOFF nur in t.1 ('+q0+' → '+q1+')');
await need('tim');await tap('tim');X=await I();ok(X.timbre==='beide','TIMBRE zweiter Tipp: beide (Edit Sync)');
await need('k2');u0=await nU();await drag('k2',60);let q2=[await pv('t.0.f.cut'),await pv('t.1.f.cut')];ok(q2[0]===q2[1]&&await nU()===u0+1,'beide: CUTOFF in t.0 und t.1 gleich ('+q2+'), 1 Undo');
await need('shift');await tap('shift');await need('tim');await tap('tim');X=await I();m=await E();ok(X.solo===1,'SHIFT + TIMBRE: Solo T1');
await tap('tim');X=await I();ok(!X.solo,'TIMBRE: Solo aus');
for(let k=0;k<4;k++)await undo();
// Matrix-Zeile → SCHRITTE und zurueck
await p.evaluate(()=>MKUI.orig.set({wahl:2,pos:11}));m=await E();const mid=m.m2?'m2':'mA';await need(mid);await tap(mid);await sleep(600);
let vw=await p.evaluate(()=>MKUI.P.view);ok(vw==='schritte','Tipp auf die Matrix-Zeile SEQ: Zusatz-Ansicht '+vw);
const bk=await p.evaluate(()=>{const e=document.querySelector('.mkx[data-k="back"]');if(!e)return null;const r=e.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2,t:e.textContent};});
if(bk){await T.tap(bk.x,bk.y);await sleep(600);}X=await I();ok(!(await p.evaluate(()=>MKUI.P.view))&&X.orig,'„'+(bk&&bk.t)+'“ führt zurück zu ORIGINAL');
// Vocoder
await p.evaluate(()=>MKUI.orig.set({wahl:1,pos:1}));await need('k1');await tap('k1');await popPick('.pop .plist button[data-v="1"]');await sleep(500);
ok(await pv('mode')===3,'SYNTH/VOC. → Vocoder (mode 3)');await p.evaluate(()=>{try{closePop();}catch(e){}});
await p.evaluate(()=>MKUI.orig.set({wahl:1,pos:6}));X=await I();const vcls=await p.evaluate(()=>document.querySelector('.mko').classList.contains('voc'));
ok(vcls&&X.orig.keys.join()==='vfs,vcut,vres,vefs,','Vocoder FILTER: FORMANT · CUTOFF · RESONANZ · FOLGER, grüne Beschriftung');
await p.screenshot({path:FOTO+'orig-'+w+'x'+h+'-vocoder-filter.png'});
await p.evaluate(()=>MKUI.orig.set({wahl:2,pos:11}));X=await I();ok(X.orig.keys.every(k=>k===null),'Vocoder: WAHL 2 auf SEQ ist dunkel');
await p.evaluate(()=>MKUI.orig.set({wahl:2,pos:1}));X=await I();await need('k2');const ch0=[await pv('voc.chl.2'),await pv('voc.chl.3')];await drag('k2',60);const ch1=[await pv('voc.chl.2'),await pv('voc.chl.3')];
ok(X.orig.keys.slice(0,4).join()==='kl0,kl1,kl2,kl3'&&ch1[0]-ch0[0]===ch1[1]-ch0[1]&&ch1[0]!==ch0[0],'Vocoder K-PEGEL A Regler 2 = Kanal 2 (Bänder 3+4): '+ch0+' → '+ch1+' (gleiches Δ)');await undo();
m=await E();const mzt=await p.evaluate(()=>{const e=document.querySelector('.mko .ox[data-k="m2"] .mz, .mko .ox[data-k="mA"] .mz');return e?e.textContent:'';});ok(/16 BÄNDER/.test(mzt),'Matrix-Zeile trägt „'+mzt+'“');
await undo();await sleep(400);ok(await pv('mode')!==3,'↶ wieder Synth');
}
// Umschalten zwischen den Ansichten
await p.evaluate(()=>MKUI.orig.set({wahl:1,pos:6}));
await p.screenshot({path:FOTO+'orig-'+w+'x'+h+'-filter.png'});
const cv=await pv('t.0.f.cut');
await tapSel('#synthSheet .sh-tabs .tab[data-tab="geraet"]');await sleep(900);let ga=await p.evaluate(()=>({tab:ED.tab,plate:!!(MKUI.PL.el&&MKUI.PL.el.isConnected&&!MKUI.PL.el.parentNode.hidden),v:MKUI.get(MKUI.KN.cut),orig:!!document.querySelector('.mko')}));
ok(ga.tab==='geraet'&&ga.plate&&!ga.orig&&ga.v===cv,'Reiter GERÄT: Platte wieder da, CUTOFF '+ga.v);
await tapSel('#synthSheet .sh-tabs .tab[data-tab="spiel"]');await sleep(700);await tapSel('#synthSheet .sh-tabs .tab[data-tab="orig"]');await sleep(900);X=await I();
ok(X.orig&&X.sel.wahl===1&&X.sel.pos===6,'SPIEL → ORIGINAL: Wahl bleibt (FILTER)');
await tapSel('#synthSheet .sh-tabs .tab[data-tab="fx"]');await sleep(700);await tapSel('#synthSheet .sh-tabs .tab[data-tab="orig"]');await sleep(900);X=await I();ok(!!X.orig,'FX → ORIGINAL');
if(h<w){const kq=await p.evaluate(()=>EL.app.classList.contains('mkqkb'));ok(kq,'quer: Tastatur bleibt frei nach dem Umschalten');}
// Foto SHIFT Ebene 2 FILTER
await p.evaluate(()=>MKUI.orig.set({wahl:1,pos:6,shift:2}));await sleep(300);await p.screenshot({path:FOTO+'orig-'+w+'x'+h+'-shift2.png'});
await p.evaluate(()=>MKUI.orig.set({wahl:0,shift:0}));
if(full){
await p.evaluate(()=>SYNQUENZER.loadDemo());await sleep(1500);
await p.evaluate(()=>{const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');ED.tab='orig';openEditor();});await sleep(1500);
await p.evaluate(()=>MKUI.orig.set({wahl:1,pos:6}));await sleep(300);
const g0=await p.evaluate(()=>MKUI.get(MKUI.KN.feg));await need('k4');await drag('k4',-50);
const ga1=await p.evaluate(()=>({v:MKUI.get(MKUI.KN.feg),base:sndOf(R.selT).p.mk.t[0].f.eg,lab:UNDO[UNDO.length-1].label}));
await undo();
const gp=await p.evaluate(()=>{MKUI.knobSim('t.0.f.eg',[10,20,35]);return{v:MKUI.get(MKUI.KN.feg),base:sndOf(R.selT).p.mk.t[0].f.eg,lab:UNDO[UNDO.length-1].label};});
ok(ga1.v!==g0&&ga1.base===gp.base&&ga1.lab.split(' · ')[1]===gp.lab.split(' · ')[1]&&ga1.lab[0]===gp.lab[0],'mit Klanganker (Demo): ORIGINAL schreibt wie die Platte – HK-INT '+g0+' → '+ga1.v+' „'+ga1.lab+'“, Platte „'+gp.lab+'“, Grund-Sound beide '+ga1.base+'/'+gp.base);
await undo();
}
ok(errs.length===0,'Konsolenfehler: '+(errs.length?errs.join(' | '):'keine'));
res[w+'x'+h]=R;console.log(w+'x'+h+' '+mode);for(const r of R)console.log('  '+r);await ctx.close();
}
fs.writeFileSync(__dirname+'/orig.json',JSON.stringify(res,null,1));console.log(fails?'FEHLER '+fails:'ALLES OK');await b.close();
})().catch(e=>{console.error('ABBRUCH',e);process.exit(1);});
