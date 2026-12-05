const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const c=vm.createContext({});for(const f of ['config','lessons','makeup-data','midterm-data'])vm.runInContext(fs.readFileSync('assets/'+f+'.js','utf8'),c);
const T=vm.runInContext('MIDTERM',c),M=vm.runInContext('MAKEUP',c);
const close=(a,b,tol=.005)=>assert.ok(Math.abs(a-b)<tol,`${a} != ${b}`);
test('one page covers weeks 1–6 in order, each tied to its set with two worked examples',()=>{
 assert.equal(T.weeks.map(w=>w.n).join(),'1,2,3,4,5,6');assert.equal(T.weeks.map(w=>w.set).join(''),'ABCDEF');
 for(const w of T.weeks){assert.ok(M.sets.find(s=>s.id===w.set),w.set);assert.equal(w.examples.length,2);for(const e of w.examples)assert.ok(e.title&&e.q&&e.answer&&e.steps.length>=3,e.title);}
 assert.ok(T.theory.length>=6);
 assert.ok(fs.readFileSync('sw.js','utf8').includes("'midterm.html'"));
});
test('worked example numbers recompute',()=>{
 close((4+120-2)/1.08,112.96);close(1.1/.001,1100,1e-6);
 const pv=(cf,r)=>cf.reduce((s,x,i)=>s+x/(1+r)**(i+1),0);close(pv([5,5,105],.06),97.33);close(pv([5,5,105],.04),102.78);close(1.044/1.019-1,.0245,1e-4);
 const p=100*(1-.04*.6)/1.05;close(p,92.95);close(100/p-1,.0758,1e-4);close(Math.exp(-.15),.8607,1e-4);
 close(30/Math.sqrt(400),1.5,1e-9);close((2*30/1)**2,3600,1e-9);close(Math.sqrt(34-9),5,1e-9);
 close(80+.25*20,85,1e-9);close(100-20*.75**3,91.56);close(5/Math.sqrt(.25*1.75),7.56);close(Math.log(50)+.08,3.992,.001);close(50*Math.exp(.1),55.26);close(50*Math.exp(.08),54.16);
 const l=3/48,V2=80-l*112,Mk=27+V2;close(l,.0625,1e-9);close(V2,73,1e-9);close(Mk,100,1e-9);close(80/V2-1,.0959,1e-4);close(10/V2,.1370,1e-4);close(Math.sqrt(160)/Mk,.1265,1e-4);
 const v=.36*.04+.16*.09+2*.6*.4*.2*.2*.3;close(Math.sqrt(v),.1859,1e-4);close(.06/Math.sqrt(v),.32,.005);
});
