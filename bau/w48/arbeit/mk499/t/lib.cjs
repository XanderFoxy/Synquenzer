const {chromium}=require('playwright');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const PORT=8799;
async function open(b,wer,w,h,o){
  o=o||{};
  const ctx=await b.newContext({viewport:{width:w||428,height:h||926},hasTouch:true,isMobile:false,deviceScaleFactor:o.dsf||1});
  const p=await ctx.newPage(),errs=[];
  p.on('pageerror',e=>errs.push('pageerror '+e.message));
  p.on('console',m=>{if(m.type()==='error')errs.push('console.error '+m.text());});
  p.on('response',r=>{if(r.status()>=400)errs.push('http '+r.status()+' '+r.url());});
  await p.goto('http://127.0.0.1:'+PORT+'/'+(wer||'neu')+'/index.html'+(o.q||''));
  await p.waitForFunction(()=>window.SYNQUENZER&&typeof S!=='undefined'&&S.tracks,null,{timeout:90000});
  await sleep(o.wait||1500);
  const cdp=await ctx.newCDPSession(p);
  const pt=(x,y,id)=>[{x,y,id:id||1,radiusX:4,radiusY:4,force:1}];
  const T={
    down:(x,y)=>cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:pt(x,y)}),
    move:(x,y)=>cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:pt(x,y)}),
    up:()=>cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]}),
    async tap(x,y){await this.down(x,y);await sleep(40);await this.up();await sleep(150);},
    async dragY(x,y0,y1,steps){await this.down(x,y0);for(let k=1;k<=steps;k++){await this.move(x,y0+(y1-y0)*k/steps);await sleep(16);}await this.up();await sleep(200);},
    async dragX(x0,y,x1,steps){await this.down(x0,y);for(let k=1;k<=steps;k++){await this.move(x0+(x1-x0)*k/steps,y);await sleep(16);}await this.up();await sleep(200);},
  };
  return {ctx,p,errs,T,cdp};
}
async function openMk(p){
  const ti=await p.evaluate(()=>{const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');openEditor();return i;});
  for(let k=0;k<40;k++){await sleep(250);if(await p.evaluate(()=>typeof MKUI!=='undefined'&&!!MKUI.panelInfo()))break;}
  await sleep(800);return ti;
}
module.exports={open,sleep,chromium,openMk};
