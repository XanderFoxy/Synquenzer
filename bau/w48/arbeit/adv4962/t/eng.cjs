const {render,load,sqmk}=require('./nrender.cjs');
const A=load(process.argv[2]),B=load(process.argv[3]);const MA=sqmk(A.html),MB=sqmk(B.html);
const ev=[[0,'on',48,.9],[0,'on',55,.7],[.05,'on',64,.8],[.5,'off',48],[.5,'off',55],[.6,'off',64],[.65,'on',72,.6],[.9,'off',72]];
const L=[];
for(const eng of[0,1,2,4,5]){try{const ra=render(A,{eng,ev,sec:1,seed:3}),rb=render(B,{eng,ev,sec:1,seed:3});let d=0,e=0;for(let i=0;i<ra.l.length;i++){d=Math.max(d,Math.abs(ra.l[i]-rb.l[i]),Math.abs(ra.r[i]-rb.r[i]));e+=ra.l[i]*ra.l[i];}L.push('eng '+eng+': max|d| '+d+' (Energie '+e.toFixed(2)+')');}catch(x){L.push('eng '+eng+': '+String(x.message).slice(0,80));}}
// Falter in Mehrklang (mode 1) + Typwechsel mit Falter: nur Abstand (nicht bitgleich erwartet)
console.log(L.join('\n'));
