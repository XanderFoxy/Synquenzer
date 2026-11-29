// 4.99.0 MK10: Seite „Eigene Speicherwellen“ per Touch – Menü-Weg, Platz, Trefferflächen, Datei-Weg, Paket mit Teilen-Blatt, Profil ohne Mikrofon
const {open,sleep,chromium}=require('./lib.cjs');const fs=require('fs'),path=require('path');
const W=f=>path.join(__dirname,'wav',f);const FOTO=path.join(__dirname,'..','fotos');
const FMT=(process.argv[2]||'428x926,926x428,760x1000').split(',').map(x=>x.split('x').map(Number));
(async()=>{
const b=await chromium.launch();let fails=0;
for(const[w,h]of FMT){
const {ctx,p,errs,T}=await open(b,'neu',w,h);const ok=(c,t)=>{console.log((c?'ok ':'FEHLER ')+w+'x'+h+' '+t);if(!c)fails++;};
await p.evaluate(()=>SYNQUENZER.newProject({init:true}));await sleep(900);
const box=sel=>p.evaluate(s=>{const e=document.querySelector(s);if(!e)return null;e.scrollIntoView({block:'nearest',inline:'nearest'});const r=e.getBoundingClientRect();return r.width?{x:r.left+r.width/2,y:r.top+r.height/2,w:r.width,h:r.height}:null;},sel);
const tap=async sel=>{await sleep(80);const r=await box(sel);if(!r)throw new Error('fehlt '+sel);await T.tap(r.x,r.y);await sleep(300);return r;};
const I=()=>p.evaluate(()=>SYNQUENZER.mkRecInfo());
// Demo spielt, dann Menü → Klang → Eigene Speicherwellen (Touch)
await p.evaluate(()=>{SYNQUENZER.loadDemo&&SYNQUENZER.loadDemo();});await sleep(600);
await p.evaluate(()=>{try{ensureAudio();play();}catch(e){}});await sleep(600);
const pl0=await p.evaluate(()=>R.playing);
await tap('#bMenu');await sleep(400);await tap('#menu .mmkw');await sleep(900);
let X=await I();ok(X.open&&X.loaded,'Seite offen über Menü → Klang ('+X.blockMs+' ms Laden)');
const st=await p.evaluate(()=>({playing:R.playing,cut:SYNQUENZER.mkRecInfo().outCut}));
ok(!st.playing&&(st.cut||!pl0),'Transport steht ('+(pl0?'lief vorher':'lief nicht')+'), Ausgang abgetrennt: '+st.cut);
// Platz und Trefferflächen in jedem Reiter
for(const t of['rec','dat','ber']){
await tap('#mkRec .mkr-tabs button[data-t="'+t+'"]');await sleep(250);
const L=await p.evaluate(()=>{const o={small:[],over:[],hx:0};const d=document.getElementById('mkRec');o.hx=Math.max(document.documentElement.scrollWidth-innerWidth,d.scrollWidth-d.clientWidth,d.querySelector('.mkr-b').scrollWidth-d.querySelector('.mkr-b').clientWidth);
for(const e of d.querySelectorAll('button,select')){const r=e.getBoundingClientRect();if(!r.width||e.closest('[hidden]')||e.closest('.mkr-list'))continue;if(r.width<44-.5||r.height<44-.5)o.small.push((e.textContent||e.className).slice(0,20)+' '+Math.round(r.width)+'×'+Math.round(r.height));}
const lb=d.querySelector('.mkr-list button');if(lb){const r=lb.getBoundingClientRect();if(r.width<44-.5||r.height<44-.5)o.small.push('Liste '+r.width+'×'+r.height);}
for(const e of d.querySelectorAll('.mkr-l li,.mkr-t,.mkr-s,.mkr-dev,.mkr-q,.mkr-fr b,.mkr-fr span,.mkr-h b')){if(e.closest('[hidden]'))continue;if(e.scrollWidth>e.clientWidth+1)o.over.push(e.className+':'+e.textContent.slice(0,30));}
return o;});
ok(L.small.length===0&&L.over.length===0&&L.hx<=0,'Reiter '+t+': Trefferflächen ≥ 44 '+(L.small.join(', ')||'✓')+' · Texte ganz lesbar '+(L.over.join(', ')||'✓')+' · kein Querscrollen ('+L.hx+')');
if(w!==760)await p.screenshot({path:path.join(FOTO,'mkrec-'+w+'x'+h+'-'+t+'.png')});
}
// Schritt-Führung: Weiter, Liste, Hinweise wie Teil D.3
await tap('#mkRec .mkr-tabs button[data-t="rec"]');
const hin=await p.evaluate(()=>{const o=[];for(const k of[1,2,3,12,66,67]){SYNQUENZER.mkRec().step(k);const d=document.getElementById('mkRec');o.push({k,t:d.querySelector('.mkr-t').textContent,l:[...d.querySelectorAll('.mkr-l li')].map(x=>x.textContent)});}return o;});
const bad=JSON.stringify(hin).match(/korg|micro ?korg|ms[ -]?2000|radias|dwgs|\bvox\b|ag06|yamaha|garageband/ig);
ok(!bad&&hin[2].l[0]==='OSC1 WAVE: 6. Stellung (Speicherwellen)'&&hin[2].l[1]==='OSC1 CONTROL 2 auf 1'&&hin[3].l[1]==='OSC1 CONTROL 2 auf 10'&&hin[4].l[1]==='OSC1 CONTROL 2 auf 64'&&hin[1].t==='Bezug: Säge'&&hin[5].t==='Stille','Hinweise je Schritt wie Teil D.3, 0 Markenwörter: '+hin.map(x=>x.k+' '+x.t).join(' · '));
await p.evaluate(()=>SYNQUENZER.mkRec().step(1));await sleep(150);
await tap('#mkRec .mkr-row .mkr-btn:last-child');X=await I();ok(X.step===2,'„Weiter ▸“ per Touch: Schritt '+X.step);
await tap('#mkRec .mkr-list button[data-k="40"]');X=await I();ok(X.step===40,'Schritt-Liste per Touch: Schritt '+X.step);
// Datei-Weg (nur im ersten Format, voll)
if(w===428){
await tap('#mkRec .mkr-tabs button[data-t="dat"]');
const fileTap=async(sel,files)=>{const [fc]=await Promise.all([p.waitForEvent('filechooser',{timeout:8000}),tap(sel)]);await fc.setFiles(files);};
await fileTap('#mkRec .mkr-p[data-p="dat"] .mkr-row .mkr-btn:nth-child(1)',[W('leise.wav')]);await p.waitForFunction(()=>!SYNQUENZER.mkRecInfo().lastFiles||!MKREC.Q.busy,null,{timeout:30000});await sleep(500);
let tr=await p.evaluate(()=>document.querySelector('#mkRec .mkr-p[data-p="dat"] .mkr-s').textContent);ok(/zu leise/.test(tr),'Testdatei „leise“: '+tr);
await fileTap('#mkRec .mkr-p[data-p="dat"] .mkr-row .mkr-btn:nth-child(1)',[W('test.wav')]);await sleep(1500);
tr=await p.evaluate(()=>document.querySelector('#mkRec .mkr-p[data-p="dat"] .mkr-s').textContent);ok(/^✓/.test(tr),'Testdatei „test“: '+tr);
await p.evaluate(()=>{window.__lt=[];try{new PerformanceObserver(l=>{for(const e of l.getEntries())__lt.push(Math.round(e.duration));}).observe({entryTypes:['longtask']});}catch(e){}});
const F=['ref-saege.aif','sw-01.wav','sw-02.aiff','sw-09-16.wav','stille.wav','sprachmemo.m4a','meine aufnahme.wav'].map(W);
await fileTap('#mkRec .mkr-p[data-p="dat"] .mkr-row .mkr-btn:nth-child(2)',F);await sleep(800);
X=await I();ok(X.files.length===7&&X.files.filter(f=>!f.m).length===1&&!X.files.some(f=>f.done),'7 Dateien gewählt, 6 über den Namen zugeordnet, „meine aufnahme“ wartet auf Zuordnung (kein Start)');
await p.selectOption('#mkRec .mkr-fl .mkr-fr:last-child select','k5');await sleep(200);
const t0=Date.now();await tap('#mkRec .mkr-p[data-p="dat"] .mkr-row .mkr-btn:nth-child(3)');
await p.waitForFunction(()=>SYNQUENZER.mkRecInfo().lastFiles&&!MKREC.Q.busy,null,{timeout:120000});await sleep(400);
X=await I();const lt=await p.evaluate(()=>__lt);
for(const f of X.files)console.log('   ',f.name,'→',JSON.stringify(f.m),f.msg);
const by=n=>X.files.find(f=>f.name===n);
ok(by('ref-saege.aif').done&&/^✓/.test(by('ref-saege.aif').msg)&&/44,1 kHz/.test(by('ref-saege.aif').msg),'AIFF 24 Bit 44,1 kHz (Bezug) gelesen');
ok(by('sw-01.wav').done&&/Kanal 2/.test(by('sw-01.wav').msg)&&X.steps[3]&&X.steps[3].st!=='err','32-Bit-Float-WAV, Signal nur auf Kanal 2 → Kanal 2 genutzt');
ok(by('sw-02.aiff').done&&X.steps[4]&&X.steps[4].st!=='err','AIFF 16 Bit');
ok(by('sw-09-16.wav').done&&/8 Wellen: 8 gut/.test(by('sw-09-16.wav').msg)&&[9,10,11,12,13,14,15,16].every(n=>X.steps[n+2]&&X.steps[n+2].st!=='err'),'Sammel-Datei sw-09-16 in 8 Wellen geteilt und zugeordnet');
ok(by('sprachmemo.m4a').err&&/M4A\/AAC/.test(by('sprachmemo.m4a').msg)&&/AIFF/.test(by('sprachmemo.m4a').msg),'M4A: klare Meldung mit Export-Weg');
ok(by('meine aufnahme.wav').done&&X.steps[5]&&X.steps[5].st!=='err','falscher Name: von Hand „Welle 3“ zugeordnet → '+(X.steps[5]&&X.steps[5].st+' '+X.steps[5].why.join(' ')));
ok(X.lastFiles.net===0,'0 Netzaufrufe beim Einlesen und Analysieren');
ok(!lt.some(v=>v>50),'keine longtask > 50 ms ('+(lt.length?lt.join(','):'keine')+') · '+X.lastFiles.n+' Dateien in '+(X.lastFiles.ms/1000).toFixed(1)+' s');
ok(JSON.stringify(X.own.list)==='[1,2,3,9,10,11,12,13,14,15,16]','eigene Wellen klingen sofort: '+X.own.list.join(','));
// Bericht, Platzhalter-Schalter, Paket über das Teilen-Blatt (Stub)
await tap('#mkRec .mkr-tabs button[data-t="ber"]');
const rp=await p.evaluate(()=>({n:document.querySelectorAll('#mkRec .mkr-q').length,y:document.querySelectorAll('#mkRec .mkr-q.warn').length,txt:document.querySelector('#mkRec .mkr-q.warn')?document.querySelector('#mkRec .mkr-q.warn').textContent:''}));
ok(rp.n===64&&rp.y>=1&&/bisher 2/.test(rp.txt),'Bericht: 64 Zeilen, W3 gelb (r 1 statt 2): '+rp.txt.slice(0,90));
await tap('#mkRec .mkr-seg button:nth-child(2)');X=await I();const ph=await p.evaluate(()=>SYNQUENZER.mkInfo());
ok(!X.own.use&&ph.waves==='platzhalter','„Platzhalter benutzen“: '+ph.waves);
await tap('#mkRec .mkr-seg button:nth-child(1)');X=await I();ok(X.own.use&&(await p.evaluate(()=>SYNQUENZER.mkInfo().waves))==='gemischt','„Eigene Wellen“ wieder an');
await p.evaluate(()=>{window.__sh=[];const mm=window.matchMedia;window.matchMedia=q=>(/coarse/.test(q)?{matches:true,addListener(){},removeListener(){},addEventListener(){},removeEventListener(){}}:mm.call(window,q));
navigator.canShare=o=>!!(o&&o.files);navigator.share=async o=>{for(const f of o.files)__sh.push({name:f.name,size:f.size,type:f.type,txt:await f.text()});};});
await tap('#mkRec .mkr-f .mkr-btn');await sleep(1200);
const sh=await p.evaluate(()=>__sh.map(f=>({name:f.name,size:f.size,raw:/"(samples|pcm|audio|roh)"/i.test(f.txt),keys:Object.keys(JSON.parse(f.txt))})));
ok(sh.length===1&&sh[0].name==='mkwaves-paket.json'&&sh[0].size<=200000&&!sh[0].raw,'Teilen-Blatt mit genau einer Datei: '+JSON.stringify(sh));
await p.screenshot({path:path.join(FOTO,'mkrec-428x926-bericht-voll.png')});
await tap('#mkRec .mkr-tabs button[data-t="dat"]');await p.screenshot({path:path.join(FOTO,'mkrec-428x926-dateien-voll.png')});
}
// Schließen
await tap('#mkRec .mkr-x');X=await I();const cut=await p.evaluate(()=>!!document.getElementById('mkRec'));
ok(!X.open&&!cut&&!X.outCut,'✕ schließt, Ausgang wieder verbunden');
ok(errs.length===0,'keine Konsolenfehler '+errs.join(' | '));
await ctx.close();
}
// Profil ohne Mikrofon (wie eingebettet): nur der Datei-Weg, kein getUserMedia
{const ctx=await b.newContext({viewport:{width:428,height:926},hasTouch:true});await ctx.addInitScript(()=>{window.__gum=0;try{Object.defineProperty(navigator,'mediaDevices',{value:undefined,configurable:true});}catch(e){}});
const p=await ctx.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
await p.goto('http://127.0.0.1:8799/neu/index.html');await p.waitForFunction(()=>window.SYNQUENZER&&typeof S!=='undefined'&&S.tracks,null,{timeout:90000});await sleep(1500);
await p.evaluate(()=>SYNQUENZER.mkRec().open());await sleep(800);
const r=await p.evaluate(()=>({tabs:[...document.querySelectorAll('#mkRec .mkr-tabs button')].map(b=>b.textContent),tab:SYNQUENZER.mkRecInfo().tab,gum:SYNQUENZER.mkRecInfo().gum,txt:document.querySelector('#mkRec .mkr-p[data-p="dat"]').textContent.slice(0,90)}));
const ok=(c,t)=>{console.log((c?'ok ':'FEHLER ')+'ohne Mikrofon '+t);if(!c)fails++;};
ok(r.gum===0&&!r.tabs.includes('Aufnehmen')&&r.tab==='dat','nur Dateien und Bericht ('+r.tabs.join(', ')+'), getUserMedia 0×: '+r.txt);
ok(errs.length===0,'keine Konsolenfehler '+errs.join(' | '));await ctx.close();}
await b.close();console.log(fails?'FEHLER: '+fails:'ALLE OK');process.exit(fails?1:0);
})().catch(e=>{console.error(e);process.exit(2);});
