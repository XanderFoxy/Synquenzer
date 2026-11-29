const {open,sleep,chromium}=require('./blib.cjs');
(async()=>{const b=await chromium.launch();const {ctx,p}=await open(b,'www',926,428);
 await p.evaluate(()=>SYNQUENZER.newProject({init:true}));await sleep(1000);
 const ti=await p.evaluate(()=>{const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');openEditor();return i;});
 for(let k=0;k<40;k++){await sleep(250);if(await p.evaluate(()=>!!MKUI.panelInfo()))break;}await sleep(500);
 await p.evaluate(i=>SYNQUENZER.mkSet(i,'mode',1),ti);await p.evaluate(()=>MKUI.press('tim'));await p.evaluate(()=>MKUI.view({modus:'edit',seite:'08',cursor:1}));await sleep(400);
 console.log(JSON.stringify(await p.evaluate(()=>({lcd:SYNQUENZER.mkPanel().lcd,strip:ED.lcd?ED.lcd.textContent:'',tim:SYNQUENZER.mkPanel().timbre}))));
 await p.screenshot({path:'t2.png'});await b.close();})();
