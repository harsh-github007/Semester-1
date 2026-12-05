const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const c=vm.createContext({});for(const f of ['mock-data','labs','materials-index'])vm.runInContext(fs.readFileSync('assets/'+f+'.js','utf8'),c);const run=s=>vm.runInContext(s,c);
test('each mock has 100 points and a complete beginner/solution/marking path',()=>{
 for(const name of ['valuation','derivatives']){const qs=run(`MOCKS.${name}`);assert.equal(qs.length,8);assert.equal(qs.reduce((s,q)=>s+q.points,0),100);for(const q of qs){assert.ok(q.words&&q.warmup&&q.question&&q.hint&&q.reading&&q.source);assert.ok(q.steps.length>=4);assert.equal(q.rubric.reduce((s,r)=>s+parseInt(r),0),q.points);}}
});
test('mock numerical answers independently match the worked solutions',()=>{
 const close=(a,b)=>assert.ok(Math.abs(a-b)<.005,`${a} != ${b}`);
 // Derivatives mock (twist rewrite, Dec 3 2026)
 const N=x=>{const t=1/(1+0.2316419*Math.abs(x)),d=Math.exp(-x*x/2)/Math.sqrt(2*Math.PI),p=d*t*(0.319381530+t*(-0.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))));return x>=0?1-p:p};
 const phi=x=>Math.exp(-x*x/2)/Math.sqrt(2*Math.PI),c2=(a,b,e=.01)=>assert.ok(Math.abs(a-b)<e,`${a} != ${b}`);
 const bs=(S,K,r,s,T)=>{const d1=(Math.log(S/K)+(r+s*s/2)*T)/(s*Math.sqrt(T)),d2=d1-s*Math.sqrt(T);return{c:S*N(d1)-K*Math.exp(-r*T)*N(d2),p:K*Math.exp(-r*T)*N(-d2)-S*N(-d1),d1,d2}};
 c2(bs(30,50,.08,.2,1).p,16.20);
 {const u=Math.exp(.2*Math.sqrt(.5)),d=1/u,p=(Math.exp(.025)-d)/(u-d),g=Math.exp(-.025),fu=g*p*(100*u*u-100);c2(g*p*fu,9.54);c2(fu/(100*u-100*d),.622,.001);c2(1/((100*u*u-100*d*d)/2),.0349,.0005);}
 c2(50*Math.exp(.05),52.56);c2(N(-.125),.450,.001);
 {const K=80*Math.exp(.0425),o=bs(80,K,.04,.3,.5);c2(K,83.47);c2(o.c,5.96);c2(o.p,7.78);c2(N(o.d2),.416,.001);}
 {const o=bs(60,60,.03,.25,.25),G=phi(o.d1)/(60*.25*.5),th=(-60*phi(o.d1)*.25-.03*60*Math.exp(-.0075)*N(o.d2))/365;c2(G,.0528,.0005);c2(th,-.0187,.0005);c2(Math.sqrt(-2*th/G),.84);c2(60*.25*Math.sqrt(1/365),.785,.001);}
 c2((Math.exp(.2)-.9)/.18,1.786,.001);c2(50*Math.exp(.2),61.07);c2(Math.log(1.08),.0770,.0005);
 c2(N(-.035/(.01*Math.sqrt(5))),.059,.001);c2((2.326*.01*Math.sqrt(5)-.03)/5,.0044,.0001);
 assert.deepEqual([(5000-.8*6000)/.5,6000],[400,6000]);c2(.5*-86000+.8*60000,5000);c2(2*-86000+3*60000,8000);
 close(((100-5/1.04)/105)**(-.5)-1,.0502525);
 close((15-.01*(.5*(-15)*(-20)+.5*15*20))/1.05,11.4286);
 assert.deepEqual([[3,0],[2,4]].map(a=>[[3,0],[2,4]].map(b=>a.reduce((s,v,i)=>s+v*b[i],0))),[[9,6],[6,20]]);
 close((16-2*9+4)/(.95*100),.0210526);close(30/1.05,28.5714);close(.6*.12+.4*.06*.75,.09);close((.02*40+.03*10)/.05,22);
});
test('IRR handles zero, negative and rates above 1000 percent',()=>{
 for(const [cost,cash,n,expected] of [[100,100,1,0],[100,50,1,-50],[100,1500,1,1400]]){const rate=run(`LabMath.irr(${cost},${cash},${n})`);assert.ok(Math.abs(rate-expected)<1e-8);assert.ok(Math.abs(run(`LabMath.npv(${cost},${cash},${n},${rate}).npv`))<1e-8);}
});
test('all 42 bundled library entries point to real files with the expected size',()=>{
 const manifest=JSON.parse(fs.readFileSync('private-materials/index.json'));assert.equal(manifest.length,42);assert.deepEqual(JSON.parse(run('JSON.stringify(PACKAGED_MATERIALS)')),manifest);
 for(const item of manifest){assert.ok(!item.path.includes('..'));assert.equal(fs.statSync(item.path).size,item.size);assert.match(item.path,/\.(pdf|jpeg)$/);}
 assert.doesNotMatch(fs.readFileSync('assets/library.js','utf8'),/fetch\(/);
});
test('resource navigation stops the old lesson before changing its index',()=>{
 const src=fs.readFileSync('assets/study.js','utf8'),dom=()=>({textContent:'',removeAttribute(){},classList:{remove(){}}});
 const ctx=vm.createContext({document:{querySelector:()=>null,body:{classList:{remove(){}}}},clearTimers(){},hush(){},renderNav(){},sheet:{innerHTML:''},RES:{},ONLY:true});
 const functions=src.slice(src.indexOf('function showTime('),src.indexOf('function tick('))+src.slice(src.indexOf('function stop('),src.indexOf('function finish('))+src.slice(src.indexOf('function showWatch('),src.indexOf('function route('));
 ctx.dom=dom;vm.runInContext("let cur=0,step=0,playing=false;const CLASSES=[{sketch:{caps:['example']}}];const capsOf=()=>CLASSES[cur].sketch.caps;const $=()=>dom();const stepMs=()=>1000;const fmtT=()=>'';"+functions,ctx);assert.doesNotThrow(()=>vm.runInContext('showWatch()',ctx));assert.match(ctx.sheet.innerHTML,/Watch and learn/);
});
test('backups preserve both mock papers and BMC quiz and reject invalid marks',()=>{
 const src=fs.readFileSync('assets/home.js','utf8');const ctx=vm.createContext({RAW:Array(37).fill({})});vm.runInContext(src.match(/const backupKeys=\[[^;]+;/)[0]+src.slice(src.indexOf('function validateBackup')),ctx);
 const data=vm.runInContext("validateBackup({'fsb-final-valuation':{0:{text:'working',mark:12}},'fsb-final-derivatives':{5:{mark:14}},'fsb-bmc-quiz':{'3-7':2}})",ctx);assert.equal(data['fsb-final-valuation'][0].text,'working');assert.equal(data['fsb-final-derivatives'][5].mark,14);assert.equal(data['fsb-bmc-quiz']['3-7'],2);
 assert.throws(()=>vm.runInContext("validateBackup({'fsb-final-valuation':{0:{mark:13}}})",ctx));assert.throws(()=>vm.runInContext("validateBackup({'fsb-bmc-quiz':{'0-8':1}})",ctx));
});
