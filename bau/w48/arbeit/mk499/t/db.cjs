// MK10-06/10: beim Einlesen 0 Netzaufrufe; eigene Datenbank synq-mkwaves, die Datenbank synquenzer bleibt unberührt; ein 4.98-Tab öffnet danach normal
const {open,sleep,chromium}=require('./lib.cjs');const path=require('path');const W=f=>path.join(__dirname,'wav',f);
(async()=>{const b=await chromium.launch();let fails=0;const ok=(c,t)=>{console.log((c?'ok ':'FEHLER ')+t);if(!c)fails++;};
const {ctx,p,errs}=await open(b,'neu',428,926);
await p.evaluate(()=>SYNQUENZER.newProject({init:true}));await sleep(800);
const dbs0=await p.evaluate(async()=>(await indexedDB.databases()).map(d=>d.name+'@'+d.version).sort());
const kv0=await p.evaluate(()=>kv&&kv.mode);
const req=[];p.on('request',r=>req.push(r.url()));
await p.evaluate(()=>SYNQUENZER.mkRecOpen());await sleep(800);req.length=0;
await p.evaluate(()=>{document.querySelector('#mkRec input[type=file]')._test=false;});
await p.setInputFiles('#mkRec input[type=file]',[W('ref-saege.aif'),W('sw-01.wav'),W('stille.wav')]);
await p.waitForFunction(()=>{const f=SYNQUENZER.mkRecInfo().files;return f&&!f.run&&f.done===3;},null,{timeout:120000});await sleep(500);
ok(req.length===0,'Einlesen und Analyse: '+req.length+' Netzaufrufe'+(req.length?' '+req.join(' '):''));
const dbs1=await p.evaluate(async()=>(await indexedDB.databases()).map(d=>d.name+'@'+d.version).sort());
ok(dbs1.includes('synq-mkwaves@1')&&dbs0.filter(x=>x.startsWith('synquenzer@')).join()===dbs1.filter(x=>x.startsWith('synquenzer@')).join(),'Datenbanken vorher '+dbs0.join(',')+' · nachher '+dbs1.join(','));
// Projekt und Bibliothek enthalten keine Wellen-Daten
const leak=await p.evaluate(()=>{const s=JSON.stringify(S);return/synq-mkwaves|"oct":\[|mkwaves/.test(s)||s.length;});ok(typeof leak==='number','Projekt ohne Wellen-Daten ('+leak+' Zeichen)');
// 4.98-Tab im selben Speicher-Ursprung
const p2=await ctx.newPage(),e2=[];p2.on('pageerror',e=>e2.push(e.message));p2.on('console',m=>{if(m.type()==='error')e2.push(m.text());});
await p2.goto('http://127.0.0.1:8799/alt/index.html');await p2.waitForFunction(()=>window.SYNQUENZER&&typeof S!=='undefined'&&S.tracks,null,{timeout:90000});await sleep(1500);
const k2=await p2.evaluate(()=>({mode:kv&&kv.mode,v:VERSION,st:storageStatus()}));
ok(k2.v==='4.98.0'&&k2.mode===kv0&&k2.mode!=='memory'&&!/localStorage/.test(k2.st),'4.98-Tab: Speicher „'+k2.mode+'“ wie vorher („'+k2.st+'“), kein Rückfall');
const k1=await p.evaluate(()=>({mode:kv&&kv.mode,st:storageStatus()}));ok(k1.mode===kv0&&!/gestört/.test(k1.st),'4.99-Tab weiter „'+k1.mode+'“');
ok(!errs.length&&!e2.length,'keine Konsolenfehler '+errs.concat(e2).join(' | '));
await b.close();process.exit(fails?1:0);})();
