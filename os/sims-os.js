// 剛體的小振動的圖。寫法和共用的 common/sims.js 相同，載入後併進 SIMS
{
const HR={nf:1,v:'v',a:'a',g:'a',F:'f','τ':'f','κ':'f',K:'v'},g0=9.8,sin=Math.sin,cos=Math.cos,sq=Math.sqrt;
const n1=x=>(+x).toFixed(1),dg=x=>Math.round(x*180/PI)+'°',sg=(x,n=1)=>(+x.toFixed(n)<0?'−':'')+Math.abs(x).toFixed(n);
const bar=(A,B,w=12)=>`<path d="M${A.map(n1)}L${B.map(n1)}" style="stroke:#e08a00;stroke-width:${w};stroke-linecap:round"/>`;
const ceil=(x0,x1,y)=>seg2(x0,y,x1,y,'gl')+Array.from({length:Math.floor((x1-x0)/18)},(_,i)=>seg2(x0+6+i*18,y,x0+13+i*18,y-9,'gl thin')).join('');
const plot=(gx,gy,W,H,xm,ym,f,c='v',n=60)=>{let d='',on=false;for(let i=0;i<=n;i++){const x=xm*i/n,v=f(x);if(!(v<=ym&&v>=-ym)){on=false;continue}d+=(on?'L':'M')+n1(gx+W*i/n)+' '+n1(gy-H*v/ym);on=true}return`<path d="${d}" class="ln ${c}" fill="none"/>`};
Object.assign(SIMS,{
amp:{side:1,cmp:1,hue:HR,h:270,ctl:[{k:'A',n:'振幅',u:'°',min:5,max:80,step:5,v:10}],on(k,s){s.t=0;s.q=rad(s.A);s.w=0},
 step(s,dt){s.q??=rad(s.A);s.w??=0;s.t=(s.t||0)+dt;for(let i=0;i<8;i++){s.w-=9.8*sin(s.q)*dt/8;s.q+=s.w*dt/8}if(s.t>30){s.t=0;s.q=rad(s.A);s.w=0}},
 draw(s){const O=[180,34],L=190,A=rad(s.A),q=s.q??A,p=A*cos(sq(9.8)*(s.t||0)),P=[O[0]+L*sin(q),O[1]+L*cos(q)],Q=[O[0]+L*sin(p),O[1]+L*cos(p)],T0=2*PI/sq(9.8);let a=1,b=cos(A/2);for(let i=0;i<8;i++)[a,b]=[(a+b)/2,sq(a*b)];
  const g=ceil(120,240,O[1])+seg2(...O,...Q,'gl dash')+ball(...Q,12,'ring')+seg2(...O,...P,'gl')+ball(...P,12,'b2')+ball(...O,4,'dk');
  return{svg:g,out:[['用 θ 近似的週期',f1(T0,3)+' s','2\\pi\\sqrt{\\frac{l}{g}}'],['真正的週期',f1(T0/a,3)+' s'],['差',f1(100*(1/a-1))+'%']],say:(s.A<=15?'振幅很小，兩個擺幾乎一直重疊。':s.A<=40?'要看久一點，才會發現橘色慢慢落後。':'振幅很大，橘色明顯比較慢，不能再當成簡諧運動。')+'（擺長 1.0 m）'}}},
phys:{side:1,cmp:1,hue:HR,h:290,ctl:[{k:'d',n:'支點離中心的距離 d',u:'m',min:.05,max:.5,step:.01,v:.5}],on(k,s){s.t=0},
 step(s,dt){s.t=(s.t||0)+dt},
 draw(s){const Tp=d=>2*PI*sq((1/12+d*d)/(g0*d)),d=s.d,T1=Tp(d),k=150,O=[96,120],q=.22*cos(2*PI*(s.t||0)/T1),u=[sin(q),cos(q)],C=[O[0]+d*k*u[0],O[1]+d*k*u[1]],E=t=>[C[0]+t*k*u[0],C[1]+t*k*u[1]],l=d+1/12/d;
  let g=bar(E(-.5),E(.5))+ball(...C,4,'dk')+ball(...O,7,'b1')+T(O[0]-14,O[1]+5,'支點','sm','end');
  const gx=226,gy=232,W=122,H=176,mx=3.2,X=x=>gx+W*x/.52,Y=v=>gy-H*(v-1)/(mx-1);g+=arr(gx,gy,354,gy,'dkl')+arr(gx,gy,gx,42,'dkl')+T(gx-4,32,'週期（s）','sm','start')+T(X(.27),gy+34,'支點離中心 d（m）','sm')+[1,2,3].map(v=>T(gx-6,Y(v)+4,v,'sm','end')).join('')+[.29,.5].map(x=>seg2(X(x),gy-4,X(x),gy+4,'gl thin')+T(X(x),gy+18,x,'sm')).join('');
  let p='';for(let i=0;i<=80;i++){const x=.04+.46*i/80,v=Tp(x);if(v>3.1)continue;p+=(p?'L':'M')+n1(X(x))+' '+n1(Y(v))}g+=`<path d="${p}" class="ln v" fill="none"/>`+seg2(gx,Y(Math.min(3.1,T1)),X(.5),Y(Math.min(3.1,T1)),'gl dash')+ball(X(d),Y(Math.min(3.1,T1)),5,'b1');
  const d2=1/12/d;return{svg:g,out:[['週期 T',f1(T1,2)+' s','2\\pi\\sqrt{\\frac{I_O}{Mgd}}'],['等值擺長',f1(l,2)+' m'],['週期相同的另一個 d',d2<=.5&&Math.abs(d-d2)>.006?f1(d2,2)+' m':'—']],say:Math.abs(d-.289)<.012?'這裡週期最短，約 1.53 s。':d<.17?'支點太靠近中心，重力的力矩很小，擺得很慢。':d2<=.5?'虛線和曲線有兩個交點，兩個支點的週期相同。':'把支點往中心移，看週期怎麼變。'}}},
tors:{side:1,cmp:1,hue:HR,h:276,ctl:[{k:'r',n:'圓環的半徑（0 表示不放）',u:'m',min:0,max:.2,step:.05,v:0}],on(k,s){s.t=0},
 step(s,dt){s.t=(s.t||0)+dt},
 draw(s){const I=.01+.5*s.r*s.r,Tp=1.2*sq(I/.01),q=1.2*cos(2*PI*(s.t||0)/Tp),O=[180,178],R=104,e=.3;
  let g=ceil(130,230,26)+seg2(180,26,180,O[1],'gl')+`<path d="M${O[0]-R} ${O[1]}v12a${R} ${R*e} 0 0 0 ${2*R} 0v-12z" class="disc"/><ellipse cx="180" cy="${O[1]}" rx="${R}" ry="${R*e}" class="disc"/>`;
  if(s.r){const a=s.r/.2*92;g+=`<ellipse cx="180" cy="${O[1]-3}" rx="${n1(a)}" ry="${n1(a*e)}" style="fill:none;stroke:#8b99a3;stroke-width:11"/>`}
  g+=seg2(O[0],O[1],O[0]+R*.95*sin(q),O[1]+R*.95*e*cos(q),'mkr')+`<path d="M${O[0]} ${O[1]+R*e+18}v12" class="gl"/>`+T(O[0]+4,O[1]+R*e+44,'平衡位置','sm')+T(190,80,'鐵絲','sm','start');
  return{svg:g,out:[['總轉動慣量',f1(I,4)+' kg·m²'],['週期 T',f1(Tp,2)+' s','2\\pi\\sqrt{\\frac{I}{\\kappa}}'],['T²',f1(Tp*Tp,2)+' s²']],say:s.r?'週期的平方變成 '+f1(I/.01,2)+' 倍，減掉 1 就是圓環是圓盤的幾倍。（圓環 0.50 kg）':'只有圓盤，週期 1.2 s。'}}},
inv:{side:1,cmp:1,hue:HR,h:280,ctl:[{k:'k',n:'彈性常數 k',u:'N/m',min:4,max:40,step:1,v:20}],on(k,s){s.q=.13;s.w=0;s.z=0},
 step(s,dt){s.q??=.13;s.w??=0;for(let i=0;i<6;i++){const q=s.q,x=sin(q);const a=(9.8*sin(q)-s.k*x*cos(q))/(2/3);if(Math.abs(q)<1.3){s.w+=a*dt/6*.8;s.q+=s.w*dt/6*.8}}if(Math.abs(s.q)>=1.3||(s.k<=10&&(s.z=(s.z||0)+dt)>7)){s.y=(s.y||0)+dt;if(s.y>1.2){s.q=.13;s.w=0;s.y=s.z=0}}},
 draw(s){const O=[218,250],L=186,q=s.q??.13,B=[O[0]+L*sin(q),O[1]-L*cos(q)],kp=s.k-9.8,n=11;
  const x0=26,dx=B[0]-x0,dy=B[1]-(O[1]-L),D=Math.hypot(dx,dy),u=[dx/D,dy/D],y0=O[1]-L;let d=`M${x0} ${y0}`;for(let i=0;i<n*2;i++){const t=10+(D-20)*(i+.5)/(2*n),h=i%2?8:-8;d+=`L${n1(x0+u[0]*t-u[1]*h)} ${n1(y0+u[1]*t+u[0]*h)}`}d+=`L${B.map(n1)}`;
  const g=`<path d="M12 ${y0-34}h14v68h-14z" class="sld"/>`+seg2(8,O[1]+8,352,O[1]+8,'gl')+seg2(...O,O[0],O[1]-L-16,'gl dash')+`<path d="${d}" class="gl"/>`+bar(O,B)+ball(...O,8,'dk')+ball(...B,5,'dk');
  return{svg:g,out:[['彈簧拉回來',f1(s.k)+' N·m/rad','kL^2'],['重力推倒','9.8 N·m/rad','\\frac{1}{2}MgL'],['合起來 κ',sg(kp)+' N·m/rad'],['週期 T',kp>0?f1(2*PI*sq(2/3/kp),2)+' s':'沒有']],say:kp>3?'彈簧拉得回來，棒子來回振動。':kp>0?'剛剛好站得住，拉回來的力矩很小，擺得很慢。':'重力贏了，棒子愈倒愈遠。'}}},
two:{side:1,cmp:1,hue:HR,h:260,ctl:[{k:'R',n:'碗的半徑 R',u:'m',min:.3,max:.8,step:.05,v:.5}],on(k,s){s.t=0},
 step(s,dt){s.t=(s.t||0)+dt},
 draw(s){const d=s.R-.05,w=sq(g0/d),wr=w*sq(5/7),A=.42,D=150,Rr=172,r=17;let g='';
  for(const[y0,W,c,n]of[[-88,wr,'disc','純滾動'],[32,w,'b1','光滑滑動']]){const O=[180,y0],p=A*cos(W*(s.t||0)),P=[O[0]+(Rr-r)*sin(p),O[1]+(Rr-r)*cos(p)],e=.62;g+=`<path d="M${n1(O[0]-Rr*sin(e))} ${n1(O[1]+Rr*cos(e))}A${Rr} ${Rr} 0 0 0 ${n1(O[0]+Rr*sin(e))} ${n1(O[1]+Rr*cos(e))}" class="gl" style="stroke-width:4"/>`+ball(...P,r,c);if(c==='disc'){const t=-p*(Rr-r)/r;g+=seg2(P[0]-15*sin(t),P[1]+15*cos(t),P[0]+15*sin(t),P[1]-15*cos(t),'mkr')}g+=T(350,y0+Rr+4,n,'bd','end')}
  return{svg:g,out:[['純滾動的週期',f1(2*PI/wr,2)+' s','2\\pi\\sqrt{\\frac{7(R-r)}{5g}}'],['光滑滑動的週期',f1(2*PI/w,2)+' s','2\\pi\\sqrt{\\frac{R-r}{g}}'],['兩者的比','1.18']],say:'藍球不必分能量給自轉，比較快回來。碗愈大，兩顆都變慢，比值不變。（球的半徑 0.050 m）'}}},
rock:{side:1,cmp:1,hue:HR,h:240,seg:{k:'m',v:'r',o:[['r','粗糙，不打滑'],['s','光滑']]},ctl:[],on(k,s){s.t=0},
 step(s,dt){s.t=(s.t||0)+dt*.6},
 draw(s){const h=4/(3*PI),R=112,Y=208,r=s.m!=='s',w2=(r?h/(1.5-2*h):h/(.5-h*h))*98,q=.36*cos(sq(w2)*(s.t||0)),cx=180+(r?R*q:R*h*sin(q)),O=[cx,Y-R],C=[O[0]-R*h*sin(q),O[1]+R*h*cos(q)];
  const g=seg2(8,Y,352,Y,'gl')+seg2(180,Y-R-30,180,Y,'gl dash')+`<path d="M${n1(O[0]-R*cos(q))} ${n1(O[1]-R*sin(q))}A${R} ${R} 0 0 0 ${n1(O[0]+R*cos(q))} ${n1(O[1]+R*sin(q))}z" class="disc"/>`+ball(...O,5,'dk')+ball(...C,7,'b1')+T(O[0],O[1]-14,'圓心','sm');
  return{svg:g,out:[['ω₀²',f1(w2/98,2)+' g/R'],['週期 T',f1(2*PI/sq(w2),2)+' s'],['另一種地面',r?'0.55 s':'0.79 s']],say:(r?'接觸點不滑，質心左右也有移動，動能比較大，所以比較慢。':'沒有水平力，藍點一直在虛線上，只有上下移動，搖得比較快。')+'（畫面放慢）'}}},
board:{side:1,cmp:1,hue:HR,h:280,ctl:[{k:'b',n:'平板的厚度 2b',u:'m',min:.04,max:.6,step:.04,v:.04}],on(k,s){s.q=.1;s.w=0;s.y=0},
 step(s,dt){s.q??=.1;s.w??=0;const b=s.b/2,R=.2;for(let i=0;i<5;i++){if(Math.abs(s.q)<.75){const A=1/12+b*b/3+b*b+R*R*s.q*s.q;s.w+=g0*((R+b)*sin(s.q)-R*sin(s.q)-R*s.q*cos(s.q))/A*dt/5;s.q+=s.w*dt/5}else s.y=(s.y||0)+dt/5}if(s.y>1){s.q=.1;s.w=0;s.y=0}},
 draw(s){const b=s.b/2,R=.2,k=250,q=s.q??.1,O=[176,218],c=[O[0]+R*k*sin(q),O[1]-R*k*cos(q)],t=[cos(q),sin(q)],n=[sin(q),-cos(q)],C=[c[0]-R*q*k*t[0]+b*k*n[0],c[1]-R*q*k*t[1]+b*k*n[1]],P=(x,y)=>[C[0]+x*k*t[0]+y*k*n[0],C[1]+x*k*t[1]+y*k*n[1]].map(n1).join(' '),st=R>b+1e-6,eq=Math.abs(R-b)<1e-6;
  let g=`<clipPath id="bd-c"><rect x="0" y="0" width="360" height="252"/></clipPath><g clip-path="url(#bd-c)">`+ball(...O,R*k,'road')+`<circle cx="${O[0]}" cy="${O[1]}" r="${R*k}" class="gl"/></g>`+seg2(8,252,352,252,'gl')+`<path d="M${P(-.5,-b)}L${P(.5,-b)}L${P(.5,b)}L${P(-.5,b)}z" class="disc"/>`+ball(...C,5,'b1')+ball(...c,4,'dk');
  const gx=314,gy=44,dy=x=>(R+b)*cos(x)+R*x*sin(x)-(R+b);g+=seg2(276,gy,352,gy,'gl thin');let d='';for(let i=-20;i<=20;i++){const x=i/20*.6,v=dy(x)*700;d+=(i>-20?'L':'M')+n1(gx+x*62)+' '+n1(gy-v)}g+=`<path d="${d}" class="ln x" fill="none"/>`+ball(gx+Math.max(-.6,Math.min(.6,q))*62,gy-dy(Math.max(-.6,Math.min(.6,q)))*700,4,'b1')+T(270,20,'質心高度','sm','end');
  return{svg:g,out:[['圓柱半徑 R','0.20 m'],['半厚度 b',f1(b,2)+' m'],['週期 T',st?f1(2*PI*sq((1/12+b*b/3+b*b)/(g0*(R-b))),2)+' s':'沒有']],say:eq?'剛好在界線上，稍微一推就會慢慢倒下。':st?'質心在最低的位置，轉開就會升高，所以會搖回來。':'一轉動質心就下降，平板會翻下去。'}}},
rail:{side:1,cmp:1,hue:HR,h:270,ctl:[{k:'M',n:'圓環的質量 M',u:'kg',min:.05,max:1,step:.05,v:.3}],on(k,s){s.t=0},
 step(s,dt){s.t=(s.t||0)+dt},
 draw(s){const m=.1,M=s.M,L=176,w=sq(g0/.6*(1+m/M)),q=.36*cos(w*(s.t||0)),x=180-m/(M+m)*L*sin(q),y=48,P=[x+L*sin(q),y+L*cos(q)],cy=(M*y+m*P[1])/(M+m),R=8+M*9;
  const g=seg2(14,y,346,y,'gl')+seg2(180,y-24,180,y+L+18,'gl dash')+seg2(x,y,...P,'gl')+`<circle cx="${n1(x)}" cy="${y}" r="${n1(R)}" style="fill:none;stroke:#e08a00;stroke-width:7"/>`+ball(...P,11,'b2')+ball(180,cy,5,'b1')+T(170,Math.max(cy+22,y+36),'質心','sm','end');
  return{svg:g,out:[['週期 T',f1(2*PI/w,2)+' s','2\\pi\\sqrt{\\frac{l}{g(1+\\frac{m}{M})}}'],['圓環固定時','1.55 s'],['圓環和小球移動的比',f1(m/M,2),'\\frac{m}{M}']],say:(M>.7?'圓環很重，幾乎不動，接近一般的單擺。':M<=.1?'圓環很輕，移動得比小球還多或一樣多，週期短很多。':'圓環和小球往相反方向移動，質心一直在虛線上。')+'（小球 0.10 kg，繩長 0.60 m）'}}},
cyc:{side:1,cmp:1,hue:HR,h:240,seg:{k:'m',v:'c',o:[['c','擺線軌道'],['r','圓弧軌道']]},ctl:[],on(k,s){s.t=0},
 step(s,dt){s.t=((s.t||0)+dt*.5)%8;if(s.m==='r'){if(s.t<dt*.5+1e-9||!s.q){s.q=[1.5,.5];s.w=[0,0]}for(let i=0;i<8;i++)for(const j of[0,1]){s.w[j]-=3.4*sin(s.q[j])*dt/8;s.q[j]+=s.w[j]*dt/8}}else s.q=null},
 draw(s){const c=s.m!=='r',a=46,Y=206,X=p=>180+a*(p+sin(p)),H=p=>Y-a*(1-cos(p)),R=150;let d='';for(let i=-40;i<=40;i++){const p=i/40*(c?PI*.99:1.5);d+=(i>-40?'L':'M')+(c?n1(X(p))+' '+n1(H(p)):n1(180+R*sin(p))+' '+n1(Y-R+R*cos(p)))}
  const S0=[.96,.4],ph=cos(3.6*(s.t||0));const pos=j=>{if(c){const p=2*Math.asin(S0[j]*ph);return[X(p),H(p)]}const q=s.q?.[j]??[1.5,.5][j];return[180+R*sin(q),Y-R+R*cos(q)]},st=(q)=>[180+R*sin(q),Y-R+R*cos(q)];
  let g=`<path d="${d}" class="gl" style="stroke-width:4"/>`+seg2(180,Y-20,180,Y+14,'gl dash');for(const j of[1,0]){let p=pos(j);g+=ball(p[0],p[1]-9,9,j?'b2':'b1')}
  return{svg:g+T(8,20,'藍球從高處放開，橘球從低處放開','sm','start'),out:[['擺線軌道','同時到最低點'],['圓弧軌道','高處的球晚到']],say:c?'兩顆球走的路程不同，卻每次都在最低點相遇。':'高處放開的藍球每次都晚一點，愈差愈多。'}}}
});
}
