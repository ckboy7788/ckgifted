// 轉動慣量與力矩單元的圖。寫法和共用的 common/sims.js 相同，載入後併進 SIMS。速度藍、力與力矩紫、加速度紅
{
const HR={nf:1,v:'v',a:'a',g:'a',F:'f',T:'f',N:'f',f:'f','τ':'f'},g0=9.8;
const n1=x=>(+x).toFixed(1),sg=(x,n=1)=>(+x.toFixed(n)<0?'−':'')+Math.abs(x).toFixed(n);
const arcA=(x,y,r,a0,a1,c='x')=>{const q=a1>a0?1:-1,p=a=>[x+r*Math.cos(a),y+r*Math.sin(a)],e=p(a1),t=[-Math.sin(a1)*q,Math.cos(a1)*q];return`<path d="M${p(a0).map(n1)}A${r} ${r} 0 ${Math.abs(a1-a0)>PI?1:0} ${q>0?1:0} ${e.map(n1)}" class="ln ${c}"/><path d="M${n1(e[0]+t[0]*11)} ${n1(e[1]+t[1]*11)}L${n1(e[0]+t[1]*6)} ${n1(e[1]-t[0]*6)}L${n1(e[0]-t[1]*6)} ${n1(e[1]+t[0]*6)}z" class="hd ${c}"/>`};
const poly=(f,a,b,c,n=60)=>{let d='';for(let i=0;i<=n;i++)d+=(i?'L':'M')+f(a+(b-a)*i/n).map(n1).join(' ');return`<path d="${d}" class="${c}" fill="none"/>`};
Object.assign(SIMS,{
ang:{side:1,cmp:1,hue:HR,h:250,ctl:[{k:'w',n:'角速度 ω',u:'rad/s',min:.5,max:3,step:.5,v:1.5},{k:'r',n:'藍點到轉軸的距離 r',u:'m',min:.2,max:2,step:.2,v:1}],
 step(s,dt){s.q=((s.q??-.5)-s.w*dt)%(2*PI)},
 draw(s){const O=[180,126],R=84,q=s.q??-.5,P=r=>[O[0]+r/2*R*Math.cos(q),O[1]+r/2*R*Math.sin(q)],k=13,ar=r=>{const p=P(r),v=r*s.w*k;return arr(...p,p[0]+v*Math.sin(q),p[1]-v*Math.cos(q),'v')};
  let g=ball(...O,R+8,'plate')+[1,2,3].map(i=>ball(...O,R*i/3,'ring')).join('')+seg2(...O,...P(2),'gl')+ar(2)+(s.r<2?ar(s.r):'')+ball(...P(2),6,'dk')+ball(...P(s.r),7,'b1')+ball(...O,5,'dk')+T(8,20,'從上方看','sm','start');
  return{svg:g,out:[['藍點的速率',f1(s.r*s.w)+' m/s','v=r\\omega'],['外圈黑點的速率（r＝2 m）',f1(2*s.w)+' m/s'],['藍點的法線加速度',f1(s.r*s.w*s.w,2)+' m/s²','a_n=r\\omega^2']],say:s.r>1.99?'兩個點在同一個地方，速率相同。':'兩個點轉過的角度永遠相同，所以角速度相同。離軸愈近，速率愈小。'}}},
tau:{side:1,cmp:1,still:1,hue:HR,h:280,ctl:[{k:'F',n:'力的大小 F',u:'N',min:10,max:50,step:5,v:40},{k:'r',n:'作用點到軸的距離 r',u:'m',min:.1,max:.4,step:.05,v:.4},{k:'q',n:'力和扳手的夾角 θ',u:'°',min:0,max:180,step:5,v:60}],
 draw(s){const O=[72,150],k=470,P=[O[0]+s.r*k,O[1]],q=rad(s.q),u=[Math.cos(q),-Math.sin(q)],S=Math.sin(q),d=s.r*S,t=[P[0]+u[0]*s.F*1.6,P[1]+u[1]*s.F*1.6],m=-s.r*k*u[0],ft=[P[0]+u[0]*m,P[1]+u[1]*m];
  let g=`<path d="M${O[0]} ${O[1]-9}H${O[0]+.43*k}a9 9 0 0 1 0 18H${O[0]}z" class="sld"/>`+ball(...O,26,'sld')+`<path d="M${O[0]+14} ${O[1]}l-7 12.100h-14l-7 -12.100l7 -12.100h14z" class="plate"/>`;
  const lo=Math.min(0,m)-24,hi=Math.max(s.F*1.6,m)+24;g+=seg2(P[0]+u[0]*lo,P[1]+u[1]*lo,P[0]+u[0]*hi,P[1]+u[1]*hi,'gl dash');
  if(d>.012){g+=`<path d="M${O.map(n1)}L${ft.map(n1)}" class="ln" style="stroke:light-dark(#0f8040,#7fd3a2)"/>`;const w=[-Math.sin(q),-Math.cos(q)];const M=[(O[0]+ft[0])/2,(O[1]+ft[1])/2],up=ft[1]<=O[1];if(d>.05)g+=T(M[0]-12,M[1]+(up?-6:14),'d','bd','end')}
  g+=arr(...P,...t,'f')+ball(...P,5,'dk')+ball(...O,4,'dk')+T(O[0]-32,O[1]+5,'O','bd','end');
  g+=lab(Math.min(Math.max(t[0]+(s.q>90?-10:8),70),300),Math.max(t[1]-8,16),'拉力 {F}','f',s.q>90?'end':'start');
  return{svg:g,out:[['力臂 d',d.toFixed(2)+' m','d=r\\sin\\theta'],['力矩 τ',f1(s.F*d)+' N·m','\\tau=rF\\sin\\theta']],say:s.q===90?'力和扳手垂直，力臂等於 r，力矩最大。':S<.01?'力的作用線通過轉軸，力臂是零，再用力也轉不動。':d<.6*s.r?'力的方向太斜，力臂只剩下一小段。':'力臂是從 O 到作用線的垂直距離，比 r 短。'}}},
dumb:{side:1,cmp:1,hue:HR,h:250,ctl:[{k:'r',n:'小球到軸的距離 r',u:'m',min:.1,max:.4,step:.05,v:.4},{k:'t',n:'力矩 τ',u:'N·m',min:.08,max:.4,step:.08,v:.32,fmt:x=>x.toFixed(2)+' N·m'}],on(k,s){s.w=0;s.c=0},
 step(s,dt){const a=s.t/(s.r*s.r);dt*=.45;s.w=(s.w||0)+a*dt;s.q=(s.q||.35)-s.w*dt;s.c=(s.c||0)+dt;if(s.c>2.4||s.w>16){s.w=0;s.c=0}},
 draw(s){const O=[180,130],q=s.q??.35,k=240,I=s.r*s.r,a=s.t/I,p=i=>[O[0]+i*s.r*k*Math.cos(q),O[1]+i*s.r*k*Math.sin(q)],e=i=>[O[0]+i*106*Math.cos(q),O[1]+i*106*Math.sin(q)];
  let g=ball(...O,s.r*k,'ring')+seg2(...e(-1),...e(1),'gl')+ball(...p(-1),13,'b1')+ball(...p(1),13,'b1')+ball(...O,7,'dk')+arcA(...O,24,.4,-1.9,'f')+T(8,20,'從上方看','sm','start')+T(352,20,'ω＝'+f1(s.w||0)+' rad/s','bd','end');
  return{svg:g,out:[['轉動慣量 I',I.toFixed(3)+' kg·m²','I=2mr^2'],['角加速度 α',f1(a)+' rad/s²','\\alpha=\\frac{\\tau}{I}']],say:s.r<=.2?'質量靠近轉軸，轉動慣量很小，很快就轉起來。':s.r>=.35?'質量離軸很遠，同樣的力矩，角加速度小很多。':'小球的質量沒有變，改變的是質量離軸的距離。'}}},
slice:{side:1,cmp:1,still:1,hue:HR,h:220,seg:{k:'m',v:'e',o:[['e','軸在端點'],['c','軸在中央']]},ctl:[{k:'n',n:'切成幾段 n',u:'段',min:1,max:20,step:1,v:4,pm:1}],
 draw(s){const x0=30,L=300,y=168,n=s.n,ax=s.m==='e'?0:.5,H=s.m==='e'?108:340;let g='',sum=0;
  for(let i=0;i<n;i++){const c=(i+.5)/n,r=c-ax,h=r*r*H;sum+=r*r/n;g+=`<rect x="${n1(x0+L*i/n+.8)}" y="${n1(y-14-h)}" width="${n1(L/n-1.6)}" height="${n1(h)}" style="fill:light-dark(#1769c9,#8ec5ff);opacity:.75"/>`}
  g+=`<rect x="${x0}" y="${y}" width="${L}" height="16" class="disc"/>`;for(let i=0;i<n;i++)g+=(i?seg2(x0+L*i/n,y,x0+L*i/n,y+16,'gl thin'):'')+ball(x0+L*(i+.5)/n,y+8,n>12?2.5:3.5,'dk');
  const X=x0+L*ax;g+=seg2(X,y-52+(s.m==='c'?-20:-70),X,y+30,'gl')+T(X,y+46,'轉軸','bd');
  const ex=s.m==='e'?1/3:1/12;return{svg:g+T(352,18,'長條：每一段的 r²','sm','end'),out:[['加總的結果',sum.toFixed(4)+' mL²'],['精確值',ex.toFixed(4)+' mL²',s.m==='e'?'\\frac{1}{3}mL^2':'\\frac{1}{12}mL^2'],['差多少',f1((ex-sum)/ex*100,sum/ex>.99?2:1)+' %']],say:n===1?(s.m==='e'?'只切一段，等於把整根桿子當成在正中央的質點，結果太小。':'只切一段，質點剛好在軸上，得到零，完全不對。'):n<8?'切得還不夠細，每一段內部的差別沒有算進去，所以結果偏小。':'切得愈細，愈接近精確值。無限細的時候，就是積分。'}}},
axis:{side:1,cmp:1,still:1,hue:HR,h:270,ctl:[{k:'d',n:'轉軸離質心的距離 d',u:'L',min:0,max:.5,step:.05,v:.25,fmt:x=>x.toFixed(2)+' L'}],
 draw(s){const x0=40,L=280,y=52,X=x0+L/2-s.d*L,I=1/12+s.d*s.d;let g=`<rect x="${x0}" y="${y-8}" width="${L}" height="16" rx="3" class="disc"/>`+ball(x0+L/2,y,5,'dk')+T(x0+L/2+8,y-16,'質心','sm','start')+seg2(X,y-24,X,y+24,'gl')+ball(X,y,6,'b1');
  if(s.d>.12)g+=arr((X+x0+L/2)/2-8,y+32,X+2,y+32,'dkl')+arr((X+x0+L/2)/2+8,y+32,x0+L/2-2,y+32,'dkl')+T((X+x0+L/2)/2,y+50,'d','bd');
  const gx=66,gy=240,xx=d=>gx+d*2*240,yy=v=>gy-v*3*112;g+=arr(gx,gy,342,gy,'dkl')+arr(gx,gy,gx,112,'dkl')+T(gx-8,yy(1/12)+5,'1/12','sm','end')+T(gx-8,yy(1/3)+5,'1/3','sm','end')+T(gx+12,120,'I（mL²）','sm','start')+T(xx(.5),gy+19,'端點','sm')+T(xx(0)+4,gy+19,'質心','sm')+poly(d=>[xx(d),yy(1/12+d*d)],0,.5,'ln v')+seg2(xx(s.d),yy(I),xx(s.d),gy,'gl dash')+seg2(gx,yy(1/12),xx(.5),yy(1/12),'gl dash')+ball(xx(s.d),yy(I),6,'b1');
  return{svg:g,out:[['轉動慣量 I',I.toFixed(3)+' mL²','I=\\frac{1}{12}mL^2+md^2'],['是通過質心時的',f1(I*12,2)+' 倍']],say:s.d<.01?'轉軸通過質心，這是所有平行軸裡最小的轉動慣量。':s.d>.49?'到達端點，剛好是 1/3，也就是 4 倍。':'虛線以下是 I_C，永遠都在。虛線以上是多出來的 md²。'.replace('I_C','I<sub>C</sub>')}}},
atw:{side:1,cmp:1,hue:HR,h:350,ctl:[{k:'a',n:'左邊的質量 m₁',u:'kg',min:.5,max:4,step:.5,v:3},{k:'b',n:'右邊的質量 m₂',u:'kg',min:.5,max:4,step:.5,v:1.5},{k:'M',n:'滑輪的質量 M',u:'kg',min:0,max:8,step:.5,v:4}],on(k,s){s.x=s.u=s.h=0},
 step(s,dt){const a=(s.a-s.b)*g0/(s.a+s.b+s.M/2);if(!a)return;if(Math.abs(s.x||0)<34){s.u=(s.u||0)+a*9*dt;s.x=Math.max(-34,Math.min(34,(s.x||0)+s.u*dt))}else{s.h=(s.h||0)+dt;if(s.h>.9)s.x=s.u=s.h=0}},
 draw(s){const a=(s.a-s.b)*g0/(s.a+s.b+s.M/2),T1=s.a*(g0-a),T2=s.b*(g0+a),x=s.x||0,O=[180,62],R=46,k=1.75,X1=O[0]-R,X2=O[0]+R,Y1=196+x,Y2=196-x,z=m=>16+m*4.5;
  let g=`<rect x="110" y="0" width="140" height="9" class="road"/>`+seg2(180,9,...O,'gl')+`<path d="M${X1} ${n1(Y1)}V${O[1]}A${R} ${R} 0 0 1 ${X2} ${O[1]}V${n1(Y2)}" class="gl"/><g transform="rotate(${n1(-x/R*180/PI)} ${O})">${s.M?ball(...O,R-1.5,'disc'):ball(...O,R-1.5,'plate')}${seg2(O[0]-R+4,O[1],O[0]+R-4,O[1],s.M?'mkr':'gl thin')}${seg2(O[0],O[1]-R+4,O[0],O[1]+R-4,s.M?'mkr':'gl thin')}</g>`+ball(...O,5,'dk');
  [[X1,Y1,s.a,T1,'1',-1],[X2,Y2,s.b,T2,'2',1]].forEach(([X,Y,m,t,i,d])=>{const w=z(m);g+=`<rect x="${n1(X-w/2)}" y="${n1(Y)}" width="${n1(w)}" height="${n1(w)}" rx="3" class="${i==='1'?'b1':'b2'}"/>`+arr(X,Y,X,Y-t*k,'f')+arr(X,Y+w/2,X,Y+w/2+m*g0*k+8,'f')+lab(X+d*(w/2+6),Y-Math.max(10,t*k-8),`張力 {T|${i}}`,'f',d<0?'end':'start')+lab(X+d*(w/2+6),Y+w+Math.max(12,m*g0*k*.55),`重力 {m|${i}}`.replace('{m|'+i+'}',`m${'₁₂'[i-1]}g`),'f',d<0?'end':'start')});
  return{svg:g,out:[['加速度 a',f1(Math.abs(a),2)+' m/s²','\\frac{|m_1-m_2|g}{m_1+m_2+\\frac{1}{2}M}'],['左側張力 T₁',f1(T1)+' N'],['右側張力 T₂',f1(T2)+' N']],say:!a?'兩邊一樣重，沒有加速度，滑輪不需要力矩，兩側張力相同。':!s.M?'滑輪沒有質量，兩側張力相同，就是高中課本的情形。':'滑輪愈轉愈快，需要力矩，所以下降那一側的張力比較大。'}}},
fall:{side:1,cmp:1,hue:HR,h:320,ctl:[{k:'x',n:'藍球離軸的距離 x',u:'L',min:.2,max:1,step:.05,v:1,fmt:x=>x.toFixed(2)+' L'}],on(k,s){s.t=s.q=s.w=s.z=0},
 step(s,dt){dt*=.3;for(let i=0;i<8;i++){const h=dt/8;if((s.q||0)<PI/2){s.w=(s.w||0)+1.5*g0*Math.cos(s.q||0)*h;s.q=Math.min(PI/2,(s.q||0)+s.w*h);s.t=(s.t||0)+h}}if(s.q>=PI/2){s.z=(s.z||0)+dt;if(s.z>.3)s.t=s.q=s.w=s.z=0}},
 draw(s){const O=[40,44],L=244,q=s.q??.62,t=s.q===undefined?.31:s.t||0,E=[O[0]+L*Math.cos(q),O[1]+L*Math.sin(q)],P=[O[0]+L*s.x*Math.cos(q),O[1]+L*s.x*Math.sin(q)],bx=O[0]+L*s.x,by=O[1]+.5*g0*t*t*L,A=1.5*s.x;
  let g=seg2(O[0],O[1],O[0]+L+20,O[1],'gl dash')+poly(a=>[O[0]+L*s.x*Math.cos(a),O[1]+L*s.x*Math.sin(a)],0,PI/2,'gl dash')+`<path d="M${O}L${E.map(n1)}" style="stroke:#e08a00;stroke-width:12;stroke-linecap:round"/>`+ball(...O,7,'dk')+ball(...P,5,'dk')+T(O[0]-6,O[1]-16,'軸','bd');
  if(by<312)g+=seg2(bx+17,O[1],bx+17,by,'gl dash')+ball(bx+17,by,9,'b1');
  g+=T(352,24,'放開時一樣高','sm','end');
  return{svg:g,out:[['桿子上這一點的加速度（放開瞬間）',f1(A,2)+' g','\\frac{3x}{2L}g'],['藍球的加速度','1.00 g']],say:Math.abs(A-1)<.04?'在 x＝2L/3 附近，桿子和藍球一開始掉得幾乎一樣快。':A>1?'這一點的加速度大於 g，一開始桿子掉得比藍球快。':'這一點離軸太近，加速度小於 g，藍球掉得比較快。'}}},
pivot:{side:1,cmp:1,still:1,hue:HR,h:350,ctl:[{k:'q',n:'轉過的角度 θ',u:'°',min:0,max:90,step:5,v:30}],
 draw(s){const q=rad(s.q),O=[128,148],L=176,C=Math.cos(q),S=Math.sin(q),k=52,G=[O[0]+L/2*C,O[1]+L/2*S],E=[O[0]+L*C,O[1]+L*S],n=2.5*S,m=.25*C;
  let g=seg2(O[0],O[1],O[0]+L+14,O[1],'gl dash')+`<path d="M${O}L${E.map(n1)}" style="stroke:#e08a00;stroke-width:14;stroke-linecap:round"/>`;
  if(s.q>9&&s.q<81)g+=`<path d="M${O[0]+52} ${O[1]}A52 52 0 0 1 ${n1(O[0]+52*C)} ${n1(O[1]+52*S)}" class="ln dkl" style="stroke-width:2"/>`+(s.q>19?T(O[0]+68*Math.cos(q/2),O[1]+68*Math.sin(q/2)+5,'θ'):'');
  const a=[O[0]-C*n*k,O[1]-S*n*k],b=[O[0]+S*m*k,O[1]-C*m*k];g+=arr(...O,...a,'f')+(m*k>3?arr(...O,...b,'f'):'')+arr(...G,G[0],G[1]+k,'f')+lab(G[0]+(s.q>70?14:8),G[1]+k+(s.q>70?4:6),'重力 {mg}');
  if(n>.05)g+=lab(a[0]+(s.q>60?-12:-2),a[1]+(s.q>60?14:-9),'{N|1}','f',s.q>60?'end':'middle');if(m>.03)g+=lab(b[0]+9,b[1]-7,'{N|2}','f');
  g+=ball(...O,3.5,'dk')+ball(...G,4,'dk')+T(O[0]-14,O[1]+22,'軸','bd','end');
  return{svg:g,out:[['沿桿子的力 N₁',f1(n,2)+' mg','N_1=\\frac{5}{2}mg\\sin\\theta'],['垂直桿子的力 N₂',f1(m,2)+' mg','N_2=\\frac{1}{4}mg\\cos\\theta'],['合起來的大小',f1(Math.hypot(n,m),2)+' mg']],say:s.q===0?'剛放開時，支點只出 1/4 的重量，桿子的質心正以 3/4 g 往下加速。':s.q===90?'轉到鉛直，支點向上拉 2.5 倍的重量。扣掉重量，剩下的 1.5 倍讓質心轉彎。':'愈往下轉，沿桿子的力愈大，因為轉得愈快，需要的向心加速度愈大。'}}},
fric:{side:1,cmp:1,hue:HR,h:260,seg:{k:'m',v:'disc',o:[['disc','圓盤'],['ring','圓環'],['rod','細桿']]},ctl:[{k:'w',n:'一開始的角速度 ω₀',u:'rad/s',min:5,max:30,step:5,v:20},{k:'u',n:'動摩擦係數 μ<sub>k</sub>',u:'',min:.1,max:.5,step:.05,v:.2}],on(k,s){s.t=0},
 T(s,m){return s.w*.15/(s.u*g0)*{disc:.75,ring:1,rod:2/3}[m]},
 step(s,dt){const Z=this.T(s,s.m),mx=this.T(s,'ring');s.t=(s.t||0)+dt*Math.max(.15,mx/4);const w=s.w*Math.max(0,1-s.t/Z);s.q=(s.q||0)-w*dt*.3;if(s.t>mx*1.15)s.t=0},
 draw(s){const O=[88,128],R=68,q=s.q||0,mx=this.T(s,'ring'),Z=this.T(s,s.m),t=s.t??Z*.4,w=s.w*Math.max(0,1-t/Z),mv=t<Z;let g='';
  const r=a=>[O[0]+R*Math.cos(a),O[1]+R*Math.sin(a)];
  g+=s.m==='disc'?ball(...O,R,'disc')+seg2(...r(q),...r(q+PI),'mkr'):s.m==='ring'?`<circle cx="${O[0]}" cy="${O[1]}" r="${R-4}" class="hoop"/>`+ball(O[0]+(R-4)*Math.cos(q),O[1]+(R-4)*Math.sin(q),4,'rp'):`<path d="M${r(q).map(n1)}L${r(q+PI).map(n1)}" style="stroke:#e08a00;stroke-width:12;stroke-linecap:round"/>`;
  if(mv){const pts=s.m==='rod'?[[.9,0],[.5,0],[.9,PI],[.5,PI]]:s.m==='ring'?[0,1,2,3,4,5].map(i=>[.94,i*PI/3+.4]):[...[0,1,2,3].map(i=>[.82,i*PI/2+.5]),[.4,1.3],[.4,1.3+PI]];pts.forEach(([a,b])=>{const c=b+q,x=O[0]+a*R*Math.cos(c),y=O[1]+a*R*Math.sin(c);g+=arr(x,y,x-24*Math.sin(c),y+24*Math.cos(c),'f')})}
  g+=ball(...O,4,'dk')+T(8,20,'從上方看','sm','start')+T(88,234,mv?'還在轉':'停下來了','bd');
  const gx=206,gy=206,W2=132,H=136,xx=a=>gx+a/(mx*1.1)*W2,yy=v=>gy-v/s.w*H;g+=arr(gx,gy,350,gy,'dkl')+arr(gx,gy,gx,48,'dkl')+T(gx-6,40,'角速度 ω','sm')+T(350,gy+20,'時間 t','sm','end');
  for(const m of['disc','ring','rod'])if(m!==s.m)g+=seg2(gx,yy(s.w),xx(this.T(s,m)),gy,'gl dash');g+=seg2(gx,yy(s.w),xx(Z),gy,'ln v')+ball(xx(Math.min(t,Z)),yy(w),5,'b1');
  const n={disc:['\\frac{2}{3}\\mu mgR',2/3],ring:['\\mu mgR',1],rod:['\\frac{1}{4}\\mu mgL',.5]}[s.m];
  return{svg:g,out:[['摩擦力矩 τ',(n[1]).toFixed(2)+' μmg × 0.15 m',n[0]],['停下來的時間',f1(Z,2)+' s']],say:s.m==='disc'?'角速度沿直線減少，表示角加速度固定。虛線是另外兩種物體。':s.m==='ring'?'圓環的力矩最大，可是轉動慣量更大，所以最慢停下來。':'細桿的摩擦力平均離中央比較近，力矩小，轉動慣量更小，最快停下來。'}}},
cav:{side:1,cmp:1,still:1,hue:HR,h:230,ctl:[{k:'q',n:'內半徑是外半徑的幾倍 q',u:'',min:0,max:.95,step:.05,v:.5}],
 draw(s){const b=q=>.4*(1-q**5)/(1-q**3),O=[84,118],R=70,B=b(s.q);let g=`<path fill-rule="evenodd" d="M${O[0]-R} ${O[1]}a${R} ${R} 0 1 0 ${2*R} 0a${R} ${R} 0 1 0 ${-2*R} 0${s.q?`M${n1(O[0]-R*s.q)} ${O[1]}a${n1(R*s.q)} ${n1(R*s.q)} 0 1 0 ${n1(2*R*s.q)} 0a${n1(R*s.q)} ${n1(R*s.q)} 0 1 0 ${n1(-2*R*s.q)} 0`:''}z" class="disc"/>`+seg2(O[0],O[1]-R-14,O[0],O[1]+R+14,'gl dash')+T(O[0],O[1]+R+32,'轉軸','sm');
  const gx=220,gy=196,xx=q=>gx+q*118,yy=v=>gy-(v-.35)/.35*140;g+=arr(gx,gy,350,gy,'dkl')+arr(gx,gy,gx,36,'dkl')+T(gx-8,yy(.4)+5,'2/5','sm','end')+T(gx-8,yy(2/3)+5,'2/3','sm','end')+T(gx+10,42,'β','bd','start')+T(350,gy+20,'q','bd','end')+seg2(gx,yy(2/3),xx(1),yy(2/3),'gl dash')+poly(q=>[xx(q),yy(b(q))],0,.985,'ln v')+ball(xx(s.q),yy(B),6,'b1');
  return{svg:g,out:[['形狀係數 β',B.toFixed(3),'\\frac{2}{5}\\cdot\\frac{1-q^5}{1-q^3}']],say:!s.q?'實心球，β＝2/5。':s.q<.45?'挖掉中心附近，β 幾乎沒有變。那裡的質量離軸很近，本來就沒有多少貢獻。':s.q>.88?'剩下很薄的一層，β 已經接近球殼的 2/3。':'挖得愈多，剩下的質量離軸愈遠，β 愈大。'}}}
});
}
