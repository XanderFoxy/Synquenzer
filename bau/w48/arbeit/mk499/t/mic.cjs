// 4.99.0 Aufnahme-Seite mit Fake-Mikrofon (Chromium): gUM erst nach Tipp, Sprach-Filter aus, Pegel-Anzeige, 7 Töne + Auto-Stopp, Zuschnitt, Ausgang stumm; Stub mit Echo an; Profil ohne Mikrofon
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const WAV=path.join(__dirname,'wav','fake-ref.wav');
const URL='http://127.0.0.1:8799/neu/index.html';
function wavPeak(f){const b=fs.readFileSync(f);let o=12,d=null;while(o<b.length){const id=b.toString('latin1',o,o+4),n=b.readUInt32LE(o+4);if(id==='data'){d=[o+8,n];break;}o+=8+n;}let p=0;for(let i=d[0];i<d[0]+d[1];i+=2)p=Math.max(p,Math.abs(b.readInt16LE(i)/32768));return 20*Math.log10(p);}
(async()=>{
let fails=0;const ok=(c,t)=>{console.log((c?'ok ':'FEHLER ')+t);if(!c)fails++;};
const FMT=[[428,926],[926,428]];
for(const [w,h] of FMT){
const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--use-file-for-fake-audio-capture='+WAV+'%noloop','--autoplay-policy=no-user-gesture-required']});
const ctx=await b.newContext({viewport:{width:w,height:h},hasTouch:true,deviceScaleFactor:1,permissions:['microphone']});const p=await ctx.newPage(),errs=[];
p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
await p.goto(URL);await p.waitForFunction(()=>window.SYNQUENZER&&typeof S!=='undefined'&&S.tracks,null,{timeout:90000});await sleep(1500);
const cdp=await ctx.newCDPSession(p);const tapXY=async(x,y)=>{await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});await sleep(40);await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await sleep(200);};
const tap=async sel=>{const r=await p.evaluate(s=>{const e=document.querySelector(s);if(!e)return null;e.scrollIntoView({block:'nearest'});const q=e.getBoundingClientRect();return{x:q.left+q.width/2,y:q.top+q.height/2};},sel);if(!r)throw new Error('fehlt '+sel);await tapXY(r.x,r.y);};
const I=()=>p.evaluate(()=>SYNQUENZER.mkRecInfo());
await p.evaluate(()=>SYNQUENZER.mkRecOpen());await sleep(800);
let X=await I();ok(X.gum===0&&!X.live,w+'x'+h+' beim Öffnen kein getUserMedia ('+X.gum+')');
await tap('#mkRec button[data-a="mic"]');for(let k=0;k<30&&!(await I()).live;k++)await sleep(200);
X=await I();ok(X.live&&X.gum>=1&&X.input.ec===false&&X.input.ns===false&&X.input.agc===false,'nach Tipp: Mikrofon offen ('+X.input.label+', '+X.input.ch+' Kanäle, '+X.input.sr+' Hz) · Echo/Rauschen/Pegel-Automatik aus');
const fil=await p.evaluate(()=>document.querySelectorAll('#mkRec .cl-line')[1].textContent);ok(/Sprach-Filter aus/.test(fil),'Anzeige: '+fil);
// Schritt 2 (Bezug) waehlen und aufnehmen
await tap('#mkRec .mr-g button[data-i="1"]');await tap('#mkRec button[data-a="rec"]');
let pk=-240,mx=-240;const t0=Date.now();
for(let k=0;k<400;k++){await sleep(100);X=await I();if(X.peakDb>mx)mx=X.peakDb;if(!X.rec&&!X.busy&&X.res&&!X.res.busy)break;}
const ms=Date.now()-t0;X=await I();
const out=await p.evaluate(()=>({a:AU.M?AU.M.vol.gain.value:null,pl:R.playing}));
ok(X.res&&X.res.st!=='bad'&&X.res.tones===7&&X.res.auto,'7 Töne erkannt, Auto-Stopp ('+(ms/1000).toFixed(1)+' s) · Ergebnis '+(X.res&&X.res.st)+' '+(X.res&&X.res.why.join(';'))+' · Analyse '+(X.res&&X.res.ms)+' ms');
const fp=wavPeak(WAV);ok(Math.abs(mx-fp)<=.5,'Pegel-Anzeige Spitze '+mx.toFixed(2)+' dBFS gegen Datei '+fp.toFixed(2)+' dBFS (± 0,5 dB)');
ok(out.a===0&&!out.pl,'während der Seite: Master 0, Transport steht');
ok(X.ok[1]===true,'Schritt 2 gespeichert (✓ in der Liste)');
ok(X.trim&&X.trim.length===2,'Zuschnitt vorn/hinten: '+JSON.stringify(X.trim));
await p.screenshot({path:path.join(__dirname,'..','fotos','mkrec-'+w+'x'+h+'-aufnahme.png')});
ok(errs.length===0,'keine Konsolenfehler'+(errs.length?': '+errs.join(' | '):''));
await b.close();
}
// Stub: Echo-Unterdrueckung bleibt an
{const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']});const ctx=await b.newContext({viewport:{width:428,height:926},hasTouch:true,permissions:['microphone']});const p=await ctx.newPage();
await ctx.addInitScript(()=>{const g=navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);navigator.mediaDevices.getUserMedia=async c=>{const s=await g(c);const t=s.getAudioTracks()[0],o=t.getSettings.bind(t);t.getSettings=()=>Object.assign(o(),{echoCancellation:true});return s;};});
await p.goto(URL);await p.waitForFunction(()=>window.SYNQUENZER&&typeof S!=='undefined'&&S.tracks,null,{timeout:90000});await sleep(1200);
await p.evaluate(()=>SYNQUENZER.mkRecOpen());await sleep(600);await p.evaluate(()=>MKREC.micStart());await sleep(1500);
const X=await p.evaluate(()=>SYNQUENZER.mkRecInfo()),t=await p.evaluate(()=>({l:document.querySelectorAll('#mkRec .cl-line')[1].textContent,c:document.querySelectorAll('#mkRec .cl-line')[1].dataset.c,d:document.querySelector('#mkRec button[data-a="rec"]').disabled}));
await p.evaluate(()=>MKREC.recStart());await sleep(300);const X2=await p.evaluate(()=>SYNQUENZER.mkRecInfo());
ok(X.warn&&t.c==='err'&&/Sprach-Filter aktiv – so nicht aufnehmen/.test(t.l)&&t.d&&!X2.rec,'Stub Echo an: rote Warnung „'+t.l+'“, Aufnehmen gesperrt');
await b.close();}
// Profil ohne Mikrofon (wie eingebettet)
{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:428,height:926},hasTouch:true});const p=await ctx.newPage();
await ctx.addInitScript(()=>{window.__gum=0;try{Object.defineProperty(navigator,'mediaDevices',{value:undefined,configurable:true});}catch(e){}});
await p.goto(URL);await p.waitForFunction(()=>window.SYNQUENZER&&typeof S!=='undefined'&&S.tracks,null,{timeout:90000});await sleep(1200);
await p.evaluate(()=>SYNQUENZER.mkRecOpen());await sleep(600);
const r=await p.evaluate(()=>({gum:SYNQUENZER.mkRecInfo().gum,mic:!document.querySelector('#mkRec button[data-a="mic"]').hidden,rec:document.querySelector('#mkRec button[data-a="rec"]').disabled,files:!document.querySelector('#mkRec button[data-a="fload"]').hidden,l:document.querySelector('#mkRec .cl-line').textContent}));
ok(r.gum===0&&!r.mic&&r.rec&&r.files,'ohne Mikrofon: gUM 0, nur der Datei-Weg · „'+r.l+'“');
await p.screenshot({path:path.join(__dirname,'..','fotos','mkrec-428x926-ohne-mikrofon.png')});
await b.close();}
console.log(fails?fails+' FEHLER':'alles OK');process.exit(fails?1:0);
})();
