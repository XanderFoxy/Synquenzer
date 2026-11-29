



'use strict';
const RecHelpers=(()=>{
const nextPow2=x=>{let p=1;while(p<x)p*=2;return p;};






function capturePhrase(buf,track,nowBeat,o={}){
const BB=o.bb||4,gap=(o.gapBars||1)*BB,maxBars=o.maxBars||16;
const ns=buf.filter(x=>x.track===track&&x.b<=nowBeat+1e-6&&x.b>nowBeat-maxBars*BB-BB).sort((a,b)=>a.b-b.b);
if(!ns.length)return null;
let i=ns.length-1,phraseEnd=ns[i].b+ns[i].d;
while(i>0&&ns[i].b-Math.max(...ns.slice(0,i).map(x=>x.b+x.d))<gap)i--;
const ph=ns.slice(i);
const startBar=Math.floor((ph[0].b+.25)/BB);
phraseEnd=Math.max(...ph.map(x=>x.b+Math.min(x.d,1)));
const span=Math.max(1,Math.ceil((phraseEnd-.25)/BB-1e-9)-startBar);
const len=Math.min(maxBars,nextPow2(span)),startBeat=startBar*BB,L=len*BB;

const notes=ph.filter(x=>x.b>=startBeat-.25&&x.b<startBeat+L)
.map(x=>Object.assign({t:+Math.max(0,x.b-startBeat).toFixed(6),d:+Math.min(Math.max(1/32,x.d),L).toFixed(6),n:x.n,v:x.v},x.en?{en:x.en,tm:x.tm}:null));
return{startBeat,len,notes};
}




function newSong(nTracks=5){return{bars:0,lanes:Array.from({length:nTracks},()=>[]),carrier:[],melody:[]};}
function logLaunch(song,track,slot,beat){
const bar=barRound(beat),lane=song.lanes[track];
for(let k=lane.length-1;k>=0;k--)if(lane[k].bar===bar)lane.splice(k,1);
const prev=slotAt(song,track,bar);
if(prev!==slot)lane.push({bar,slot});
lane.sort((a,b)=>a.bar-b.bar);

const all=!!song.loop&&song.loop.a===0&&song.loop.b>=song.bars;
song.bars=Math.max(song.bars,bar+(slot>=0?1:0));
if(all)song.loop.b=song.bars;
}

function logCarrier(song,beat,target,shift){
while(song.carrier.length&&song.carrier[song.carrier.length-1].beat>=beat-1e-6)song.carrier.pop();
const t=target?{root:target.root,quality:target.quality,bass:target.bass,kind:target.kind,name:target.name,rootNote:target.rootNote,keys:target.keys||[]}:null;
if(t&&Number.isFinite(shift))t.sd=shift<0?-1:1;
song.carrier.push({beat,target:t});
}
function slotAt(song,track,bar){let s=-1;for(const e of song.lanes[track]){if(e.bar>bar)break;s=e.slot;}return s;}

function blockStart(song,track,bar){let st=0;for(const e of song.lanes[track]){if(e.bar>bar)break;st=e.bar;}return st;}

function eventsIn(song,b0,b1,overridden=[]){
const out=[];
song.lanes.forEach((lane,track)=>{
if(overridden[track])return;
for(const e of lane){const beat=barBeat(e.bar);if(beat>=b0-1e-9&&beat<b1-1e-9)out.push({track,slot:e.slot,beat});}
});
const E=barBeat(song.bars);
if(song.bars&&E>=b0-1e-9&&E<b1-1e-9)out.push({end:true,beat:E});
return out;
}

function toGrid(song){
return song.lanes.map((lane,track)=>Array.from({length:song.bars},(_,bar)=>({slot:slotAt(song,track,bar),start:lane.some(e=>e.bar===bar&&e.slot>=0)})));
}

function cycleCell(song,track,bar,nScenes=4){
const cur=slotAt(song,track,bar),next=cur>=nScenes-1?-1:cur+1,after=slotAt(song,track,bar+1);
const lane=song.lanes[track];
for(let k=lane.length-1;k>=0;k--)if(lane[k].bar===bar||lane[k].bar===bar+1)lane.splice(k,1);
lane.push({bar,slot:next});
if(bar+1<song.bars)lane.push({bar:bar+1,slot:after});

lane.sort((a,b)=>a.bar-b.bar);
for(let k=lane.length-1;k>=1;k--)if(lane[k].slot===lane[k-1].slot&&lane[k].bar!==bar)lane.splice(k,1);
if(lane.length&&lane[0].slot===-1&&lane[0].bar===0)lane.shift();
return next;
}

function fromChain(chain,nTracks,hasClip){
const song=newSong(nTracks);let bar=0;
for(const{scene,bars}of chain){for(let t=0;t<nTracks;t++)logLaunch(song,t,hasClip(t,scene)?scene:-1,barBeat(bar));bar+=bars;}
song.bars=bar;return song;
}
return{capturePhrase,newSong,logLaunch,logCarrier,slotAt,blockStart,eventsIn,toGrid,cycleCell,fromChain};
})();
