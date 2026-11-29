const {render,load,sqmk}=require('./nrender.cjs');const {env,peaks}=require('./lpc.cjs');
const W=load(process.argv[2]);const M=sqmk(W.html);
const mk=c1=>{const p=M.init();const T=p.t[0];T.o1.w=8;T.o1.c1=c1;return M.normMk(p);};
for(const [v,c1,F] of [['i',63.5,270],['u',127,300],['o',95.25,570]])for(const note of[36,48]){
 const r=render(W,{mk:mk(c1),ev:[[0,'on',note,.8],[1.9,'off',note]],sec:2,seed:1});const row=[];
 for(const o of[10,12,14,18])for(const pre of[0,.5,.9,.97]){const E=env(r.l,24000,48000,48000,o,pre),P=peaks(E,150,1200,2);let b=P.reduce((a,f)=>Math.abs(f-F)<Math.abs(a-F)?f:a,1e9);row.push(o+'/'+pre+':'+Math.round(b));}
 console.log(v,note,row.join(' '));}
