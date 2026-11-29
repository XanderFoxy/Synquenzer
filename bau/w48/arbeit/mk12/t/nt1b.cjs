// Bitgleich alt/neu: Zufallsklaenge mit allen MK1-MK11-Feldern (F2, ROUTING, DRIVE, Seq-Ziele bis 36, Dual/Split, Unison, vmax 4), neue Felder neutral
const {render,load,sqmk}=require('./nrender.cjs');
const A=load(process.argv[2]),B=load(process.argv[3]);const MA=sqmk(A.html),MB=sqmk(B.html);
let seed=777;const rnd=()=>{seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff;};const ri=(a,b)=>Math.round(a+(b-a)*rnd());
const ev=[[0,'on',48,.9],[0,'on',55,.7],[.05,'on',64,.8],[.08,'on',67,.6],[.5,'off',48],[.5,'off',55],[.6,'off',64],[.65,'on',72,.6],[.7,'off',67],[.9,'off',72]];
let worst=0,n=0;
for(let k=0;k<80;k++){
 const p=MA.init(),T=p.t[0];
 T.o1.w=ri(0,7);T.o1.c1=ri(0,127);T.o1.c2=ri(0,127);T.o2.w=ri(0,2);T.o2.mod=ri(0,3);T.o2.semi=ri(-12,12);T.mix.o2=ri(0,127);T.mix.n=ri(0,60);
 T.f.type=ri(0,3);T.f.cut=ri(20,127);T.f.res=ri(0,120);T.f.eg=ri(-63,63);T.a.dist=ri(0,1);T.e1.d=ri(0,127);T.e2.r=ri(0,60);T.e1.rst=ri(0,1);
 T.p=[{s:ri(0,7),d:ri(0,9),i:ri(-63,63)},{s:ri(0,7),d:ri(0,9),i:ri(-63,63)},{s:2,d:4,i:0},{s:4,d:5,i:0}];
 if(k%2===0){T.f2={type:ri(1,4),cut:ri(20,120),res:ri(0,100),eg:ri(-63,63),vel:ri(-30,30),kbd:ri(-30,30),egs:1};T.fr=ri(1,3);T.fbal=ri(0,127);}
 if(k%3===0){T.drv={typ:ri(1,3),amt:ri(0,127)};}
 if(k%3===1){T.seq.on=1;T.seq.q[0]={k:ri(1,36),m:ri(0,1),v:Array.from({length:16},()=>ri(-40,40))};T.seq.q[1]={k:ri(1,36),m:ri(0,1),v:Array.from({length:16},()=>ri(-20,20))};}
 if(k%4===0){p.mode=ri(1,2);p.tv=ri(0,2);p.t[1]=JSON.parse(JSON.stringify(T));p.t[1].o1.w=1;p.t[1].asg=ri(0,2);}
 if(k%5===0){T.asg=ri(0,2);T.udet=ri(0,99);}
 if(k%7===0){p.mode=3;}
 const pa=MA.normMk(p),pb=MB.normMk(p);
 const ra=render(A,{mk:pa,ev,sec:1.2,seed:3}),rb=render(B,{mk:pb,ev,sec:1.2,seed:3});
 let d=0;for(let i=0;i<ra.l.length;i++){d=Math.max(d,Math.abs(ra.l[i]-rb.l[i]),Math.abs(ra.r[i]-rb.r[i]));}
 if(d>worst)worst=d;n++;if(d>0)console.log('Abweichung',k,d);
}
console.log('Klaenge',n,'max |delta|',worst);
const I=MB.init();console.log('neu: e3',JSON.stringify(I.t[0].e3),'vmax',I.vmax,'o1.w Bereich',JSON.stringify(MB.mkRange('t.0.o1.w')),'Patch s',JSON.stringify(MB.mkRange('t.0.p.0.s')),'Seq k',JSON.stringify(MB.mkRange('t.0.seq.q.0.k')),'vmax',JSON.stringify(MB.mkRange('vmax')));
