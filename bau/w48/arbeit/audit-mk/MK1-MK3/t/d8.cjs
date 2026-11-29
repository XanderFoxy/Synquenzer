const {sqmk,load}=require('./wkload.cjs');const W=load(__dirname+'/../www/index.html');const M=sqmk(W.html);
let seed=99;const rnd=()=>{seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff;};
const paths=[];(function walk(o,pre){for(const k in o){const v=o[k],p=pre?pre+'.'+k:k;if(Array.isArray(v)&&typeof v[0]==='number')paths.push(p);else if(v&&typeof v==='object')walk(v,p);else if(typeof v==='number')paths.push(p);}})(M.init(),'');
let bad=0,nonInt=0,unk=0,idem=0,ex=[];
for(let n=0;n<1000;n++){const p=JSON.parse(JSON.stringify(M.init()));
 for(const path of paths){if(rnd()<.5)continue;const parts=path.split('.');let o=p;for(let k=0;k<parts.length-1;k++)o=o[parts[k]];const last=parts[parts.length-1];const r=rnd();o[last]=Array.isArray(o[last])?o[last].map(()=>(rnd()-.5)*1000):r<.1?NaN:r<.2?'x':r<.3?null:(rnd()-.5)*1000;}
 p.zz=1;p.t[0].qq=2;p.t[0].f.ww=3;const q=M.normMk(p);
 if('zz' in q||'qq' in q.t[0]||'ww' in q.t[0].f)unk++;
 for(const path of paths){const v=M.mkPathGet(q,path);const rg=M.mkRange(path);if(rg&&typeof v==='number'){if(!(v>=rg[0]&&v<=rg[1])){bad++;if(ex.length<5)ex.push(path+'='+v+' '+JSON.stringify(rg));}if(rg[2]!==undefined&&Number.isInteger(rg[0])&&!Number.isInteger(v)){nonInt++;if(ex.length<8)ex.push('nonint '+path+'='+v);}}}
 if(JSON.stringify(M.normMk(JSON.parse(JSON.stringify(q))))!==JSON.stringify(q))idem++;}
console.log('MK1-01 normMk 1000 Zufalls-Patches: ausserhalb '+bad+', nicht ganzzahlig '+nonInt+', unbekannte Schluessel behalten '+unk+', nicht idempotent '+idem+(ex.length?' · '+ex.join(' | '):''));
console.log('Pfade',paths.length,'mkRange Beispiel t.0.o1.w',JSON.stringify(M.mkRange('t.0.o1.w')),'t.0.f.cut',JSON.stringify(M.mkRange('t.0.f.cut')));
