const {chromium}=require('playwright');const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await chromium.launch();const R={alt:[],neu:[]};
for(let k=0;k<5;k++)for(const wer of ['alt','neu']){const ctx=await b.newContext({viewport:{width:926,height:428}});const p=await ctx.newPage();
await p.goto('http://127.0.0.1:8798/'+wer+'/index.html');await p.waitForFunction(()=>window.SYNQUENZER&&typeof S!=='undefined'&&S.tracks,null,{timeout:90000});await sleep(300);
const r=await p.evaluate(()=>{const was=mkLoaded();const t0=performance.now();mkLoad();return{was,ms:performance.now()-t0,mkl:MKL.ms};});R[wer].push(r);await ctx.close();}
console.log(JSON.stringify(R));const med=a=>a.map(x=>x.ms).sort((x,y)=>x-y)[2];console.log('mkLoad Median: alt',med(R.alt).toFixed(1),'ms · neu',med(R.neu).toFixed(1),'ms');await b.close();})();
