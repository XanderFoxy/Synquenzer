const {open,sleep,chromium}=require('./blib.cjs');
(async()=>{const b=await chromium.launch();const {ctx,p,errs}=await open(b,'MK11-MK13-TeilFG',428,926);
const r=await p.evaluate(async()=>{const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');openEditor();
 for(let k=0;k<40;k++){await new Promise(r=>setTimeout(r,250));const x=MKUI.panelInfo();if(x&&x.elements.find(e=>e.id==='edit'&&e.px))break;}
 const I=MKUI.panelInfo();return {keys:Object.keys(I),ansicht:I.ansicht,haelfte:I.haelfte,lcd:I.lcd,n:I.elements.length,el0:I.elements.slice(0,3),mkPanel:typeof SYNQUENZER.mkPanel,api:Object.keys(SYNQUENZER).filter(k=>/^mk|perf|arp/.test(k))};});
console.log(JSON.stringify(r,null,1).slice(0,3000));console.log(errs);await b.close();})();
