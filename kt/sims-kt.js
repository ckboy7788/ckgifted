// 氣體動力論的圖。寫法和共用的 common/sims.js 相同，載入後併進 SIMS。壓力和功紫、體積綠、溫度紅、速率藍
{
const HG={gas:1,P:'f',V:'x',T:'a',v:'v',F:'f',Q:'a',W:'f',U:'v',u:'v'},R=8.31,sq=Math.sqrt,n1=x=>(+x).toFixed(1);
const fold=(x,L)=>{x=((x%(2*L))+2*L)%(2*L);return x>L?2*L-x:x},rnd=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)};
const box=(x,y,w,h,c='gl')=>`<path d="M${x} ${y}h${w}v${h}h${-w}z" class="${c}"/>`,line=(d,st='')=>`<path d="${d}" style="fill:none;${st}"/>`;
const vr=(T0,M)=>sq(3*R*T0/M),vb=(T0,M)=>sq(8*R*T0/PI/M);
Object.assign(SIMS,{
wall:{side:1,cmp:1,hue:HG,h:270,ctl:[{k:'v',n:'分子的速率 v',u:'m/s',min:300,max:900,step:50,v:500},{k:'L',n:'兩面牆的距離 L',u:'m',min:.2,max:.5,step:.05,v:.4}],
 step(s,dt){s.t=(s.t||0)+dt*.7;if(s.t>40)s.t=0},
 draw(s){const k=560,X=40,w=s.L*k,Tm=2*s.L/s.v*1e3,t=s.t??.9,d=s.v*t/1e3,x=fold(d,s.L),r=(d%(2*s.L))<s.L,bx=X+10+x*(w-20)/s.L,F=6.6e-27*s.v*s.v/s.L*1e21;
  let g=`<path d="M${X-10} 26h10v84h-10zM${X+w} 26h10v84h-10z" class="sld"/>`+seg2(X,68,X+w,68,'gl dash')+ball(bx,68,10,'b1')+(r?bx<X+w-60:bx>X+60?arr(bx+(r?13:-13),68,bx+(r?13:-13)+(r?1:-1)*s.v*.045,68,'v'):'');
  if(r&&bx<X+w-60)g+=arr(bx+13,68,bx+13+s.v*.045,68,'v');
  const x0=40,y0=236,W1=300,span=5;g+=seg2(x0,y0,x0+W1,y0,'gl')+seg2(x0,y0,x0,136,'gl')+T(x0+6,142,'右牆受的力','sm','start')+T(x0+W1,y0+20,'時間','sm','end');const h=s.v/900*78,av=F/27*78;
  let p=`M${x0} ${y0}`;for(let i=0;;i++){const c=(i+.5)*Tm-t;if(c>0)break;const px=x0+W1+c/span*W1;if(px<x0+3)continue;p+=`L${n1(px-2.5)} ${y0}L${n1(px)} ${n1(y0-h)}L${n1(px+2.5)} ${y0}`}g+=line(p+`L${x0+W1} ${y0}`,'stroke:var(--f);stroke-width:2.5')+seg2(x0,y0-av,x0+W1,y0-av,'gl dash');
  return{svg:g,out:[['來回一趟的時間',f1(Tm,2)+' ms','\\frac{2L}{v}'],['平均的力',f1(F)+' ×10⁻²¹ N','\\frac{mv^2}{L}']],say:'尖峰是每一次撞擊，虛線是平均的力。速率愈快，撞得愈重，也愈頻繁。（氦分子）'}}},
temp:{side:1,cmp:1,hue:HG,h:220,ctl:[{k:'T',n:'溫度 T',u:'K',min:100,max:900,step:50,v:300}],
 step(s,dt){s.d=(s.d??0)+dt*sq(s.T/300)},
 draw(s){const d=s.d??1.3;let g='';[[12,.004,'b1',5,'氦'],[190,.04,'b2',8,'氬']].forEach(([X,M,c,r,nm],j)=>{g+=box(X,34,158,158)+T(X+79,24,nm,'bd');for(let i=0;i<9;i++){const a=i*2.4+j,u=(.75+.5*rnd(i+j*20))*150*sq(.004/M)*d,L=158-2*r-4;g+=ball(n1(X+r+2+fold(rnd(i*3+j)*L+u*Math.cos(a),L)),n1(36+r+fold(rnd(i*7+5+j)*L+u*Math.sin(a),L)),r,c)}});
  const K=1.5*1.38*s.T/100;return{svg:g,out:[['氦的方均根速率',f1(vr(s.T,.004),0)+' m/s'],['氬的方均根速率',f1(vr(s.T,.04),0)+' m/s'],['每顆的平均動能',f1(K)+' ×10⁻²¹ J','\\frac{3}{2}kT']],say:'溫度相同時，兩種分子的平均動能相同。氬重 10 倍，所以比較慢。'}}},
dof:{side:1,cmp:1,still:1,hue:HG,h:210,seg:{k:'m',v:'d',o:[['s','單原子'],['d','雙原子']]},ctl:[{k:'Q',n:'吸收的熱量 Q',u:'J',min:100,max:1400,step:100,v:700}],
 draw(s){const f=s.m==='s'?3:5,n=f+2,w=336/n,e=s.Q/n;let g=T(12,24,`熱量平分成 ${n} 份，每份 ${f1(e,0)} J`,'bd','start');for(let i=0;i<n;i++){const c=i<3?'fill:var(--v)':i<f?'fill:#e08a00':'fill:var(--f)';g+=`<rect x="${n1(12+i*w+2)}" y="48" width="${n1(w-4)}" height="70" rx="5" style="${c}"/>`}
  const mid=(a,b)=>12+(a+b)/2*w,br=(a,b,t)=>`<path d="M${n1(12+a*w+3)} 126v8H${n1(12+b*w-3)}v-8" class="gl thin"/>`+T(mid(a,b),154,t);g+=br(0,3,'移動的動能')+(f>3?br(3,5,'轉動'):'')+br(f,n,'推活塞作功');
  return{svg:g,out:[['內能增加',f1(e*f,0)+' J','\\frac{f}{2}R\\Delta T'],['對外作的功',f1(e*2,0)+' J','R\\Delta T'],['溫度升高',f1(s.Q/(n/2*R),0)+' K'],['比熱的比 γ',f1((f+2)/f,2),'\\frac{f+2}{f}']],say:s.m==='s'?'單原子分子只會移動，分的份數少，升溫比較多。':'雙原子分子還要分給轉動，升溫比較少。'}}},
dist:{side:1,cmp:1,still:1,hue:HG,h:270,seg:{k:'m',v:'N',o:[['N','氮'],['H','氦']]},ctl:[{k:'T',n:'溫度 T',u:'K',min:200,max:1000,step:50,v:300}],
 draw(s){const M=s.m==='N'?.028:.004,X=24,W1=320,Y=232,vm=s.m==='N'?1800:4400,b=M/(2*R*s.T),f=v=>4/sq(PI)*b**1.5*v*v*Math.exp(-b*v*v),top=4/sq(PI)*sq(M/(2*R*200))*Math.exp(-1),h=150/top,vp=sq(1/b),va=vb(s.T,M),v3=vr(s.T,M),x=v=>X+v/vm*W1;
  let d='';for(let i=0;i<=90;i++)d+=(i?'L':'M')+n1(X+i/90*W1)+' '+n1(Y-h*f(i/90*vm));
  let g=`<path d="${d}V${Y}H${X}z" style="fill:var(--v);opacity:.16"/>`+line(d,'stroke:var(--v);stroke-width:3')+seg2(X,Y,X+W1,Y,'gl')+T(X+W1,Y+34,'速率 (m/s)','sm','end');for(let v=0;v<=vm;v+=s.m==='N'?600:1000)g+=T(x(v),Y+17,v,'sm');
  [[v3,'方均根 '+f1(v3,0),58],[va,'平均 '+f1(va,0),38],[vp,'最可能 '+f1(vp,0),18]].forEach(([v,t,y])=>{g+=seg2(n1(x(v)),y-10,n1(x(v)),Y,'gl dash')+T(n1(x(v)+5),y,t,'sm','start')});
  return{svg:g,out:[['最可能的速率',f1(vp,0)+' m/s'],['平均速率',f1(va,0)+' m/s'],['方均根速率',f1(v3,0)+' m/s']],say:'溫度愈高，高峰往右移，曲線變寬、變矮。曲線下的面積不變。'}}},
hole:{side:1,cmp:1,still:1,hue:HG,h:220,ctl:[{k:'r',n:'橘色與藍色的質量比',u:'倍',min:1,max:16,step:1,v:9}],
 draw(s){const q=sq(s.r),n=20,b=Math.round(n*q/(1+q));let g=`<path d="M200 104V34H12V190H200V122" class="gl" style="stroke-width:5"/>`+T(106,24,'容器','sm')+T(285,24,'跑出來的 20 顆','sm');
  for(let i=0;i<24;i++)g+=ball(n1(30+(i%6)*29+rnd(i)*12),n1(54+Math.floor(i/6)*36+rnd(i+40)*14),i%2?5:7,i%2?'b1':'b2');
  for(let i=0;i<n;i++){const c=i%5,rw=Math.floor(i/5);g+=ball(238+c*24,68+rw*30,i<b?5:7,i<b?'b1':'b2')}g+=arr(196,113,226,113,'v');
  return{svg:g,out:[['藍色比橘色',f1(q,2)+'：1','\\sqrt{\\frac{M_2}{M_1}}']],say:s.r===1?'質量相同，跑出來的一樣多。':'藍色比較輕，平均速率比較快，撞到孔的機會比較多。'}}},
path:{side:1,cmp:1,still:1,hue:HG,h:240,ctl:[{k:'d',n:'分子的直徑 d',u:'倍',min:.5,max:2,step:.25,v:1,fmt:x=>x.toFixed(2)+' 倍'},{k:'n',n:'分子的密度',u:'倍',min:.5,max:2,step:.25,v:1,fmt:x=>x.toFixed(2)+' 倍'}],
 draw(s){const Y=120,D=16*s.d,N=Math.round(44*s.n);let c=0,g=`<rect x="26" y="${n1(Y-D)}" width="330" height="${n1(2*D)}" style="fill:var(--v);opacity:.13"/>`+seg2(26,n1(Y-D),356,n1(Y-D))+seg2(26,n1(Y+D),356,n1(Y+D));
  for(let i=0;i<N;i++){const x=56+rnd(i*3+1)*292,y=14+((i*.61803+rnd(i+70)*.12)%1)*212,h=Math.abs(y-Y)<D;if(h)c++;g+=ball(n1(x),n1(y),n1(D/2),h?'b2':'sld')}g+=ball(26,Y,n1(D/2),'b1')+arr(26+D/2+3,Y,26+D/2+34,Y,'v');
  const l=68/(s.n*s.d*s.d);return{svg:g,out:[['圖中會撞到的分子',c+' 顆'],['平均自由徑',f1(l,0)+' nm','\\frac{1}{\\sqrt{2}\\pi d^2n_V}']],say:'圖是平面的，實際上是一根圓管。直徑加倍，管子的截面變 4 倍，影響比密度加倍還大。'}}},
leak:{side:1,cmp:1,still:1,hue:HG,h:260,seg:{k:'m',v:'N',o:[['N','氮'],['H','氦']]},ctl:[{k:'A',n:'孔的面積 A',u:'mm²',min:.5,max:3,step:.5,v:1,fmt:x=>x.toFixed(1)+' mm²'}],
 draw(s){const v=vb(300,s.m==='N'?.028:.004),tau=4e-3/(s.A*1e-6*v),h=tau*Math.log(2),X=46,Y=222,W1=300,H=180,m=30;let d='';for(let i=0;i<=80;i++)d+=(i?'L':'M')+n1(X+i/80*W1)+' '+n1(Y-H*Math.exp(-i/80*m/tau));
  let g=seg2(X,Y,X+W1,Y,'gl')+seg2(X,Y,X,28,'gl')+T(X-4,20,'壓力','sm')+T(X-6,Y-H+5,'P₀','sm','end')+T(X+W1,Y+34,'時間 (s)','sm','end');for(let t=0;t<=30;t+=10)g+=T(X+t/m*W1,Y+17,t,'sm');
  for(let i=1;i<=3&&i*h<m;i++){const x=X+i*h/m*W1,y=Y-H/2**i;g+=seg2(X,n1(y),n1(x),n1(y))+seg2(n1(x),n1(y),n1(x),Y)}g+=line(d,'stroke:var(--f);stroke-width:3');for(let i=1;i<=3&&i*h<m;i++)g+=ball(n1(X+i*h/m*W1),n1(Y-H/2**i),5,'dk');g+=T(X-6,Y-H/2+5,'½','sm','end')+T(X-6,Y-H/4+5,'¼','sm','end');
  return{svg:g,out:[['平均速率',f1(v,0)+' m/s'],['剩下一半的時間',f1(h)+' s','\\frac{4V}{A\\bar{v}}\\ln 2']],say:'每隔相同的時間，壓力就再減半。孔愈大、分子愈快，漏得愈快。'}}},
piston:{side:1,cmp:1,hue:HG,h:200,seg:{k:'m',v:'o',o:[['o','往外拉'],['i','往內推']]},ctl:[{k:'u',n:'活塞與分子的速率比',u:'%',min:1,max:20,step:1,v:3}],on(k,s){s.x=null},
 step(s,dt){const o=s.m==='o',L0=o?.5:1;if(s.x==null){s.x=.1;s.v=1;s.L=L0;s.z=0}if(s.z){s.z+=dt;if(s.z>1.6)s.x=null;return}const u=(o?1:-1)*s.u/100;let h=dt*.9;for(let i=0;i<40;i++){const e=h/40;s.L+=u*e;s.x+=s.v*e;if(s.x<=0){s.x=-s.x;s.v=Math.abs(s.v)}if(s.x>=s.L&&s.v>u){s.x=2*s.L-s.x;s.v=2*u-s.v}if(o?s.L>=1:s.L<=.5){s.z=.01;break}}},
 draw(s){const L0=s.m==='o'?.5:1,L=s.x==null?L0:s.L,x=s.x??.25,v=s.x==null?1:s.v,X=20,k=290,p=X+L*k,b=X+9+Math.max(0,Math.min(1,x/L))*(L*k-18);
  const g=`<path d="M340 40H${X}V140H340" class="gl" style="stroke-width:4"/>`+`<path d="M${n1(p)} 43h12v94h-12z" class="sld"/>`+`<path d="M${n1(p+12)} 86h${n1(Math.max(4,352-p-12))}v8h${n1(-Math.max(4,352-p-12))}z" class="sld"/>`+ball(n1(b),90,9,'b1')+arr(n1(p+6),160,n1(p+6+(s.m==='o'?1:-1)*(14+s.u*1.2)),160,'v')+T(Math.min(290,p+6),184,'活塞','sm')+seg2(X+L0*k,34,X+L0*k,140);
  return{svg:g,out:[['長度變成',f1(L/L0,2)+' 倍'],['分子的速率變成',f1(Math.abs(v),2)+' 倍'],['速率 × 長度',f1(Math.abs(v)*L/L0,2)+' 倍']],say:s.u<=4?'活塞很慢，速率乘以長度幾乎不變。':s.u<12?'活塞比較快，相乘的結果開始偏離 1。':'活塞太快，分子撞到的次數不夠多，式子不能用。'}}},
vdw:{side:1,cmp:1,still:1,hue:HG,h:270,ctl:[{k:'V',n:'體積 V',u:'L',min:.08,max:.6,step:.01,v:.2,fmt:x=>x.toFixed(2)+' L'},{k:'T',n:'溫度 T',u:'K',min:310,max:600,step:10,v:320}],
 draw(s){const a=.364,b=4.27e-5,X=40,Y=232,W1=305,H=200,m=30,id=v=>R*s.T/(v*1e-3)/1e6,re=v=>(R*s.T/(v*1e-3-b)-a/(v*1e-3)**2)/1e6,x=v=>X+v/.62*W1,y=p=>Y-Math.min(m,p)/m*H;
  const cu=f=>{let d='';for(let i=0;i<=110;i++){const v=.062+i/110*.55;if(f(v)<=m)d+=(d?'L':'M')+n1(x(v))+' '+n1(y(f(v)))}return d},pi=id(s.V),pr=re(s.V);
  let g=seg2(X,Y,X+W1,Y,'gl')+seg2(X,Y,X,24,'gl')+T(X-2,16,'壓力 (MPa)','sm','start')+T(X+W1,Y+34,'體積 (L)','sm','end');for(const v of[.2,.4,.6])g+=T(x(v),Y+17,v,'sm');for(const p of[10,20,30])g+=T(X-6,y(p)+5,p,'sm','end')+seg2(X-3,y(p),X+3,y(p),'gl');
  g+=line(cu(id),'stroke:var(--ink);stroke-width:2;stroke-dasharray:6 5')+line(cu(re),'stroke:var(--f);stroke-width:3')+seg2(n1(x(s.V)),n1(y(Math.max(pi,pr))),n1(x(s.V)),Y)+ball(n1(x(s.V)),n1(y(pi)),5,'sld')+ball(n1(x(s.V)),n1(y(pr)),6,'b2')+T(330,42,'虛線：理想氣體','sm','end')+T(330,62,'實線：凡得瓦','sm','end');
  return{svg:g,out:[['理想氣體的壓力',f1(pi)+' MPa'],['凡得瓦的壓力',f1(pr)+' MPa'],['吸引力的影響','−'+f1(a/(s.V*1e-3)**2/1e6)+' MPa'],['分子大小的影響','+'+f1(R*s.T/(s.V*1e-3-b)/1e6-pi)+' MPa']],say:pr>pi?'分子擠得很近，大小的影響比吸引力大，壓力反而比較大。':pi-pr<.08*pi?'體積夠大、溫度夠高，兩條線幾乎相同。':'吸引力讓分子撞得比較輕，壓力比理想氣體小。'}}},
walk:{side:1,cmp:1,still:1,hue:HG,h:300,ctl:[{k:'N',n:'走的步數 N',u:'步',min:10,max:1000,step:10,v:200}],
 draw(s){const C=[180,150],k=74/sq(s.N);let x=0,y=0,d=`M${C}`;for(let i=0;i<s.N;i++){const a=rnd(i+s.N*13)*2*PI;x+=Math.cos(a);y+=Math.sin(a);d+=`L${n1(C[0]+x*k)} ${n1(C[1]+y*k)}`}const r=Math.hypot(x,y),e=[C[0]+x*k,C[1]+y*k];
  const g=line(d,'stroke:var(--v);stroke-width:1.4;stroke-linejoin:round')+`<circle cx="180" cy="150" r="74" class="ring"/>`+arr(...C,n1(e[0]),n1(e[1]),'a')+ball(...C,5,'dk')+ball(n1(e[0]),n1(e[1]),6,'b2');
  return{svg:g,out:[['走過的路',s.N+' 步'],['這次離起點',f1(r)+' 步'],['一般的距離 √N',f1(sq(s.N))+' 步']],say:'走了很多步，卻離起點不遠。每次的結果不同，大約都在虛線圓的附近。'}}}
});
}
