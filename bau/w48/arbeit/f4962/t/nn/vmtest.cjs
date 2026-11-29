const vm=require('vm');
const src=`function f1(x){return x*1.0000001+1e-9;}const f2=x=>x*1.0000001+1e-9;
function L1(n){let s=0;for(let i=0;i<n;i++)s=f1(s);return s;}function L2(n){let s=0;for(let i=0;i<n;i++)s=f2(s);return s;}
function L3(n){let s=0.3;for(let i=0;i<n;i++)s=Math.round(s*1.3)*.77+.1;return s;}const MM=Math;function L4(n){let s=0.3;for(let i=0;i<n;i++)s=MM.round(s*1.3)*.77+.1;return s;}
function T(L){L(1e5);const t=performance.now();L(1e7);return (performance.now()-t).toFixed(1);}
'globale function '+T(L1)+' ms, const-Pfeil '+T(L2)+' ms, Math.round '+T(L3)+' ms, MM.round '+T(L4)+' ms';`;
const ctx=vm.createContext({Math,performance});console.log('vm (Attrappe wie wkload):',vm.runInContext(src,ctx));
console.log('normaler Kontext:',eval(src));
console.log('Hauptkontext (wie Browser-Skript):',vm.runInThisContext(src));
