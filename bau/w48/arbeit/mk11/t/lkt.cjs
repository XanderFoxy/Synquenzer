const {open,sleep,chromium}=require('./blib.cjs');
(async()=>{const b=await chromium.launch();for(const w of['basis','neu']){const {p,errs}=await open(b,w,428,926);
const r=await p.evaluate(()=>{try{const x=lktBuild();const s=JSON.stringify(x);const m=s.match(/unbekannter MS-Pfad/g);return{len:s.length,unb:m?m.length:0,f2:(s.match(/mk\.t\.0\.f2\.[a-z]+/g)||[]).length,keys:typeof LKT!=='undefined'?Object.keys(LKT).filter(k=>/f2|drv|fbal|\.fr$/.test(k)).slice(0,20):null};}catch(e){return 'err '+e.message;}});
console.log(w,JSON.stringify(r),errs.length);}await b.close();})();
