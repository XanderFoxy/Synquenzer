// 4.99.0 Wellen aufnehmen: Menü-Weg per Touch, Platz/Trefferflächen, Datei-Weg (WAV/AIFF/Sammel/falsches Format/Zuordnung), sofort hörbar, Platzhalter, Paket mit Teilen-Blatt
const {open,sleep,chromium}=require('./lib.cjs');const path=require('path');
const W=f=>path.join(__dirname,'wav',f);const FOTO=path.join(__dirname,'..','fotos');
const FMT=(process.argv[2]||'428x926,926x428,760x1000').split(',').map(x=>x.split('x').map(Number));
(async()=>{
const b=await chromium.launch();let fails=0;
for(const[w,h]of FMT){
const full=w===428;
const {ctx,p,errs,T}=await open(b,'neu',w,h);const ok=(c,t)=>{console.log((c?'ok ':'FEHLER ')+w+'x'+h+' '+t);if(!c)fails++;};
await p.evaluate(()=>SYNQUENZER.loadDemo());await sleep(1200);
await p.evaluate(()=>{try{ensureAudio();play();}catch(e){}});await sleep(700);
const pl0=await p.evaluate(()=>R.playing);
const box=sel=>p.evaluate(s=>{const e=document.querySelector(s);if(!e)return null;e.scrollIntoView({block:'nearest'});const r=e.getBoundingClientRect();return r.width?{x:r.left+r.width/2,y:r.top+r.height/2,w:r.width,h:r.height}:null;},sel);
const tap=async sel=>{await sleep(60);const r=await box(sel);if(!r)throw new Error('fehlt '+sel);await T.tap(r.x,r.y);await sleep(250);return r;};
const I=()=>p.evaluate(()=>SYNQUENZER.mkRecInfo());
await tap('#bMenu');await sleep(500);await tap('#menu .mkwrec');await sleep(900);
let X=await I();ok(X&&X.open,'Seite offen über Menü → Klang → Wellen aufnehmen');
const st=await p.evaluate(()=>({pl:R.playing,vol:AU.M?AU.M.vol.gain.value:null}));
ok(!st.pl&&X.mute,'Transport steht ('+(pl0?'lief vorher':'lief nicht')+'), Ausgang stumm (Master '+(st.vol==null?'–':st.vol.toFixed(3))+')');
ok(X.gum===0,'getUserMedia nicht von selbst aufgerufen ('+X.gum+')');
// Platz, Trefferflaechen, Texte
const L=await p.evaluate(()=>{const o={small:[],over:[],hx:0};const d=document.getElementById('mkRec');o.hx=Math.max(document.documentElement.scrollWidth-innerWidth,d.scrollWidth-d.clientWidth);
for(const e of d.querySelectorAll('button,select')){const r=e.getBoundingClientRect();if(!r.width||e.closest('[hidden]'))continue;if(r.width<43.5||r.height<43.5)o.small.push((e.textContent||e.className).slice(0,16)+' '+Math.round(r.width)+'×'+Math.round(r.height));}
for(const e of d.querySelectorAll('.mr-big,.mr-sm,.cl-line,.mr-hd b,.mr-t')){if(e.closest('[hidden]'))continue;if(e.scrollWidth>e.clientWidth+1)o.over.push(e.textContent.slice(0,30));}return o;});
ok(!L.small.length&&!L.over.length&&L.hx<=0,'Trefferflächen ≥ 44 '+(L.small.join(', ')||'✓')+' · Texte ganz lesbar '+(L.over.join(', ')||'✓')+' · kein Querscrollen');
const hin=await p.evaluate(()=>MKREC.STEPS.map(s=>s.t+' | '+s.h.join(' | ')));
const bad=JSON.stringify(hin).match(/korg|micro ?korg|ms[ -]?2000|radias|dwgs|\bvox\b|ag06|yamaha|garageband|iphone|safari/ig);
ok(hin.length===67&&!bad&&hin[2]==='Speicherwelle 1 | OSC1 WAVE: 6. Stellung (Speicherwellen) | OSC1 CONTROL 2 auf 1'&&/^Bezug: Säge/.test(hin[1])&&/^Stille/.test(hin[66])&&/CONTROL 2 auf 64$/.test(hin[65]),'67 Schritte wie Teil D.3, 0 Marken- und Gerätenamen');
// Schritt-Liste und Weiter per Touch
await tap('#mkRec .mr-g button[data-i="39"]');X=await I();ok(X.step===40,'Schritt-Liste per Touch: Schritt '+X.step);
await tap('#mkRec button[data-a="next"]');X=await I();ok(X.step===41,'„Weiter ▸“ per Touch: Schritt '+X.step);
await p.screenshot({path:path.join(FOTO,'mkrec-'+w+'x'+h+'-schritt.png')});
if(full){
const fileTap=async(a,files)=>{const [fc]=await Promise.all([p.waitForEvent('filechooser',{timeout:8000}),tap('#mkRec button[data-a="'+a+'"]')]);await fc.setFiles(files);};
const fs_=()=>p.evaluate(()=>document.querySelector('#mkRec .mr-map').previousElementSibling.textContent);
await fileTap('ftest',[W('leise.wav')]);await sleep(1500);let tr=await fs_();ok(/zu leise/.test(tr),'Testdatei leise: '+tr);
await fileTap('ftest',[W('stille.wav')]);await sleep(1500);tr=await fs_();ok(/stille Datei/.test(tr),'Testdatei Stille: '+tr);
await fileTap('ftest',[W('test.wav')]);await sleep(1500);tr=await fs_();ok(/^✓ Pegel gut/.test(tr),'Testdatei test: '+tr);
await p.evaluate(()=>{window.__lt=[];try{new PerformanceObserver(l=>{for(const e of l.getEntries())__lt.push(Math.round(e.duration));}).observe({entryTypes:['longtask']});}catch(e){}});
const F=['ref-saege.aif','sw-01.wav','sw-02.aiff','sw-09-16.wav','stille.wav','sprachmemo.m4a','meine aufnahme.wav'].map(W);
const t0=Date.now();await fileTap('fload',F);await sleep(600);
const mp=await p.evaluate(()=>[...document.querySelectorAll('#mkRec .mr-map label span')].map(s=>s.textContent));
ok(mp.length===1&&mp.includes('meine aufnahme.wav'),'unbekannte Namen zur Zuordnung: '+mp.join(', '));
await p.waitForFunction(()=>{const f=SYNQUENZER.mkRecInfo().files;return f&&!f.run;},null,{timeout:120000});
await p.evaluate(()=>{const s=[...document.querySelectorAll('#mkRec .mr-map select')];s[s.findIndex(x=>x.parentNode.textContent.startsWith('meine'))].value='sw5';});
await tap('#mkRec button[data-a="map"]');await sleep(300);
await p.waitForFunction(()=>{const f=SYNQUENZER.mkRecInfo().files;return f&&!f.run;},null,{timeout:120000});await sleep(300);
X=await I();const lt=await p.evaluate(()=>__lt);const ms=Date.now()-t0;tr=await fs_();
console.log('   ',tr);
const ok_=k=>X.ok[k];
ok(ok_(1)&&ok_(2)&&ok_(3)&&ok_(6)&&ok_(66)&&[10,11,12,13,14,15,16,17].every(k=>ok_(k)),'Bezug (AIFF 24 Bit 44,1 kHz), sw-01 (Float, Kanal 2), sw-02 (AIFF 16), Sammel-Datei 9–16, Stille, Zuordnung sw-05 → alle ✓');
ok(/M4A|AAC|WAV oder AIFF/.test(tr),'M4A mit klarer Meldung');
ok(!lt.some(x=>x>50),'keine Long Tasks > 50 ms beim Auswerten ('+(lt.join(',')||'keine')+'), '+(ms/1000).toFixed(1)+' s für 7 Dateien');
const inf=await p.evaluate(()=>({mk:SYNQUENZER.mkInfo().waves,ew:MKUI.ew.info()}));
ok(inf.mk==='lokal'&&inf.ew.n===11&&inf.ew.ref,'sofort hörbar: mkInfo().waves = '+inf.mk+', '+inf.ew.n+' eigene Wellen, mit Bezug');
// in der Wellenliste: eigene Aufnahme statt ≈
const lab=await p.evaluate(()=>MKUI.fmtv({wv:1,p:'t.0.o1.c2'},1)[1]+' | '+MKUI.fmtv({wv:1,p:'t.0.o1.c2'},60)[1]);ok(/eigene Aufnahme/.test(lab)&&/≈/.test(lab.split('|')[1]),'Anzeige: '+lab);
// Paket mit Teilen-Blatt (Stub)
await p.evaluate(()=>{window.__sh=[];navigator.canShare=()=>true;navigator.share=o=>{__sh.push({n:o.files.length,name:o.files[0].name,size:o.files[0].size});window.__shf=o.files[0];return Promise.resolve();};});
await tap('#mkRec button[data-a="pak"]');await sleep(800);
const sh=await p.evaluate(async()=>{const t=await __shf.text(),j=JSON.parse(t),sum=j.sum;delete j.sum;
let h=0x811c9dc5;const s=JSON.stringify(j);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0;}
return{sh:__sh,keys:Object.keys(j).sort().join(','),w:j.waves.length,sumOk:sum==='fnv1a32:'+('0000000'+h.toString(16)).slice(-8),raw:/"(x|raw|pcm|samples)"/.test(t),bytes:t.length,wk:Object.keys(j.waves[0]).sort().join(','),ok:Object.keys(j.waves[0].oct[0]).sort().join(',')};});
ok(sh.sh.length===1&&sh.sh[0].n===1&&sh.sh[0].name==='mkwaves-paket.json'&&sh.sumOk&&!sh.raw&&sh.bytes<=200*1024,'Paket: Teilen-Blatt mit genau 1 Datei, Prüfsumme stimmt, kein Roh-Audio, '+(sh.bytes/1024).toFixed(1)+' KB, '+sh.w+' Wellen · Felder '+sh.keys+' · Welle '+sh.wk+' · Oktave '+sh.ok);
// Platzhalter benutzen
await tap('#mkRec .mr-sg button[data-a="ph"]');await sleep(500);
let wv=await p.evaluate(()=>SYNQUENZER.mkInfo().waves);ok(wv==='platzhalter','Platzhalter benutzen → '+wv);
await tap('#mkRec .mr-sg button[data-a="own"]');await sleep(500);wv=await p.evaluate(()=>SYNQUENZER.mkInfo().waves);ok(wv==='lokal','Eigene Wellen → '+wv);
await tap('#mkRec button[data-a="rep"]');await sleep(500);
const rp=await p.evaluate(()=>[...document.querySelectorAll('#mkRec .mr-rep tr')].length);ok(rp===65,'Güte-Bericht: 64 Zeilen');
await p.screenshot({path:path.join(FOTO,'mkrec-428x926-dateien.png'),fullPage:false});
// Neuladen: Fortschritt bleibt, eigene Wellen klingen wieder
await p.reload();await p.waitForFunction(()=>window.SYNQUENZER&&typeof S!=='undefined'&&S.tracks,null,{timeout:90000});await sleep(1500);
await p.evaluate(()=>{const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');});await sleep(1500);
await p.evaluate(()=>MKUI.ew.boot());await sleep(500);
wv=await p.evaluate(()=>SYNQUENZER.mkInfo().waves);ok(wv==='lokal','nach Neuladen: '+wv);
await p.evaluate(()=>SYNQUENZER.mkRecOpen());await sleep(900);X=await I();
ok(X.ok.filter(Boolean).length===13&&X.step===1,'Fortschritt nach Neuladen: '+X.ok.filter(Boolean).length+' Schritte ✓, weiter bei Schritt '+X.step);
}
// Schliessen: Ausgang wieder an
await tap('#mkRec .cl-h .sh-x');await sleep(400);
const vol=await p.evaluate(()=>AU.M?AU.M.vol.gain.value:null);ok(vol==null||vol>.5,'nach dem Schließen klingt die App wieder (Master '+(vol==null?'–':vol.toFixed(2))+')');
ok(errs.length===0,'keine Konsolenfehler'+(errs.length?': '+errs.join(' | '):''));
await ctx.close();
}
await b.close();console.log(fails?fails+' FEHLER':'alles OK');process.exit(fails?1:0);
})();
