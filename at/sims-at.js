// 大氣的圖。寫法和共用的 common/sims.js 相同，載入後併進 SIMS。壓力和力紫、溫度紅、速度藍、體積綠
{
const HG={gas:1,P:'f',T:'a',V:'x',v:'v',F:'f'},R=8.31,M=.029,g0=9.8,sq=Math.sqrt,n1=x=>(+x).toFixed(1),GD=9.8;
const rnd=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)};
const line=(d,st='')=>`<path d="${d}" style="fill:none;${st}"/>`,path=(f,a,b,x,y)=>{let d='';for(let i=0;i<=60;i++){const v=a+(b-a)*i/60;d+=(i?'L':'M')+n1(x(v))+' '+n1(y(f(v)))}return d};
const deg=x=>(+x.toFixed(1)<0?'−':'')+Math.abs(x).toFixed(1)+' °C';
Object.assign(SIMS,{
layer:{side:1,cmp:1,still:1,hue:HG,h:270,ctl:[{k:'d',n:'厚度 Δz',u:'m',min:1,max:10,step:1,v:5},{k:'r',n:'空氣的密度 ρ',u:'kg/m³',min:.4,max:1.2,step:.2,v:1.2,fmt:x=>x.toFixed(1)+' kg/m³'}],
 draw(s){const h=12+s.d*7,y=135-h/2,w=s.d*s.r*g0;let g='';for(let i=0;i<Math.round(90*s.r);i++)g+=ball(n1(16+rnd(i)*328),n1(12+rnd(i+300)*246),2,'sld');g+=`<path d="M110 ${n1(y)}h140v${n1(h)}h-140z" style="fill:var(--v);opacity:.18"/><path d="M110 ${n1(y)}h140v${n1(h)}h-140z" class="gl"/>`+arr(145,n1(y-54),145,n1(y-2),'f')+T(152,n1(y-30),'上面的空氣往下壓','sm','start')+arr(145,n1(y+h+58),145,n1(y+h+2),'f')+T(152,n1(y+h+44),'下面的空氣往上推','sm','start')+arr(186,135,186,n1(135+8+w*.42),'f')+T(194,139,'重量','sm','start');
  return{svg:g,out:[['每平方公尺的重量',f1(w)+' N','\\rho g\\Delta z'],['上下的壓力差',f1(w)+' Pa']],say:'下面的壓力比上面大，剛好多出這一層的重量。'}}},
iso:{side:1,cmp:1,still:1,hue:HG,h:290,seg:{k:'m',v:'a',o:[['a','空氣'],['h','氦']]},ctl:[{k:'T',n:'溫度',u:'K',min:200,max:350,step:10,v:290}],
 draw(s){const H=R*s.T/((s.m==='a'?M:.004)*g0)/1e3,X=130,Y=250,W1=200,m=30,y=z=>Y-z/m*220,x=p=>X+p*W1,h=H*Math.log(2);let g=`<path d="M14 ${Y-220}h84v220h-84z" class="gl thin"/>`;for(let i=0;i<170;i++){const u=rnd(i*3+1),z=-H*Math.log(1-u*.999);if(z<m-.3)g+=ball(n1(18+rnd(i*7+2)*76),n1(y(z)-2),2,'b1')}
  g+=seg2(X,Y,X+W1+14,Y,'gl')+seg2(X,Y,X,Y-226,'gl')+T(X,16,'高度 (km)','sm','start')+T(X+W1+14,Y+34,'壓力（和地面的比）','sm','end')+T(X+W1,Y+17,'1','sm')+T(X+W1/2,Y+17,'0.5','sm');for(const z of[10,20])g+=T(X-6,y(z)+5,z,'sm','end')+seg2(X-3,y(z),X+3,y(z),'gl');
  let d='';for(let i=0;i<=60;i++){const z=i/60*m;d+=(i?'L':'M')+n1(x(Math.exp(-z/H)))+' '+n1(y(z))}g+=line(d,'stroke:var(--f);stroke-width:3');if(h<m)g+=seg2(X,n1(y(h)),X+W1/2,n1(y(h)))+seg2(X+W1/2,n1(y(h)),X+W1/2,Y)+ball(X+W1/2,n1(y(h)),6,'dk');
  return{svg:g,out:[['尺度高度',f1(H)+' km','\\frac{RT}{Mg}'],['壓力減半的高度',f1(h)+' km'],['8.8 km 高的壓力',f1(100*Math.exp(-8.8/H),0)+'%']],say:s.m==='a'?'溫度愈低，空氣縮得愈緊，壓力隨高度降得愈快。':'氦比較輕，延伸得比空氣高很多。'}}},
lantern:{side:1,cmp:1,still:1,hue:HG,h:280,ctl:[{k:'t',n:'裡面的平均溫度',u:'°C',min:20,max:120,step:2,v:50}],
 draw(s){const r=1.2*293/(s.t+273),L=(1.2-r)*.2,up=L>=.03,B=.24*g0,w1=r*.2*g0,w2=.03*g0,y=up?30:62,k=34;let g=`<path d="M112 ${y}q30 -16 60 0q30 -16 60 0q14 60 -14 112h-92q-28 -52 -14 -112z" style="fill:#ffd9a0;stroke:#cf3222;stroke-width:4"/>`;for(let i=0;i<Math.round(46*r/1.2);i++)g+=ball(n1(116+rnd(i)*112),n1(y+12+rnd(i+60)*86),2.5,'b1');g+=`<path d="M162 ${y+126}q-12 -18 10 -34q-2 14 8 18q10 14 -6 20z" style="fill:#e0482e"/>`+(up?'':seg2(40,206,300,206,'gl'));
  g+=arr(272,140,272,n1(140-B*k),'f')+T(280,n1(140-B*k+12),'浮力','sm','start')+arr(272,144,272,n1(144+w1*k),'f')+T(280,176,'熱空氣重','sm','start')+arr(272,n1(144+w1*k+2),272,n1(144+(w1+w2)*k+4),'f')+T(280,n1(144+(w1+w2)*k+6),'燈紙重','sm','start');
  return{svg:g,out:[['裡面的密度',f1(r,2)+' kg/m³','\\rho_0\\frac{T_0}{T}'],['可以帶起的質量',f1(L*1e3,0)+' g','(\\rho_0-\\rho)V'],['燈紙和火源','30 g']],say:up?'浮力大於總重量，天燈升空。':'浮力還不夠，留在地上。'}}},
rise:{side:1,cmp:1,still:1,hue:HG,h:280,ctl:[{k:'z',n:'上升的高度',u:'km',min:0,max:5,step:.25,v:2,fmt:x=>x.toFixed(2)+' km'}],
 draw(s){const T0=293,T1=T0-GD*s.z,V=(T0/T1)**2.5,r=22*Math.cbrt(V),Y=250,y=z=>Y-20-z*41;let g=seg2(20,Y,340,Y,'gl')+seg2(60,Y-20,60,20,'gl thin');for(let z=0;z<=5;z++)g+=T(52,y(z)+5,z+' km','sm','end')+seg2(57,y(z),63,y(z),'gl thin');
  g+=seg2(170,y(0),170,n1(y(s.z)))+`<circle cx="170" cy="${y(0)}" r="22" class="ring"/>`+`<circle cx="170" cy="${n1(y(s.z))}" r="${n1(r)}" style="fill:#e08a00;stroke:var(--ink);stroke-width:2"/>`;for(const[dx,dy]of[[0,-1],[.87,.5],[-.87,.5]])g+=arr(n1(170+dx*(r+2)),n1(y(s.z)+dy*(r+2)),n1(170+dx*(r+18)),n1(y(s.z)+dy*(r+18)),'f');g+=T(226,n1(y(s.z)+5),deg(T1-273),'bd','start');
  return{svg:g,out:[['溫度',deg(T1-273)],['體積變成',f1(V,2)+' 倍'],['降低的溫度',f1(GD*s.z)+' K']],say:s.z===0?'還在地面，20 °C。':'外面的壓力變小，空氣膨脹，對外作功，所以變冷。'}}},
stable:{side:1,cmp:1,still:1,hue:HG,h:270,ctl:[{k:'e',n:'周圍每公里降低',u:'K',min:-6,max:16,step:.2,v:6,fmt:x=>(x<0?'−':'')+Math.abs(x).toFixed(1)+' K'}],
 draw(s){const X=60,Y=226,x=t=>X+(t+2)*11,y=z=>Y-z*175,z=.6,a=20-GD*z,b=20-s.e*z,df=a-b,ok=df<-.05,no=df>.05,cx=n1(x(a)),cy=n1(y(z));
  let g=seg2(X,Y,346,Y,'gl')+seg2(X,Y,X,34,'gl')+T(X-4,24,'高度','sm')+T(346,Y+36,'溫度 (°C)','sm','end')+T(X-6,y(1)+5,'1 km','sm','end');for(const t of[0,10,20])g+=T(x(t),Y+17,t,'sm');
  g+=line(`M${x(20)} ${y(0)}L${n1(x(20-s.e))} ${y(1)}`,'stroke:var(--ink);stroke-width:3')+line(`M${x(20)} ${y(0)}L${n1(x(20-GD))} ${y(1)}`,'stroke:var(--a);stroke-width:3')+ball(cx,cy,9,'b2')+(ok?arr(+cx-18,+cy-10,+cx-18,+cy+34,'f'):no?arr(+cx+18,+cy+10,+cx+18,+cy-34,'f'):'');
  return{svg:g,out:[['推上去的空氣',deg(a)],['同高度的周圍空氣',deg(b)]],say:s.e<0?'上面比下面熱，這是逆溫。空氣推上去馬上沉回來，非常穩定。':ok?'推上去的空氣比周圍冷，會沉回來，穩定。':no?'推上去的空氣比周圍熱，會繼續上升，產生對流。':'溫度相同，推到哪裡就停在哪裡。'}}},
foehn:{side:1,cmp:1,still:1,hue:HG,h:250,ctl:[{k:'h',n:'山的高度',u:'km',min:.5,max:3.5,step:.25,v:2.5,fmt:x=>x.toFixed(2)+' km'},{k:'d',n:'迎風面的露點',u:'°C',min:5,max:25,step:1,v:17}],
 draw(s){const T0=25,b=(T0-s.d)/8,Y=206,k=44,y=z=>Y-z*k,c=Math.min(b,s.h),top=T0-GD*c-5*(s.h-c),T2=top+GD*s.h,L=180-128*(1-c/s.h);let g='';
  if(b<s.h)g+=`<path d="M${n1(L-46)} ${n1(y(c))}Q${n1(L-60)} ${n1(y(c)-16)} ${n1(L-34)} ${n1(y(c)-20)}Q${n1((L+180)/2-46)} ${n1(y(s.h)-14)} 166 ${n1(y(s.h)-22)}Q196 ${n1(y(s.h)-20)} 182 ${n1(y(s.h)+2)}L${n1(L)} ${n1(y(c))}z" style="fill:#fff;stroke:var(--ink);stroke-width:1.5"/>`;
  g+=`<path d="M52 ${Y}L180 ${n1(y(s.h))}L308 ${Y}z" style="fill:#3d8b5a"/>`+seg2(6,Y,354,Y,'gl')+arr(74,Y-28,112,Y-28-38*s.h*k/128,'v')+arr(248,Y-28-38*s.h*k/128,286,Y-28,'v')+T(40,Y+22,deg(T0),'bd')+T(316,Y+22,deg(T2),'bd')+T(196,n1(y(s.h)-26),'山頂 '+deg(top),'sm','start');
  return{svg:g,out:[['雲底的高度',b<s.h?f1(b,2)+' km':'沒有雲'],['山頂的溫度',deg(top)],['翻過山以後',deg(T2)],['比原來高',f1(T2-T0)+' K']],say:b>=s.h?'還沒到雲底就翻過去了，溫度回到原來的 25 °C。':'雲裡降溫比較慢，下山時升溫比較快，所以背風面比較熱。'}}},
three:{side:1,cmp:1,still:1,hue:HG,h:280,ctl:[{k:'z',n:'高度',u:'km',min:0,max:25,step:.5,v:11}],
 draw(s){const T0=288,H=R*T0/(M*g0)/1e3,X=50,Y=236,x=z=>X+z/26*290,y=p=>Y-p*196,A=z=>Math.exp(-z/H),B=z=>Math.max(0,1-GD*z/T0)**3.5,C=z=>z<=11?(1-6.5*z/T0)**5.26:(1-71.5/T0)**5.26*Math.exp(-(z-11)/(R*216.5/(M*g0)/1e3));
  let g=seg2(X,Y,346,Y,'gl')+seg2(X,Y,X,30,'gl')+T(X-4,20,'壓力（和地面的比）','sm','start')+T(346,Y+34,'高度 (km)','sm','end')+T(X-6,y(1)+5,'1','sm','end')+T(X-6,y(.5)+5,'0.5','sm','end');for(const z of[0,10,20])g+=T(x(z),Y+17,z,'sm');
  g+=line(path(A,0,26,x,y),'stroke:var(--v);stroke-width:2.5')+line(path(B,0,26,x,y),'stroke:#e08a00;stroke-width:2.5')+line(path(C,0,26,x,y),'stroke:var(--ink);stroke-width:2.5;stroke-dasharray:6 4')+seg2(n1(x(s.z)),n1(y(A(s.z))),n1(x(s.z)),Y)+ball(n1(x(s.z)),n1(y(A(s.z))),5,'b1')+ball(n1(x(s.z)),n1(y(B(s.z))),5,'b2')+ball(n1(x(s.z)),n1(y(C(s.z))),5,'dk')+T(340,60,'藍線：等溫','sm','end')+T(340,80,'橘線：絕熱','sm','end')+T(340,100,'虛線：接近真實','sm','end');
  return{svg:g,out:[['等溫大氣',f1(100*A(s.z))+'%'],['絕熱大氣',f1(100*B(s.z))+'%'],['接近真實的大氣',f1(100*C(s.z))+'%']],say:s.z<3?'高度不高時，三種幾乎相同。':'絕熱大氣降溫最快，空氣縮得最緊，壓力降得最快。（11 km 以上，真實大氣的溫度幾乎不變）'}}},
wave:{side:1,cmp:1,hue:HG,h:220,ctl:[{k:'e',n:'周圍每公里降低',u:'K',min:0,max:9,step:.5,v:6.5,fmt:x=>x.toFixed(1)+' K'},{k:'v',n:'風速',u:'m/s',min:5,max:30,step:5,v:20}],
 step(s,dt){s.t=(s.t||0)+dt*110;if(s.t*s.v/1e3>34)s.t=0},
 draw(s){const w=sq(g0/288*(GD-s.e)*1e-3),P=2*PI/w,lam=s.v*P/1e3,k=10,X=12,Y=112,y=u=>Y-40*Math.sin(2*PI*u/lam),u=(s.t??420)*s.v/1e3;let d='';for(let i=0;i<=170;i++){const q=i/170*34;d+=(i?'L':'M')+n1(X+q*k)+' '+n1(y(q))}
  let g=seg2(X,Y,352,Y);for(let n=0;n<14;n++){const c=(n+.25)*lam;if(c>33)break;const W1=Math.min(26,lam*k*.2);g+=`<ellipse cx="${n1(X+c*k)}" cy="${Y-46}" rx="${n1(W1)}" ry="${n1(Math.min(12,W1*.6))}" style="fill:#fff;stroke:var(--ink);stroke-width:1.5"/>`}g+=line(d,'stroke:var(--v);stroke-width:2.5')+ball(n1(X+u*k),n1(y(u)),8,'b2');
  if(1.25*lam<33)g+=seg2(n1(X+.25*lam*k),30,n1(X+.25*lam*k),52)+seg2(n1(X+1.25*lam*k),30,n1(X+1.25*lam*k),52)+T(n1(X+.75*lam*k),40,f1(lam)+' km','sm');g+=seg2(252,196,352,196,'gl')+T(302,214,'10 km','sm');
  return{svg:g,out:[['振動的週期',f1(P/60)+' 分鐘','2\\pi\\sqrt{\\frac{T}{g(\\Gamma-\\Gamma_e)}}'],['相鄰兩條雲的距離',f1(lam)+' km']],say:s.e>8?'快要不穩定了，回復力很小，振動很慢。':'上升的地方變成雲，下降的地方雲散掉。'}}},
stag:{side:1,cmp:1,still:1,hue:HG,h:200,ctl:[{k:'v',n:'氣流的速率 v',u:'m/s',min:0,max:600,step:25,v:250}],
 draw(s){const d=s.v*s.v/2000,t=-50+d,q=Math.min(1,d/180),c=`rgb(${Math.round(60+165*q)},${Math.round(110-50*q)},${Math.round(190-140*q)})`;let g=`<path d="M350 62H250Q190 64 178 100Q190 136 250 138H350z" class="sld" style="stroke:var(--ink);stroke-width:3"/><path d="M300 62l30 -46h20v46z" class="sld"/>`+`<circle cx="171" cy="100" r="${n1(8+10*q)}" style="fill:${c}"/>`;for(const[y,b]of[[40,-14],[72,-22],[128,22],[160,14]])g+=line(`M14 ${y}H130Q190 ${y} 230 ${y+b}`,'stroke:var(--v);stroke-width:1.5;opacity:.5');if(s.v)g+=arr(20,100,n1(20+14+s.v*.17),100,'v');
  g+=T(16,190,'外面 −50 °C','sm','start')+T(180,190,'機頭 '+deg(t),'bd');return{svg:g,out:[['升高的溫度',f1(d)+' K','\\frac{v^2}{2c_p}'],['機頭的空氣',deg(t)]],say:s.v===0?'沒有流動，溫度相同。':s.v>340?'已經超過聲速。機頭前面會有震波，不過停下來的溫度還是用同一個式子。':'動能變成內能。速率加倍，升高的溫度變成 4 倍。'}}},
chimney:{side:1,cmp:1,hue:HG,h:290,ctl:[{k:'h',n:'煙囪的高度',u:'m',min:10,max:150,step:10,v:50},{k:'T',n:'裡面的溫度',u:'K',min:310,max:600,step:10,v:400}],
 step(s,dt){s.p=((s.p||0)+dt*sq(2*g0*s.h*(s.T-300)/300)*.05)%1},
 draw(s){const v=sq(2*g0*s.h*(s.T-300)/300),H=50+s.h*1.15,B=262,top=B-26-H,p=s.p??.3;let g=seg2(20,B,340,B,'gl')+`<path d="M120 ${B}V${B-52}H168V${n1(top)}H192V${B-52}H240V${B}" class="gl" style="stroke-width:5"/>`+`<path d="M168 ${B-6}q-14 -22 12 -40q-2 16 10 22q10 14 -6 20z" style="fill:#e0482e"/>`;
  for(let i=0;i<7;i++){const q=(i/7+p/1)%1,y=B-50-q*(H+16);g+=ball(180+(i%3-1)*5,n1(y),4,'b2')}g+=arr(60,B-14,114,B-14,'v')+arr(300,B-14,246,B-14,'v')+T(60,B-30,'冷空氣','sm')+T(302,B-30,'冷空氣','sm')+T(206,n1(top+30),s.h+' m','sm','start');
  return{svg:g,out:[['底部的壓力差',f1(1.177*(1-300/s.T)*g0*s.h,0)+' Pa','(\\rho_0-\\rho)gh'],['煙離開的速率',f1(v)+' m/s']],say:'煙囪愈高、裡面愈熱，吸進來的空氣愈多。（外面 300 K，不考慮摩擦）'}}}
});
}
