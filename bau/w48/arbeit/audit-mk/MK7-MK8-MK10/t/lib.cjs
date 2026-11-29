const {chromium}=require('playwright');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const PORT=9873;
async function open(b,w,h,o){
  o=o||{};
  const ctx=await b.newContext({viewport:{width:w||428,height:h||926},hasTouch:true,isMobile:false,deviceScaleFactor:1,permissions:o.perm||[]});
  const p=await ctx.newPage(),errs=[];
  p.on('pageerror',e=>errs.push('pageerror '+e.message));
  p.on('console',m=>{if(m.type()==='error')errs.push('console.error '+m.text());});
  await p.goto('http://127.0.0.1:'+PORT+'/index.html'+(o.q||''));
  await p.waitForFunction(()=>window.SYNQUENZER&&typeof S!=='undefined'&&S.tracks,null,{timeout:90000});
  await sleep(o.wait||1500);
  const cdp=await ctx.newCDPSession(p);
  const pt=(x,y)=>[{x,y,id:1,radiusX:4,radiusY:4,force:1}];
  const T={
    down:(x,y)=>cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:pt(x,y)}),
    move:(x,y)=>cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:pt(x,y)}),
    up:()=>cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]}),
    async tap(x,y){await this.down(x,y);await sleep(40);await this.up();await sleep(150);},
    async dragY(x,y0,y1,steps){await this.down(x,y0);for(let k=1;k<=steps;k++){await this.move(x,y0+(y1-y0)*k/steps);await sleep(16);}await this.up();await sleep(200);},
  };
  return {ctx,p,errs,T,cdp};
}
async function launch(extra){return chromium.launch({args:['--autoplay-policy=no-user-gesture-required'].concat(extra||[])});}
module.exports={open,sleep,launch};
