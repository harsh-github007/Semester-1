const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const c=vm.createContext({});vm.runInContext(fs.readFileSync('assets/derivatives-chapters-data.js','utf8'),c);vm.runInContext(fs.readFileSync('assets/derivatives-twist-data.js','utf8'),c);
const N=x=>{const t=1/(1+0.2316419*Math.abs(x)),d=Math.exp(-x*x/2)/Math.sqrt(2*Math.PI),p=d*t*(0.319381530+t*(-0.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))));return x>=0?1-p:p};
const close=(a,b,e=.005)=>assert.ok(Math.abs(a-b)<e,`${a} != ${b}`);
test('final-chapter papers match the midterm format (5 × 8 points) with complete marking paths',()=>{
 for(const k of ['A','B','C','D','E']){const qs=vm.runInContext(`CHAPTER_FINAL.${k}`,c);assert.equal(qs.length,5);assert.equal(qs.reduce((s,q)=>s+q.points,0),40);
  for(const q of qs){assert.ok(q.words&&q.warmup&&q.question&&q.hint&&q.reading&&q.source&&Number.isInteger(q.lesson));assert.ok(q.steps.length>=4);assert.equal(q.rubric.reduce((s,r)=>s+parseInt(r),0),q.points);}}
});
test('final-chapter numerical answers are independently reproduced',()=>{
 close(50-1.2*Math.exp(-.015)-45*Math.exp(-.03),5.1478);
 const u=Math.exp(.3*Math.sqrt(.5)),d=1/u,p=(Math.exp(.025)-d)/(u-d),g=Math.exp(-.025),pu=g*(1-p)*2,pd=g*(p*2+(1-p)*(52-50*d*d));
 close(g*(p*pu+(1-p)*pd),5.4213);close(g*(p*pu+(1-p)*Math.max(pd,52-50*d)),6.0394);
 close(N((Math.log(40/45)+.115*.5)/(.3*Math.sqrt(.5))),.3881,.001);
 const bs=(S,K,r,s,T)=>{const d1=(Math.log(S/K)+(r+s*s/2)*T)/(s*Math.sqrt(T)),d2=d1-s*Math.sqrt(T);return[S*N(d1)-K*Math.exp(-r*T)*N(d2),K*Math.exp(-r*T)*N(-d2)-S*N(-d1)]};
 const sa=60-1.5*Math.exp(-.04/6)-1.5*Math.exp(-.04*5/12),[c4,p4]=bs(sa,58,.04,.28,.75);close(c4,5.8504);close(p4,5.1014);
 const w1=4500/1.6;close(w1,2812.5);close(3000-.6*w1,1312.5);
 close(4.2-(31-30*Math.exp(-.04)),2.0237);close(4.2-(31-.5*Math.exp(-.08/6)-30),3.6934);
 const fu=Math.exp(.125),fd=1/fu,q=(1-fd)/(fu-fd),h=Math.exp(-.01),up=h*(1-q)*50,dn=Math.max(h*(q*50+(1-q)*(1250-1200*fd*fd)),1250-1200*fd);close(h*(q*up+(1-q)*dn),112.658);
 close(N(-1.75),.0401,.0005);
 close(bs(50-.7*Math.exp(-.01)-.7*Math.exp(-.025),50,.06,.25,.5)[0],3.4723);close(bs(50-.7*Math.exp(-.01),50,.06,.25,5/12)[0],3.4316);
 close(bs(50,50,.05,.25,.5)[1],2.8955);
 close(1600*Math.exp(.14),1840.44,.01);close(bs(40,45,.05,.3,1)[0],3.6585);close(100*Math.exp(-.05)*N((Math.log(40/45)+.005)/.3),33.624,.01);
 close(Math.sqrt(.2125),.461,.001);close(.04-.2*.01*5+.5*.0225*.0016*25,.03045,1e-6);
 const th=.04*5e4+.5*.0625*3600*1500;close(th,170750);close(Math.sqrt(th/365/750),.79,.005);
 {const u=Math.exp(.1),d=1/u,a=Math.exp(.01),p=(a-d)/(u-d),g=Math.exp(-.015);let V=[0,1,2,3].map(j=>Math.max(105-100*u**j*d**(3-j),0));for(let i=2;i>=0;i--)V=Array.from({length:i+1},(_,j)=>Math.max(g*(p*V[j+1]+(1-p)*V[j]),105-100*u**j*d**(i-j)));close(V[0],8.433);}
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
