
const vl2Asc=s=>{const a=[];for(const ch of String(s))a.push(ch.charCodeAt(0)&255);return a;};
function vl2Chunks(P){
const parts=[],chunk=(id,b)=>{const o=new Uint8Array(8+b.length+(b.length&1)),dv=new DataView(o.buffer);o.set(vl2Asc(id),0);dv.setUint32(4,b.length,true);o.set(b,8);parts.push(o);};
{const b=new Uint8Array(602),dv=new DataView(b.buffer),d=new Date();
b.set(vl2Asc('Synquenzer'),0);b.set(vl2Asc('Synquenzer'),256);b.set(vl2Asc(d.getFullYear()+'-'+z2(d.getMonth()+1)+'-'+z2(d.getDate())),320);b.set(vl2Asc(z2(d.getHours())+':'+z2(d.getMinutes())+':'+z2(d.getSeconds())),330);
dv.setUint32(338,0,true);dv.setUint32(342,0,true);dv.setUint16(346,1,true);chunk('bext',b);}
const cues=(P.k>0?[{id:1,pos:0,txt:'Vorlauf'}]:[]).concat([{id:2,pos:P.cue1,txt:'1'}]);
{const b=new Uint8Array(4+24*cues.length),dv=new DataView(b.buffer);dv.setUint32(0,cues.length,true);
cues.forEach((q,i)=>{const o=4+24*i;dv.setUint32(o,q.id,true);dv.setUint32(o+4,q.pos,true);b.set(vl2Asc('data'),o+8);dv.setUint32(o+20,q.pos,true);});chunk('cue ',b);}
{const sub=cues.map(q=>{const t=vl2Asc(q.txt).concat([0]),L=4+t.length,b=new Uint8Array(8+L+(L&1)),dv=new DataView(b.buffer);b.set(vl2Asc('labl'),0);dv.setUint32(4,L,true);dv.setUint32(8,q.id,true);b.set(t,12);return b;});
const b=new Uint8Array(4+sub.reduce((a,x)=>a+x.length,0));b.set(vl2Asc('adtl'),0);let o=4;for(const x of sub){b.set(x,o);o+=x.length;}chunk('LIST',b);}
{const b=new Uint8Array(60),dv=new DataView(b.buffer);dv.setUint32(8,Math.round(1e9/P.sr),true);dv.setUint32(12,60,true);dv.setUint32(28,1,true);
dv.setUint32(44,P.loop[0],true);dv.setUint32(48,Math.max(P.loop[0],P.loop[1]-1),true);chunk('smpl',b);}
{const b=new Uint8Array(24),dv=new DataView(b.buffer),td=tsOf(P.ts);
dv.setUint32(0,4,true);dv.setUint16(4,60,true);dv.setUint16(6,0x8000,true);dv.setUint32(12,Math.round(P.beats*td.d/4),true);dv.setUint16(16,td.d,true);dv.setUint16(18,td.n,true);dv.setFloat32(20,P.bpm,true);chunk('acid',b);}
const out=new Uint8Array(parts.reduce((a,x)=>a+x.length,0));let o=0;for(const x of parts){out.set(x,o);o+=x.length;}
return out;
}
async function vl2WavWriteX(nch,P,bits){
const n=P.n,sr=P.sr,by=bits>>3,blk=nch*by,dl=n*blk,pad=dl&1,ext=vl2Chunks(P),out=new Uint8Array(44+dl+pad+ext.length),dv=new DataView(out.buffer);
out.set(vl2Asc('RIFF'),0);dv.setUint32(4,out.length-8,true);out.set(vl2Asc('WAVEfmt '),8);dv.setUint32(16,16,true);dv.setUint16(20,1,true);dv.setUint16(22,nch,true);
dv.setUint32(24,sr,true);dv.setUint32(28,sr*blk,true);dv.setUint16(32,blk,true);dv.setUint16(34,bits,true);out.set(vl2Asc('data'),36);dv.setUint32(40,dl,true);
const g=P.get,I16=bits===16?new Int16Array(out.buffer,44,n*nch):null;
for(let j0=0;j0<n;j0+=32768){
const e=Math.min(n,j0+32768);
for(let j=j0;j<e;j++)for(let c=0;c<nch;c++){
let v=g(c,j);v=v>1?1:v<-1?-1:v||0;
if(I16)I16[j*nch+c]=Math.round(v*32767);
else{const q=Math.round(v*8388607),o=44+(j*nch+c)*3;out[o]=q&255;out[o+1]=(q>>8)&255;out[o+2]=(q>>16)&255;}
}
if(e<n){await vvYield();if(VA1.job&&VV.cancel)throw new Error('abgebrochen');}
}
out.set(ext,44+dl+pad);
return out;
}
function vl2KeyTxt(k){k=k||S.key;const N=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];return N[((k.root|0)%12+12)%12]+(k.scale==='aeolian'?'m':k.scale==='ionian'?'':'-'+String(k.scale||'').slice(0,3));}
function vl2TagX(P){P=P||VL2.last;if(!P)return'';const td=tsOf(P.ts);return'_'+ggbBpmTxt(P.bpm)+'bpm_'+td.n+'-'+td.d+'_'+vl2KeyTxt(P.key)+(P.fass==='B'?'_LOOP'+P.N:'_VL'+P.k);}
async function vl2SongWavX(r){
const sp=60/r.bpm,sr=r.sr,bpb=g10aBpb(),song=S.song,leadB=(r.lead||0)/sp,songB=r.songSec/sp,i1=Math.round((r.lead||0)*sr);
const bEnd=tkPlain()?4:barLen(Math.max(0,(r.b||song.bars)-1)),base={sr,bpm:r.bpm,ts:S.ts||'4/4',key:S.key,fass:VL2.fass,N:(r.b||song.bars)-(r.a||0),k:Math.round(leadB/bpb)};
let P;
if(VL2.fass==='B'){
const n=Math.round(songB*sp*sr);
P=Object.assign(vl2FoldMake(r.ch,{i1,n,segN:n,pickN:i1,tailS:i1+n,tailN:Math.max(0,r.n-i1-n),sr}),base,{cue1:0,loop:[0,n],beats:songB,k:0});
}else{
const n=Math.round((leadB+songB+2*bEnd)*sp*sr),fo=Math.round(.05*sr),src=r.ch,rn=r.n;
P=Object.assign({n,get:(c,j)=>(j>=rn?0:rn>n&&j>n-fo?src[c][j]*(n-j)/fo:src[c][j])},base,{cue1:i1,loop:[i1,i1+Math.round(songB*sp*sr)],beats:leadB+songB+2*bEnd});
}
VL2.last={fass:P.fass,k:P.k,N:P.N,n:P.n,cue1:P.cue1,sr,bpm:P.bpm,ts:P.ts,key:P.key,loop:P.loop.slice(),lead:r.lead||0};
return vl2WavWriteX(2,P,16);
}
function vl2Va1HtmlX(song,busy){
const k=song?vl2SongBars(S.song):0,A=VL2.fass!=='B';
const B=(v,t)=>`<button class="mbtn rb${(v==='A')===A?' on':''}" data-va="vl2${v}" aria-pressed="${(v==='A')===A}"${busy?' disabled':''}>${t}</button>`;
return'<div class="va1tr wg-va1wc" role="group" aria-label="Vorlauf"><span class="small">Vorlauf:</span>'+B('A','Mit Vorlauf')+B('B','Loop rund')+
`<span class="small">${esc(A?(k?'Datei beginnt '+k+(k===1?' Takt':' Takte')+' vor der 1':'Datei beginnt auf der 1'):'genau '+(song?S.song.bars:0)+' Takte, Auftakt am Ende')}</span></div>`;
}
function vl2ClipPlanX(x,fass){
const a=x.a,c=x.clip,buf=a&&tkPlayBuf(a.take,a);if(!buf||!c)return null;
const sr=buf.sampleRate,sp=spb(),d=a.vt&&typeof vtrData==='function'?vtrData(buf,a):buf.getChannelData(0),L=clipB(c),bpb=L/c.len,g=isNum(a.gain)?a.gain:1;
const pre=g3PreOf(a),post=g3PostOf(a),k=vl2ClipBars(null,a,bpb),i1=Math.round(a.in*sr),iOut=Math.round(a.out*sr),segN=Math.min(iOut-i1,Math.round(L*sp*sr));
const base={sr,bpm:S.bpm,ts:c.ts||S.ts||'4/4',key:c.key,fass,N:c.len,k:fass==='B'?0:k};
if(fass==='B'){const n=Math.round(L*sp*sr);return Object.assign(vl2FoldMake([d],{i1,n,segN,pickN:Math.round((vl3Sec(c,a)||pre)*sr),tailS:iOut,tailN:Math.round(post*sr),sr,g,fix:vl3Sec(c,a)>0}),base,{cue1:0,loop:[0,n],beats:L});}
const kN=Math.round(k*bpb*sp*sr),n=Math.round((k*bpb+L+bpb)*sp*sr),i0=i1-kN,pS=i1-Math.round(pre*sr),pE=Math.min(iOut,i1+segN)+Math.round(post*sr),f5=Math.round(.005*sr),f10=Math.round(.01*sr);
return Object.assign({n,get:(ch,j)=>{const s=i0+j;if(s<pS||s>=pE||s<0||s>=d.length)return 0;let v=d[s]*g;if(s<pS+f5)v*=(s-pS)/f5;if(s>pE-f10)v*=(pE-s)/f10;return v;}},base,{cue1:kN,loop:[kN,kN+Math.round(L*sp*sr)],beats:k*bpb+L+bpb});
}
async function vl2ClipBytesX(r,fass){
const x=tkRef(r);if(!x||!x.clip)return null;
const P=vl2ClipPlanX(x,fass==='B'?'B':'A');if(!P){tkLoad(x.a.take);return null;}
const bytes=await vl2WavWriteX(1,P,24);
VL2.lastClip={fass:P.fass,k:P.k,N:P.N,n:P.n,sr:P.sr,cue1:P.cue1,loop:P.loop.slice(),bytes:bytes.length,name:va1Safe(S.tracks[r.t].name)+'_Szene'+(r.s+1)+vl2TagX(P)};
return bytes;
}
async function vl2ClipWavX(r,fass){
const bytes=await vl2ClipBytesX(r,fass);if(!bytes){toast('Take lädt – gleich noch einmal');return false;}
return deliver('synquenzer-'+VL2.lastClip.name,bytes,'wav',fass==='B'?'Clip · Loop rund':'Clip mit Vorlauf');
}
function vl2ReadWavX(u8){
try{
if(u8.length<12)return null;
const dv=new DataView(u8.buffer,u8.byteOffset,u8.byteLength),s=(o,n)=>String.fromCharCode(...u8.subarray(o,o+n));
if(s(0,4)!=='RIFF'||s(8,4)!=='WAVE')return null;
const r={sr:0,bpm:0,ts:null,cues:{},lab:{}};let o=12;
while(o+8<=u8.length){
const id=s(o,4),len=dv.getUint32(o+4,true),b=o+8;
if(id==='fmt ')r.sr=dv.getUint32(b+4,true);
else if(id==='acid'&&len>=24){r.bpm=dv.getFloat32(b+20,true);r.ts=dv.getUint16(b+18,true)+'/'+dv.getUint16(b+16,true);}
else if(id==='cue '){const nq=dv.getUint32(b,true);for(let q=0;q<nq&&b+4+24*q+24<=u8.length;q++)r.cues[dv.getUint32(b+4+24*q,true)]=dv.getUint32(b+4+24*q+4,true);}
else if(id==='LIST'&&s(b,4)==='adtl'){let p=b+4;while(p+12<=b+len){const sid=s(p,4),sl=dv.getUint32(p+4,true);if(sid==='labl'){let t='';for(let q=p+12;q<p+8+sl&&u8[q];q++)t+=String.fromCharCode(u8[q]);r.lab[dv.getUint32(p+8,true)]=t;}p+=8+sl+(sl&1);}}
o=b+len+(len&1);
}
for(const id in r.lab)if(r.lab[id]==='1'&&r.cues[id]!=null)r.one=r.cues[id];
return r;
}catch(e){return null;}
}
function vl2ImpHintX(c,ab){
const x=ab&&ab.byteLength?vl2ReadWavX(new Uint8Array(ab)):null;
if(!x||!(x.bpm>=40&&x.bpm<=240)||x.one==null||!x.sr)return;
c.vl2={bpm:+x.bpm.toFixed(2),ts:x.ts,t1:x.one/x.sr};
if(!c.known)c.known=c.vl2.bpm;
}
function vl2ImpApply(c){const v=c.vl2;c.bpm=v.bpm;if(IMP1_TS.includes(v.ts))c.ts=v.ts;c.t1=v.t1;if(c.r)c.r.frage=false;}
function vl2ImpTxt(c){if(c.st!=='fertig')return'';const G=imp1Geo(c);return' · '+(G.k?'Vorlauf '+G.k+(G.k===1?' Takt':' Takte')+' · ':'')+'Tempo aus der Datei';}
