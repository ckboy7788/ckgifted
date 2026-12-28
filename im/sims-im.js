// 瞬間衝擊的圖。寫法和共用的 common/sims.js 相同，載入後併進 SIMS。速度藍、衝量紫
{
const HR={nf:1,v:'v',u:'v',g:'a',F:'f',J:'f',K:'v'},g0=9.8,sin=Math.sin,cos=Math.cos,sq=Math.sqrt;
const n1=x=>(+x).toFixed(1),sg=(x,n=1)=>(+x.toFixed(n)<0?'−':'')+Math.abs(x).toFixed(n),dg=x=>Math.round(x*180/PI)+'°';
const bar=(A,B,w=12)=>`<path d="M${A.map(n1)}L${B.map(n1)}" style="stroke:#e08a00;stroke-width:${w};stroke-linecap:round"/>`;
const loop=(s,dt,T)=>{s.t=(s.t||0)+dt;if(s.t>T)s.t=0};
Object.assign(SIMS,{
hit:{side:1,cmp:1,hue:HR,h:290,ctl:[{k:'b',n:'打的位置離中心 b',u:'m',min:0,max:.5,step:.05,v:.5}],on(k,s){s.t=0},
 step(s,dt){loop(s,dt,3.4)},
 draw(s){const k=170,t=Math.max(0,(s.t??1.4)-.9),y=218-t*62,w=24*s.b,q=-w*t*.31,C=[180,y],E=e=>[C[0]+e*k/2*cos(q),C[1]+e*k/2*sin(q)],hx=180+s.b*k;
  let g=T(8,20,'從上方看','sm','start')+(t?bar([180-k/2,218],[180+k/2,218]).replace('stroke-width:12','stroke-width:12;opacity:.22')+seg2(180,218,...C,'gl dash'):'')+bar(E(-1),E(1))+ball(...C,5,'dk')+arr(...C,C[0],C[1]-38,'v');if(!t)g=g.replace(arr(...C,C[0],C[1]-38,'v'),'');
  if((s.t??0)<1.25)g+=arr(hx,276,hx,228,'f')+T(hx+(s.b>.3?-10:10),266,'衝量 J','sm',s.b>.3?'end':'start');
  return{svg:g,out:[['質心的速度',"2.0 m/s",'v_C=\\frac{J}{M}'],['角速度 ω',f1(w)+' rad/s','\\frac{Jb}{I_C}'],['總動能',f1(1+.5*.5/12*w*w,2)+' J']],say:(s.b<.01?'打在中心，只有移動，沒有轉動。':'質心的速度沒有改變，多出來的是轉動。')+'（0.50 kg，1.0 m，衝量 1.0 N·s）'}}},
still:{side:1,cmp:1,still:1,hue:HR,h:250,ctl:[{k:'b',n:'打的位置離中心 b',u:'L',min:.05,max:.5,step:.05,v:.35,fmt:x=>x.toFixed(2)+' L'}],
 draw(s){const L=230,O=[180,150],w=12*s.b,x0=-1/12/s.b,k=17;let g=T(8,20,'從上方看','sm','start')+bar([O[0]-L/2,O[1]],[O[0]+L/2,O[1]]);
  for(let i=-5;i<=5;i++){const x=i/10,u=1+w*x;if(Math.abs(u)*k>4)g+=arr(O[0]+x*L,O[1],O[0]+x*L,O[1]-u*k,'v')}
  const e=[O[0]-L/2,O[1]-(1-w/2)*k],f=[O[0]+L/2,O[1]-(1+w/2)*k];g+=seg2(...e,...f,'gl dash')+ball(...O,5,'dk')+T(O[0],O[1]+22,'質心','sm')+arr(O[0]+s.b*L,238,O[0]+s.b*L,164,'f')+T(O[0]+s.b*L-8,234,'J','bd','end');
  if(x0>-.76)g+=ball(O[0]+x0*L,O[1],7,'rp')+T(Math.max(24,O[0]+x0*L),O[1]+(x0<-.5?-14:22),'不動','sm');
  return{svg:g,out:[['質心的速度','v'],['左端的速度',sg(1-w/2,2)+' v','v_C-\\frac{L}{2}\\omega'],['右端的速度',f1(1+w/2,2)+' v','v_C+\\frac{L}{2}\\omega'],['不動點離質心',f1(-x0,2)+' L','\\frac{L^2}{12b}']],say:x0<-.501?'不動點在桿子外面，桿子上每一點都往前。':x0<-.499?'左端剛好不動。':'不動點左邊的部分往後，右邊的部分往前。'}}},
bat:{side:1,cmp:1,still:1,hue:HR,h:290,ctl:[{k:'x',n:'打的位置離軸 x',u:'L',min:.1,max:1,step:.05,v:1,fmt:x=>x.toFixed(2)+' L'}],
 draw(s){const O=[176,40],L=214,j=1.5*s.x-1,y=O[1]+L*s.x,c=O[1]+L*2/3;
  let g=`<path d="M126 18h100v10h-100z" class="sld"/>`+bar(O,[O[0],O[1]+L],15)+ball(...O,7,'dk')+ball(O[0],O[1]+L/2,4,'dk')+T(O[0]+16,O[1]+L/2+5,'質心','sm','start')+seg2(O[0]-20,c,O[0]+92,c,'gl dash')+T(O[0]+98,c+4,'打擊中心','sm','start')+arr(O[0]-104,y,O[0]-10,y,'f')+T(O[0]-108,y+5,'J','bd','end');
  if(Math.abs(j)>.03)g+=arr(O[0]+(j>0?9:-9),O[1],O[0]+(j>0?9:-9)+j*94,O[1],'f')+T(O[0]+(j>0?14+j*94:-14+j*94)+(j>0?8:-8),O[1]+5,'軸','sm',j>0?'start':'end');
  return{svg:g,out:[['軸給的衝量',sg(j,2)+' J','J(\\frac{3x}{2L}-1)'],['角速度',f1(3*s.x,2)+' J/(ML)','\\frac{Jx}{I_O}']],say:Math.abs(j)<.03?'打在打擊中心附近，軸幾乎不受衝擊。':j<0?'打得太靠近軸，軸要往反方向頂住。':'打得太遠，上端想往後退，軸要往前推。'}}},
stick:{side:1,cmp:1,hue:HR,h:290,ctl:[{k:'x',n:'打中的位置離軸 x',u:'m',min:.1,max:.6,step:.05,v:.6},{k:'v',n:'黏土的速率 v',u:'m/s',min:2,max:8,step:.5,v:5}],on(k,s){s.t=0;s.q=0;s.w=null},
 step(s,dt){s.t=(s.t||0)+dt;if(s.t>1){const I=.12+.2*s.x*s.x;if(s.w==null){s.w=.2*s.v*s.x/I;s.q=0}for(let i=0;i<8;i++){s.w-=g0*(.3+.2*s.x)*sin(s.q)/I*dt/8*.45*.45;s.q+=s.w*dt/8*1}if(!s.k0){s.k0=1}}if(s.t>5.5){s.t=0;s.q=0;s.w=null;s.k0=0}},
 draw(s){const O=[190,44],k=330,I=.12+.2*s.x*s.x,w=.2*s.v*s.x/I,E0=.1*s.v*s.v,E=.5*I*w*w,cm=1-E/(g0*(.3+.2*s.x)),qm=cm>-1?Math.acos(cm):PI,t=s.t??.4;
  const q=t<=1?0:qm<PI?qm*Math.abs(sin(Math.min(PI,(t-1)*1.4))):Math.min(PI*1.2,(t-1)*2),B=r=>[O[0]+r*k*sin(q),O[1]+r*k*cos(q)],P=t<=1?[190-(1-t)*170-14,O[1]+s.x*k]:B(s.x);
  const g=`<path d="M150 22h80v9h-80z" class="sld"/>`+`<path d="M${O[0]} ${O[1]+.6*k+14}V${O[1]}" class="gl dash"/>`+bar(O,B(.6),13)+ball(...O,6,'dk')+ball(P[0],P[1],10,'b1')+(t<=1&&P[0]<150?arr(P[0]+12,P[1],P[0]+34,P[1],'v'):'');
  return{svg:g,out:[['撞擊後的角速度',f1(w,2)+' rad/s','\\frac{mvx}{I_O+mx^2}'],['剩下的動能',f1(100*E/E0,0)+'%'],['擺起的最大角度',qm<PI?dg(qm):'繞過頂端']],say:'撞擊時角動量守恆、動能減少。往上擺的時候，才是力學能守恆。（桿子 1.0 kg、0.60 m，黏土 0.20 kg）'}}},
free:{side:1,cmp:1,hue:HR,h:290,ctl:[{k:'b',n:'打中的位置離中心 b',u:'L',min:0,max:.5,step:.05,v:.5,fmt:x=>x.toFixed(2)+' L'}],on(k,s){s.t=0},
 step(s,dt){loop(s,dt,3.8)},
 draw(s){const L=150,b=s.b,I=1/12+b*b/2,w=(b/2)/I,t=(s.t??1.8)-1,T1=Math.max(0,t),q=-w*T1*.95,c0=[180+b*L/2,212],C=[c0[0],c0[1]-T1*48],r=(x)=>[C[0]+(x-b/2)*L*cos(q),C[1]+(x-b/2)*L*sin(q)],P=t<0?[180+b*L,224-t*60]:[r(b)[0]-14*sin(q)*-1*-1,r(b)[1]+14*cos(q)];
  let g=T(8,20,'從上方看','sm','start')+(t>0?seg2(c0[0],c0[1],...C,'gl dash'):'')+bar(r(-.5),r(.5),12)+ball(P[0],Math.min(P[1],282),9,'b1')+(t<0&&P[1]<262?arr(P[0]+16,P[1]+4,P[0]+16,P[1]-24,'v'):'')+ball(...C,5,'b1').replace('class="b1"','class="b1" style="stroke:#fff;stroke-width:2"');
  const Kf=.25+.5*I*w*w;return{svg:g,out:[['系統質心的速度','v / 2'],['角速度 ω',f1(w,2)+' v/L'],['損失的動能',f1(100*(1-Kf/.5),0)+'%']],say:(b<.01?'打在中心，沒有轉動，損失一半的動能。':'打得愈旁邊，轉動分到愈多動能，損失就愈少。')+'（黏土和桿子質量相同）'}}},
elastic:{side:1,cmp:1,hue:HR,h:290,ctl:[{k:'r',n:'桿子和小球的質量比 M/m',u:'',min:1,max:12,step:1,v:4}],on(k,s){s.t=0},
 step(s,dt){loop(s,dt,3.6)},
 draw(s){const L=150,M=s.r,J=2/(1+4/M),V=J/M,w=6*J/M,v1=1-J,t=(s.t??1.7)-1,T1=Math.max(0,t),u=52,C=[150,206-V*u*T1],q=-w*(u/L)*T1,E=e=>[C[0]+e*L/2*cos(q),C[1]+e*L/2*sin(q)],P=[150+L/2,t<0?222-t*u:222-v1*u*T1];
  const g=T(8,20,'從上方看','sm','start')+(t>0?bar([150-L/2,206],[150+L/2,206]).replace('stroke-width:12','stroke-width:12;opacity:.22'):'')+bar(E(-1),E(1))+ball(...C,5,'dk')+(P[1]<296&&P[1]>-10?ball(...P,9,'b1'):'');
  return{svg:g,out:[['小球撞擊後的速度',sg(v1,2)+' v'],['桿子質心的速度',f1(V,2)+' v'],['桿子的角速度',f1(w,2)+' v/L'],['端點的等值質量',f1(M/4,2)+' m','\\frac{M}{4}']],say:M<4?'桿子比較輕，小球撞完還會繼續往前。':M===4?'等值質量和小球相同，小球剛好停住。':'桿子比較重，小球會彈回來。'}}},
curb:{side:1,cmp:1,hue:HR,h:270,ctl:[{k:'v',n:'箱子的速率 v',u:'m/s',min:1,max:3,step:.1,v:1.8}],on(k,s){s.t=0;s.q=0;s.w=null},
 step(s,dt){s.t=(s.t||0)+dt;const a=.4,G=a/sq(2);if(s.t>1){if(s.w==null){s.w=.75*s.v/a;s.q=0}if(s.q>=0&&s.q<PI/2)for(let i=0;i<10;i++){const h=dt/10*.4;s.w-=g0*G*cos(PI/4+s.q)/(2/3*a*a)*h;s.q+=s.w*h;if(s.q<0||s.q>PI/2){s.q=Math.max(0,Math.min(PI/2,s.q));s.w=0;s.z=s.t;break}}if(s.z&&s.t>s.z+1.1||s.t>9){s.t=0;s.q=0;s.w=null;s.z=0}if(s.z)return}},
 draw(s){const a=112,X=206,Y=232,t=s.t??.6,x=t<1?-(1-t)*88:0,q=t<1?0:s.q||0,vc=sq(8/3*2*(1/sq(2)-.5)*g0*.4),ok=s.v>=vc,R=(p,r)=>{const dx=p*a,dy=-r*a;return[X+x+dx*cos(q)-dy*sin(q),Y+dx*sin(q)+dy*cos(q)].map(n1).join(' ')},c=R(-.5,.5).split(' ').map(Number);
  let g=seg2(8,Y,352,Y,'gl')+`<path d="M${X} ${Y-11}h18v11h-18z" class="sld"/>`+`<path d="M${R(-1,0)}L${R(0,0)}L${R(0,1)}L${R(-1,1)}z" class="disc"/>`+`<path d="M${n1(X-a/sq(2))} ${n1(Y-a/sq(2))}A${n1(a/sq(2))} ${n1(a/sq(2))} 0 0 1 ${n1(X+a/sq(2))} ${n1(Y-a/sq(2))}" class="gl dash"/>`+ball(...c,5,'dk')+(t<1?arr(c[0]+8,c[1],c[0]+8+s.v*17,c[1],'v'):'')+T(X+34,Y+20,'突起','sm');
  return{svg:g,out:[['撞擊後的角速度',f1(.75*s.v/.4,2)+' rad/s','\\frac{3v}{4a}'],['剩下的動能','37.5%'],['剛好翻過去的速率',f1(vc,2)+' m/s']],say:ok?'質心過了突起的正上方，箱子翻過去。':'質心升不到正上方，箱子又倒回來。'}}},
step:{side:1,cmp:1,hue:HR,h:250,ctl:[{k:'v',n:'球的速率 v',u:'m/s',min:.4,max:1.4,step:.1,v:.8},{k:'h',n:'臺階的高度 h',u:'m',min:.01,max:.07,step:.005,v:.02,fmt:x=>x.toFixed(3)+' m'}],on(k,s){s.p=null;s.t=0;s.z=0},
 step(s,dt){s.t=(s.t||0)+dt;const R=.1,m=.3;s.z||=0;if(s.z){s.z+=dt;if(s.z>1.2){s.t=0;s.p=null;s.z=0}return}
  if(s.p==null)s.p={m:0,x:-.26,q:0,r:0};const P=s.p,x0=-sq(R*R-(R-s.h)**2);if(P.m===0){P.x+=s.v*dt*m;P.r+=s.v*dt*m/R;if(P.x>=x0){P.x=x0;P.m=1;P.a=Math.atan2(-x0,R-s.h);P.w=s.v/R*(1-5*s.h/7/R)}}else if(P.m===1){for(let i=0;i<8;i++){const H=dt*m/8;P.w-=g0*sin(P.a)*5/7/R*H;P.a-=P.w*H;P.r+=P.w*H;if(P.a<=0){P.a=0;P.m=2;P.x=0;P.u=P.w*R;break}const a0=Math.atan2(-x0,R-s.h);if(P.a>a0){P.m=3;P.x=x0;P.u=-Math.abs(P.w)*R*(1-5*s.h/7/R);break}}}else{P.x+=P.u*dt*m;P.r+=P.u*dt*m/R;if(Math.abs(P.x)>.3)s.z=.01}},
 draw(s){const k=430,X=184,Y=214,R=.1,P=s.p||{m:0,x:-.2,r:0},h=s.h,c=P.m===1?[-R*sin(P.a),h+R*cos(P.a)]:[P.x,P.m===2?h+R:R],C=[X+c[0]*k,Y-c[1]*k],kp=1-5*h/7/R,vm=sq(10/7*g0*h)/kp,ok=s.v>=vm;
  const g=`<path d="M4 ${Y}H${X}V${n1(Y-h*k)}H356V${Y+18}H4z" class="road"/><path d="M4 ${Y}H${X}V${n1(Y-h*k)}H356" class="gl"/>`+ball(...C,R*k,'disc')+seg2(C[0]-R*k*.92*sin(P.r),C[1]+R*k*.92*cos(P.r),C[0]+R*k*.92*sin(P.r),C[1]-R*k*.92*cos(P.r),'mkr')+ball(X,Y-h*k,5,'dk')+T(X+10,Y-h*k+(h>.045?18:-10),'階角','sm','start');
  return{svg:g,out:[['撞擊後剩下的角速度',f1(100*kp,0)+'%','1-\\frac{5h}{7R}'],['至少需要的速率',f1(vm,2)+' m/s']],say:(ok?'撞擊以後的動能夠大，球爬得上去。':'撞擊損失一些角速度以後，動能不夠，球又滾回去。')+'（畫面放慢）'}}},
spin:{side:1,cmp:1,hue:HR,h:280,ctl:[{k:'w',n:'落地前的旋轉 ω₀',u:'rad/s',min:0,max:60,step:5,v:40},{k:'m',n:'摩擦係數 μ',u:'',min:.05,max:.6,step:.05,v:.3}],on(k,s){s.t=0;s.r=0},
 step(s,dt){s.t=(s.t||0)+dt*.5;if(s.t>1.02){s.t=0;s.r=0}},
 draw(s){const R=.12,b=2/3,vy=4,e=.8,gp=b/(1+b)*R*s.w,sl=s.m*(1+e)*vy,vx=Math.min(gp,sl),w1=s.w-vx/(b*R),k=190,Y=238,t=s.t??.6,t0=.28,X0=74,T1=t-t0;
  const x=X0+(T1>0?vx*T1*k*1.35:0),yy=T1<0?(vy*-T1-.5*g0*T1*T1):(e*vy*T1-.5*g0*T1*T1),y=Y-R*k-Math.max(0,yy)*k,q=T1<0?s.w*T1:w1*T1;
  let d='';for(let i=0;i<=24;i++){const u=i/24*.65;d+=(i?'L':'M')+n1(X0+vx*u*k*1.35)+' '+n1(Y-R*k-Math.max(0,e*vy*u-.5*g0*u*u)*k)}
  const g=seg2(8,Y,352,Y,'gl')+seg2(X0,30,X0,Y,'gl dash')+`<path d="${d}" class="gl dash"/>`+ball(x,y,R*k,'disc')+seg2(x-R*k*.92*cos(q),y-R*k*.92*sin(q),x+R*k*.92*cos(q),y+R*k*.92*sin(q),'mkr');
  return{svg:g,out:[['抓住地面時的水平速率',f1(gp,2)+' m/s','\\frac{\\beta}{1+\\beta}R\\omega_0'],['一直打滑時的水平速率',f1(sl,2)+' m/s','\\mu(1+e)v_y'],['真正的水平速率',f1(vx,2)+' m/s'],['彈起後的旋轉',f1(w1,0)+' rad/s']],say:s.w<1?'沒有旋轉，直直彈起來。':gp<=sl?'摩擦力夠大，離地前已經抓住地面。再增加摩擦係數也不會變快。':'摩擦力不夠，離地時還在打滑。增加摩擦係數，會彈得比較遠。'}}},
super:{side:1,cmp:1,hue:HR,h:250,seg:{k:'m',v:'s',o:[['s','超級球'],['n','普通球']]},ctl:[],on(k,s){s.t=0},
 path(m){let v=1,w=0,x=30,y=1,ph=0;const P=[[30,64,0,0]],D=62;for(let i=0;i<7;i++){const T=1;x+=v*D*T;ph+=w*D*T/14;const bot=i%2===0;P.push([x,bot?204:64,i+1,ph]);const u=bot?v-w:v+w,j=m==='s'?-4/7*u:-2/7*u;v+=j;w+=(bot?-2.5:2.5)*j;if(x<-40||x>420)break}return P},
 step(s,dt){s.t=(s.t||0)+dt*1.15;if(s.t>this.path(s.m).length-1+.2)s.t=0},
 draw(s){const P=this.path(s.m),t=Math.max(0,Math.min(s.t??2.4,P.length-1.001)),i=Math.floor(t),f=t-i,L=(a,b)=>a+(b-a)*f,x=L(P[i][0],P[i+1][0]),y=L(P[i][1],P[i+1][1]),q=L(P[i][3],P[i+1][3]);
  let d='';for(let n=0;n<=i;n++)d+=(n?'L':'M')+n1(P[n][0])+' '+n1(P[n][1]);d+=`L${n1(x)} ${n1(y)}`;
  const g=`<path d="M60 38h240v12h-240z" class="sld"/>`+T(180,28,'桌面的底部','sm')+seg2(4,218,356,218,'gl')+T(180,238,'地板','sm')+`<path d="${d}" class="gl dash"/>`+ball(x,y,14,s.m==='s'?'b1':'disc')+seg2(x-12*cos(q),y-12*sin(q),x+12*cos(q),y+12*sin(q),'mkr');
  return{svg:g,out:[['第一次撞地板後的水平速度',s.m==='s'?'0.43 v':'0.71 v'],['撞桌底後的水平速度',s.m==='s'?'−0.63 v':'0.31 v']],say:s.m==='s'?'撞到桌底以後，水平速度反過來，球從原來那一邊跑回來。':'每次撞擊都抓住表面，水平速度變慢，不過方向沒有反過來。'}}}
});
}
