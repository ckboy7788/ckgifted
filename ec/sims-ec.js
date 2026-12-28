// 剛體的能量與約束的圖。寫法和共用的 common/sims.js 相同，載入後併進 SIMS。速度藍、力紫、分量綠
{
const HR={nf:1,v:'v',a:'a',g:'a',F:'f',T:'f',N:'f',f:'f',G:'f',K:'v'},g0=9.8,sin=Math.sin,cos=Math.cos,sq=Math.sqrt,H=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const n1=x=>(+x).toFixed(1),sg=(x,n=1)=>(+x.toFixed(n)<0?'−':'')+Math.abs(x).toFixed(n),dg=x=>Math.round(x*180/PI)+'°';
const rodl=(A,B,w=12)=>`<path d="M${A.map(n1)}L${B.map(n1)}" style="stroke:#e08a00;stroke-width:${w};stroke-linecap:round"/>`;
const floor=y=>seg2(8,y,352,y,'gl');
const wall=(x,y0,y1)=>`<rect x="${x-14}" y="${y0}" width="14" height="${y1-y0}" class="sld"/>`;
const arcQ=(O,r,q)=>`<path d="M${O[0]} ${n1(O[1]-r)}A${r} ${r} 0 0 1 ${n1(O[0]+r*sin(q))} ${n1(O[1]-r*cos(q))}" class="ln dkl" style="stroke-width:2"/>`;
Object.assign(SIMS,{
yoyo:{side:1,cmp:1,hue:HR,h:290,ctl:[{k:'b',n:'質量分布 β＝I/(MR²)',u:'',min:.1,max:1,step:.1,v:.5}],on(k,s){s.t=0},
 step(s,dt){s.t=(s.t||0)+dt*.28;if(s.t>.62)s.t=0},
 draw(s){const t=Math.min(s.t??.4,.505),a=g0/(1+s.b),k=170,y0=54,y=y0+.5*a*t*t*k,yb=y0+.5*g0*t*t*k,R=30,x=120,q=.5*a*t*t*k/R,v=a*t,h=.5*a*t*t;
  let g=`<path d="M40 18H320" class="gl"/>`+seg2(x-R,18,x-R,y,'gl')+ball(x,y,R,'disc')+ball(x,y,R*(.35+.6*s.b),'ring')+[0,1,2].map(i=>{const u=-q+i*PI/3;return seg2(x-R*.92*cos(u),y-R*.92*sin(u),x+R*.92*cos(u),y+R*.92*sin(u),i?'gl thin pale':'mkr')}).join('')+ball(238,Math.min(yb,270),10,'b1')+T(238,40,'自由落下','sm')+arr(x+R+10,y,x+R+10,y+v*14,'v');
  g+=seg2(8,281,352,281,'gl');const K=s.b/(1+s.b);
  return{svg:g,out:[['質心的加速度',f1(a)+' m/s²','\\frac{g}{1+\\beta}'],['質心的速率 v',f1(v)+' m/s'],['移動的動能',f1(100/(1+s.b),0)+'%'],['轉動的動能',f1(100*K,0)+'%']],say:s.b>.95?'質量都在外圈，移動和轉動各分一半，落得最慢。':s.b<.15?'質量集中在中心，幾乎和自由落下一樣快。':'重力位能有一部分變成轉動的動能，所以圓盤落後藍球。'}}},
icr:{side:1,cmp:1,still:1,hue:HR,h:300,ctl:[{k:'q',n:'梯子和牆的夾角 θ',u:'°',min:15,max:75,step:5,v:35}],
 draw(s){const q=rad(s.q),L=196,X=54,Y=262,A=[X+L*sin(q),Y],B=[X,Y-L*cos(q)],P=[A[0],B[1]],C=[(A[0]+B[0])/2,(A[1]+B[1])/2],k=.36,u=[P[1]-C[1],-(P[0]-C[0])];
  let g=wall(X,20,Y)+floor(Y)+seg2(...A,...P,'gl dash')+seg2(...B,...P,'gl dash')+seg2(...C,...P,'gl dash')+rodl(A,B,10)+arr(...A,A[0]+H(A,P)*k,A[1],'v')+arr(...B,B[0],B[1]+H(B,P)*k,'v')+arr(...C,C[0]-u[0]*k,C[1]-u[1]*k,'v')+ball(...A,5,'dk')+ball(...B,5,'dk')+ball(...C,5,'dk')+ball(...P,7,'rp')+T(P[0]+13,P[1]-6,'P','bd','start')+T(B[0]+9,B[1]-9,'頂端','sm','start')+T(A[0],A[1]+20,'底端','sm');
  return{svg:g,out:[['底端到 P',f1(cos(q),2)+' L','L\\cos\\theta'],['頂端到 P',f1(sin(q),2)+' L','L\\sin\\theta'],['質心到 P','0.50 L']],say:s.q<45?'底端離 P 比較遠，所以底端比較快。':s.q===45?'兩端離 P 一樣遠，速率相同。':'頂端離 P 比較遠，現在頂端比較快。'}}},
along:{side:1,cmp:1,still:1,hue:HR,h:290,ctl:[{k:'q',n:'桿子和地面的夾角 φ',u:'°',min:30,max:70,step:5,v:50}],
 draw(s){const q=rad(s.q),L=196,X=54,Y=226,A=[X+L*cos(q),Y],B=[X,Y-L*sin(q)],va=2,vb=va/Math.tan(q),k=30,c=va*cos(q),u=[cos(q),sin(q)],a1=[A[0]+c*k*u[0],A[1]+c*k*u[1]],b1=[B[0]+c*k*u[0],B[1]+c*k*u[1]];
  let g=wall(X,12,Y)+floor(Y)+rodl(A,B,9)+seg2(A[0]+va*k,A[1],...a1,'gl dash')+seg2(B[0],B[1]+vb*k,...b1,'gl dash')+arr(...A,A[0]+va*k,A[1],'v')+arr(...B,B[0],B[1]+vb*k,'v')+arr(...A,...a1,'x')+arr(...B,...b1,'x')+ball(...A,5,'dk')+ball(...B,5,'dk')+T(A[0]-10,A[1]+20,'A','bd')+T(B[0]+10,B[1]-7,'B','bd','start');
  return{svg:g,out:[['底端 A 的速率','2.0 m/s'],['頂端 B 的速率',f1(vb)+' m/s','v_A\\frac{\\cos\\phi}{\\sin\\phi}'],['A 沿桿子的分量',f1(c,2)+' m/s'],['B 沿桿子的分量',f1(vb*sin(q),2)+' m/s']],say:s.q>45?'桿子比較陡，頂端比底端慢。兩個沿桿子的分量一樣大。':s.q===45?'夾角 45° 時，兩端的速率相同。':'桿子比較平，頂端比底端快。沿桿子的分量還是一樣大。'}}},
slope:{side:1,cmp:1,still:1,hue:HR,h:290,ctl:[{k:'q',n:'和鉛直線的夾角 θ',u:'°',min:0,max:90,step:5,v:40},{k:'L',n:'桿長 L',u:'m',min:.6,max:2,step:.2,v:1}],
 draw(s){const q=rad(s.q),W2=x=>3*g0/s.L*(1-cos(x)),al=1.5*g0/s.L*sin(q),X=x=>52+x/(PI/2)*270,Y=v=>250-v/50*208;let d='';for(let i=0;i<=60;i++){const x=i/60*PI/2;d+=(i?'L':'M')+n1(X(x))+' '+n1(Y(W2(x)))}
  let g=arr(52,250,344,250,'dkl')+arr(52,250,52,26,'dkl')+T(60,22,'ω²（rad²/s²）','sm','start')+T(344,272,'θ','bd')+[30,60,90].map(a=>seg2(X(rad(a)),246,X(rad(a)),254,'gl thin')+T(X(rad(a)),270,a+'°','sm')).join('')+[20,40].map(v=>seg2(48,Y(v),56,Y(v),'gl thin')+T(44,Y(v)+4,v,'sm','end')).join('')+`<path d="${d}" class="ln v" fill="none"/>`;
  const m=2*al,D=.42/Math.max(1,m/40),f=x=>W2(q)+m*x;const a=Math.max(-D,-q),b=Math.min(D,PI/2+.05-q);g+=`<path d="M${n1(X(q+a))} ${n1(Y(Math.max(-2,f(a))))}L${n1(X(q+b))} ${n1(Y(f(b)))}" class="ln x"/>`+ball(X(q),Y(W2(q)),6,'b1');
  return{svg:g,out:[['角速度 ω',f1(sq(W2(q)),2)+' rad/s'],['切線的斜率',f1(m)+' rad/s²'],['角加速度 α（斜率的一半）',f1(al)+' rad/s²','\\frac{3g}{2L}\\sin\\theta']],say:s.q<3?'直立的時候切線是水平的，角加速度是零。':s.q>87?'水平的時候切線最陡，角加速度最大。':'愈往下倒，曲線愈陡，角加速度愈大。'}}},
smooth:{side:1,cmp:1,hue:HR,h:270,seg:{k:'m',v:'s',o:[['s','光滑地面'],['p','固定的軸']]},ctl:[],on(k,s){s.q=.1;s.z=0},
 w(m,q){return m==='p'?sq(3*g0*(1-cos(q))):sq(12*g0*(1-cos(q))/(1+3*sin(q)**2))},
 step(s,dt){s.q??=.1;if(s.q<PI/2){for(let i=0;i<6;i++)s.q=Math.min(PI/2,s.q+this.w(s.m,s.q)*dt*.28/6)}else{s.z=(s.z||0)+dt;if(s.z>1.2){s.q=.1;s.z=0}}},
 draw(s){const L=196,Y=238,q=s.q??.8,p=s.m==='p',C=p?[110+L/2*sin(q),Y-L/2*cos(q)]:[110,Y-L/2*cos(q)],A=[C[0]-L/2*sin(q),Y],B=[C[0]+L/2*sin(q),Y-L*cos(q)],w=this.w(s.m,q),v=p?w/2:w/2*sin(q);
  let g=floor(Y)+(p?`<path d="M110 ${Y-L/2}A${L/2} ${L/2} 0 0 1 ${110+L/2} ${Y}" class="gl dash"/>`:seg2(110,Y-L/2,110,Y,'gl dash'))+rodl(A,B)+(p?ball(...A,7,'dk'):'')+ball(...C,6,'b1')+arr(...C,C[0]+(p?v*14*cos(q):0),C[1]+v*14*(p?sin(q):1),'v')+T(350,24,'和鉛直線夾 '+dg(q),'bd','end')+T(350,46,'質心（藍點）','sm','end');
  return{svg:g,out:[['角速度 ω',f1(w)+' rad/s'],['質心的速率',f1(v,2)+' m/s'],['倒平時的角速度','5.4 rad/s','\\sqrt{\\frac{3g}{L}}']],say:(p?'底端固定，質心走圓弧。':'沒有水平力，質心直直往下，底端往左滑。')+(q>=PI/2-.01?'倒平時兩種情形的角速度相同。':'')+'（桿長 1.0 m）'}}},
bowl:{side:1,cmp:1,hue:HR,h:270,seg:{k:'m',v:'r',o:[['r','純滾動'],['s','光滑滑動']]},ctl:[{k:'r',n:'球的半徑 r',u:'m',min:.03,max:.1,step:.01,v:.05}],on(k,s){s.p=PI/3;s.w=0},
 step(s,dt){s.p??=PI/3;s.w??=0;const k=s.m==='r'?5/7:1,d=.5-s.r;for(let i=0;i<10;i++){s.w-=k*g0/d*sin(s.p)*dt*.045;s.p+=s.w*dt*.045}},
 draw(s){const O=[180,34],k=400,R=.5*k,p=s.p??.5,d=(.5-s.r)*k,r=s.r*k,P=[O[0]+d*sin(p),O[1]+d*cos(p)],K=s.m==='r'?10/7:2,v2=Math.max(0,K*g0*(.5-s.r)*(cos(p)-.5)),N=cos(p)+v2/(g0*(.5-s.r)),rot=s.m==='r'?-p*(.5-s.r)/s.r:.0;
  let g=`<path d="M${n1(O[0]-R*sin(1.3))} ${n1(O[1]+R*cos(1.3))}A${R} ${R} 0 0 0 ${n1(O[0]+R*sin(1.3))} ${n1(O[1]+R*cos(1.3))}" class="gl" style="stroke-width:5"/>`+ball(...O,4,'dk')+T(O[0]+10,O[1]-4,'碗的中心','sm','start')+seg2(...O,...P,'gl dash')+ball(...P,r,'disc')+seg2(P[0]-r*.9*sin(rot),P[1]+r*.9*cos(rot),P[0]+r*.9*sin(rot),P[1]-r*.9*cos(rot),'mkr');
  const c=[P[0]+r*sin(p),P[1]+r*cos(p)];g+=arr(...c,c[0]-sin(p)*N*44,c[1]-cos(p)*N*44,'f');const m=s.m==='r'?5/7:1;
  return{svg:g,out:[['現在的正向力 N',f1(N,2)+' mg'],['最低點的速率',f1(sq(m*g0*(.5-s.r)),2)+' m/s','\\sqrt{'+(s.m==='r'?'\\frac{5}{7}':'')+'g(R-r)}'],['最低點的正向力',s.m==='r'?'1.71 mg':'2.00 mg',s.m==='r'?'\\frac{12}{7}mg':'2mg']],say:s.m==='r'?'一部分能量變成自轉，最低點比較慢，正向力也比較小。':'沒有摩擦力，球不會轉，全部變成移動的動能，最低點比較快。'}}},
off:{side:1,cmp:1,hue:HR,h:290,seg:{k:'m',v:'r',o:[['r','純滾動的球'],['s','光滑滑下']]},ctl:[],on(k,s){s.q=.16;s.f=null;s.z=0},
 step(s,dt){s.q??=.16;const G=3.2,k=s.m==='r'?5/7:1,D=130;if(!s.f){for(let i=0;i<4;i++)s.q+=sq(2*k*G*(1-cos(s.q)))*dt*.75/4;const w2=2*k*(1-cos(s.q));if(cos(s.q)-w2<=0){const w=sq(w2*G);s.f={x:180+D*sin(s.q),y:252-D*cos(s.q),u:D*w*cos(s.q),v:D*w*sin(s.q)}}}else{const h=dt*.75;s.f.v+=G*D*h;s.f.x+=s.f.u*h;s.f.y+=s.f.v*h;if(s.f.y>330){s.z=(s.z||0)+dt;if(s.z>.6){s.q=.16;s.f=null;s.z=0}}}},
 draw(s){const O=[180,252],R=108,r=22,q=s.q??.7,k=s.m==='r'?5/7:1,D=130,qc=Math.acos(s.m==='r'?10/17:2/3),P=s.f?[s.f.x,s.f.y]:[O[0]+D*sin(q),O[1]-D*cos(q)],N=s.f?0:Math.max(0,cos(q)-2*k*(1-cos(q)));
  let g=`<clipPath id="of-c"><rect x="0" y="0" width="360" height="253"/></clipPath><g clip-path="url(#of-c)">`+ball(...O,R,'road')+`<circle cx="180" cy="252" r="${R}" class="gl"/></g>`+floor(252)+seg2(O[0],O[1],O[0],O[1]-D-18,'gl dash')+seg2(...O,O[0]+(D+24)*sin(qc),O[1]-(D+24)*cos(qc),'gl dash')+T(O[0]+(D+34)*sin(qc)+4,O[1]-(D+34)*cos(qc),'離開','sm','start');
  if(P[1]<268){const t=s.m==='r'?q*D/r:q;g+=ball(...P,r,'disc')+seg2(P[0]-r*.9*sin(t),P[1]+r*.9*cos(t),P[0]+r*.9*sin(t),P[1]-r*.9*cos(t),'mkr');if(N>.03){const c=[O[0]+R*sin(q),O[1]-R*cos(q)];g+=arr(...c,c[0]+N*70*sin(q),c[1]-N*70*cos(q),'f')}}
  return{svg:g,out:[['現在的夾角 θ',s.f?'已經離開':dg(q)],['正向力 N',f1(N,2)+' mg'],['離開的夾角',dg(qc),'\\cos\\theta='+(s.m==='r'?'\\frac{10}{17}':'\\frac{2}{3}')]],say:s.f?'正向力是零，球面不能拉住球，之後只受重力。':'愈往下，需要的向心力愈大，正向力愈來愈小。'}}},
ladder:{side:1,cmp:1,hue:HR,h:290,ctl:[],on(k,s){s.q=.14;s.z=0;s.x=null},
 w(q){const c=cos(q);return c>2/3?sq(3*g0*(1-c)):sq(g0*(1-c-1/9)/(sin(q)**2/4+1/12))},
 step(s,dt){s.q??=.14;if(s.q<PI/2){for(let i=0;i<8;i++){const h=dt*.26/8;s.q=Math.min(PI/2,s.q+this.w(s.q)*h);if(cos(s.q)<=2/3)s.x=(s.x??.5*sin(Math.acos(2/3)))+sq(g0)/3*h}}else{s.z=(s.z||0)+dt;if(s.z>1.3){s.q=.14;s.x=null;s.z=0}}},
 draw(s){const L=216,X=54,Y=256,q=s.q??.5,c=cos(q),on=c>2/3,x=on?.5*sin(q):s.x??.37,C=[X+x*L,Y-L/2*c],A=[C[0]+L/2*sin(q),Y],B=[C[0]-L/2*sin(q),Y-L*c],w=this.w(q),vx=on?w/2*c:sq(g0)/3,Fw=on?.75*sin(q)*(3*c-2):0;
  let g=wall(X,18,Y)+floor(Y)+seg2(X-14,Y-L*2/3,X+216,Y-L*2/3,'gl dash')+T(X+222,Y-L*2/3+4,'三分之二高','sm','start')+rodl(A,B,9)+(Fw>.02?arr(...B,B[0]+Fw*230,B[1],'f'):'')+arr(...C,C[0]+vx*32,C[1],'v')+ball(...C,5,'b1')+T(350,24,on?'還貼著牆':'已經離開牆','bd','end');
  return{svg:g,out:[['梯子和牆的夾角',dg(q)],['牆給的力',f1(Fw,2)+' Mg','\\frac{3}{4}Mg\\sin\\theta(3\\cos\\theta-2)'],['質心的水平速度',f1(vx,2)+' m/s']],say:(on?'牆把梯子往右推，質心的水平速度愈來愈大。':'沒有水平力了，質心的水平速度不再改變。')+'（梯長 1.0 m）'}}},
slip:{side:1,cmp:1,still:1,hue:HR,h:300,ctl:[{k:'q',n:'和鉛直線的夾角 θ',u:'°',min:0,max:66,step:3,v:30},{k:'m',n:'靜摩擦係數 μs',u:'',min:.1,max:.8,step:.05,v:.4}],
 draw(s){const F=q=>.75*sin(q)*(3*cos(q)-2),N=q=>.25*(3*cos(q)-1)**2,R=q=>F(q)/N(q),q=rad(s.q);let qs=null;for(let a=0;a<=70;a+=.1)if(Math.abs(R(rad(a)))>s.m){qs=a;break}
  const O=[62,216],L=150,E=[O[0]+L*sin(q),O[1]-L*cos(q)],gone=qs!==null&&s.q>=qs;let g=`<path d="M8 ${O[1]}H204" class="gl"/>`+rodl(O,E,11)+ball(...O,5,'dk');
  const X=a=>228+a/70*118,Y=v=>140-v*118;g+=seg2(228,140,350,140,'gl')+arr(228,250,228,34,'dkl')+T(236,30,'f/N','bd','start')+T(346,132,'70°','sm','end')+[.5,-.5].map(v=>seg2(224,Y(v),232,Y(v),'gl thin')+T(222,Y(v)+4,v<0?'−0.5':'0.5','sm','end')).join('')+seg2(228,Y(s.m),350,Y(s.m),'gl dash')+seg2(228,Y(-s.m),350,Y(-s.m),'gl dash');
  let d='';for(let a=0;a<=66;a+=1){const v=R(rad(a));if(v<-.92)break;d+=(a?'L':'M')+n1(X(a))+' '+n1(Y(v))}g+=`<path d="${d}" class="ln f" fill="none"/>`;if(R(q)>-.95)g+=ball(X(s.q),Y(R(q)),5,'b1');
  if(!gone){const n=N(q),f=F(q);g+=arr(...O,O[0],O[1]+0-n*74,'f')+(Math.abs(f)>.02?arr(O[0],O[1]+13,O[0]+f*230,O[1]+13,'f'):'')+lab(O[0]-8,O[1]-n*74+4,'N','f','end')+(Math.abs(f)>.02?lab(O[0]+f*115,O[1]+36,'f','f','middle'):'')}
  const left=qs!==null&&qs<48.2;return{svg:g,out:gone?[['開始滑的角度',f1(qs,0)+'°'],['底端滑動的方向',left?'往左（往後）':'往右（往前）']]:[['正向力 N',f1(N(q),2)+' Mg','\\frac{1}{4}Mg(3\\cos\\theta-1)^2'],['靜摩擦力 f',sg(F(q),2)+' Mg','\\frac{3}{4}Mg\\sin\\theta(3\\cos\\theta-2)'],['需要的 f/N',sg(R(q),2)]],say:gone?'已經超過上限，底端在 '+f1(qs,0)+'° 就開始滑，不滑的式子從那時起不能再用。':(F(q)<-.005?'摩擦力改成往左。':s.q<1?'剛開始，還不需要摩擦力。':'摩擦力往右，讓質心往右加速。')+'還在上限以內，底端不滑。'}}},
chim:{side:1,cmp:1,still:1,hue:HR,h:290,ctl:[{k:'x',n:'切開的位置 x',u:'L',min:.05,max:.95,step:.05,v:.5,fmt:x=>x.toFixed(2)+' L'}],
 draw(s){const O=[40,256],L=226,q=rad(32),u=[sin(q),-cos(q)],n=[-cos(q),-sin(q)],P=t=>[O[0]+L*t*u[0],O[1]+L*t*u[1]],M=x=>x*(1-x)**2/(4/27),X=P(s.x);
  let g=floor(256)+rodl(O,P(1),15)+`<path d="M${n1(X[0]+n[0]*13)} ${n1(X[1]+n[1]*13)}L${n1(X[0]-n[0]*13)} ${n1(X[1]-n[1]*13)}" class="gl" style="stroke-width:4"/>`+arcQ(O,46,q)+T(O[0]+20,O[1]-56,'θ')+seg2(O[0],O[1],O[0],O[1]-80,'gl dash');
  const gx=212,gy=226,W=126,H0=150;g+=arr(gx,gy,350,gy,'dkl')+arr(gx,gy,gx,52,'dkl')+T(gx-4,42,'彎曲力矩 G','sm','start')+T(gx,gy+19,'底部','sm')+T(gx+W-4,gy+19,'頂端','sm');let d='';for(let i=0;i<=50;i++)d+=(i?'L':'M')+n1(gx+W*i/50)+' '+n1(gy-H0*M(i/50));g+=`<path d="${d}" class="ln f" fill="none"/>`+seg2(gx+W*s.x,gy,gx+W*s.x,gy-H0*M(s.x),'gl dash')+ball(gx+W*s.x,gy-H0*M(s.x),6,'b1');
  return{svg:g,out:[['離底部',f1(s.x,2)+' L'],['彎曲力矩是最大值的',f1(100*M(s.x),0)+'%','\\frac{Mg\\sin\\theta}{4L^2}x(L-x)^2']],say:Math.abs(s.x-1/3)<.03?'離底部約三分之一，彎得最厲害，最容易斷在這裡。':s.x<1/3?'靠近底部，彎曲力矩比較小。再往上移。':'愈靠近頂端，彎曲力矩愈小。'}}}
});
}
