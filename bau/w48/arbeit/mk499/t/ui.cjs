// 4.99.0 MK3/MK5 per Touch: Platte TIMBRE T1 → T2 → beide (gleiches Δ, 1 Undo) → T1, langer Druck = Solo; Seite 25 LÄNGE + Schritt-Tasten mit LEDs (an │ blinkt │ dunkel │ läuft); ORIGINAL dieselben LEDs und „beide“
const {open,sleep,chromium}=require('./lib.cjs');const path=require('path');const FOTO=path.join(__dirname,'..','fotos');
const FMT=(process.argv[2]||'428x926,926x428').split(',').map(x=>x.split('x').map(Number));
(async()=>{
const b=await chromium.launch();let fails=0;
for(const[w,h]of FMT){
const {ctx,p,errs,T}=await open(b,'neu',w,h);const ok=(c,t)=>{console.log((c?'ok ':'FEHLER ')+w+'x'+h+' '+t);if(!c)fails++;};
await p.evaluate(()=>SYNQUENZER.newProject({init:true}));await sleep(1000);
const ti=await p.evaluate(()=>{const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');openEditor();return i;});
for(let k=0;k<40;k++){await sleep(250);if(await p.evaluate(()=>{const x=typeof MKUI!=='undefined'&&MKUI.panelInfo();return!!x&&!!x.elements.find(e=>e.id==='edit'&&e.px);}))break;}
await sleep(700);
await p.evaluate(()=>ensureAudio());for(let k=0;k<20;k++){await sleep(200);if(await p.evaluate(()=>{const E=AU.synth[R.selT];return!!(E&&E.node);}))break;}
await p.evaluate(()=>{window.__msg=[];const E=AU.synth[R.selT];if(E&&E.node){const o=E.node.port.postMessage.bind(E.node.port);E.node.port.postMessage=(m,...a)=>{if(m&&m.mkSolo!=null)__msg.push(m.mkSolo);return o(m,...a);};}});
const info=()=>p.evaluate(()=>MKUI.panelInfo());
const vis=async id=>{const I=await info(),e=I.elements.find(x=>x.id===id),r=I.rahmen;if(!e||!e.px)return null;const cx=e.px.x+e.px.w/2,cy=e.px.y+e.px.h/2;return cx>r.x+2&&cx<r.x+r.w-2&&cy>r.y+2&&cy<r.y+r.h-2?{x:cx,y:cy,w:e.px.w,h:e.px.h}:null;};
const find=async id=>{let c=await vis(id);if(!c){await p.evaluate(()=>{try{MKUI.toOverview();}catch(e){}});await sleep(500);c=await vis(id);}for(let t=0;t<4&&!c;t++){const I=await info(),r=I.rahmen,d=t%2?1:-1,y=r.y+r.h*[.985,.985,.015,.015][t],x0=r.x+r.w*(d<0?.8:.2);await T.down(x0,y);for(let k=1;k<=8;k++){await T.move(x0+d*k*30,y);await sleep(16);}await T.up();await sleep(500);c=await vis(id);}if(!c)throw new Error('nicht sichtbar: '+id);return c;};
const tapId=async id=>{const c=await find(id);await T.tap(c.x,c.y);await sleep(180);return c;};
const G=q=>p.evaluate(([i,q])=>SQMK.mkPathGet(sndOf(i).p.mk,q),[ti,q]);
const set=(q,v)=>p.evaluate(([i,q,v])=>{SYNQUENZER.mkSet(i,q,v);MKUI.renderSoon();},[ti,q,v]);
const led=id=>p.evaluate(id=>{const L=MKUI.PL.ui&&MKUI.PL.ui.led[id];return L?L._s||'':null;},id);
const nU=()=>p.evaluate(()=>UNDO.length);
// ---------- Platte: TIMBRE ----------
await set('mode',1);await set('t.0.f.cut',100);await set('t.1.f.cut',60);await sleep(300);
const u0=await nU();
await tapId('tim');let I=await info();ok(I.timbre===2&&!I.sync,'TIMBRE Tipp 1: T2 (LED 1 '+await led('tim.led.0')+', LED 2 '+await led('tim.led.1')+')');
await tapId('tim');I=await info();const l0=await led('tim.led.0'),l1=await led('tim.led.1');
ok(I.timbre===1&&I.sync===true&&l0==='on'&&l1==='on'&&/T1\+2/.test(I.lcd.join('')+'')||I.sync===true&&l0==='on'&&l1==='on','TIMBRE Tipp 2: beide (beide LEDs an, Anzeige „'+I.lcd[1].trim()+'“)');
ok(await nU()===u0,'TIMBRE-Tipps schreiben nichts ins Rückgängig');
const c=await find('f.cut');await T.down(c.x,c.y);for(let k=1;k<=10;k++){await T.move(c.x,c.y+k*4);await sleep(16);}await T.up();await sleep(400);
const a1=await G('t.0.f.cut'),b1=await G('t.1.f.cut');ok(a1<100&&a1-100===b1-60&&await nU()===u0+1,'beide: CUTOFF-Zug T1 100 → '+a1+', T2 60 → '+b1+' (gleiches Δ '+(a1-100)+', 1 Undo)');
await p.evaluate(()=>undo());await sleep(300);ok(await G('t.0.f.cut')===100&&await G('t.1.f.cut')===60,'↶ stellt T1 und T2 zurück');
await tapId('tim');I=await info();ok(I.timbre===1&&!I.sync,'TIMBRE Tipp 3: wieder T1');
// langer Druck = Solo
const tc=await find('tim');await T.down(tc.x,tc.y);await sleep(800);await T.up();await sleep(300);I=await info();
const ls=await led('tim.led.0'),m1=await p.evaluate(()=>__msg.slice());
ok(I.solo===1&&/bl/.test(ls)&&m1[m1.length-1]===1&&I.timbre===1&&!I.sync,'TIMBRE lang drücken: Solo T1 (LED „'+ls+'“, Worklet mkSolo '+m1.join(',')+')');
await tapId('tim');I=await info();const m2=await p.evaluate(()=>__msg.slice());ok(!I.solo&&m2[m2.length-1]===0&&I.timbre===1,'Tipp beendet Solo (mkSolo '+m2.join(',')+'), Timbre bleibt T1');
await set('mode',0);await sleep(200);await tapId('tim');I=await info();ok(I.timbre===1&&!I.sync&&/DUAL oder SPLIT/.test(await p.evaluate(()=>ED.lcd?ED.lcd.textContent:'')+I.lcd.join('')),'EINZELN: TIMBRE bleibt T1 mit Hinweis');
// ---------- Platte: Step-Arp ----------
await tapId('edit');await sleep(200);await tapId('s15');await sleep(200);I=await info();
const strip=await p.evaluate(()=>ED.lcd?ED.lcd.textContent:'');
ok(/^25/.test(I.seite)&&/Schritte/.test(strip),'Taste 15 → Seite „'+I.seite+'“ · Hinweis „'+strip.trim().slice(0,80)+'“');
for(let k=0;k<12;k++){I=await info();if(/^25J/.test(I.lcd[0]))break;await tapId('cur.r');}
ok(/^25J/.test(I.lcd[0])&&/LÄNGE/.test(I.lcd[1]),'25J: „'+I.lcd[0].trim()+'“ / „'+I.lcd[1].trim()+'“');
let u1=await nU(),s0=await G('arp.steps');await tapId('s2');let s1=await G('arp.steps');
ok(s0===255&&s1===253&&await nU()===u1+1,'Taste 2 = Schritt 2 aus: steps '+s0+' → '+s1+' (1 Undo)');
await sleep(200);ok(await led('s2')==='on pz'&&await led('s1')==='on','LEDs: Schritt 1 „'+await led('s1')+'“, Schritt 2 „'+await led('s2')+'“ (blinkt 1 Hz)');
const bl=await p.evaluate(()=>{const L=MKUI.PL.ui.led.s2;const a=getComputedStyle(L);return a.animationName+' '+a.animationDuration;});ok(/1s/.test(bl),'Pause-LED blinkt: '+bl);
await set('arp.last',6);await sleep(300);ok(await led('s7')===''&&await led('s8')===''&&await led('s6')==='on','LÄNGE 6: Tasten 7 und 8 dunkel');
u1=await nU();await tapId('s7');ok(await G('arp.steps')===253&&await nU()===u1,'Taste 7 hinter LÄNGE: keine Änderung');
// laufender Schritt
await set('arp.on',1);await p.evaluate(()=>{setBpm(120);ensureAudio();inputDown(48,'t1',.8);inputDown(52,'t2',.8);inputDown(55,'t3',.8);});
const seen=new Set();let arL=0;for(let k=0;k<40;k++){await sleep(60);const x=await info();if(x.arpLauf){seen.add(x.arpLauf);const s=await led('s'+x.arpLauf);if(/ar/.test(s))arL++;}}
await p.evaluate(()=>{inputUp('t1');inputUp('t2');inputUp('t3');});
ok(seen.size>=4&&[...seen].every(k=>k>=1&&k<=6)&&arL>=20,'laufender Schritt hell: Schritte '+[...seen].sort().join(',')+' (LED „ar“ in '+arL+' von 40 Bildern)');
await p.screenshot({path:path.join(FOTO,'platte-'+w+'x'+h+'-arp.png')});
await tapId('s9');await sleep(200);I=await info();ok(!/^25/.test(I.seite)&&await led('s2')!=='on pz','Taste 9 wechselt die Seite ('+I.seite+'), Tasten 1–8 wieder Seiten-LEDs');
// ---------- ORIGINAL ----------
{const r=await p.evaluate(()=>{const e=document.querySelector('#synthSheet .tab[data-tab="orig"]');const q=e.getBoundingClientRect();return{x:q.left+q.width/2,y:q.top+q.height/2};});await T.tap(r.x,r.y);await sleep(900);}
await p.evaluate(()=>MKUI.orig.set({wahl:2,pos:9}));await sleep(300);
const O=()=>p.evaluate(()=>{const x=MKUI.panelInfo();const m={};for(const e of x.orig.els)m[e.id]=e;return{x,m,led:k=>null};});
const oled=k=>p.evaluate(k=>{const n=MKUI.orig.OG.ui.n['n'+k];const L=n&&n.querySelector('.led');return L?L.className.replace('led','').trim():null;},k);
ok(await oled(2)==='on pz'&&await oled(7)===''&&await oled(1)==='on','ORIGINAL ARP B: Schritt 1 „'+await oled(1)+'“, 2 „'+await oled(2)+'“, 7 „'+await oled(7)+'“');
await p.evaluate(()=>{inputDown(48,'t1',.8);inputDown(55,'t3',.8);});let oar=0;for(let k=0;k<30;k++){await sleep(60);for(let j=1;j<=6;j++)if(/ar/.test(await oled(j)||''))oar++;}
await p.evaluate(()=>{inputUp('t1');inputUp('t3');});ok(oar>=12,'ORIGINAL: laufender Schritt hell ('+oar+' von 30 Bildern)');
await p.screenshot({path:path.join(FOTO,'orig-'+w+'x'+h+'-arp.png')});
// ORIGINAL beide: gleiches Δ
await set('mode',1);await set('t.0.f.cut',100);await set('t.1.f.cut',60);await p.evaluate(()=>MKUI.orig.set({wahl:0,pos:0}));await sleep(300);
const tapO=async id=>{let X=await O();if(!X.m[id]){const hb=X.m.hB&&X.x.orig.half==='A'?'hB':'hA';if(X.m[hb]){const e=X.m[hb];await T.tap(e.x+e.w/2,e.y+e.h/2);await sleep(400);}X=await O();}const e=X.m[id];await T.tap(e.x+e.w/2,e.y+e.h/2);await sleep(260);};
await tapO('tim');await tapO('tim');let X=await O();ok(X.x.timbre==='beide','ORIGINAL TIMBRE zweimal: beide');
let X2=await O();if(!X2.m.k1){await tapO('k1').catch(()=>{});X2=await O();}
const e=X2.m.k1;const uo=await nU();await T.down(e.x+e.w/2,e.y+e.h/2);for(let k=1;k<=10;k++){await T.move(e.x+e.w/2,e.y+e.h/2+k*5);await sleep(16);}await T.up();await sleep(400);
const a2=await G('t.0.f.cut'),b2=await G('t.1.f.cut');ok(a2<100&&a2-100===b2-60&&await nU()===uo+1,'ORIGINAL beide: CUTOFF T1 100 → '+a2+', T2 60 → '+b2+' (gleiches Δ, 1 Undo)');
await tapO('tim');X=await O();ok(X.x.timbre===1,'ORIGINAL TIMBRE dritter Tipp: T1');
ok(errs.length===0,'keine Konsolenfehler'+(errs.length?': '+errs.join(' | '):''));
await ctx.close();
}
await b.close();console.log(fails?fails+' FEHLER':'alles OK');process.exit(fails?1:0);
})();
