// Formant: Pegel, Spektralhuelle (Teiltoene), Spitzen je Vokal
const {render,load,sqmk}=require('./nrender.cjs');const A=require('./ana.cjs');
const W=load(process.argv[2]);const M=sqmk(W.html);const sr=48000;
const VOW={a:[730,1090,2440,3400],e:[530,1840,2480,3500],i:[270,2290,3010,3700],o:[570,840,2410,3300],u:[300,870,2240,3300]};
const mk=(c1,w)=>{const p=M.init();const T=p.t[0];T.o1.w=w==null?8:w;T.o1.c1=c1;return M.normMk(p);};
const note=+(process.argv[3]||48);
const saw=render(W,{mk:mk(0,0),ev:[[0,'on',note,.8],[1.9,'off',note]],sec:2,seed:1});const ls=A.rms(saw.l,24000,72000);
for(const [v,c1] of [['a',0],['e',32],['i',64],['o',95],['u',127]]){
 const r=render(W,{mk:mk(c1),ev:[[0,'on',note,.8],[1.9,'off',note]],sec:2,seed:1});
 const l=A.rms(r.l,24000,72000);const N=1<<15;const P=A.spec(r.l,30000,N,'bh');const f0=440*Math.pow(2,(note-69)/12);
 const H=[];for(let h=1;h*f0<5000;h++)H.push([h*f0,10*Math.log10(A.harm(P,f0,h,sr,N)+1e-30)]);
 const mx=Math.max(...H.map(x=>x[1]));
 // lokale Maxima
 const pk=[];for(let i=1;i<H.length-1;i++)if(H[i][1]>H[i-1][1]&&H[i][1]>=H[i+1][1]&&H[i][1]>mx-40){const a=H[i-1][1],b=H[i][1],c=H[i+1][1],d=.5*(a-c)/(a-2*b+c);pk.push(Math.round(Math.exp(Math.log(H[i][0])+d*Math.log((H[i+1][0])/H[i][0]))))}
 console.log(v,'Pegel gg. Saege',A.db(l/ls).toFixed(1),'dB · Spitzen',pk.join(' '),'· Soll',VOW[v].join(' '),' · Huelle',H.slice(0,30).map(x=>Math.round(x[1]-mx)).join(','));
}
