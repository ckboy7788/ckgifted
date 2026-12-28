// 滾動單元的圖。寫法和共用的 common/sims.js 相同，載入後併進 SIMS。速度藍、力紫、加速度紅；向右、順時針是正
{
const HR={nf:1,v:'v',u:'v',a:'a',g:'a',F:'f',f:'f',N:'f',J:'f'},g0=9.8;
const sg=(x,n=1)=>(+x.toFixed(n)<0?'−':'')+Math.abs(x).toFixed(n);
const n1=x=>x.toFixed(1);
const wrap=a=>(a*180/PI%360).toFixed(1);
// 會轉的物體：type ＝ ball 實心球、disc 圓盤、shell 薄球殼、hoop 圓環；a 是順時針轉過的角度（弧度）
const body=(x,y,r,a,type)=>`<g transform="translate(${n1(x)} ${n1(y)}) rotate(${wrap(a)})">`+(type==='hoop'?`<circle r="${r-r*.13}" class="hoop" style="stroke-width:${n1(r*.26)}"/><circle cy="${n1(-r*.87)}" r="${n1(r*.13)}" class="rp"/>`:type==='shell'?`<circle r="${r-2}" class="shell"/><path d="M0 0V${-r+4}" class="gl thin"/><circle cy="${n1(-r*.55)}" r="${n1(r*.16)}" class="rp"/>`:type==='disc'?`<circle r="${r}" class="disc"/><path d="M0 ${-r+2}V${r-2}M${-r+2} 0H${r-2}" class="mkr"/>`:`<circle r="${r}" class="b1"/><path d="M${n1(-r*.62)} ${n1(-r*.5)}Q0 ${n1(r*.1)} ${n1(r*.62)} ${n1(-r*.5)}" class="mkr" fill="none"/>`)+'</g>';
const TY={ball:['實心球',.4],disc:['實心圓柱',.5],shell:['薄球殼',2/3],hoop:['圓環',1]};
Object.assign(SIMS,{
// ── 2-1 ──
wheel:{side:1,cmp:1,still:1,hue:HR,h:236,seg:{k:'m',v:'s',o:[['t','只有移動'],['r','只有轉動'],['s','合起來']]},ctl:[{k:'v',n:'輪心的速度 v<sub>C</sub>',u:'m/s',min:0,max:5,step:.5,v:4},{k:'w',n:'轉動的速率 Rω',u:'m/s',min:0,max:5,step:.5,v:2}],
 draw(s){const cx=150,cy=112,R=66,k=11,v=s.m==='r'?0:s.v,w=s.m==='t'?0:s.w,u=v-w;
  let g=`<rect x="6" y="${cy+R}" width="348" height="10" class="road"/>`+seg2(6,cy+R,354,cy+R,'gl')+ball(cx,cy,R,'plate')+ball(cx,cy,R-5,'ring')+`<circle cx="${cx}" cy="${cy}" r="${R}" class="gl"/>`+[0,1,2].map(i=>seg2(cx-R*Math.cos(i*PI/3+.5),cy-R*Math.sin(i*PI/3+.5),cx+R*Math.cos(i*PI/3+.5),cy+R*Math.sin(i*PI/3+.5),'gl thin pale')).join('');
  for(const[px,py]of[[0,-1],[1,0],[0,1],[-1,0],[0,0]]){const vx=v-py*w,vy=px*w,x=cx+px*R,y=cy+py*R;if(Math.hypot(vx,vy)>.01)g+=arr(x,y,x+vx*k,y+vy*k,'v');g+=ball(x,y,4.5,'dk')}
  g+=T(cx,cy-R-14,'最高點 '+sg(v+w)+' m/s','bd')+T(cx+(v?-10:10),cy+20,'輪心','sm',v?'end':'start')+T(cx,cy+R+30,'接觸點 '+(Math.abs(u)<.01?'0，沒有滑動':sg(u)+' m/s'),'bd')+T(352,20,'向右為正','sm','end');
  return{svg:g,out:[['最高點的速度',sg(v+w)+' m/s','v_C+R\\omega'],['滑動速度 u',sg(u)+' m/s','u=v_C-R\\omega']],say:s.m==='t'?'只有移動時，每一點的速度都相同，和輪心一樣。':s.m==='r'?'只有轉動時，輪緣每一點的速率都相同，方向和半徑垂直。最高點向右，接觸點向左。':Math.abs(u)<.01?(s.v?'接觸點的速度剛好互相抵消，這就是純滾動。最高點的速度是輪心的兩倍。':'輪子靜止不動。'):u>0?'轉得不夠快，接觸點往前滑。煞車鎖死、保齡球剛離手，都是這種情形。':'轉得太快，接觸點往後滑。輪子在冰上空轉，就是這種情形。'}}},
cyc:{side:1,cmp:1,hue:HR,h:200,ctl:[{k:'p',n:'藍點到輪心的距離',u:'R',min:0,max:1,step:.1,v:1}],
 step(s,dt){s.q=((s.q||0)+dt*1.9);if(s.q>3*PI+1.2)s.q=0},
 draw(s){const R=33,x0=26,gy=158,q=Math.min(s.q??4.4,3*PI),P=a=>[x0+R*a-s.p*R*Math.sin(a),gy-R+s.p*R*Math.cos(a)],path=(b,c,st='')=>{let d='';for(let i=0;i<=90;i++){const p=P(b*i/90);d+=(i?'L':'M')+n1(p[0])+' '+n1(p[1])}return`<path d="${d}" class="${c}" style="${st}"/>`},c=[x0+R*q,gy-R],p=P(q);
  let g=`<rect x="4" y="${gy}" width="352" height="8" class="road"/>`+seg2(4,gy,356,gy,'gl')+path(3*PI,'gl dash')+ball(...c,R,'plate')+`<circle cx="${n1(c[0])}" cy="${c[1]}" r="${R}" class="gl"/>`+seg2(...c,...p,'gl thin')+path(q,'ln a')+ball(...c,3,'dk')+ball(...p,6,'b1');
  g+=[0,2].map(i=>seg2(x0+R*PI*i,gy+8,x0+R*PI*i,gy+16,'gl thin')).join('')+arr(x0+68,gy+22,x0+4,gy+22,'dkl')+arr(x0+2*PI*R-68,gy+22,x0+2*PI*R-4,gy+22,'dkl')+T(x0+PI*R,gy+27,'轉一圈 2πR','sm');
  return{svg:g,out:[['藍點在最低處的速率',sg(1-s.p)+' v<sub>C</sub>','v_C-r\\omega'],['藍點在最高處的速率',sg(1+s.p)+' v<sub>C</sub>','v_C+r\\omega']],say:s.p>.99?'藍點在輪緣上，碰到地面時停了一瞬間，所以路線出現尖角。':s.p<.01?'藍點就是輪心，走的是一條直線。':'藍點不在輪緣上，最低處的速度不是零，尖角變成平滑的彎。'}}},
// ── 2-2 ──
race:{side:1,cmp:1,hue:HR,h:290,ctl:[{k:'q',n:'斜面的傾斜角 θ',u:'°',min:10,max:30,step:5,v:20}],on(k,s){s.t=0},
 step(s,dt){s.t=(s.t||0)+dt*.6;if(s.t>Math.sqrt(3*2/(g0*Math.sin(rad(s.q))))+.9)s.t=0},
 draw(s){const q=rad(s.q),t=s.t??.62,D=1.5,Lp=236,C=Math.cos(q),S=Math.sin(q),L=[['滑塊（無摩擦）',0,'sld'],['實心球',.4,'ball'],['實心圓柱',.5,'disc'],['薄球殼',2/3,'shell'],['圓環',1,'hoop']];let g='',rk=[];
  L.forEach(([n,b,ty],i)=>{const a=g0*S/(1+b),T1=Math.sqrt(2*D/a),x=Math.min(D,a*t*t/2),y0=40+i*(i?1:1)*(196-Lp*S+34)/4,X0=16,r=11,px=X0+x/D*Lp*C,py=y0+x/D*Lp*S,ex=X0+Lp*C,ey=y0+Lp*S;
   g+=seg2(X0,y0,ex,ey,'gl')+seg2(ex,ey-13,ex,ey+3,'ln a');const cx=px+S*r,cy=py-C*r;
   g+=ty==='sld'?`<rect x="-12" y="-16" width="24" height="16" rx="2" class="sld" transform="translate(${n1(px)} ${n1(py)}) rotate(${s.q})"/>`:body(cx,cy,r,x/D*Lp/r,ty);
   g+=T(ex+9,ey+1,n,'sm','start')+(t>=T1?T(ex+9,ey+16,T1.toFixed(2)+' s','cv','start'):'')});
  return{svg:g+T(352,18,'斜面長 1.5 m，慢動作','sm','end'),out:[['實心球的加速度 a',f1(g0*S/1.4,2)+' m/s²','\\frac{g\\sin\\theta}{1+\\beta}'],['圓環的加速度 a',f1(g0*S/2,2)+' m/s²','\\frac{g\\sin\\theta}{1+\\beta}']],say:'名次永遠是滑塊、實心球、實心圓柱、薄球殼、圓環。斜面變陡，大家都變快，名次不變。'}}},
incl:{side:1,cmp:1,hue:HR,h:290,seg:{k:'m',v:'ball',o:[['ball','實心球'],['disc','實心圓柱'],['hoop','圓環']]},ctl:[{k:'q',n:'斜面的傾斜角 θ',u:'°',min:5,max:45,step:1,v:25},{k:'u',n:'靜摩擦係數 μ<sub>s</sub>',u:'',min:.1,max:.6,step:.05,v:.3,pre:s=>`（動摩擦係數取 ${tex('\\mu_k')} ＝ ${(s.u*.8).toFixed(2)}）`}],on(k,s){s.x=s.vv=s.an=s.ww=0},
 step(s,dt){const c=this.calc(s);s.vv=(s.vv||0)+c.a*dt*.35;s.ww=(s.ww||0)+c.al*dt*.35;s.x=(s.x||0)+s.vv*dt;s.an=(s.an||0)+s.ww*dt;if(s.x>1.55){s.x=s.vv=s.an=s.ww=0}},
 calc(s){const q=rad(s.q),B=TY[s.m][1],need=B/(1+B)*Math.tan(q),ok=need<=s.u+1e-9,mk=.8*s.u;return{q,B,need,ok,a:ok?g0*Math.sin(q)/(1+B):g0*(Math.sin(q)-mk*Math.cos(q)),al:ok?g0*Math.sin(q)/(1+B):mk*g0*Math.cos(q)/B,f:ok?B/(1+B)*Math.sin(q):mk*Math.cos(q)}},
 draw(s){const c=this.calc(s),{q}=c,C=Math.cos(q),S=Math.sin(q),bx=344,by=262,LL=Math.min(320/C,310),R=30,k=78,d0=LL-62-(s.x||.25)*68,P=[bx-d0*C,by-d0*S],O=[P[0]+S*R,P[1]-C*R];
  let g=`<path d="M${n1(bx-LL*C)} ${n1(by-LL*S)}L${bx} ${by}H${n1(bx-LL*C)}z" class="road"/>`+seg2(bx-LL*C,by-LL*S,bx,by,'gl')+seg2(8,by,352,by,'gl')+`<path d="M${bx-46} ${by}A46 46 0 0 1 ${n1(bx-46*C)} ${n1(by-46*S)}" class="ln dkl" style="stroke-width:2"/>`+T(bx-(s.q<14?78:62)*Math.cos(q/2),by-(s.q<14?78:62)*Math.sin(q/2)+5,'θ');
  g+=body(...O,R,(s.an||.9)*68/R,s.m);
  const w=[O[0],O[1]+k],n=[P[0]+S*k*C,P[1]-C*k*C],F=Math.max(18,c.f*k),f=[P[0]-C*F,P[1]-S*F];
  g+=arr(...O,...w,'f')+lab(w[0]+7,Math.min(w[1]+4,by-6),'重力 {mg}')+arr(...P,...n,'f')+lab(n[0]+7,n[1]+2,'正向力 {N}')+arr(...P,...f,'f')+lab(f[0]-2,f[1]+(s.q<19?-9:22),c.ok?'靜摩擦力 {f|s}':'動摩擦力 {f|k}','f',f[0]>120?'end':'start')+ball(...O,3,'dk')+ball(...P,3.5,'dk');
  return{svg:g+T(8,20,c.ok?'純滾動':'正在打滑','bd','start'),out:[['不打滑需要的 μ<sub>s</sub>',c.need.toFixed(2),'\\frac{\\beta}{1+\\beta}\\tan\\theta'],['質心的加速度 a',f1(c.a,2)+' m/s²']],say:c.ok?'需要的摩擦係數沒有超過 μ<sub>s</sub>，物體純滾動。靜摩擦力沿斜面往上，讓物體轉起來。':'需要的摩擦係數超過 μ<sub>s</sub>，接觸點往下滑。摩擦力變成動摩擦力，轉動跟不上移動。'}}},
spool:{side:1,cmp:1,hue:HR,h:270,ctl:[{k:'p',n:'拉力和水平方向的夾角 φ',u:'°',min:0,max:90,step:1,v:30,pm:1},{k:'c',n:'內軸與外圈的半徑比 r/R',u:'',min:.3,max:.8,step:.1,v:.5}],on(k,s){s.x=s.vv=0;s.w=0},
 step(s,dt){const a=(Math.cos(rad(s.p))-s.c);if(Math.abs(a)<.01)return;s.w=(s.w||0);if(Math.abs(s.x||0)>=46){s.w+=dt;if(s.w>.7){s.x=s.vv=s.w=0}return}s.vv=(s.vv||0)+a*70*dt;s.x=(s.x||0)+s.vv*dt;s.x=Math.max(-46,Math.min(46,s.x))},
 draw(s){const p=rad(s.p),R=62,r=R*s.c,gy=214,x=165+(s.x||0),O=[x,gy-R],F=12,m=2,B=.5,k=4.6,d=Math.cos(p)-s.c,zero=Math.abs(d)<.012,a=zero?0:F/((1+B)*m)*d,f=F/(1+B)*(B*Math.cos(p)+s.c),N=m*g0-F*Math.sin(p),t=[O[0]+r*Math.sin(p),O[1]+r*Math.cos(p)],u=[Math.cos(p),-Math.sin(p)];
  let g=`<rect x="4" y="${gy}" width="352" height="9" class="road"/>`+seg2(4,gy,356,gy,'gl')+`<g transform="rotate(${wrap((s.x||0)/R)} ${n1(O[0])} ${O[1]})"><circle cx="${n1(O[0])}" cy="${O[1]}" r="${R}" class="disc" style="opacity:.35"/>${[0,1,2,3].map(i=>seg2(O[0]+r*Math.cos(i*PI/2),O[1]+r*Math.sin(i*PI/2),O[0]+R*Math.cos(i*PI/2),O[1]+R*Math.sin(i*PI/2),'gl thin pale')).join('')}</g><circle cx="${n1(O[0])}" cy="${O[1]}" r="${n1(r)}" class="disc"/>`;
  // 拉力的延長線畫到地面
  const back=s.p>8?Math.min(300,(gy-t[1])/Math.sin(p)):150;g+=seg2(t[0]-u[0]*back,t[1]-u[1]*back,t[0]+u[0]*96,t[1]+u[1]*96,'gl dash');
  g+=arr(O[0]+(6),O[1],O[0]+6,O[1]+m*g0*k*.55,'f')+arr(x-7,gy,x-7,gy-N*k*.55,'f')+arr(x,gy+4,x-Math.max(18,f*k),gy+4,'f')+arr(...t,t[0]+u[0]*F*k,t[1]+u[1]*F*k,'f');
  const e=[t[0]+u[0]*F*k,t[1]+u[1]*F*k];g+=lab(Math.min(e[0]+8,292),e[1]+(s.p>60?-8:-10),'拉力 {F}')+lab(x-10,gy+27,'靜摩擦力 {f|s}','f','end')+lab(x+18,gy+27,'接觸點','dkl')+seg2(x-R-6,gy-62,x-9,gy-N*k*.3,'gl dash')+seg2(x-R-6,gy-38+0,O[0]+4,O[1]+m*g0*k*.45,'gl dash')+lab(x-R-8,gy-58,'正向力 {N}','f','end')+lab(x-R-8,gy-34,'重力 {mg}','f','end')+ball(x,gy,5,'dk')+ball(...O,3,'dk');
  g+=zero?T(180,24,'停在原地，不滾動','bd'):(a>0?arr(150,28,210,28,'a'):arr(210,28,150,28,'a'))+T(a>0?142:218,33,a>0?'往右滾':'往左滾','bd',a>0?'end':'start');
  return{svg:g,out:[['臨界角 φ₀',f1(Math.acos(s.c)*180/PI)+'°','\\cos\\phi_0=\\frac{r}{R}'],['加速度 a',sg(a,2)+' m/s²'],['靜摩擦力（向左）',f1(f)+' N']],say:zero?'拉力的延長線通過接觸點，對接觸點沒有力矩，線軸不滾。':d>0?'延長線通過接觸點的左邊，力矩是順時針，線軸往右滾。':'延長線通過接觸點的右邊，力矩是逆時針，線軸往左滾。靜摩擦力還是向左。'}}},
// ── 2-3 ──
bowl:{side:1,cmp:1,hue:HR,h:300,ctl:[{k:'v',n:'球心的初速 v₀',u:'m/s',min:0,max:8,step:.5,v:6},{k:'w',n:'一開始的轉動 Rω₀',u:'m/s',min:-24,max:12,step:1,v:0,fmt:x=>sg(x,0)+' m/s'},{k:'u',n:'動摩擦係數 μ<sub>k</sub>',u:'',min:.05,max:.3,step:.05,v:.15}],on(k,s){s.t=0;s.h=0},
 calc(s){const B=.4,u0=s.v-s.w,sn=Math.sign(u0),A=s.u*g0,t1=B/(1+B)*Math.abs(u0)/A,v1=(s.v+B*s.w)/(1+B),tm=Math.max(t1*1.5,1),v=t=>t<t1?s.v-sn*A*t:v1,w=t=>t<t1?s.w+sn*A/B*t:v1,X=t=>t<t1?s.v*t-sn*A*t*t/2:s.v*t1-sn*A*t1*t1/2+v1*(t-t1),W=t=>t<t1?s.w*t+sn*A/B*t*t/2:s.w*t1+sn*A/B*t1*t1/2+v1*(t-t1);return{u0,sn,A,t1,v1,tm,v,w,X,W}},
 step(s,dt){const c=this.calc(s);if((s.t||0)<c.tm){s.t=Math.min(c.tm,(s.t||0)+dt*Math.max(.4,c.tm/5));s.h=0}else{s.h=(s.h||0)+dt;if(s.h>1.2)s.t=0}},
 draw(s){const c=this.calc(s),t=s.t??c.t1*.5;let lo=0,hi=.001;for(let i=0;i<=60;i++){const x=c.X(c.tm*i/60);lo=Math.min(lo,x);hi=Math.max(hi,x)}
  const k=Math.min(90,296/(hi-lo)),x0=30-lo*k+(296-(hi-lo)*k)/2*(k===90?1:0),gy=78,r=20,x=x0+c.X(t)*k,sl=t<c.t1-1e-9&&Math.abs(c.u0)>.01;
  let g=`<rect x="4" y="${gy}" width="352" height="9" class="lane2"/>`+seg2(4,gy,356,gy,'gl')+seg2(x0,gy+9,x0,gy+15,'gl thin')+T(x0,gy+28,'起點','sm')+body(x,gy-r,r,c.W(t)*k/r,'ball');
  if(sl)g+=arr(x,gy+4,x-c.sn*40,gy+4,'f')+lab(...(c.sn>0?(x>150?[x-46,gy+27,'動摩擦力 {f|k}','f','end']:[x+12,gy+27,'動摩擦力 {f|k}']):[x+46<250?x+46:x-6,gy+27,'動摩擦力 {f|k}','f',x+46<250?'start':'end']));
  g+=T(352,18,sl?'正在打滑':c.v1||c.t1?'純滾動':'','bd','end');
  // 速度－時間圖
  const vs=[s.v,s.w,c.v1,0],mx=Math.max(...vs),mn=Math.min(...vs),top=130,bot=274,yy=v=>bot-(v-mn)/(mx-mn||1)*(bot-top),gx=44,xx=q=>gx+q/c.tm*262,z=yy(0);
  g+=arr(gx,bot+10,gx,top-14,'dkl')+arr(gx,z,346,z,'dkl')+T(gx+8,top-9,'速度','sm','start')+T(350,z+(z>bot-20?18:-8),'時間 t','sm','end');
  g+=seg2(xx(0),yy(s.v),xx(c.t1),yy(c.v1),'ln v')+seg2(xx(0),yy(s.w),xx(c.t1),yy(c.v1),'ln x')+(c.t1<c.tm?seg2(xx(c.t1),yy(c.v1),xx(c.tm),yy(c.v1),'ln v'):'');
  if(c.t1>.001)g+=seg2(xx(c.t1),top-4,xx(c.t1),bot,'gl dash')+ball(xx(c.t1),yy(c.v1),4,'dk');
  const lv=[...new Set([s.v,s.w])];g+=lv.map(v=>Math.abs(yy(v)-z)<13&&v?'':T(gx-6,yy(v)+5,sg(v,v%1?1:0),'sm','end')).join('');
  const a=xx(c.t1*.36),up=s.v>=s.w;if(Math.abs(yy(s.v)-yy(s.w))>40)g+=lab(a+6,yy(c.v(c.t1*.36))+(up?-9:19),'球心速度 {v|C}','v')+lab(a+12,yy(c.w(c.t1*.36))+(up?19:-9),'轉動速率 Rω','x');
  g+=seg2(xx(t),top-4,xx(t),bot,'gl thin')+ball(xx(t),yy(c.v(t)),5,'b1')+(sl?ball(xx(t),yy(c.w(t)),5,'b2'):'');
  return{svg:g,out:[['開始純滾動的時間 t₁',c.t1.toFixed(2)+' s','t_1=\\frac{2|u_0|}{7\\mu_kg}'],['最後的速度 v₁',sg(c.v1,2)+' m/s','v_1=\\frac{5v_0+2R\\omega_0}{7}']],say:Math.abs(c.u0)<.01?'一開始就純滾動，不需要摩擦力。':Math.abs(c.v1)<.01?'倒旋剛好抵消，球最後停在地上，也不轉了。':c.v1<0&&s.v>0?'倒旋很強。球先往前滑，停下來，再往回滾。':c.u0<0?'轉得太快，接觸點往後滑，動摩擦力向前，球愈來愈快。':s.w<0?'有倒旋，不過不夠強，球還是往前滾，只是比較慢。':'接觸點往前滑，動摩擦力向後。改變摩擦係數，末速不會改變。'}}},
cue:{side:1,cmp:1,still:1,hue:HR,h:250,ctl:[{k:'h',n:'撞擊點比球心高 h',u:'R',min:-.5,max:.7,step:.05,v:0,pm:1,fmt:x=>sg(x,2)+' R'}],
 draw(s){const R=66,x=196,gy=206,y=gy-R,h=s.h*R,px=x-Math.sqrt(R*R-h*h),w=2.5*s.h*2,u=2-w,v1=10/7*(1+s.h),z=Math.abs(u)<.01;
  let g=`<rect x="4" y="${gy}" width="352" height="12" class="felt"/>`+seg2(4,gy,356,gy,'gl')+ball(x,y,R,'cueb')+seg2(20,y,x+R+20,y,'gl dash')+`<path d="M4 ${n1(y-h-5)}L${n1(px-9)} ${n1(y-h-3)}V${n1(y-h+3)}L4 ${n1(y-h+5)}z" class="disc"/><rect x="${n1(px-9)}" y="${n1(y-h-3)}" width="8" height="6" class="felt"/>`+ball(x,y,3.5,'dk')+T(x+8,y+18,'球心','sm','start');
  if(Math.abs(s.h)>.1)g+=seg2(x-96,y,x-96,y-h,'ln x')+T(x-103,y-h/2+5,'h','cx','end');
  if(Math.abs(w)>.05){const L=.4+Math.min(1.5,Math.abs(w)*.42),q=w>0?1:-1,A=43,a0=-PI/2-q*L/2,a1=-PI/2+q*L/2,p=a=>[x+A*Math.cos(a),y+A*Math.sin(a)],e=p(a1),tn=[-Math.sin(a1)*q,Math.cos(a1)*q];g+=`<path d="M${p(a0).map(n1)}A${A} ${A} 0 0 ${q>0?1:0} ${e.map(n1)}" class="ln x"/><path d="M${n1(e[0]+tn[0]*11)} ${n1(e[1]+tn[1]*11)}L${n1(e[0]+tn[1]*6)} ${n1(e[1]-tn[0]*6)}L${n1(e[0]-tn[1]*6)} ${n1(e[1]+tn[0]*6)}z" class="hd x"/>`+T(x,y-A+22,q>0?'順時針':'逆時針（倒旋）','cx')}
  if(!z)g+=arr(x,gy+5,x-Math.sign(u)*62,gy+5,'f')+lab(x-Math.sign(u)*30,gy+36,'動摩擦力 {f|k}','f','middle');else g+=T(x,gy+36,'沒有摩擦力','bd');
  return{svg:g,out:[['一開始的轉動 Rω₀',sg(w)+' m/s','R\\omega_0=\\frac{h}{\\beta R}v_0'],['滑動速度 u₀',sg(u)+' m/s','u_0=v_0-R\\omega_0'],['最後的速率 v₁',f1(v1,2)+' m/s','v_1=\\frac{5}{7}v_0(1+\\frac{h}{R})']],say:z?'撞在球心上方 0.40 R，球一離桿就純滾動，最後的速率和離桿時相同。':u<0?'撞得太高，球轉得太快。動摩擦力向前，球離桿以後還會加速。':s.h<-.01?'撞在球心下方，球一開始倒旋。動摩擦力向後，球減速得比較多。':'轉得不夠快，動摩擦力向後，球會慢下來。'}}},
masse:{side:1,cmp:1,hue:HR,h:250,seg:{k:'m',v:'u',o:[['u','滑動速度 u'],['f','動摩擦力']]},ctl:[{k:'w',n:'旋轉帶給接觸點的側向速度',u:'m/s',min:-5,max:5,step:.5,v:4,fmt:x=>sg(x)+' m/s'}],on(k,s){s.t=0;s.z=0},
 calc(s){const A=.2*g0,U=[3,s.w],L=Math.hypot(...U),e=[U[0]/L,U[1]/L],t1=2*L/7/A,v1=[3-2/7*3,-2/7*s.w],p1=[3*t1-A*t1*t1/2*e[0],-A*t1*t1/2*e[1]],P=t=>t<t1?[3*t-A*t*t/2*e[0],-A*t*t/2*e[1]]:[p1[0]+v1[0]*(t-t1),p1[1]+v1[1]*(t-t1)];let te=0;while(te<3&&P(te)[0]<3.35&&Math.abs(P(te)[1])<1.12)te+=.01;return{A,L,e,t1,v1,P,te}},
 step(s,dt){const c=this.calc(s);if((s.t||0)<c.te)s.t=Math.min(c.te,(s.t||0)+dt*.4);else{s.z=(s.z||0)+dt;if(s.z>1){s.t=0;s.z=0}}},
 draw(s){const c=this.calc(s),t=s.t??c.t1*.45,k=88,O=[34,125],Q=t=>{const p=c.P(t);return[O[0]+p[0]*k,O[1]+p[1]*k]},pl=(a,b,cl)=>{let d='';for(let i=0;i<=40;i++)d+=(i?'L':'M')+Q(a+(b-a)*i/40).map(n1).join(' ');return`<path d="${d}" class="${cl}"/>`},b=Q(t),sl=t<c.t1;
  let g=`<rect x="4" y="4" width="352" height="242" rx="12" class="disc"/><rect x="14" y="14" width="332" height="222" rx="5" class="felt"/><g class="ngt">`+seg2(O[0],O[1],340,O[1],'gl dash')+pl(0,Math.min(c.t1,c.te),'ln a')+(c.te>c.t1?pl(c.t1,c.te,'pth trl'):'')+ball(...Q(Math.min(c.t1,c.te)),4,'star')+'</g>'+ball(...b,10,'cueb')+`<g class="ngt">`;
  if(sl){const q=1-t/c.t1;if(s.m==='u'){const l=Math.max(14,c.L*q*15);g+=arr(...b,b[0]+c.e[0]*l,b[1]+c.e[1]*l,'v','滑動速度 {u}',8,c.e[1]<0?0:8)}else g+=arr(...b,b[0]-c.e[0]*44,b[1]-c.e[1]*44,'f')+lab(b[0]+14,b[1]+(s.w<0?-14:24),'動摩擦力 {f|k}')}
  g+='</g>';return{svg:g,out:[['開始純滾動的時間 t₁',c.t1.toFixed(2)+' s','t_1=\\frac{2u_0}{7\\mu_kg}'],['最後偏了',f1(Math.atan2(Math.abs(c.v1[1]),c.v1[0])*180/PI,0)+'°，往'+(s.w>0?'圖的上方':s.w<0?'圖的下方':'正前方')]],say:!s.w?'沒有側向的滑動，球走直線。':'滑動速度 u 愈來愈短，方向一直不變，所以動摩擦力是固定的力，球走拋物線。'}}}
});
}
