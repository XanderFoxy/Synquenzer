
(function(root){
'use strict';
const MAGIC=[0x99,0x63,0x33,0x70,0x0d,0x0a,0x1a,0x0a],XOR=0x7C;
const MAX_DEPTH=64;
function unwrap(u8){
if(!(u8 instanceof Uint8Array))u8=new Uint8Array(u8);
if(u8.length<9)throw new Error('Datei zu kurz – kein DAW-Projekt (.cbp)');
for(let i=0;i<8;i++)if(u8[i]!==MAGIC[i])throw new Error('Kein DAW-Projekt (.cbp): Kennung fehlt');
const n=u8.length-8,out=new Uint8Array(n);
for(let i=0;i<n;i++)out[i]=u8[i+8]^XOR;
return out;
}
const isCbp=u8=>{if(!(u8 instanceof Uint8Array))u8=new Uint8Array(u8,0,Math.min(8,u8.byteLength));if(u8.length<8)return false;for(let i=0;i<8;i++)if(u8[i]!==MAGIC[i])return false;return true;};
let TD=null;
function utf8(d,a,b){
let ascii=true;
for(let i=a;i<b;i++)if(d[i]>127){ascii=false;break;}
if(ascii&&b-a<4096){let s='';for(let i=a;i<b;i++)s+=String.fromCharCode(d[i]);return s;}
if(!TD)TD=new TextDecoder('utf-8');
return TD.decode(d.subarray(a,b));
}
function f16(h){
const s=h&0x8000?-1:1,e=(h>>10)&31,m=h&1023;
if(e===0)return s*m*Math.pow(2,-24);
if(e===31)return m?NaN:s*Infinity;
return s*(1+m/1024)*Math.pow(2,e-15);
}
function cborDecode(d){
const dv=new DataView(d.buffer,d.byteOffset,d.byteLength),N=d.length;
let i=0;
const need=k=>{if(i+k>N)throw new Error('CBOR: Datei abgeschnitten bei Byte '+i);};
function len(ai){
if(ai<24)return ai;
if(ai===24){need(1);return d[i++];}
if(ai===25){need(2);const v=dv.getUint16(i);i+=2;return v;}
if(ai===26){need(4);const v=dv.getUint32(i);i+=4;return v;}
if(ai===27){need(8);const hi=dv.getUint32(i),lo=dv.getUint32(i+4);i+=8;return hi*4294967296+lo;}
if(ai===31)return-1;
throw new Error('CBOR: ungültiger Kopf bei Byte '+(i-1));
}
function item(depth){
if(depth>MAX_DEPTH)throw new Error('CBOR: zu tief verschachtelt');
need(1);
const ib=d[i++],mt=ib>>5,ai=ib&31;
if(mt===7){
if(ai===20)return false;if(ai===21)return true;if(ai===22||ai===23)return null;
if(ai===25){need(2);const v=f16(dv.getUint16(i));i+=2;return v;}
if(ai===26){need(4);const v=dv.getFloat32(i);i+=4;return v;}
if(ai===27){need(8);const v=dv.getFloat64(i);i+=8;return v;}
if(ai===24){need(1);i++;return null;}
if(ai<24)return null;
throw new Error('CBOR: Ende ohne Anfang bei Byte '+(i-1));
}
const v=len(ai);
if(mt===0)return v;
if(mt===1)return-1-v;
if(mt===2||mt===3){
if(v<0){
const parts=[];
while(true){need(1);if(d[i]===0xFF){i++;break;}parts.push(item(depth+1));}
if(mt===3)return parts.join('');
let L=0;for(const p of parts)L+=p.length;const o=new Uint8Array(L);let k=0;for(const p of parts){o.set(p,k);k+=p.length;}return o;
}
need(v);const a=i;i+=v;
return mt===3?utf8(d,a,i):d.subarray(a,i);
}
if(mt===4){
if(v<0){const o=[];while(true){need(1);if(d[i]===0xFF){i++;break;}o.push(item(depth+1));}return o;}
if(v>N-i)throw new Error('CBOR: Liste länger als die Datei');
const o=new Array(v);for(let k=0;k<v;k++)o[k]=item(depth+1);return o;
}
if(mt===5){
const o={};
const put=()=>{const k=item(depth+1),val=item(depth+1);o[typeof k==='string'?k:String(k)]=val;};
if(v<0){while(true){need(1);if(d[i]===0xFF){i++;break;}put();}return o;}
if(v>N-i)throw new Error('CBOR: Map länger als die Datei');
for(let k=0;k<v;k++)put();
return o;
}
if(mt===6)return item(depth+1);
throw new Error('CBOR: unbekannter Typ');
}
return item(0);
}
function decode(u8){return cborDecode(unwrap(u8));}
const isNum=x=>typeof x==='number'&&isFinite(x);
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const r3=x=>Math.round(x*1000)/1000,r4=x=>Math.round(x*1e4)/1e4;
const B64=(()=>{const t=new Int16Array(128).fill(-1);const s='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';for(let k=0;k<64;k++)t[s.charCodeAt(k)]=k;return t;})();
function b64(str){
const L=str.length;const out=new Uint8Array(Math.floor(L*3/4));let n=0,acc=0,bits=0;
for(let k=0;k<L;k++){const c=str.charCodeAt(k);if(c===61)break;const v=c<128?B64[c]:-1;if(v<0)continue;acc=(acc<<6)|v;bits+=6;if(bits>=8){bits-=8;out[n++]=(acc>>bits)&255;}}
return out.subarray(0,n);
}
function fnv(str){let h=0x811c9dc5;for(let k=0;k<str.length;k++){h^=str.charCodeAt(k);h=Math.imul(h,16777619);}return(h>>>0).toString(36);}
const HELPER_RX=/^(akkord|akkorde|chords?|text|lyrics?|worte|teile|parts?|marker|marken|struktur|song ?teile|arranger)\b/i;
const PART_RX=/^(intro|vorspiel|strophe|verse|vers|pre[- ]?chorus|pre[- ]?refrain|bridge|refrain|chorus|hook|outro|ende|solo|zwischenteil|interlude|break|breakdown|drop|build|aufbau|coda|teil)\b/i;
function instKind(ins){
if(!ins||!isNum(ins.PluginId)||ins.PluginId===0)return'none';
const nm=String(ins.Name||'')+' '+String(ins.PresetName||'');
if(ins.PluginId===1||/micro\s?logue/i.test(nm))return'va';
if(ins.PluginId===4||/classic\s?machines/i.test(nm))return'kit';
if(ins.PluginId===2||/micro\s?sonic/i.test(nm))return/kit|drum/i.test(String(ins.PresetName||''))?'smpkit':'smp';
return'fremd';
}
function read(rootOrU8){
const rootObj=rootOrU8 instanceof Uint8Array||rootOrU8 instanceof ArrayBuffer?decode(rootOrU8):rootOrU8;
const warn=[],A=rootObj&&rootObj.Arranger||{};
const tpq=isNum(A.TicksPerQuarter)&&A.TicksPerQuarter>0?A.TicksPerQuarter:960;
const num=isNum(A.SignatureNum)&&A.SignatureNum>0?A.SignatureNum:4,den=isNum(A.SignatureDen)&&A.SignatureDen>0?A.SignatureDen:4;
const bpm=isNum(A.Tempo)&&A.Tempo>0?A.Tempo:120;
const tPts=A.TempoAutomation&&Array.isArray(A.TempoAutomation.Points)?A.TempoAutomation.Points.length:0;
const sPts=A.SignatureAutomation&&Array.isArray(A.SignatureAutomation.Points)?A.SignatureAutomation.Points.length:0;
if(tPts)warn.push('Tempowechsel ('+tPts+' Punkte) gehen nicht: der Synquenzer hat ein Tempo – genommen: '+r3(bpm)+' BPM');
if(sPts)warn.push('Taktartwechsel ('+sPts+' Punkte): nur die Grund-Taktart '+num+'/'+den+' übernommen');
const beatsPerBar=num*4/den,barT=tpq*beatsPerBar;
const vk=rootObj&&typeof rootObj==='object'?Object.keys(rootObj).find(k=>/^[A-Z]\w*Version$/.test(k)&&isNum(rootObj[k])):null;
const meta={version:vk?rootObj[vk]:null,name:String(rootObj&&rootObj.ProjectName||'').replace(/\.cbp$/i,''),
bpm:r3(bpm),ts:num+'/'+den,tpq,beatsPerBar,barT,tempoChanges:tPts,sigChanges:sPts};
const buses=Array.isArray(rootObj&&rootObj.Buses)?rootObj.Buses:[];
const tracks=[];
let lastTick=0;
for(const b of buses){
const t=b&&b.Track;if(!t||typeof t!=='object'||b.Type!==0&&b.Type!=null)continue;
const type=t.TrackType===1?'audio':'midi',ins=t.Instrument||null,kind=type==='audio'?'audio':instKind(ins);
const outs=Array.isArray(b.Outputs)?b.Outputs:[],name=String(b.Name||'').trim()||'Spur '+(tracks.length+1);
const regs=[],notes=[];let outside=0,total=0;
for(const r of Array.isArray(t.Regions)?t.Regions:[]){
if(!r||!isNum(r.Pos)||!isNum(r.Length))continue;
const a=r.Pos,len=r.Length>=536870912?0:r.Length,e=a+len,rm=!!r.Mute;
regs.push({pos:a,len,name:String(r.Name||''),mute:rm,audio:r.Type===1,file:r.FileName||null});
if(type!=='midi'||!Array.isArray(r.Notes))continue;
for(const n of r.Notes){
if(!Array.isArray(n)||!isNum(n[0])||!isNum(n[1])||!isNum(n[2]))continue;
total++;
if(n[0]<a||n[0]>=e){outside++;continue;}
if(rm||n[5]===true)continue;
const end=Math.min(n[0]+Math.max(1,n[1]),e);
notes.push({tick:n[0],len:end-n[0],n:clamp(Math.round(n[2]),0,127),vel:isNum(n[3])?clamp(n[3],1,127):100,ch:isNum(n[4])?n[4]:1});
}
if(e>lastTick&&!rm)lastTick=e;
}
notes.sort((x,y)=>x.tick-y.tick||x.n-y.n);
for(let k=notes.length-1;k>0;k--)if(notes[k].tick===notes[k-1].tick&&notes[k].n===notes[k-1].n)notes.splice(k,1);
const helper=type==='midi'&&(kind==='none'||!outs.length)&&(HELPER_RX.test(name)||kind==='none')?(/akkord|chord/i.test(name)?'akkorde':/text|lyric|wort/i.test(name)?'text':/teil|part|marker|marken|struktur|arranger/i.test(name)?'teile':'hilfe'):null;
const mute=!!b.Mute;
const tr={idx:tracks.length,busId:b.Id,name,type,kind,preset:ins?String(ins.PresetName||''):'',mute,solo:!!b.Solo,
noOutput:!outs.length,helper,empty:type==='midi'?notes.length===0:regs.length===0,regions:regs,notes,
notesOutside:outside,notesTotal:total,volume:isNum(b.Volume)?b.Volume:1,pan:isNum(b.Pan)?b.Pan:0,_ins:ins,color:b.Color};
tr.role=helper?'hilfe':type==='audio'?'audio':kind==='kit'||kind==='smpkit'?'drums':kind==='none'||kind==='fremd'?'ohne':'synth';
tr.sounding=!helper&&!mute&&!tr.noOutput&&!tr.empty&&(tr.role==='synth'||tr.role==='drums');
if(tr.role==='synth')tr.voice=voiceRole(tr,tpq);
tracks.push(tr);
}
meta.bars=Math.max(1,Math.ceil(lastTick/barT-1e-9));
cmdMapAll(tracks);
return{meta,tracks,warn};
}
const ROLE_BASS=/bass|\bsub\b|808/i,ROLE_MEL=/lead|melod|solo|vocal|gesang|stimme|voice|flute|flöte|floete|whistle|pfeif|sax|trumpet|trompete|violin|geige|hook|thema/i,
ROLE_CHD=/pad|string|chor|choir|fläche|flaeche|chord|akkord|keys|piano|organ|orgel|stab|rhodes|e-?piano/i;
function voiceRole(t,tpq){
const nm=t.name+' '+(t.preset||'');
if(ROLE_BASS.test(nm))return'bass';
if(ROLE_MEL.test(nm))return'melodie';
if(ROLE_CHD.test(nm))return'akkorde';
const N=t.notes;if(!N.length)return'andere';
const ps=N.map(n=>n.n).sort((a,b)=>a-b),med=ps[ps.length>>1],tol=(tpq||960)/16;
let ov=0,end=-1e9;for(const n of N){if(n.tick<end-tol)ov++;end=Math.max(end,n.tick+n.len);}
const poly=ov/N.length;
if(med<48&&poly<.3)return'bass';
if(poly<.2&&med>=57)return'melodie';
if(poly>=.35)return'akkorde';
return'andere';
}
const medPitch=src=>{const ps=[];for(const s of src)for(const n of s.notes)ps.push(n.n);ps.sort((a,b)=>a-b);return ps.length?ps[ps.length>>1]:60;};
const KK={maj:[6.35,2.23,3.48,2.33,4.38,4.09,2.52,5.19,2.39,3.66,2.29,2.88],min:[6.33,2.68,3.52,5.38,2.60,3.53,2.54,4.75,3.98,2.69,3.34,3.17]};
function keyOf(tracks){
const h=new Array(12).fill(0);
for(const t of tracks)if(t.sounding&&t.role==='synth')for(const n of t.notes)h[n.n%12]+=n.len;
if(!h.some(x=>x>0))return{root:0,scale:'ionian',conf:0};
const corr=(p,s)=>{let ma=0,mb=0;for(let k=0;k<12;k++){ma+=h[k];mb+=p[k];}ma/=12;mb/=12;let x=0,da=0,db=0;for(let k=0;k<12;k++){const a=h[(k+s)%12]-ma,b=p[k]-mb;x+=a*b;da+=a*a;db+=b*b;}return x/Math.sqrt(da*db||1);};
let best={root:0,scale:'ionian',conf:-2};
for(let s=0;s<12;s++)for(const[m,sc]of[['maj','ionian'],['min','aeolian']]){const c=corr(KK[m],s);if(c>best.conf)best={root:s,scale:sc,conf:r3(c)};}
return best;
}
function barSets(tr,barT,nb,q){
const S=Array.from({length:nb},()=>null);
for(const n of tr.notes){
const b=Math.floor(n.tick/barT);if(b<0||b>=nb)continue;
const pos=Math.round((n.tick-b*barT)/q);
(S[b]||(S[b]=new Set())).add(pos*128+n.n);
}
return S;
}
function jac(a,b){
if(!a&&!b)return 1;if(!a||!b)return 0;
let x=0;for(const v of a)if(b.has(v))x++;
return x/(a.size+b.size-x);
}
function parts(model,opts){
opts=opts||{};
const M=model.meta,barT=M.barT,nb=M.bars,q=M.tpq/8;
const snd=model.tracks.filter(t=>t.sounding);
const sets=snd.map(t=>barSets(t,barT,nb,q)),W=snd.map(t=>Math.max(1,t.notes.length)**.5);
const simBars=(i,j,L)=>{
let s=0,w=0;
for(let k=0;k<snd.length;k++)for(let o=0;o<L;o++){
const a=sets[k][i+o],b=sets[k][j+o];if(!a&&!b)continue;
const ww=W[k]*Math.max(a?a.size:0,b?b.size:0);s+=jac(a,b)*ww;w+=ww;
}
return w?s/w:1;
};
const named=[];
const addName=(r,src)=>{if(!r.len)return;
const m=PART_RX.exec(r.name.trim());if(!m&&src!=='teile')return;const a=Math.round(r.pos/barT);if(Math.abs(r.pos-a*barT)>barT/8)return;
named.push({a,len:Math.max(1,Math.round(r.len/barT)),name:cleanPartName(r.name),src});};
for(const t of model.tracks)if(t.helper==='teile')for(const r of t.regions)if(r.name)addName(r,'teile');
if(!named.length)for(const t of model.tracks)if(!t.helper)for(const r of t.regions)if(r.name&&!r.mute)addName(r,'region');
const score=new Float32Array(nb+1),nameAt=new Map();
for(const t of snd){
const seen=new Set();
for(const r of t.regions){if(r.mute||!r.len)continue;for(const x of[r.pos,r.pos+r.len]){const b=Math.round(x/barT);if(b>0&&b<nb&&Math.abs(x-b*barT)<=barT/8&&!seen.has(b)){seen.add(b);score[b]+=1;}}}
}
for(let k=0;k<snd.length;k++)for(let b=2;b<nb-1;b++){
const before=!!(sets[k][b-1]||sets[k][b-2]),after=!!(sets[k][b]||sets[k][b+1]);
if(before!==after)score[b]+=.75;
}
for(const x of named)if(x.a>0&&x.a<nb){score[x.a]+=100;if(!nameAt.has(x.a)||x.src==='teile')nameAt.set(x.a,x.name);}
if(named.some(x=>x.a===0))nameAt.set(0,named.find(x=>x.a===0).name);
const thr=Math.max(1.5,snd.length*.2);
let bounds=[0];
for(let b=1;b<nb;b++)if(score[b]>=thr)bounds.push(b);
bounds.push(nb);
for(let ch=true;ch;){ch=false;for(let k=1;k<bounds.length-1;k++){if(bounds[k+1]-bounds[k]<2||bounds[k]-bounds[k-1]<2){const c=bounds[k+1]-bounds[k]<2&&k+1<bounds.length-1&&score[bounds[k+1]]<score[bounds[k]]?k+1:k;if(score[bounds[c]]>=100&&bounds[c]-bounds[c-1]>=1)continue;bounds.splice(c,1);ch=true;break;}}}
const out=[];
for(let k=0;k<bounds.length-1;k++){
let a=bounds[k];const e=bounds[k+1];
for(let b=a+4;b<=e-4;b+=4){
if(b-a<4)continue;
const L=Math.min(4,e-b);
if(simBars(b-4,b,L)<(opts.splitSim||.35)&&((b-a)%8===0||e-b<8)){out.push([a,b]);a=b;}
}
out.push([a,e]);
}
const segs=out.map(([a,b])=>({a,b,len:b-a,name:nameAt.get(a)||null,g:-1,sim:1}));
const groups=[];
const SIM=opts.sameSim||.8;
for(const s of segs){
const silent=!snd.some((t,k)=>{for(let o=s.a;o<s.b;o++)if(sets[k][o])return true;return false;});
if(silent){s.g=-2;continue;}
let best=-1,bs=0;
for(let g=0;g<groups.length;g++){
const r=groups[g].rep,L=Math.min(r.len,s.len),lenPen=Math.min(r.len,s.len)/Math.max(r.len,s.len);
if(lenPen<.5)continue;
let sm=simBars(r.a,s.a,L)*(.85+.15*lenPen);
if(s.name&&r.name){if(baseName(s.name)===baseName(r.name))sm=Math.max(sm,SIM);else continue;}
if(sm>bs){bs=sm;best=g;}
}
if(best>=0&&bs>=SIM){s.g=best;s.sim=r3(bs);groups[best].occ.push(s);if(!groups[best].name&&s.name)groups[best].name=s.name;}
else{s.g=groups.length;groups.push({rep:s,occ:[s],name:s.name});}
}
if(opts.phrase!==false){const ph=phrase(segs,groups,opts);segs.length=0;segs.push(...ph.segs);groups.length=0;groups.push(...ph.groups);}
autoNames(groups,segs,snd,sets);
for(const g of groups)if(g.alias&&!g.explicit&&g.alias.name)g.name=String(g.alias.name).slice(0,10)+' ½';
for(const g of groups){
const r=g.rep;g.per=snd.map((t,k)=>periodOf(sets[k],r.a,r.len));
}
return{bars:nb,bounds:out.map(x=>x[0]).concat([nb]),segments:segs.map(s=>({a:s.a,len:s.len,group:s.g,name:s.g>=0?groups[s.g].name:'Pause',sim:s.sim})),
groups:groups.map((g,k)=>({id:k,name:g.name,len:g.rep.len,a:g.rep.a,count:g.occ.length,bars:g.occ.reduce((x,s)=>x+s.len,0),per:g.per,alias:g.alias&&!g.explicit?groups.indexOf(g.alias):null})),
named:named.length,sounding:snd.map(t=>t.idx)};
}
function phrase(segs,groups,opts){
const maxBars=opts.maxPart||16,unitMax=opts.unit||4;
let it=segs.map(s=>({a:s.a,len:s.len,key:'g'+s.g+':'+s.len,g:s.g,name:s.name,sim:s.sim,fixed:false}));
const okAt=(y,q)=>!y.fixed&&y.g>=0&&y.len<=unitMax&&!(q>0&&y.name);
for(let guard=0;guard<128;guard++){
let best=null;
for(let i=0;i<it.length;i++){
let L=0;
for(let k=0;i+k<it.length;k++){
const x=it[i+k];if(!okAt(x,k))break;
L+=x.len;if(L>maxBars)break;
if(k<1||(L!==8&&L!==16))continue;
const n=k+1,sig=it.slice(i,i+n).map(y=>y.key),pos=[];
for(let j=0;j+n<=it.length;){let ok=true;for(let q=0;q<n;q++){const y=it[j+q];if(y.key!==sig[q]||!okAt(y,q)){ok=false;break;}}if(ok){pos.push(j);j+=n;}else j++;}
if(pos.length<2)continue;
const cov=pos.length*L;
if(!best||cov>best.cov||(cov===best.cov&&L>best.L))best={cov,L,n,pos,key:'p'+sig.join('|')};
}
}
if(!best)break;
for(const j of best.pos.slice().reverse()){const ps=it.slice(j,j+best.n);it.splice(j,best.n,{a:ps[0].a,len:best.L,key:best.key,g:0,name:ps[0].name,sim:Math.min(...ps.map(p=>p.sim)),fixed:true,first:ps[0].key});}
}
const cnt=new Map();for(const x of it)cnt.set(x.key,(cnt.get(x.key)||0)+1);
const single=x=>!x.fixed&&x.g>=0&&x.len<=unitMax&&cnt.get(x.key)===1;
for(let i=0;i<it.length;i++){
if(!single(it[i]))continue;
let j=i+1,L=it[i].len;
while(j<it.length&&single(it[j])&&!it[j].name&&L+it[j].len<=(opts.runMax||8)){L+=it[j].len;j++;}
if(j-i>1)it.splice(i,j-i,{a:it[i].a,len:L,key:'r'+it[i].a,g:0,name:it[i].name,sim:1,fixed:true});
}
const map=new Map(),G=[],S=[];
for(const x of it){
if(x.g<0){S.push({a:x.a,b:x.a+x.len,len:x.len,name:x.name,g:x.g,sim:x.sim});continue;}
let gi=map.get(x.key);const s={a:x.a,b:x.a+x.len,len:x.len,name:x.name,g:0,sim:x.sim};
if(gi==null){gi=G.length;map.set(x.key,gi);G.push({rep:s,occ:[],name:null,explicit:false,unitKey:x.fixed?null:x.key,firstKey:x.first||null});}
if(x.name)G[gi].explicit=true;
s.g=gi;G[gi].occ.push(s);if(!G[gi].name&&x.name)G[gi].name=x.name;
if(!x.fixed&&!G[gi].name){const og=groups[Number(x.key.slice(1).split(':')[0])];if(og&&og.name)G[gi].name=og.name;}
S.push(s);
}
for(const g of G)if(g.unitKey){const m=G.find(h=>h.firstKey===g.unitKey);if(m)g.alias=m;}
return{segs:S,groups:G};
}
function periodOf(S,a,L){
for(const p of[1,2,4,8,16,32,64]){
if(p>=L)break;if(L%p)continue;
let ok=true;for(let o=p;o<L&&ok;o++)if(jac(S[a+o],S[a+o-p])<.999)ok=false;
if(ok)return p;
}
return Math.min(L,64);
}
const baseName=s=>String(s||'').toLowerCase().replace(/[\s\d–\-:.]+$/g,'').replace(/\s*\d+$/,'').trim();
function cleanPartName(s){
s=String(s||'').trim().split(/\s+[–\-:]\s+/)[0];
const m=PART_RX.exec(s);if(!m)return s.slice(0,12);
const map={verse:'Strophe',vers:'Strophe',chorus:'Refrain',hook:'Refrain',vorspiel:'Intro',ende:'Outro',interlude:'Zwischenteil'};
const w=map[m[1].toLowerCase()]||m[1][0].toUpperCase()+m[1].slice(1).toLowerCase();
return w.slice(0,12);
}
function autoNames(groups,segs){
if(groups.every(g=>g.name))return;
if(groups.length===1){if(!groups[0].name)groups[0].name='Loop';return;}
const firstAt=g=>g.occ[0].a,live0=segs.filter(s=>s.g>=0),introG=live0.length?groups[live0[0].g]:null;
if(introG&&!introG.name)introG.name='Intro';
const rep=groups.filter(g=>g.occ.length>=2&&!g.name).sort((x,y)=>y.occ.length-x.occ.length||firstAt(y)-firstAt(x));
const used=new Set(groups.filter(g=>g.name).map(g=>baseName(g.name)));
if(rep[0]&&!used.has('refrain')){rep[0].name='Refrain';used.add('refrain');}
if(rep[1]&&!used.has('strophe')){rep[1].name='Strophe';used.add('strophe');}
{const R=groups.find(g=>baseName(g.name)==='refrain');
if(R)for(const g of groups)if(!g.name&&g.occ.length>=2&&g.occ.every(o=>{const k=segs.indexOf(o);return segs[k+1]&&segs[k+1].g===groups.indexOf(R);})){g.name='Pre-Refrain';break;}}
const live=segs.filter(s=>s.g>=0),first=live[0],last=live[live.length-1];
if(first&&!groups[first.g].name)groups[first.g].name='Intro';
if(last&&!groups[last.g].name&&groups[last.g].occ.length===1)groups[last.g].name='Outro';
const reps=groups.filter(g=>g.occ.length>=2).map(firstAt).sort((x,y)=>x-y);
for(const g of groups)if(!g.name&&!g.alias&&g.occ.length===1&&reps.length>=2&&!used.has('bridge')&&firstAt(g)>reps[1]&&g!==groups[last.g]){g.name='Bridge';used.add('bridge');}
let c=0;for(const g of groups)if(!g.name)g.name='Teil '+String.fromCharCode(65+(c++%26));
}
function retroParams(dataB64){
if(typeof dataB64!=='string'||dataB64.length<64)return null;
const raw=b64(dataB64),dv=new DataView(raw.buffer,raw.byteOffset,raw.byteLength),sig=[82,101,116,114,111,108,111,103,117,101,68,111,99];
let at=-1;outer:for(let k=4;k<raw.length-13;k++){for(let j=0;j<13;j++)if(raw[k+j]!==sig[j])continue outer;at=k-4;break;}
if(at<0)return null;
const out={};let p=at,guard=0;
const str=(a,n)=>{let s='';for(let k=a;k<a+n;k++){const c=raw[k];if(c===0)break;if(c===0xEF&&raw[k+1]===0xBB&&raw[k+2]===0xBF){k+=2;continue;}s+=String.fromCharCode(c);}return s;};
function entry(path,depth){
if(depth>8||++guard>5000||p+6>raw.length)throw new Error('retro');
const kl=dv.getUint32(p,true);p+=4;const key=str(p,kl);p+=kl;const ty=dv.getUint16(p,true);p+=2;
if(ty===8){const n=dv.getUint32(p,true);p+=4;out[path==='params'?key:path+'/'+key]=str(p,n);p+=n;}
else if(ty===2){const sub=dv.getUint16(p,true);p+=2;if(sub===6){const c=dv.getUint32(p,true);p+=4;for(let k=0;k<c;k++)entry(key,depth+1);}else if(sub===7){const n=dv.getUint32(p,true);p+=4+n;}else throw new Error('retro');}
else throw new Error('retro');
}
try{entry('',0);}catch(e){return Object.keys(out).length>20?out:null;}
return out;
}
const NUMV=s=>{const x=parseFloat(String(s==null?'':s).replace(',','.'));return isFinite(x)?x:null;};
const WAVE={saw:0,square:1,pulse:1,triangle:2,sine:3};
const FOOT={32:-2,16:-1,8:0,4:1,2:2};
const ECHO_DIV={'1/4':'1/4','1/4D':'1/4.','1/8':'1/8','1/8D':'1/8.','1/16':'1/16','1/16D':'1/16.','1/2':'1/2','1/4T':'1/4T','1/8T':'1/8T','1/16T':'1/16T','1/32':'1/32','1/1':'1/1'};
function vaSound(P,name){
const ok=[],appr=[],miss=[],p={},mods=[],fx={};
const g=id=>(P[id]!=null?P[id]:null),n=id=>NUMV(g(id));
const setN=(k,v,a,b,what,unit)=>{if(v==null)return;const c=clamp(v,a,b);p[k]=c;(Math.abs(c-v)>1e-9?appr:ok).push(what+(Math.abs(c-v)>1e-9?' ('+r3(v)+(unit||'')+' → Grenze '+r3(c)+(unit||'')+')':''));};
for(const[o,w,oc,co,fi,vo,pw]of[[1,'14','10','11','12','18','15'],[2,'24','20','21','22','28','25']]){
const wv=String(g(w)||'').toLowerCase();if(wv in WAVE){p['o'+o+'w']=WAVE[wv];ok.push('Osz '+o+' Welle');}else if(wv)appr.push('Osz '+o+' Welle „'+wv+'“ → Säge');
const ft=n(oc);if(ft!=null&&FOOT[ft]!=null)p['o'+o+'oct']=FOOT[ft];
setN('o'+o+'semi',n(co),-12,o===1?12:24,'Osz '+o+' Coarse',' HT');
setN('o'+o+'fine',n(fi),-50,50,'Osz '+o+' Fine',' ct');
if(n(vo)!=null)setN('o'+o+'lvl',n(vo)/100,0,1,'Osz '+o+' Pegel');
if(n(pw)!=null)setN('o'+o+'pw',n(pw)/100,.03,.97,'Osz '+o+' Pulsbreite');
}
p.o3lvl=0;p.subLvl=0;p.o1uni=1;p.o2uni=1;
p.noise=/^on$/i.test(g('35')||'')&&n('34')!=null?clamp(n('34')/100,0,1):0;appr.push('Rauschen (Mischgesetz nicht kalibriert)');
p.ftype=0;ok.push('Filter LP24');
if(n('42')!=null){setN('cutoff',n('42'),20,20000,'Cutoff',' Hz');appr.push('Filterkurve (Original ≠ Leiter-Filter)');}
if(n('43')!=null){p.res=r3(clamp(n('43')/100,0,1)*1.0);appr.push('Resonanz (Kennlinie: Original 100 % = +30 dB)');}
if(n('45')!=null){p.fenv=clamp(n('45')/100,-1,1);appr.push('Filter-Hüllkurven-Menge (Skala)');}
const kf=n('46');if(kf!=null){if(kf>=0){p.kt=clamp(kf/100,0,1);(kf>100?appr:ok).push('Key Follow');}else{p.kt=0;mods.push({src:'key',dst:'cutoff',amt:r3(clamp(kf/200,-1,1))});appr.push('Key Follow negativ '+kf+' % → Weg key→cutoff');}}
for(const[k,id,a,b,wt]of[['fA','60',.001,10,'Filter-Attack'],['fD','61',.005,10,'Filter-Decay'],['fR','63',.005,15,'Filter-Release'],['aA','64',.001,10,'Amp-Attack'],['aD','65',.005,10,'Amp-Decay'],['aR','67',.005,15,'Amp-Release']])
if(n(id)!=null)setN(k,n(id)/1000,a,b,wt,' s');
if(n('62')!=null)setN('fS',n('62')/100,0,1,'Filter-Sustain');
if(n('66')!=null)setN('aS',n('66')/100,0,1,'Amp-Sustain');
p.ampVel=0;p.fvel=0;ok.push('Anschlag (das Original reagiert praktisch nicht – K1 gemessen)');
p.glide=/^on$/i.test(g('3')||'')&&n('4')!=null?clamp(n('4')/1000,0,2):0;
p.mode=/^on$/i.test(g('2')||'')?1:0;p.poly=n('C')!=null?clamp(Math.round(n('C')),1,8):8;
if(n('C')!=null&&n('C')>8)appr.push('Stimmen '+n('C')+' → 8');
if(n('72')!=null){setN('l1rate',n('72'),.01,40,'LFO 1 Rate',' Hz');p.l1shape=1;}
appr.push('LFO-Tiefen (Pitch/Cutoff/PWM) – Tiefen OFFEN');
miss.push('Vibrato LFO 2 × Mod-Rad (OFFEN)');
if(/^on$/i.test(g('105')||'')){fx.chorus={mode:'I',rate:clamp(n('102')||1,.05,10),depth:clamp((n('101')||50)/100,0,1),mix:clamp((n('106')||50)/100,0,1)};appr.push('Chorus');}
if(/^on$/i.test(g('200')||'')){fx.dly=r3(clamp((n('206')||25)/100,0,1));fx.echoDiv=ECHO_DIV[String(g('207')||'').trim()]||'1/4';appr.push('Ping-Pong-Delay → Projekt-Echo '+fx.echoDiv+' (kein Delay je Spur)');}
return{engine:'analog',name:String(name||'VA-Synth').slice(0,24),cat:'eigene',p,mods,fx,origin:'daw:va',rep:{ok,appr,miss}};
}
const SMP_MAP=[[/bass/i,'bass','Bass'],[/string|pad|choir|chor|fläche|flaeche/i,'pad','Fläche'],[/flute|flöte|bottle|whistle|pfeif|pan ?pipe/i,'flute','Pfeif-Lead'],
[/brass|horn/i,'brass','Brass'],[/bell|glock|mallet/i,'bell','Glocke'],[/pluck|guitar|gitarre/i,'pluck','Pluck'],[/lead/i,'lead','Lead'],[/piano|keys|organ|orgel|stab/i,'keys','Akkord-Stab']];
const KIT_MAP=[[/808|electro|elektro|am /i,'808','808'],[/909|techno/i,'909','909'],[/sin ?v|classic|vintage/i,'disko','Disko 85'],[/rock|acoustic|akust/i,'gated','Gated 84']];
function soundFor(tr){
const pre=tr.preset||(tr._ins&&tr._ins.Name)||'';
if(tr.kind==='va'){
const P=retroParams(tr._ins&&tr._ins.Data);
if(P){const s=vaSound(P,pre&&!/^init/i.test(pre)?pre:tr.name);const rep=s.rep;delete s.rep;return{sound:s,status:'angenähert',rep,hash:fnv(JSON.stringify(s.p)+JSON.stringify(s.mods)+JSON.stringify(s.fx))};}
return{sound:{factory:'snd:init'},status:'angenähert',rep:{ok:[],appr:['Synth-Daten nicht lesbar → INIT Analog'],miss:[]},hash:'va-?'};
}
if(tr.kind==='smp'){
const hit=SMP_MAP.find(([rx])=>rx.test(pre));const id=hit?hit[1]:'init',nm=hit?hit[2]:'INIT Analog';
return{sound:{factory:'snd:'+id},status:'angenähert',rep:{ok:[],appr:['Sample-Klang „'+pre+'“ → Werksklang '+nm+' (Samples bleiben in der DAW)'],miss:[]},hash:'smp-'+id};
}
if(tr.cmd)return cmdSound(pre);
if(tr.kind==='kit'||tr.kind==='smpkit'){
const hit=KIT_MAP.find(([rx])=>rx.test(pre));const kit=hit?hit[1]:'rom',nm=hit?hit[2]:'Rom Pop';
return{sound:{factory:'kit:'+kit},status:'angenähert',rep:{ok:['Noten auf GM-Pads'],appr:['Kit „'+pre+'“ → Werks-Kit '+nm+' (Pad-Belegung OFFEN)'],miss:[]},hash:'kit-'+kit};
}
return{sound:{factory:'snd:init'},status:'fehlt',rep:{ok:[],appr:[],miss:['Instrument „'+(pre||tr.kind)+'“ unbekannt']},hash:'x'};
}
const CMD2_MAP={37:36,38:38,39:39,41:45,42:42,43:47,44:70,45:50,46:46};
function cmdLayout(tr){
if(!tr||tr.role!=='drums'||!Array.isArray(tr.notes)||!tr.notes.length)return 0;
let own=0;
for(const n of tr.notes){if(!Object.prototype.hasOwnProperty.call(CMD2_MAP,n.n))return 0;if(n.n===37||n.n===41||n.n===43||n.n===44||n.n===45)own++;}
return own?2:1;
}
function cmdMapAll(tracks){
const L=tracks.map(cmdLayout);if(!L.includes(2))return;
tracks.forEach((tr,k)=>{if(!L[k]||tr.cmd)return;for(const n of tr.notes)n.n=CMD2_MAP[n.n];tr.cmd=1;});
}
function cmdSound(pre){
return{sound:{factory:'kit:elektro'},status:'angenähert',rep:{ok:['Tasten des Drumcomputers auf die Pads umgelegt'],appr:['Kit „'+pre+'“ → Werks-Kit Elektro-Maschine'],miss:[]},hash:'kit-elektro'};
}
const PADS=[36,38,37,39,42,46,45,47,50,49,56,70];
const GM2PAD={35:36,40:38,41:45,43:45,44:42,48:47,51:49,52:49,53:49,55:49,57:49,59:49,54:70,69:70,82:70,58:56,60:50,61:47,62:50,63:47,64:45,65:50,66:47,67:56,68:56,75:37,76:37,77:37};
const drumNote=n=>PADS.includes(n)?n:GM2PAD[n]||[36,38,42,39][((n%12)+12)%12%4];
function overlaps(a,b){
let i=0,j=0;const A=a.notes,B=b.notes;
while(i<A.length&&j<B.length){const x=A[i],y=B[j];if(x.tick<y.tick+y.len&&y.tick<x.tick+x.len)return true;if(x.tick+x.len<=y.tick+y.len)i++;else j++;}
return false;
}
const laneNotes=l=>l.src.reduce((x,s)=>x+s.notes.length,0);
const laneRole=l=>{const r=l.src.map(s=>s.voice);return r.includes('bass')?'bass':r.includes('melodie')?'melodie':r.includes('akkorde')?'akkorde':'andere';};
function lanesOf(model,opts){
const maxT=clamp(opts.maxT||8,2,64),merged=[];
const snd=model.tracks.filter(t=>t.sounding||(opts.withMuted&&!t.helper&&!t.empty&&(t.role==='synth'||t.role==='drums')));
const drums=snd.filter(t=>t.role==='drums'),syn=snd.filter(t=>t.role==='synth');
for(const t of syn)if(!t._snd)t._snd=soundFor(t);
const lanes=[];
for(const t of syn.slice().sort((a,b)=>b.notes.length-a.notes.length)){
const L=syn.length+(drums.length?1:0)>maxT-(drums.length?0:1)?lanes.find(l=>l.hash===t._snd.hash&&!l.src.some(s=>overlaps(s,t))):null;
if(L){L.src.push(t);merged.push(t.name+' → '+L.src[0].name);}else lanes.push({hash:t._snd.hash,src:[t]});
}
lanes.sort((a,b)=>laneNotes(b)-laneNotes(a)||a.src[0].idx-b.src[0].idx);
for(const r of['melodie','bass']){const k=lanes.findIndex(l=>laneRole(l)===r);if(k>0)lanes.unshift(lanes.splice(k,1)[0]);}
lanes.forEach((l,k)=>{l.rank=k;l.role=laneRole(l);l.ids=l.src.map(s=>s.busId);});
return{lanes,drums,merged,syn};
}
function allocate(model,opts){
opts=opts||{};
const maxT=clamp(opts.maxT||8,2,64),cap=maxT-1;
const L=lanesOf(model,opts),gone=[];
let keep;
if(Array.isArray(opts.lanes)){
const byId=new Map(L.syn.map(t=>[t.busId,t]));
keep=opts.lanes.map(ids=>(Array.isArray(ids)?ids:[ids]).map(id=>byId.get(id)).filter(Boolean)).filter(s=>s.length).slice(0,cap)
.map(src=>({hash:src[0]._snd.hash,src,role:laneRole({src})}));
const used=new Set();for(const l of keep)for(const s of l.src)used.add(s.busId);
for(const t of L.syn)if(!used.has(t.busId))gone.push(t.name);
}else{
keep=L.lanes.slice(0,cap);
for(const l of L.lanes.slice(cap))for(const s of l.src)gone.push(s.name);
}
keep.sort((a,b)=>a.src[0].idx-b.src[0].idx);
if(L.drums.length>1)L.merged.push(L.drums.map(d=>d.name).join(' + ')+' → DRUMS');
const drumT={kind:'drum',src:L.drums,snd:L.drums.length?soundFor(L.drums.find(d=>d.cmd)||L.drums[0]):{sound:{factory:'kit:rom'},status:'leer',rep:{ok:[],appr:[],miss:[]}}};
let mel=keep.find(l=>laneRole(l)==='melodie')||null;
if(!mel&&keep.length>=cap)mel=keep.filter(l=>laneRole(l)!=='bass').sort((a,b)=>medPitch(b.src)-medPitch(a.src))[0]||null;
const rest=keep.filter(l=>l!==mel).map(l=>({kind:'synth',src:l.src,snd:l.src[0]._snd,role:laneRole(l)}));
const slots=[];
const minT=opts.minT||6;
for(let i=0;i<=64&&(slots.length<minT||rest.length);i++){
if(i===4)slots.push(drumT);
else if(i===5)slots.push(mel?{kind:'synth',src:mel.src,snd:mel.src[0]._snd,role:laneRole(mel),mel:true}:null);
else if(rest.length)slots.push(rest.shift());
else slots.push(null);
}
while(slots.length>minT&&slots[slots.length-1]===null)slots.pop();
return{slots,gone,merged:L.merged,need:L.syn.length+(L.drums.length?1:0),needAfterMerge:L.lanes.length+1,lanes:L.lanes};
}
function imp4Stack(o){
const m=new Map(),out=[];
for(const x of o){
const k=x.t+':'+x.n,y=m.get(k);
if(!y){m.set(k,x);out.push(x);continue;}
y.s=(y.s||y.v*y.v)+x.v*x.v;if(x.d>y.d)y.d=x.d;
}
for(const y of out)if(y.s){y.v=Math.round(Math.min(1,Math.sqrt(y.s))*1000)/1000;delete y.s;}
return out;
}
function imp4Count(notes){
const seen=new Set();let k=0;
for(const n of notes){const key=n.tick+':'+drumNote(n.n);if(seen.has(key))k++;else seen.add(key);}
return k;
}
function notesIn(src,t0,t1,barT,tpq,drum){
const o=[];
for(const s of src)for(const n of s.notes){
if(n.tick<t0)continue;if(n.tick>=t1)break;
o.push({t:r4((n.tick-t0)/tpq),d:r4(Math.min(64,n.len/tpq)),n:drum?drumNote(n.n):n.n,v:Math.round(clamp(n.vel/127,.01,1)*1000)/1000});
}
o.sort((a,b)=>a.t-b.t||a.n-b.n);
return drum?imp4Stack(o):o;
}
const sameNotes=(a,b)=>a.length===b.length&&a.every((x,k)=>x.t===b[k].t&&x.n===b[k].n&&x.d===b[k].d&&x.v===b[k].v);
function loopNotes(notes,clipBeats,total){
const o=[];for(let s=0;s<total-1e-9;s+=clipBeats)for(const n of notes)if(s+n.t<total-1e-9)o.push({t:r4(s+n.t),d:n.d,n:n.n,v:n.v});
return o.sort((a,b)=>a.t-b.t||a.n-b.n);
}
function applyEdits(P,opts){
const Q=Object.assign({},P,{groups:P.groups.map(g=>Object.assign({},g)),segments:P.segments.map(s=>Object.assign({},s))});
const nm=opts.names||{},al=opts.alias||{};
for(const g of Q.groups){
if(Object.prototype.hasOwnProperty.call(nm,g.id)&&String(nm[g.id]).trim())g.name=String(nm[g.id]).trim().slice(0,12);
if(Object.prototype.hasOwnProperty.call(al,g.id)){const t=al[g.id];g.alias=t==null||t===g.id||!Q.groups[t]?null:t;}
}
for(const g of Q.groups)if(g.alias!=null){
const seen=new Set([g.id]);let t=g.alias;
while(t!=null&&Q.groups[t]&&Q.groups[t].alias!=null&&!seen.has(t)){seen.add(t);t=Q.groups[t].alias;}
g.alias=t==null||seen.has(t)||!Q.groups[t]?null:t;
}
for(const s of Q.segments)if(s.group>=0)s.name=Q.groups[s.group].name;
return Q;
}
function toProject(model,P0,opts){
opts=opts||{};
const P=applyEdits(P0,opts);
const M=model.meta,barT=M.barT,tpq=M.tpq,bb=M.beatsPerBar,maxS=clamp(opts.maxS||8,1,64);
const key=keyOf(model.tracks),tmode=opts.transpose==='halbton'?'halbton':'fest';
const mode=opts.mode==='song'?'song':opts.mode==='szenen'?'szenen':'beides';
const al=allocate(model,opts);
const order=mode==='song'?[]:P.groups.filter(g=>g.alias==null).sort((a,b)=>b.bars-a.bars||a.a-b.a),sceneOf=new Map();
order.slice(0,maxS).sort((a,b)=>a.a-b.a).forEach((g,s)=>sceneOf.set(g.id,s));
for(const g of P.groups)if(g.alias!=null&&sceneOf.has(g.alias))sceneOf.set(g.id,sceneOf.get(g.alias));
const nS=Math.min(maxS,order.length);
const scenes=Array.from({length:Math.max(nS,opts.minS||8)},()=>({name:''}));
for(const[gid,s]of sceneOf)if(P.groups[gid].alias==null)scenes[s].name=String(P.groups[gid].name||'Szene '+(s+1)).slice(0,12);
const tracks=[],lanes=[],own={},src=[];let ownN=0,ownFull=0;
const report=[];
const chunk=mode==='song'?songChunks(P,al):{whole:null};
al.slots.forEach((sl,ti)=>{
if(!sl){tracks.push(null);lanes.push([]);src.push([]);return;}
const drum=sl.kind==='drum',ss=sl.src.slice().sort((a,b)=>a.idx-b.idx);
const merged=[];for(const s of ss)for(const n of s.notes)merged.push(n);merged.sort((a,b)=>a.tick-b.tick);
if(drum){const k4=imp4Count(merged);if(k4)al.merged.push('DRUMS: '+k4+(k4===1?' Schlag':' Schläge')+' gleichzeitig auf demselben Pad → je ein lauterer Schlag');}
const one=[{notes:merged}];
const name=(ss.length?ss.map(s=>s.name).join(' + '):'DRUMS').slice(0,24);
const clips=new Array(Math.max(scenes.length,8)).fill(null);
const T={kind:drum?'drum':'synth',name,mute:false,sound:sl.snd.sound,clips,role:drum?'drums':sl.role||'andere',med:drum?0:medPitch(ss)};
if(sl.mel)T.mel=true;
if(!drum){T.follow=false;T.os=false;if(tmode==='halbton')T.xs=1;}
if(ss.length&&ss.every(s=>s.mute))T.mute=true;
if(ss.length===1&&ss[0].volume!==1)T.mix={vol:r3(Math.sqrt(clamp(ss[0].volume,0,1))),pan:r3(clamp(ss[0].pan,-1,1))};
for(const g of P.groups){
const s=sceneOf.get(g.id);if(s==null||g.alias!=null)continue;
let per=0;for(const x of ss){const kk=P.sounding.indexOf(x.idx);if(kk>=0)per=Math.max(per,g.per[kk]);}
if(!per||g.len%per)per=Math.min(g.len,64);
const notes=notesIn(one,g.a*barT,(g.a+per)*barT,barT,tpq,drum);
if(notes.length)clips[s]={len:per,key:{root:key.root,scale:key.scale},notes};
}
const lane=[];
if(mode!=='szenen')for(const seg of chunk.whole||P.segments){
const s=seg.group>=0?sceneOf.get(seg.group):null;
for(let A=seg.a;A<seg.a+seg.len;A+=64){
const L=Math.min(64,seg.a+seg.len-A);
const actual=notesIn(one,A*barT,(A+L)*barT,barT,tpq,drum);
if(!actual.length){if(!lane.length||lane[lane.length-1].slot!==-1)lane.push({bar:A,slot:-1});continue;}
const sc=s!=null?clips[s]:null,off=(A-seg.a)*bb;
if(sc&&A===seg.a&&sameNotes(loopNotes(sc.notes,sc.len*bb,L*bb),actual)){const pv=lane[lane.length-1];lane.push(pv&&pv.slot===s?{bar:A,slot:s,re:1}:{bar:A,slot:s});continue;}
if(sc&&A>seg.a&&sameNotes(loopNotes(sc.notes,sc.len*bb,off+L*bb).filter(n=>n.t>=off-1e-9).map(n=>({t:r4(n.t-off),d:n.d,n:n.n,v:n.v})),actual)){continue;}
if(ownN>=256){ownFull++;continue;}
const id='c'+(++ownN),fs=s!=null?s:nearestScene(P,seg,sceneOf);
own[id]={len:L,key:{root:key.root,scale:key.scale},notes:actual,from:{t:ti,s:fs,bar:A,e:null}};
lane.push({bar:A,slot:fs,own:id});
}
}
if(lane.length&&lane[lane.length-1].slot!==-1)lane.push({bar:P.bars,slot:-1});
while(lane.length&&lane[0].slot===-1&&lane[0].bar===0&&lane.length===1)lane.shift();
tracks.push(T);lanes.push(lane);src.push(ss.map(s=>s.busId));
report.push({spur:ti,name,quelle:ss.map(s=>s.name),status:sl.snd.status,...sl.snd.rep});
});
const marks=P.segments.filter(s=>s.group>=0).map(s=>({a:s.a,len:s.len,name:String(s.name||'').slice(0,12),part:sceneOf.has(s.group)?'S'+(sceneOf.get(s.group)+1):null}));
const helperRep=model.tracks.filter(t=>t.helper).map(t=>({name:t.name,art:t.helper,regionen:t.regions.length}));
const audioRep=model.tracks.filter(t=>t.type==='audio'&&t.regions.length).map(t=>t.name);
const warn=model.warn.slice();
if(order.length>maxS)warn.push(order.length+' Teile, '+maxS+' Szenen: '+(mode==='szenen'?'die übrigen '+(order.length-maxS)+' Teile haben keine Szene':'die übrigen spielen als eigene Song-Clips'));
if(ownFull)warn.push('Höchstens 256 eigene Song-Clips – '+ownFull+' Stücke fehlen im Song');
if(audioRep.length)warn.push('Audio-Spuren brauchen die WAVs (ZIP): '+audioRep.join(', '));
return{
format:'xla-1',mode,bpm:M.bpm,ts:M.ts,key:{root:key.root,scale:key.scale},
transpose:tmode,xs:tmode==='halbton',settings:null,
tracks,src,scenes:scenes.slice(0,Math.max(8,nS)),
song:mode==='szenen'?null:{bars:P.bars,lanes,own,marks,xp:[],carrier:[]},
sceneOf:[...sceneOf].map(([g,s])=>[g,s]),
need:{tracks:al.need,tracksAfterMerge:al.needAfterMerge,scenes:order.length,own:ownN},
report:{tracks:report,merged:al.merged,gone:al.gone,helper:helperRep,audio:audioRep,warn,keyConf:key.conf}
};
}
function songChunks(P,al){
const nt=al.slots.filter(Boolean).length;let n=0;
for(const s of P.segments)n+=Math.ceil(s.len/64);
if(n*nt<=200)return{whole:null};
const out=[];for(let a=0;a<P.bars;a+=64)out.push({a,len:Math.min(64,P.bars-a),group:-1});
return{whole:out};
}
function nearestScene(P,seg,sceneOf){let best=0,bl=1e9;for(const[gid,s]of sceneOf){const d=Math.abs(P.groups[gid].len-seg.len);if(d<bl){bl=d;best=s;}}return best;}
function summary(model,P,opts){
opts=opts||{};
const L=lanesOf(model,opts),cap=clamp(opts.maxT||8,2,64)-1;
const lanes=L.lanes.map((l,k)=>({ids:l.ids,names:l.src.map(s=>s.name),notes:laneNotes(l),role:l.role,on:k<cap,rank:k,first:l.src[0].idx}))
.sort((a,b)=>a.first-b.first);
const tr=model.tracks.map(t=>({id:t.busId,name:t.name,type:t.type,kind:t.kind,role:t.role,voice:t.voice||null,notes:t.notes.length,
sounding:t.sounding,helper:t.helper,mute:t.mute,empty:t.empty,noOutput:t.noOutput,regions:t.regions.length}));
return{meta:model.meta,warn:model.warn,parts:{bars:P.bars,segments:P.segments,groups:P.groups.map(g=>({id:g.id,name:g.name,len:g.len,a:g.a,count:g.count,bars:g.bars,alias:g.alias})),named:P.named},
tracks:tr,lanes,drums:L.drums.map(d=>d.name),drumKit:L.drums.length?soundFor(L.drums.find(d=>d.cmd)||L.drums[0]).sound.factory:'',drumMap:L.drums.filter(d=>d.cmd).map(d=>d.name),merged:L.merged,cap,key:keyOf(model.tracks)};
}
function importCbp(u8,opts){
opts=opts||{};
const t0=Date.now(),model=read(u8 instanceof Uint8Array||u8 instanceof ArrayBuffer?new Uint8Array(u8):u8),t1=Date.now();
let P=parts(model,opts);
if(opts.mode==='loop'){
P=Object.assign({},P,{segments:[{a:0,len:P.bars,group:0,name:'Loop',sim:1}],groups:[{id:0,name:'Loop',len:P.bars,a:0,count:1,bars:P.bars,per:P.sounding.map(()=>Math.min(P.bars,64)),alias:null}]});
}
const t2=Date.now(),proj=toProject(model,P,Object.assign({},opts,{mode:opts.mode==='loop'?'beides':opts.mode})),t3=Date.now();
proj.ms={read:t1-t0,parts:t2-t1,project:t3-t2};
proj.parts=P;proj.meta=model.meta;
return proj;
}
const DOCS=new Map();
function handle(m){
if(m.op==='open'){
const t0=Date.now(),model=read(new Uint8Array(m.buf)),t1=Date.now(),P=parts(model,m.opts||{}),t2=Date.now();
DOCS.clear();DOCS.set(m.doc,{model,P});
const s=summary(model,P,m.opts||{});s.ms={read:t1-t0,parts:t2-t1};return s;
}
if(m.op==='build'){
const d=DOCS.get(m.doc);if(!d)throw new Error('Datei nicht mehr offen – bitte neu wählen');
const t0=Date.now(),r=toProject(d.model,d.P,m.opts||{});r.ms={project:Date.now()-t0};return r;
}
if(m.op==='close'){DOCS.delete(m.doc);return true;}
throw new Error('unbekannter Auftrag');
}
const API={decode,unwrap,isCbp,cborDecode,read,parts,toProject,importCbp,keyOf,retroParams,vaSound,soundFor,drumNote,allocate,lanesOf,summary,applyEdits,voiceRole,handle};
if(typeof module!=='undefined'&&module.exports)module.exports=API;else root.XLACore=API;
})(typeof self!=='undefined'?self:this);
