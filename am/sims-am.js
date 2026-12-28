// 角動量單元的圖。寫法和共用的 common/sims.js 相同，載入後併進 SIMS。速度藍、力與力矩紫、角動量綠
{
const HR={nf:1,v:'v',a:'a',g:'a',F:'f',T:'f',N:'f',f:'f','τ':'f',L:'x',p2:'x'},g0=9.8,GR='stroke:light-dark(#0f8040,#7fd3a2)';
const n1=x=>(+x).toFixed(1),sg=(x,n=1)=>(+x.toFixed(n)<0?'−':'')+Math.abs(x).toFixed(n);
const arcA=(x,y,r,a0,a1,c='x')=>{const q=a1>a0?1:-1,p=a=>[x+r*Math.cos(a),y+r*Math.sin(a)],e=p(a1),t=[-Math.sin(a1)*q,Math.cos(a1)*q];return`<path d="M${p(a0).map(n1)}A${r} ${r} 0 ${Math.abs(a1-a0)>PI?1:0} ${q>0?1:0} ${e.map(n1)}" class="ln ${c}"/><path d="M${n1(e[0]+t[0]*11)} ${n1(e[1]+t[1]*11)}L${n1(e[0]+t[1]*6)} ${n1(e[1]-t[0]*6)}L${n1(e[0]-t[1]*6)} ${n1(e[1]+t[0]*6)}z" class="hd ${c}"/>`};
const pol=(O,r,a)=>[O[0]+r*Math.cos(a),O[1]+r*Math.sin(a)];
const top=t=>T(8,20,t||'從上方看','sm','start');
Object.assign(SIMS,{
line:{side:1,cmp:1,hue:HR,h:240,ctl:[{k:'b',n:'O 到路線的垂直距離 b',u:'m',min:0,max:3,step:.5,v:2},{k:'v',n:'球的速率 v',u:'m/s',min:1,max:5,step:.5,v:3}],
 step(s,dt){s.x=(s.x??-3)+s.v*dt*.5;if(s.x>3.6)s.x=-3.6},
 draw(s){const O=[180,186],k=44,x=s.x??1.6,P=[O[0]+x*k,O[1]-s.b*k],F=[O[0],O[1]-s.b*k],r=Math.hypot(x,s.b);
  let g=seg2(6,P[1],354,P[1],'gl dash')+seg2(...O,...P,'gl thin')+(s.b?`<path d="M${O}L${F}" class="ln" style="${GR}"/>`+T(O[0]+(x>0?-9:9),(O[1]+F[1])/2+5,'b','bd',x>0?'end':'start'):'');
  if(r>1.2&&Math.abs(x)>.5&&s.b)g+=T((O[0]+P[0])/2+(x>0?12:-12),(O[1]+P[1])/2+12,'r','sm',x>0?'start':'end');
  g+=arr(...P,P[0]+s.v*13,P[1],'v')+ball(...P,8,'b1')+ball(...O,5,'dk')+T(O[0],O[1]+24,'O','bd');
  return{svg:g,out:[['球到 O 的距離 r',f1(r)+' m'],['r sinθ',f1(s.b)+' m','r\\sin\\theta=b'],['角動量（質量 0.20 kg）',f1(.2*s.v*s.b,2)+' kg·m²/s','L=mvb']],say:!s.b?'路線通過 O，對 O 的角動量是零。':'r 一直在改變，b 和速率都沒有改變，所以角動量不變。'}}},
clutch:{side:1,cmp:1,hue:HR,h:260,ctl:[{k:'a',n:'下面圓盤的轉動慣量 I₁',u:'kg·m²',min:.1,max:.5,step:.1,v:.3},{k:'b',n:'上面圓盤的轉動慣量 I₂',u:'kg·m²',min:.1,max:.5,step:.1,v:.2}],on(k,s){s.t=0},
 step(s,dt){s.t=(s.t||0)+dt;if(s.t>7)s.t=0;const w=this.w(s);s.q=(s.q||0)+w[0]*dt*.35;s.p=(s.p||0)+w[1]*dt*.35},
 w(s){const t=s.t??5,f=10*s.a/(s.a+s.b),e=t<2.4?0:Math.min(1,(t-2.4)/1.4);return[10+(f-10)*e,f*e,f,e]},
 draw(s){const w=this.w(s),t=s.t??5,y1=196,h=22,R=i=>54+i*130,y2=t<1.4?70:t<2.4?70+(y1-h-70)*((t-1.4)**2):y1-h,O=180;
  const dsk=(y,r,q,c)=>{let g=`<path d="M${O-r} ${n1(y)}v${h-4}a${r} ${n1(r*.2)} 0 0 0 ${2*r} 0v${-h+4}z" class="${c}"/><ellipse cx="${O}" cy="${n1(y)}" rx="${r}" ry="${n1(r*.2)}" class="${c}"/>`;for(let i=0;i<4;i++){const a=q+i*PI/2;g+=seg2(O,y,O+r*.92*Math.cos(a),y+r*.184*Math.sin(a),i?'gl thin':'mkr')}return g};
  let g=`<path d="M${O-7} 214h14v34h-14z" class="sld"/><path d="M130 248h100" class="gl"/>`+dsk(y1,R(s.a),s.q??.5,'disc')+seg2(O,40,O,y2,'gl dash')+dsk(y2,R(s.b),s.p||0,'sld');
  g+=T(350,20,w[3]<=0?'還沒接觸':w[3]<1?'互相摩擦':'一起轉','bd','end');
  const K0=.5*s.a*100,K1=.5*(s.a+s.b)*w[2]**2;
  return{svg:g,out:[['下面的角速度 ω₁',f1(w[0])+' rad/s'],['上面的角速度 ω₂',f1(w[1])+' rad/s'],['最後的角速度',f1(w[2])+' rad/s','\\frac{I_1\\omega_1}{I_1+I_2}'],['損失的動能',f1(K0-K1)+' J（原來 '+f1(K0)+' J）']],say:w[3]<=0?'兩個圓盤還沒接觸，下面以 10 rad/s 轉動。':w[3]<1?'摩擦力讓下面變慢、上面變快。總角動量沒有改變。':'兩個圓盤一起轉，角動量和一開始相同，動能變少了。'}}},
skate:{side:1,cmp:1,hue:HR,h:270,ctl:[{k:'r',n:'啞鈴到轉軸的距離 r',u:'m',min:.1,max:.8,step:.1,v:.8}],
 step(s,dt){s.q=((s.q??.4)-this.w(s)*dt*.55)%(2*PI)},
 w(s){return 2*(2+4*.64)/(2+4*s.r*s.r)},
 draw(s){const O=[126,136],q=s.q??.4,I=2+4*s.r*s.r,w=this.w(s),K=.5*I*w*w,r=22+s.r*100,g1=(i)=>pol(O,r,q+(i?PI:0));
  let g=top()+ball(...O,108,'ring');for(const i of[0,1]){const p=g1(i),e=pol(O,24,q+(i?PI:0));g+=`<path d="M${e.map(n1)}L${p.map(n1)}" style="stroke:#f2c9a1;stroke-width:11;stroke-linecap:round"/>`+ball(...p,11,'sld')}
  g+=`<g transform="translate(${O}) rotate(${n1(q*180/PI)})"><ellipse rx="30" ry="18" class="b1"/><circle r="14" style="fill:#f2c9a1;stroke:#17303f;stroke-width:1.5"/><path d="M-13 -3A14 14 0 0 1 13 -3Q0 4 -13 -3z" class="dk"/></g>`;
  const bar=(x,v,m,t,c)=>{const h=v/m*150;return`<rect x="${x}" y="${n1(220-h)}" width="26" height="${n1(h)}" style="fill:${c}"/>`+T(x+13,238,t,'sm')};
  g+=seg2(256,220,352,220,'gl')+bar(262,9.12,12.5,'L','light-dark(#0f8040,#7fd3a2)')+bar(292,w,6,'ω','light-dark(#8b99a3,#9fb0ba)')+bar(322,K,25,'K','light-dark(#1769c9,#8ec5ff)');
  return{svg:g,out:[['轉動慣量 I',f1(I,2)+' kg·m²'],['角速度 ω',f1(w,2)+' rad/s','\\omega=\\frac{L}{I}'],['轉動動能 K',f1(K)+' J','K=\\frac{L^2}{2I}']],say:s.r>.75?'啞鈴在最外面，轉動慣量最大，轉得最慢。':s.r<.25?'啞鈴收到身邊，角速度和動能都變成兩倍左右，角動量不變。':'啞鈴往內移，手臂作功，動能增加。綠色的角動量一直一樣高。'}}},
walk:{side:1,cmp:1,hue:HR,h:270,ctl:[{k:'M',n:'轉盤的質量 M',u:'kg',min:20,max:500,step:20,v:100},{k:'m',n:'人的質量 m',u:'kg',min:30,max:90,step:10,v:50}],on(k,s){s.f=0},
 step(s,dt){s.f=(s.f||0)+dt*.16;if(s.f>1.35)s.f=0},
 draw(s){const O=[180,136],R=96,f=Math.min(1,s.f??.45),A=2*PI*f,Ip=s.m,Id=s.M/2,a=A*Id/(Ip+Id),b=A-a,P=pol(O,R-10,-PI/2-a),m0=pol(O,R,-PI/2+b),D=x=>(x*180/PI).toFixed(0);
  let g=top()+seg2(O[0],O[1]-R-22,O[0],O[1]-R-6,'gl')+T(O[0]+8,O[1]-R-12,'起點','sm','start')+ball(...O,R,'disc')+[0,1,2].map(i=>seg2(...pol(O,R-4,b+i*PI/3-PI/2),...pol(O,R-4,b+i*PI/3+PI/2),i?'gl thin pale':'gl thin pale')).join('')+seg2(...O,...m0,'mkr')+ball(...m0,5,'rp');
  if(a>.35)g+=arcA(...O,58,-PI/2,-PI/2-a+.18,'dkl');if(b>.35)g+=arcA(...O,34,-PI/2,-PI/2+b-.28,'dkl');
  g+=`<g transform="translate(${P.map(n1)}) rotate(${n1(-a*180/PI)})"><ellipse rx="7" ry="13" class="b1"/><circle r="7" style="fill:#f2c9a1;stroke:#17303f;stroke-width:1.2"/></g>`+ball(...O,5,'dk');
  return{svg:g,out:[['人對地面轉過',D(a)+'°，逆時針'],['轉盤對地面轉過',D(b)+'°，順時針'],['走完一圈，人對地面轉',D(2*PI*Id/(Ip+Id))+'°','\\frac{I}{I+mR^2}\\times 360\\deg']],say:f>=1?'人回到轉盤上的紅點，停下來以後，轉盤也停了。人對地面沒有走完一圈。':'人往前走，轉盤往後轉。兩者的角動量大小相同、方向相反。'}}},
hole:{side:1,cmp:1,hue:HR,h:260,ctl:[{k:'r',n:'半徑 r',u:'m',min:.15,max:.4,step:.05,v:.4}],
 step(s,dt){s.q=((s.q??-.6)-.6/s.r/s.r*dt*.22)%(2*PI)},
 draw(s){const O=[180,134],R=s.r*290,q=s.q??-.6,v=.6/s.r,Tn=.1*v*v/s.r,P=pol(O,R,q),d=[Math.sin(q),-Math.cos(q)],k=20;
  let g=top()+ball(...O,.4*290,'ring')+(s.r<.39?ball(...O,R,'ring'):'')+seg2(...O,...P,'gl')+arr(...P,P[0]+d[0]*v*k,P[1]+d[1]*v*k,'v')+(R>30?arr(...P,...pol(P,Math.min(R-10,24+Tn*6),q+PI),'f'):'')+ball(...P,9,'b1')+ball(...O,6,'dk')+T(O[0]+(Math.cos(q)>0?-12:12),O[1]+5,'小孔','sm',Math.cos(q)>0?'end':'start');
  return{svg:g,out:[['速率 v',f1(v,2)+' m/s','v=\\frac{L}{mr}'],['張力 T',f1(Tn,2)+' N','T=\\frac{L^2}{mr^3}'],['動能 K',f1(.05*v*v,2)+' J']],say:s.r>.39?'半徑 0.40 m，速率 1.5 m/s。現在把繩子慢慢往下拉。':Math.abs(s.r-.2)<.01?'半徑減半，速率變成 2 倍，張力變成 8 倍，動能變成 4 倍。':'半徑變小，速率變大。張力增加得特別快。'}}},
orb:{side:1,cmp:1,hue:HR,h:260,ctl:[{k:'b',n:'O 到路線的距離 b',u:'m',min:0,max:1,step:.1,v:.5},{k:'w',n:'自轉角速度 ω',u:'rad/s',min:-60,max:60,step:5,v:30,fmt:x=>sg(x,0)+' rad/s'}],
 step(s,dt){s.x=(s.x??-1.1)+dt*.55;if(s.x>1.5)s.x=-1.5;s.q=((s.q||0)-s.w*dt*.12)%(2*PI)},
 draw(s){const O=[180,62],k=112,x=s.x??.5,P=[O[0]+x*k,O[1]+s.b*k+0],r=24,q=s.q||0,a=2*1*s.b,sp=.02*s.w,L=a+sp;
  let g=top()+seg2(4,P[1],356,P[1],'gl dash')+(s.b?`<path d="M${O}L${O[0]} ${P[1]}" class="ln" style="${GR}"/>`+T(O[0]-9,(O[1]+P[1])/2+5,'b','bd','end'):'')+ball(...P,r,'disc')+seg2(...pol(P,r-3,q),...pol(P,r-3,q+PI),'mkr')+arr(P[0]+r,P[1],P[0]+r+34,P[1],'v')+ball(...O,5,'dk')+T(O[0]+10,O[1]-6,'O','bd','start');
  if(s.w)g+=s.w>0?arcA(...P,r+9,PI*.85,PI*.25,'x'):arcA(...P,r+9,PI*.25,PI*.85,'x');
  const z=Math.abs(L)<.005;return{svg:g,out:[['跟著質心的一份',sg(a,2)+' kg·m²/s','Mv_Cb'],['繞著質心的一份',sg(sp,2)+' kg·m²/s','I_C\\omega'],['總角動量 L',sg(L,2)+' kg·m²/s']],say:(z?'兩份剛好抵消，總角動量是零。圓盤仍然在移動，也在轉動。':s.w<0?'自轉是順時針，和質心繞 O 的方向相反，兩份相減。':s.w>0?'兩份都是逆時針，相加。':'圓盤沒有自轉，只剩下跟著質心的一份。')+'（質量 2.0 kg，速率 1.0 m/s，半徑 0.14 m）'}}},
sand:{side:1,cmp:1,hue:HR,h:270,seg:{k:'m',v:'f',o:[['f','自由轉動'],['m','馬達維持']]},ctl:[{k:'k',n:'每秒落下的沙子',u:'kg/s',min:.05,max:.4,step:.05,v:.2},{k:'r',n:'落點到軸的距離 r',u:'m',min:.05,max:.15,step:.05,v:.1}],on(k,s){s.t=0},
 step(s,dt){s.t=(s.t||0)+dt*1.4;if(s.t>11.5)s.t=0;const M=s.k*Math.min(10,s.t),w=s.m==='m'?6:.12/(.02+M*s.r*s.r);s.q=(s.q||0)+w*dt*.7},
 draw(s){const t=Math.min(10,s.t??6),W=u=>s.m==='m'?6:.12/(.02+s.k*u*s.r*s.r),w=W(t),M=s.k*t,O=[98,176],R=82,e=.26,q=s.q??.6,x=s.r/.15*66;
  let g=`<path d="M91 190h14v48h-14zM60 238h76v7h-76z" class="sld"/><path d="M${O[0]-R} ${O[1]}v10a${R} ${n1(R*e)} 0 0 0 ${2*R} 0v-10z" class="disc"/><ellipse cx="${O[0]}" cy="${O[1]}" rx="${R}" ry="${n1(R*e)}" class="disc"/>`+[0,1].map(i=>{const a=q+i*PI/2;return seg2(O[0]-R*.95*Math.cos(a),O[1]-R*.95*e*Math.sin(a),O[0]+R*.95*Math.cos(a),O[1]+R*.95*e*Math.sin(a),i?'gl thin pale':'mkr')}).join('');
  if(M>.05)g+=`<ellipse cx="${O[0]}" cy="${O[1]}" rx="${n1(x)}" ry="${n1(x*e)}" style="fill:none;stroke:light-dark(#8a6a35,#e2c58b);stroke-width:${n1(Math.min(13,2+M*2.4))}"/>`;
  g+=`<path d="M${n1(O[0]+x-15)} 30h30l-10 22h-10z" class="sld"/>`+(t<10?`<path d="M${n1(O[0]+x)} 52V${O[1]-3}" style="stroke:light-dark(#8a6a35,#e2c58b);stroke-width:${n1(2+s.k*10)};stroke-dasharray:3 4" fill="none"/>`:'')+T(O[0]+x-22,44,'沙子','sm','end');
  const gx=222,gy=214,xx=u=>gx+u*11.4,yy=v=>gy-v/6*128;g+=arr(gx,gy,352,gy,'dkl')+arr(gx,gy,gx,58,'dkl')+T(gx-4,48,'角速度 ω','sm')+T(352,gy+20,'時間 t','sm','end')+T(gx-7,yy(6)+5,'6','sm','end');let d='';for(let i=0;i<=40;i++)d+=(i?'L':'M')+n1(xx(i/4))+' '+n1(yy(W(i/4)));g+=`<path d="${d}" class="ln v" fill="none"/>`+ball(xx(t),yy(w),5,'b1');
  const P=s.k*s.r*s.r*36;return{svg:g,out:s.m==='f'?[['落下的沙子',f1(M,2)+' kg'],['角速度 ω',f1(w,2)+' rad/s','\\frac{I_0\\omega_0}{I_0+mr^2}']]:[['馬達的力矩 τ',(P/6*1000).toFixed(1)+' mN·m','kr^2\\omega_0'],['馬達的功率',(P*1000).toFixed(0)+' mW','kr^2\\omega_0^2'],['沙子每秒增加的動能',(P*500).toFixed(0)+' mW']],say:s.m==='f'?'沙子沒有帶來角動量，卻要分走一部分，所以轉盤愈來愈慢。':'角速度保持不變，馬達的功率只有一半變成沙子的動能，另一半變成熱。'}}},
prec:{side:1,cmp:1,hue:HR,h:290,ctl:[{k:'w',n:'自轉的角速度 ω',u:'rad/s',min:30,max:120,step:10,v:60},{k:'d',n:'支點到輪子中心的距離 d',u:'m',min:.06,max:.18,step:.02,v:.12}],
 step(s,dt){const O=2*g0*s.d/(.045*s.w);s.p=((s.p??.5)+O*dt)%(2*PI);s.q=((s.q||0)+s.w*dt*.06)%(2*PI)},
 draw(s){const O=[180,150],e=.34,p=s.p??.5,k=700,Om=2*g0*s.d/(.045*s.w),D=50+(s.d-.06)*300,V=(r,a,h=0)=>[O[0]+r*Math.cos(a),O[1]-r*e*Math.sin(a)-h],C=V(D,p),Rw=44;
  let wh='';for(let i=0;i<=36;i++){const u=i*PI/18,a=Rw*Math.cos(u),h=Rw*Math.sin(u),c=[C[0]-a*Math.sin(p),C[1]-a*e*Math.cos(p)-h];wh+=(i?'L':'M')+c.map(n1).join(' ')}
  let sp='';for(let i=0;i<3;i++){const u=s.q+i*PI/3||i*PI/3,a=Rw*Math.cos(u),h=Rw*Math.sin(u);sp+=seg2(C[0]-a*Math.sin(p),C[1]-a*e*Math.cos(p)-h,C[0]+a*Math.sin(p),C[1]+a*e*Math.cos(p)+h,'gl thin')}
  const post=`<path d="M174 150h12l12 118h-36z" class="sld"/>`,wheel=seg2(...O,...V(D+14,p),'gl')+`<path d="${wh}z" class="hoop" style="stroke-width:8"/>`+sp+ball(...C,5,'dk');
  const L=V(D+32+s.w*.45,p),tp=[C[0]-52*Math.sin(p),C[1]-52*e*Math.cos(p)];
  let g=`<ellipse cx="${O[0]}" cy="${O[1]}" rx="${n1(D)}" ry="${n1(D*e)}" class="gl dash"/>`+(Math.sin(p)>0?wheel+post:post+wheel)+arr(...V(D+14,p),...L,'x')+arr(...C,...tp,'f')+ball(...O,5,'dk')+T(8,20,'從斜上方看','sm','start');
  const lx=L[0]>O[0];g+=lab(Math.max(34,Math.min(326,L[0]+(lx?6:-6))),Math.max(18,L[1]-10),'{L}','x',lx?'start':'end')+lab(tp[0]+(Math.sin(p)>0?-8:8),tp[1]+(Math.cos(p)>0?-9:17),'{τ}','f',Math.sin(p)>0?'end':'start');
  return{svg:g,out:[['重力的力矩 τ',f1(2*g0*s.d,2)+' N·m','\\tau=mgd'],['自轉的角動量 L',f1(.045*s.w,2)+' kg·m²/s','L=I\\omega'],['進動角速度 Ω',f1(Om,2)+' rad/s','\\Omega=\\frac{\\tau}{L}'],['進動一圈',f1(2*PI/Om)+' s']],say:Om>1.7?'自轉的角動量比較小，同樣的力矩讓它轉向得比較快。':'力矩一直和角動量垂直，角動量只改變方向，輪子不會掉下來。'}}},
cat:{side:1,cmp:1,hue:HR,h:250,ctl:[{k:'k',n:'伸腳是收腳的幾倍 k',u:'倍',min:1,max:8,step:.5,v:4}],on(k,s){s.t=s.b0=0},
 step(s,dt){s.t=(s.t||0)+dt*.42;if(s.t>=2){s.t=0;s.b0=((s.b0||0)+(s.k-1)/(s.k+1)*120)%360}},
 draw(s){const t=s.t??.6,F=120,big=s.k/(1+s.k)*F,sm=F/(1+s.k),h1=Math.min(1,t),h2=Math.max(0,t-1),b0=s.b0||0,A=b0+big*h1-sm*h2,B=b0-sm*h1+big*h2,ph=t<1;
  const part=(x,a,out,n)=>{const O=[x,122],R=34,q=a-90;let g='';for(const d of[150,210]){const l=out?74:46,p=pol(O,l,rad(q+d));g+=`<path d="M${O}L${p.map(n1)}" style="stroke:#8a4b00;stroke-width:9;stroke-linecap:round"/>`}g+=ball(...O,R,'disc')+seg2(...O,...pol(O,R-3,rad(q)),'gl')+ball(...pol(O,R-3,rad(q)),4,'dk')+`<circle cx="${O[0]}" cy="${O[1]}" r="82" class="ring"/>`;return g+T(x,226,n,'bd')+T(x,244,out?'伸腳':'收腳','sm')};
  return{svg:part(94,A,!ph,'前半身')+part(266,B,ph,'後半身')+T(180,20,ph?'第 1 步：扭過去':'第 2 步：扭回來','bd'),out:[['前半身轉過（這個循環）',sg(A-b0,0)+'°'],['後半身轉過（這個循環）',sg(B-b0,0)+'°'],['一個循環淨轉',f1((s.k-1)/(s.k+1)*F,0)+'°','\\frac{k-1}{k+1}\\phi']],say:s.k<1.01?'伸腳和收腳沒有差別，扭過去再扭回來，回到原位。':ph?'前半身收腳，轉得多。後半身伸腳，往反方向只轉一點。':'兩段交換角色，後半身追上來，身體不再扭曲。'}}}
});
}
