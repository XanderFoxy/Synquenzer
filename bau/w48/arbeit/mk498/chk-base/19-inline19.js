





(function(G){
'use strict';
const VH={PX_FULL:200,FINE_PX:64,FINE:.25,SLOP:4,MS:91,STEPS:2,MAXS:.35,LO:.05,HI:1,MAXV:2};
const st=v=>Math.round(v*127);

VH.apply=(v0,d)=>Math.min(VH.HI,Math.max(VH.LO,Math.round((v0+d)*100)/100));

VH.step=(dyStep,dxTot)=>-dyStep/VH.PX_FULL*(Math.abs(dxTot)>=VH.FINE_PX?VH.FINE:1);

VH.gate=function(play){
const g={key:null,last:null,at:-1e9,tm:0,pend:null,n:0};
const fire=(key,v)=>{g.at=performance.now();g.last=st(v);g.n++;try{play(key,v);}catch(e){if(G.logErr)G.logErr(e);}};
g.req=(key,v,vPrev)=>{
if(key!==g.key){g.key=key;g.last=vPrev==null?null:st(vPrev);}
if(g.last!=null&&Math.abs(st(v)-g.last)<VH.STEPS)return false;
const now=performance.now();
if(now-g.at>=VH.MS){g.pend=null;fire(key,v);return true;}
g.pend={key,v};
if(!g.tm)g.tm=setTimeout(()=>{g.tm=0;const p=g.pend;g.pend=null;if(p)g.req(p.key,p.v);},Math.max(1,g.at+VH.MS-now+1));
return false;
};
g.reset=()=>{g.key=null;g.last=null;};
g.stop=()=>{if(g.tm)clearTimeout(g.tm);g.tm=0;g.pend=null;g.reset();};
return g;
};
G.VelHear=VH;
})(typeof window!=='undefined'?window:globalThis);
