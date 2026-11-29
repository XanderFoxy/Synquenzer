// gleicher Prozess, abwechselnd: Konfigurationen "datei:cfg" ; Ausgabe Median und Minimum (ms je 10 s, ohne Leerlauf)
const {render,load,sqmk}=require('./nrender.cjs');
const ch4=[48,55,60,64],ch8=[36,43,48,52,55,60,64,67];
const evOf=ch=>{const e=[];for(let t=0;t<10;t+=.5)for(const n of ch){e.push([t,'on',n,.8]);e.push([t+.45,'off',n]);}return e;};
const W={},Mm={};const specs=process.argv.slice(3),rounds=+process.argv[2];
const mkCfg=(M,cfg)=>{const pm=f=>{const p=M.init(),T=p.t[0];T.f.cut=80;T.f.res=60;T.mix.o2=90;T.o2.w=1;f&&f(T,p);return M.normMk(p);};
 return({kern:()=>[pm(),ch4],fmt:()=>[pm(T=>{T.o1.w=8;T.o1.c1=64;}),ch4],stimm:()=>[pm(T=>{T.o1.w=4;T.o1.c1=64;}),ch4],eg3:()=>[pm(T=>{T.p[0]={s:8,d:4,i:30};T.e3.d=60;}),ch4],
 k8:()=>[pm((T,p)=>{p.vmax=8;}),ch8],k4of8:()=>[pm(),ch8],fmt8:()=>[pm((T,p)=>{p.vmax=8;T.o1.w=8;T.o1.c1=64;}),ch8],fold:()=>[pm(T=>{T.drv.typ=3;T.drv.amt=90;}),ch4],soft:()=>[pm(T=>{T.drv.typ=1;T.drv.amt=90;}),ch4],hard:()=>[pm(T=>{T.drv.typ=2;T.drv.amt=90;}),ch4],ser:()=>[pm(T=>{T.f2.type=1;T.fr=1;}),ch4]})[cfg]();};
const jobs=specs.map(s=>{const [f,c]=s.split(':');if(!W[f]){W[f]=load(f);Mm[f]=sqmk(W[f].html);}const [mk,ch]=mkCfg(Mm[f],c);return{s,w:W[f],mk,ev:evOf(ch),r:[]};});
for(const j of jobs){render(j.w,{mk:j.mk,ev:j.ev.slice(0,80),sec:2});render(j.w,{mk:j.mk,ev:[],sec:2});}
for(let i=0;i<rounds;i++)for(const j of (i%2?jobs.slice().reverse():jobs)){const a=render(j.w,{mk:j.mk,ev:j.ev,sec:10}).ms,b=render(j.w,{mk:j.mk,ev:[],sec:10}).ms;j.r.push(a-b);}
for(const j of jobs){const s=j.r.slice().sort((a,b)=>a-b);console.log(j.s.split('/').pop(),'median',s[s.length>>1].toFixed(1),'min',s[0].toFixed(1));}
