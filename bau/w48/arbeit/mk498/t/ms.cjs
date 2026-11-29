const {chromium}=require('playwright');const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await chromium.launch();const R={alt:{load:[],mk:[],ob:[]},neu:{load:[],mk:[],ob:[]}};
for(let k=0;k<5;k++)for(const wer of ['alt','neu']){const ctx=await b.newContext({viewport:{width:926,height:428},hasTouch:true});const p=await ctx.newPage();
const t0=Date.now();await p.goto('http://127.0.0.1:8798/'+wer+'/index.html');await p.waitForFunction(()=>window.SYNQUENZER&&typeof S!=='undefined'&&S.tracks,null,{timeout:90000});R[wer].load.push(Date.now()-t0);
await sleep(800);
const ms=await p.evaluate(()=>{const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');return SYNQUENZER.mkInfo().blockMs;});R[wer].mk.push(ms);
if(wer==='neu'){await p.evaluate(()=>{ED.tab='orig';openEditor();});await sleep(1200);const t=await p.evaluate(()=>{const t0=performance.now();MKUI.build(MKUI.P.pg,MKUI.P.i);return performance.now()-t0;});R[wer].ob.push(t);}
await ctx.close();}
const med=a=>a.slice().sort((x,y)=>x-y)[Math.floor(a.length/2)];
for(const w of ['alt','neu'])console.log(w,'Start bis bereit (Median 5):',med(R[w].load),'ms · MS-2000-Block auswerten:',med(R[w].mk).toFixed(1),'ms'+(R[w].ob.length?' · ORIGINAL neu aufbauen: '+med(R[w].ob).toFixed(1)+' ms':''),JSON.stringify(R[w]));
await b.close();})();
