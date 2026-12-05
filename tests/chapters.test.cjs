const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const c=vm.createContext({});vm.runInContext(fs.readFileSync('assets/derivatives-chapters-data.js','utf8'),c);vm.runInContext(fs.readFileSync('assets/derivatives-twist-data.js','utf8'),c);
const N=x=>{const t=1/(1+0.2316419*Math.abs(x)),d=Math.exp(-x*x/2)/Math.sqrt(2*Math.PI),p=d*t*(0.319381530+t*(-0.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))));return x>=0?1-p:p};
const close=(a,b,e=.005)=>assert.ok(Math.abs(a-b)<e,`${a} != ${b}`);
test('final-chapter papers match the midterm format (5 × 8 points) with complete marking paths',()=>{
 for(const k of ['A','B','C','D','E']){const qs=vm.runInContext(`CHAPTER_FINAL.${k}`,c);assert.equal(qs.length,5);assert.equal(qs.reduce((s,q)=>s+q.points,0),40);
  for(const q of qs){assert.ok(q.words&&q.warmup&&q.question&&q.hint&&q.reading&&q.source&&Number.isInteger(q.lesson));assert.ok(q.steps.length>=4);assert.equal(q.rubric.reduce((s,r)=>s+parseInt(r),0),q.points);}}
});
test('papers A, B and C (twist rewrite): numerical answers are independently reproduced',()=>{
 const n=x=>Math.exp(-x*x/2)/Math.sqrt(2*Math.PI);
 const bs=(S,K,r,s,T,q=0)=>{const d1=(Math.log(S/K)+(r-q+s*s/2)*T)/(s*Math.sqrt(T)),d2=d1-s*Math.sqrt(T);return{c:S*Math.exp(-q*T)*N(d1)-K*Math.exp(-r*T)*N(d2),p:K*Math.exp(-r*T)*N(-d2)-S*Math.exp(-q*T)*N(-d1),d1,d2}};
 // A1 call spread
 close(5*Math.exp(-.05),4.756);close(5.2*Math.exp(.05)-5,.4666);
 // A2 implied u
 {const u=1.06/.94;close(u,1.1277);close(Math.log(u)/.5,.240,.001);close(1/(u+1),.47);close((100*u-105)/(u+1),3.65);}
 // A3 drift drag
 close(100*Math.exp(1.2),332.01,.01);close(100*Math.exp(.75),211.70,.01);close(N(-.75/(.3*Math.sqrt(10))),.215,.001);
 // A4 implied vol
 {const o=bs(100,100,.05,.2,.5);close(o.c,6.89);const v=100*Math.sqrt(.5)*n(o.d1);close(v,27.36,.01);const s1=.2+(8-o.c)/v;close(s1,.2406,.0005);close(bs(100,100,.05,s1,.5).c,8.00);}
 // A5 hedge puts with calls
 {const op=bs(50,50,.05,.25,.5),oc=bs(50,55,.05,.25,.5),k=.25*50*Math.sqrt(.5);close(N(op.d1)-1,-.4091,.0005);close(N(oc.d1),.3785,.0005);close(1000*(1-N(op.d1))/N(oc.d1),1081,1);close(-1000*n(op.d1)/k-1081*n(oc.d1)/k,-90.5,.2);}
 // B1 negative rates
 close(100-80*Math.exp(.01),19.20);close(110*Math.exp(.01)-100,11.11);
 // B2 currency tree
 {const u=Math.exp(.15*Math.sqrt(.5)),d=1/u,a=Math.exp(-.03),p=(a-d)/(u-d),g=Math.exp(-.01),S=1.3,K=1.25;close(p,.3344,.0005);const f=[0,1,2].map(j=>Math.max(S*u**j*d**(2-j)-K,0)),hu=g*(p*f[2]+(1-p)*f[1]),hd=g*(p*f[1]+(1-p)*f[0]);close(g*(p*hu+(1-p)*hd),.0610,.0005);close(g*(p*Math.max(hu,S*u-K)+(1-p)*hd),.0756,.0005);}
 // B3 zero-drift power
 close(.5*(.04-.08)+.25*.16/2,0,1e-12);
 // B4 digitals and gap
 {const o=bs(40,42,.06,.35,.5),aon=40*N(o.d1),con=42*Math.exp(-.03)*N(o.d2);close(aon,20.76,.01);close(con,17.15,.01);close(aon-con,o.c);close(aon-40*Math.exp(-.03)*N(o.d2),4.43,.01);}
 // B5 portfolio insurance
 {const o=bs(1000,950,.04,.2,1,.02),dp=Math.exp(-.02)*(N(o.d1)-1);close(dp,-.3176,.0005);close(90000*o.p/1e6,4.18,.01);const d2=Math.exp(-.02)*(N(bs(950,950,.04,.2,1,.02).d1)-1);close(90000*(d2-dp),-8532,5);}
 // C1 dividend thresholds
 close(50*(1-Math.exp(-.015)),.744,.001);close(50*(1-Math.exp(-.005)),.249,.001);
 // C2 chooser
 {const g=Math.exp(-.025),p=(1/g-.8)/.4,cu=g*p*22,pd=g*(p*2+(1-p)*18);close(g*(p*cu+(1-p)*pd),10.37,.01);}
 // C3 correlated processes
 close((16-13)/12,.25);close(N(-11/Math.sqrt(32)),.026,.001);
 // C4 dividend date
 {const a=bs(50-2*Math.exp(-.0125),50,.05,.3,.5),b=bs(50,50,.05,.3,.5);close(a.c,3.73,.01);close(a.p,4.47,.01);close(b.c,4.82,.01);close(b.p,3.58,.01);}
 // C5 theta from the PDE, rho
 {const o=bs(100,100,.05,.2,1),D=N(o.d1),G=n(o.d1)/20,th=.05*o.c-5*D-.5*.04*1e4*G;close(th,-6.41,.01);close(th,-100*n(o.d1)*.1-5*Math.exp(-.05)*N(o.d2),1e-9);close(100*Math.exp(-.05)*N(o.d2),53.23,.01);close(bs(100,100,.06,.2,1).c,10.99,.01);}
});
test('twist papers D and E: numerical answers are independently reproduced',()=>{
 const n=x=>Math.exp(-x*x/2)/Math.sqrt(2*Math.PI);
 const bs=(S,K,r,s,T)=>{const d1=(Math.log(S/K)+(r+s*s/2)*T)/(s*Math.sqrt(T)),d2=d1-s*Math.sqrt(T);return{c:S*N(d1)-K*Math.exp(-r*T)*N(d2),p:K*Math.exp(-r*T)*N(-d2)-S*N(-d1),d1,d2}};
 // D1 implied dividend and arbitrage
 const pvk=40*Math.exp(-.02);close((42-3.6+1.5-pvk)*Math.exp(.01),.699);close(40-(39.9-Math.exp(-.01))*Math.exp(.02),.3040);
 // D2 knock-out call
 {const p=(Math.exp(.02)-.9)/.2,fd=Math.exp(-.02)*p*4;close(Math.exp(-.04)*(1-p)*p*4,.9216);close(Math.exp(-.04)*(p*p*26+2*p*(1-p)*4),10.87);close(-fd/20,-.118,.001);}
 // D3 cash process
 close(N(-4.8/Math.sqrt(18)),.129,.001);close(2.326*Math.sqrt(18)-.8,9.07,.01);close(N(-.8),.212,.001);
 // D4 interval -> sigma, mu, call
 {const a=Math.log(32),b=Math.log(90),s=(b-a)/2/1.96,mu=(a+b)/2-Math.log(50)+s*s/2;close(s,.264,.001);close(mu,.1055,.0005);close(50*Math.exp(mu),55.57,.01);const o=bs(50,55,.05,s,1);close(o.c,4.29,.01);close(N(o.d2),.381,.001);close(N((Math.log(50/55)+mu-s*s/2)/s),.463,.001);}
 // D5 futures hedge and gamma
 {const o=bs(80,85,.05,.25,.5);close(N(o.d1),.4550,.0005);close(10000*N(o.d1)*Math.exp(-.0125),4493,1);close(10000*n(o.d1)/(80*.25*Math.sqrt(.5)),280,1);close(N(bs(82,85,.05,.25,.5).d1),.5106,.0005);}
 // E1 American bound
 close(30-28*Math.exp(-.06),3.6306);
 // E2 implied rate
 {const r=2*Math.log(34/33),g=Math.exp(-.5*r),p=(40/g-34)/14;close(r,.0597,.0005);close(g*p*6,3);close(g*(1-p)*8,3.7647);close(3+42*g-40,3.7647);}
 // E3 currency flip
 close(1.1*Math.exp(.02),1.1222);close(Math.exp(-.01)/1.1,.9000);close(1/(1.1*Math.exp(.02)),.8911);
 // E4 equal-price strike
 {const K=60*Math.exp(.03),o=bs(60,K,.04,.3,.75);close(K,61.83);close(o.c,6.20);close(o.p,6.20);const S2=60-1.5*Math.exp(-.04/3);close(S2*Math.exp(.03),60.30);close(bs(S2,S2*Math.exp(.03),.04,.3,.75).c,6.05);}
 // E5 Greeks scenario
 close(-200*3+.5*-50*9-800*2+300,-2125);close(-600*2+270,-930);
});
