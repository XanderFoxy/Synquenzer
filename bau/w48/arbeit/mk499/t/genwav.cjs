// Test-Dateien: synthetische Aufnahmen (eigene Kette, Rauschen), WAV 16/24/32f, AIFF 16/24, Sammel-Datei, falsches Format
const fs=require('fs'),path=require('path');const D=path.join(__dirname,'wav');
const H=f=>(1/Math.sqrt(1+Math.pow(f/9000,2)))*((f/10)/Math.sqrt(1+Math.pow(f/10,2)));
const wave=(n)=>{const A=[0],P=[0];for(let k=1;k<=200;k++){if(n===0){A.push(2/(Math.PI*k));P.push(0);}else{A.push(Math.pow(k,-1.2-(n%5)*.15)*(1+.5*Math.sin(k*n*.7))*.6);P.push((k*k*.37*n)%6.283);}}return{A,P};};
function tones(n,sr,o){o=o||{};const g=o.g||.3,lead=o.lead==null?.5:o.lead,tail=o.tail==null?.8:o.tail,ms=o.notes||[24,36,48,60,72,84,96],len=Math.round((lead+ms.length*3+tail)*sr),x=new Float32Array(len),W=wave(n);
ms.forEach((m,j)=>{const f=440*Math.pow(2,(m-69)/12),t0=Math.round((lead+j*3)*sr),N=Math.round(2*sr);for(let k=1;k<W.A.length;k++){const fk=k*f;if(fk>.47*sr)break;const a=W.A[k]*g*H(fk);if(a<1e-7)continue;const om=2*Math.PI*fk/sr;
for(let i=0;i<N;i++){const e=i<96?i/96:i>N-480?(N-i)/480:1;x[t0+i]+=a*e*Math.sin(om*i+W.P[k]);}}});
let z=99;for(let i=0;i<len;i++){z=(z*1103515245+12345)>>>0;x[i]+=(z/4294967296-.5)*2e-4;}return x;}
function wav(file,chs,sr,bits,float){const n=chs[0].length,c=chs.length,bps=bits/8,data=Buffer.alloc(n*c*bps);let o=0;
for(let i=0;i<n;i++)for(let k=0;k<c;k++){const v=Math.max(-1,Math.min(1,chs[k][i]));if(float){data.writeFloatLE(v,o);}else if(bits===16)data.writeInt16LE(Math.round(v*32767),o);else if(bits===24){const u=Math.round(v*8388607);data.writeIntLE(u,o,3);}o+=bps;}
const h=Buffer.alloc(44);h.write('RIFF',0);h.writeUInt32LE(36+data.length,4);h.write('WAVE',8);h.write('fmt ',12);h.writeUInt32LE(16,16);h.writeUInt16LE(float?3:1,20);h.writeUInt16LE(c,22);h.writeUInt32LE(sr,24);h.writeUInt32LE(sr*c*bps,28);h.writeUInt16LE(c*bps,32);h.writeUInt16LE(bits,34);h.write('data',36);h.writeUInt32LE(data.length,40);
fs.writeFileSync(path.join(D,file),Buffer.concat([h,data]));}
function ext80(v){const b=Buffer.alloc(10);let e=Math.floor(Math.log2(v)),m=v/Math.pow(2,e);b.writeUInt16BE(e+16383,0);const hi=Math.floor(m*Math.pow(2,31)),lo=Math.round((m*Math.pow(2,31)-hi)*Math.pow(2,32));b.writeUInt32BE(hi>>>0,2);b.writeUInt32BE(lo>>>0,6);return b;}
function aiff(file,chs,sr,bits){const n=chs[0].length,c=chs.length,bps=bits/8,data=Buffer.alloc(n*c*bps);let o=0;
for(let i=0;i<n;i++)for(let k=0;k<c;k++){const v=Math.max(-1,Math.min(1,chs[k][i]));if(bits===16)data.writeInt16BE(Math.round(v*32767),o);else data.writeIntBE(Math.round(v*8388607),o,3);o+=bps;}
const comm=Buffer.alloc(26);comm.write('COMM',0);comm.writeUInt32BE(18,4);comm.writeUInt16BE(c,8);comm.writeUInt32BE(n,10);comm.writeUInt16BE(bits,14);ext80(sr).copy(comm,16);
const ss=Buffer.alloc(16);ss.write('SSND',0);ss.writeUInt32BE(8+data.length,4);ss.writeUInt32BE(0,8);ss.writeUInt32BE(0,12);
const body=Buffer.concat([Buffer.from('AIFF'),comm,ss,data]);const hd=Buffer.alloc(8);hd.write('FORM',0);hd.writeUInt32BE(body.length,4);fs.writeFileSync(path.join(D,file),Buffer.concat([hd,body]));}
const mode=process.argv[2]||'all';
if(mode==='all'){
const t=tones(0,48000,{notes:[60],g:.35});wav('test.wav',[t],48000,16);
wav('leise.wav',[tones(0,48000,{notes:[60],g:.01})],48000,16);
wav('stille.wav',[(()=>{const x=new Float32Array(10.5*48000);let z=3;for(let i=0;i<x.length;i++){z=(z*1103515245+12345)>>>0;x[i]=(z/4294967296-.5)*2e-4;}return x;})()],48000,16);
aiff('ref-saege.aif',[tones(0,44100)],44100,24);
const w1=tones(1,48000),z1=new Float32Array(w1.length);wav('sw-01.wav',[z1,w1],48000,32,true);
aiff('sw-02.aiff',[tones(2,48000)],48000,16);
wav('meine aufnahme.wav',[tones(3,48000)],48000,24);
const G=[];for(let j=0;j<8;j++){G.push(tones(9+j,44100,{lead:j?0:.5,tail:j<7?3.5:.8}));}let L=0;for(const g of G)L+=g.length;const all=new Float32Array(L);let o=0;for(const g of G){all.set(g,o);o+=g.length;}wav('sw-09-16.wav',[all],44100,16);
fs.writeFileSync(path.join(D,'sprachmemo.m4a'),Buffer.concat([Buffer.from([0,0,0,32]),Buffer.from('ftypM4A '),Buffer.alloc(200)]));
// Fake-Mikrofon: Bezug (Säge) mit langer Stille vorn und hinten
wav('fake-ref.wav',[tones(0,48000,{lead:3,tail:3})],48000,16);
}
console.log(fs.readdirSync(D).map(f=>f+' '+fs.statSync(path.join(D,f)).size).join('\n'));
