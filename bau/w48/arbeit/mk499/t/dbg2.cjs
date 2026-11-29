const {open,sleep,chromium}=require('./lib.cjs');
(async()=>{const b=await chromium.launch();const {ctx,p,errs,T}=await open(b,'neu',428,926);
await p.evaluate(()=>SYNQUENZER.newProject({init:true}));await sleep(1000);
await p.evaluate(()=>{const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');openEditor();});await sleep(3000);
const show=async t=>{const I=await p.evaluate(()=>{const x=MKUI.panelInfo();const e=x.elements.find(q=>q.id==='edit'),t=x.elements.find(q=>q.id==='tim');return{a:x.ansicht,h:x.haelfte,halt:x.halt,r:x.rahmen,e:e&&e.px,t:t&&t.px,tab:ED.tab};});console.log(t,JSON.stringify(I));};
await show('start');await p.evaluate(()=>{SYNQUENZER.mkSet(R.selT,'mode',1);});await sleep(300);await show('dual');
await p.evaluate(()=>MKUI.toOverview());await sleep(500);await show('ov');
await b.close();})();
