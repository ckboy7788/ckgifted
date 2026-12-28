// 第一定律與絕熱過程的圖。寫法和共用的 common/sims.js 相同，載入後併進 SIMS。壓力和功紫、體積綠、溫度和熱量紅、內能藍
{
const HG={gas:1,P:'f',V:'x',T:'a',v:'v',F:'f',Q:'a',W:'f',U:'v'},R=8.31,sq=Math.sqrt,n1=x=>(+x).toFixed(1);
const rnd=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)},sg=(x,n=0)=>(+x.toFixed(n)<0?'−':'')+Math.abs(x).toFixed(n);
const line=(d,st='')=>`<path d="${d}" style="fill:none;${st}"/>`,area=d=>`<path d="${d}" style="fill:var(--f);opacity:.2"/>`;
// P–V 圖的座標軸：左下角 (X,Y)、每單位長度 kx ky
const ax=(X,Y,w,h,lx='體積',ly='壓力')=>seg2(X,Y,X+w,Y,'gl')+seg2(X,Y,X,Y-h,'gl')+T(X+w,Y+20,lx,'sm','end')+T(X-4,Y-h-7,ly,'sm','start');
const path=(f,a,b,x,y)=>{let d='';for(let i=0;i<=60;i++){const v=a+(b-a)*i/60;d+=(i?'L':'M')+n1(x(v))+' '+n1(y(f(v)))}return d};
const gasBox=(x,y,w,h,n,c,k=0,r=4)=>{let g='';for(let i=0;i<n;i++)g+=ball(n1(x+r+3+((i*.61803+rnd(i+k)*.1)%1)*(w-2*r-6)),n1(y+r+3+rnd(i*3+k)*(h-2*r-6)),r,c);return g};
Object.assign(SIMS,{
route:{side:1,cmp:1,still:1,hue:HG,h:250,seg:{k:'m',v:'a',o:[['a','先升壓'],['b','先膨脹']]},ctl:[{k:'r',n:'體積和壓力都變成',u:'倍',min:1.5,max:3,step:.5,v:2,fmt:x=>x.toFixed(1)+' 倍'}],
 draw(s){const X=54,Y=208,k=92,ky=56,x=v=>X+v*k,y=p=>Y-p*ky,r=s.r,up=s.m==='a',h=up?r:1,W=h*(r-1)*100,U=1.5*(r*r-1)*100;
  const g=ax(X,Y,292,176)+area(`M${x(1)} ${Y}V${y(h)}H${x(r)}V${Y}z`)+line(up?`M${x(1)} ${y(1)}V${y(r)}H${x(r)}`:`M${x(1)} ${y(1)}H${x(r)}V${y(r)}`,'stroke:var(--f);stroke-width:4;stroke-linejoin:round')+line(up?`M${x(1)} ${y(1)}H${x(r)}V${y(r)}`:`M${x(1)} ${y(1)}V${y(r)}H${x(r)}`,'stroke:var(--ink);stroke-width:1.5;stroke-dasharray:4 5')+ball(x(1),y(1),6,'dk')+ball(x(r),y(r),6,'dk')+T(x(1)-9,y(1)+16,'起點','sm','end')+T(x(r),y(r)-12,'終點','sm');
  return{svg:g,out:[['作的功',sg(W)+' J'],['內能的變化',sg(U)+' J','\\frac{3}{2}\\Delta(PV)'],['吸收的熱量',sg(W+U)+' J']],say:'內能的變化只看起點和終點，兩條路相同。功和熱量不同。（單原子，起點 10⁵ Pa、1.0 L）'}}},
four:{side:1,cmp:1,still:1,hue:HG,h:250,seg:{k:'m',v:'P',o:[['V','等容'],['P','等壓'],['T','等溫'],['S','絕熱']]},ctl:[{k:'r',n:'變化的倍數',u:'倍',min:1.2,max:2.6,step:.2,v:2,fmt:x=>x.toFixed(1)+' 倍'}],
 draw(s){const X=36,Y=208,x=v=>X+v*52,y=p=>Y-p*62,r=s.r,m=s.m,gm=1.4;const f=m==='P'?v=>1:m==='T'?v=>1/v:v=>v**-gm;let W,U,g=ax(X,Y,158,176);
  if(m==='V'){W=0;U=2.5*(r-1);const h=v=>Y-v*62;g+=line(`M${x(1)} ${h(1)}V${h(r)}`,'stroke:var(--f);stroke-width:4')+ball(x(1),h(1),6,'dk')+ball(x(1),h(r),6,'b2')}else{W=m==='P'?r-1:m==='T'?Math.log(r):(1-r**(1-gm))/(gm-1);U=m==='P'?2.5*(r-1):m==='T'?0:-W;const d=path(f,1,r,x,y);g+=area(d+`V${Y}H${x(1)}z`)+line(d,'stroke:var(--f);stroke-width:4')+ball(x(1),y(1),6,'dk')+ball(n1(x(r)),n1(y(f(r))),6,'b2')}
  const Q=W+U,z=140,k=19;[['熱量',Q,'--a'],['內能',U,'--v'],['功',W,'--f']].forEach(([t,q,c],i)=>{const X1=222+i*46,h=Math.abs(q)*k;g+=`<rect x="${X1}" y="${n1(q>0?z-h:z)}" width="28" height="${n1(Math.max(h,1.5))}" style="fill:var(${c})"/>`+T(X1+14,q<0?z-8:z+20,t,'sm')});g+=seg2(212,z,352,z,'gl thin');
  return{svg:g,out:[['吸收的熱量',sg(Q*249)+' J'],['內能的變化',sg(U*249)+' J'],['作的功',sg(W*249)+' J']],say:{V:'體積不變，沒有作功，熱量全部變成內能。',P:'熱量的七分之五變成內能，七分之二拿去作功。',T:'溫度不變，內能不變，熱量全部拿去作功。',S:'沒有吸熱，作功的能量來自內能，溫度下降。'}[m]+'（0.10 mol 氮，300 K）'}}},
steep:{side:1,cmp:1,still:1,hue:HG,h:270,seg:{k:'m',v:'d',o:[['s','單原子'],['d','雙原子']]},ctl:[{k:'c',n:'體積剩下原來的',u:'%',min:20,max:100,step:5,v:40}],
 draw(s){const G=s.m==='s'?5/3:1.4,c=s.c/100,X=46,Y=228,x=v=>X+v*255,m=16,y=p=>Y-Math.min(p,m)/m*190,iso=v=>1/v,ad=v=>v**-G;const lo=.19;
  const g=ax(X,Y,300,190)+line(path(iso,lo,1.15,x,y),'stroke:var(--ink);stroke-width:2;stroke-dasharray:6 5')+line(path(ad,lo,1.15,x,y),'stroke:var(--f);stroke-width:3')+seg2(x(c),Y,x(c),n1(y(ad(c))))+ball(x(1),n1(y(1)),6,'dk')+ball(n1(x(c)),n1(y(iso(c))),6,'sld')+ball(n1(x(c)),n1(y(ad(c))),6,'b2')+T(340,50,'實線：絕熱','sm','end')+T(340,70,'虛線：等溫','sm','end');
  return{svg:g,out:[['等溫壓縮的壓力',f1(1/c)+' 倍'],['絕熱壓縮的壓力',f1(ad(c))+' 倍','(\\frac{V_1}{V_2})^\\gamma'],['絕熱壓縮後的溫度',f1(300*c**(1-G),0)+' K']],say:c>.99?'還沒有開始壓縮，溫度是 300 K。':'絕熱壓縮時溫度會升高，所以壓力比等溫時大。'}}},
wallpart:{side:1,cmp:1,still:1,hue:HG,h:290,seg:{k:'m',v:'c',o:[['c','固定、導熱'],['s','滑動、不導熱']]},ctl:[{k:'Q',n:'加熱的熱量 Q',u:'J',min:0,max:6000,step:500,v:4000}],
 draw(s){const c=s.m==='c',dA=c?s.Q/(5*R):s.Q/(2.5*R),dB=c?dA:0,hA=c?80:80*(1+dA/300),hB=80*(1+dB/300),L=120,wd=120,B=262,yA=B-hA,yB=yA-hB;
  let g=`<path d="M${L-4} 18V${B}H${L+wd+4}V18" class="gl" style="stroke-width:6"/>`+gasBox(L,yA,wd,hA,11,'b1',3,4)+gasBox(L,yB,wd,hB,11,'b2',40,5)+`<path d="M${L} ${n1(yA-4)}h${wd}v8h-${wd}z" style="fill:${c?'#e0482e':'#8b99a3'}"/>`+`<path d="M${L} ${n1(yB-16)}h${wd}v12h-${wd}z" class="sld"/>`+T(L+wd+18,n1(B-hA/2+5),'A 氦','bd','start')+T(L+wd+18,n1(yB+hB/2+5),'B 氮','bd','start')+T(L-14,n1(yA+5),'隔板','sm','end')+T(L-14,n1(yB-6),'活塞','sm','end');for(const i of[0,1,2])g+=arr(L+25+i*35,286,L+25+i*35,268,'a');
  return{svg:g,out:[['A 的溫度',f1(300+dA,0)+' K'],['B 的溫度',f1(300+dB,0)+' K'],['A 的壓力變成',f1(c?1+dA/300:1,2)+' 倍'],['B 的體積變成',f1(1+dB/300,2)+' 倍']],say:c?'溫度一起升高。A 的體積固定，壓力變大。':'A 膨脹，把 B 整個往上推。B 的溫度和體積都不變。'}}},
sudden:{side:1,cmp:1,still:1,hue:HG,h:260,ctl:[{k:'x',n:'活塞上的壓力變成',u:'倍',min:1,max:4,step:.25,v:2,fmt:x=>x.toFixed(2)+' 倍'}],
 draw(s){const x=s.x,Ts=x**.4,Tq=(3+2*x)/5,H=170,B=238;let g='';[[42,Ts,'慢慢加沙'],[206,Tq,'一次放上去']].forEach(([X,t,nm],i)=>{const h=H*t/x,y=B-h,w=112;g+=`<path d="M${X-4} 40V${B}H${X+w+4}V40" class="gl" style="stroke-width:5"/>`+seg2(X,B-H,X+w,B-H)+gasBox(X,y,w,h,14,'b1',i*30,4)+`<path d="M${X} ${n1(y-10)}h${w}v10h-${w}z" class="sld"/>`;const q=(x-1)*16;if(q>.5)g+=i?`<path d="M${X+30} ${n1(y-10-q)}h52v${n1(q)}h-52z" class="disc"/>`:`<path d="M${X+14} ${n1(y-10)}Q${X+w/2} ${n1(y-10-2*q)} ${X+w-14} ${n1(y-10)}z" class="disc"/>`;g+=T(X+w/2,24,nm,'bd')});
  return{svg:g,out:[['慢慢加：最後的溫度',f1(300*Ts,0)+' K','T_0x^{2/5}'],['一次放：最後的溫度',f1(300*Tq,0)+' K','\\frac{3+2x}{5}T_0'],['兩邊剩下的體積',f1(100*Ts/x,0)+'%、'+f1(100*Tq/x,0)+'%']],say:x<1.01?'還沒有加重物。':'一次放上去，外力從頭到尾都比較大，作的功比較多，所以比較熱。（單原子，原來 300 K）'}}},
fill:{side:1,cmp:1,still:1,hue:HG,h:240,ctl:[{k:'x',n:'打開前瓶裡的壓力',u:'大氣壓力',min:0,max:1,step:.1,v:0,fmt:x=>x.toFixed(1)+' 倍大氣壓力'}],
 draw(s){const G=1.4,x=s.x,t=1/(x+(1-x)/G),n2=(1-x)/G,N=30,a=Math.round(N*x),b=Math.round(N*n2),bt=X=>`<path d="M${X+46} 26V60Q${X+46} 74 ${X+20} 84Q${X} 92 ${X} 116V200Q${X} 214 ${X+14} 214H${X+106}Q${X+120} 214 ${X+120} 200V116Q${X+120} 92 ${X+100} 84Q${X+74} 74 ${X+74} 60V26" class="gl" style="stroke-width:4"/>`;
  const g=bt(24)+`<path d="M66 18h36v14h-36z" class="disc"/>`+gasBox(28,100,112,108,a,'b1',0,4)+arr(160,150,200,150,'v')+bt(216)+gasBox(220,100,112,108,a,'b1',0,4)+gasBox(220,100,112,108,b,'b2',50,4)+T(84,234,'打開前','sm')+T(276,234,'灌滿以後','sm');
  return{svg:g,out:[['灌滿後的溫度',f1(300*t,0)+' K'],['流進來的空氣',f1(100*n2/(x+n2),0)+'%'],['冷卻到室溫後的壓力',f1(1/t,2)+' 倍大氣壓力']],say:x===0?'原來是真空，溫度變成 γT₀，也就是 420 K。':x>.99?'裡外壓力相同，沒有空氣流進來。':'藍色是原來的空氣，橘色是流進來的。流進來的愈多，溫度愈高。'}}},
lineq:{side:1,cmp:1,still:1,hue:HG,h:270,ctl:[{k:'x',n:'體積 V',u:'V₀',min:1,max:3,step:.05,v:2.2,fmt:x=>x.toFixed(2)+' V₀'}],
 draw(s){const X=44,Y=228,x=v=>X+v*84,y=p=>Y-p*50,v=s.x,p=4-v,q=v<=2.5?(10*v-2*v*v-8):4.5-(2*(v-2.5)**2),h=10-4*v;
  let g=ax(X,Y,300,190)+area(`M${x(1)} ${Y}V${y(3)}L${n1(x(v))} ${n1(y(p))}V${Y}z`)+line(`M${x(1)} ${y(3)}L${x(2.5)} ${y(1.5)}`,'stroke:var(--a);stroke-width:4')+line(`M${x(2.5)} ${y(1.5)}L${x(3)} ${y(1)}`,'stroke:var(--v);stroke-width:4')+line(path(t=>4/t,1.05,3.4,x,y),'stroke:var(--ink);stroke-width:1.3;stroke-dasharray:4 5');
  g+=seg2(x(2),y(2),x(2),y(3.1))+T(x(2),y(3.1)-6,'溫度最高','sm')+seg2(x(2.5),y(1.5),x(2.5),y(2.45))+T(x(2.5)+2,y(2.45)-6,'停止吸熱','sm','start')+ball(n1(x(v)),n1(y(p)),8,'dk')+T(x(1)-8,y(3)+4,'3P₀','sm','end');
  return{svg:g,out:[['溫度和起點比',f1(v*p/3,2)+' 倍'],['已經作的功',f1((3+p)/2*(v-1),2)+' P₀V₀'],['已經吸收的淨熱量',f1(q,2)+' P₀V₀']],say:v<1.99?'正在升溫，也在吸熱。':v<2.01?'溫度最高，還在吸熱。':v<2.49?'正在降溫，可是還在吸熱。':v<2.51?'剛好不吸熱也不放熱。':'正在降溫，也在放熱。'}}},
rooms:{side:1,cmp:1,still:1,hue:HG,h:200,ctl:[{k:'n',n:'右邊的莫耳數是左邊的',u:'倍',min:1,max:32,step:1,v:32}],
 draw(s){const r=s.n**.6,V1=2/(1+r),V2=2-V1,X=20,w=320,p=X+w*V1/2,H=110,t1=V1**(-2/3),t2=V2**(-2/3);const P=t1/V1;
  const g=`<path d="M${X-3} 45H${X+w+3}V${45+H+6}H${X-3}z" class="gl" style="stroke-width:6"/>`+gasBox(X,48,p-X-6,H,Math.max(2,Math.round(40/(1+s.n))),'b1',5,4)+gasBox(p+6,48,X+w-p-6,H,Math.min(60,Math.round(40*s.n/(1+s.n))),'b2',60,4)+`<path d="M${n1(p-6)} 48h12v${H}h-12z" class="sld"/>`+seg2(180,24,180,45+H+6)+T(180,18,'原來的位置','sm')+T(X+4,186,'左室','sm','start')+T(X+w-4,186,'右室','sm','end');
  return{svg:g,out:[['體積（右比左）',f1(r,2)+'：1','(\\frac{n_2}{n_1})^{3/5}'],['左邊的溫度',f1(t1,2)+' T'],['右邊的溫度',f1(t2,2)+' T'],['壓力是左邊原來的',f1(P,1)+' 倍']],say:s.n===1?'兩邊相同，活塞不動。':'左邊被壓縮而變熱，右邊膨脹而變冷。溫度不必相同。（單原子）'}}},
ruch:{side:1,cmp:1,hue:HG,h:300,seg:{k:'m',v:'s',o:[['s','絕熱'],['t','等溫']]},ctl:[{k:'V',n:'瓶子的體積 V',u:'L',min:2,max:20,step:1,v:10},{k:'g',n:'鋼珠的質量 m',u:'g',min:10,max:40,step:5,v:20}],
 step(s,dt){const G=s.m==='s'?1.4:1;s.ph=(s.ph||0)+dt*sq(G*1.01e5*4e-8/(s.g*1e-3*s.V*1e-3))},
 draw(s){const G=s.m==='s'?1.4:1,w=sq(G*1.01e5*4e-8/(s.g*1e-3*s.V*1e-3)),T0=2*PI/w,x=32*Math.cos(s.ph??.6),k=.62+.38*Math.cbrt(s.V/20),h=130*k,hw=88*k,B=286,top=B-h,y=88+x;
  const g=`<path d="M168 18V${n1(top-14)}Q168 ${n1(top)} ${n1(180-hw)} ${n1(top+14)}V${B-10}Q${n1(180-hw)} ${B} ${n1(180-hw+10)} ${B}H${n1(180+hw-10)}Q${n1(180+hw)} ${B} ${n1(180+hw)} ${B-10}V${n1(top+14)}Q192 ${n1(top)} 192 ${n1(top-14)}V18" class="gl" style="stroke-width:4"/>`+gasBox(180-hw+4,top+22,2*hw-8,h-30,22,'b1',9,3.5)+seg2(140,88,220,88)+ball(180,n1(y),10,'sld')+(Math.abs(x)>8?arr(214,n1(y),214,n1(y-x*.9),'f'):'')+T(236,92,'平衡位置','sm','start');
  return{svg:g,out:[['週期',f1(T0,2)+' s','2\\pi\\sqrt{\\frac{mV}{\\gamma PA^2}}'],['相當於彈性常數',f1(G*1.01e5*4e-8/(s.V*1e-3),2)+' N/m','\\frac{\\gamma PA^2}{V}']],say:s.m==='s'?'瓶子愈大，體積改變的比例愈小，氣體彈簧愈軟，週期愈長。（空氣，截面積 2.0 cm²）':'假設溫度不變，算出來的週期比較長，和實驗不合。'}}},
sound:{side:1,cmp:1,still:1,hue:HG,h:190,seg:{k:'m',v:'t',o:[['t','等溫'],['s','絕熱']]},ctl:[{k:'c',n:'氣溫',u:'°C',min:-20,max:40,step:5,v:0}],
 draw(s){const T0=273+s.c,G=s.m==='s'?1.4:1,v=sq(G*R*T0/.02896),r=331.3*sq(T0/273.15),X=20,k=.78;const b=(y,q,c,t)=>T(X,y-8,t,'sm','start')+`<rect x="${X}" y="${y}" width="${n1(q*k)}" height="30" rx="4" style="fill:var(${c})"/>`;
  return{svg:b(40,r,'--a','實際的聲速')+b(116,v,'--f',s.m==='s'?'用絕熱算的聲速':'用等溫算的聲速')+seg2(n1(X+r*k),30,n1(X+r*k),160),out:[['實際的聲速',f1(r,0)+' m/s'],['算出來的聲速',f1(v,0)+' m/s',s.m==='s'?'\\sqrt{\\frac{\\gamma RT}{M}}':'\\sqrt{\\frac{RT}{M}}'],['相差',f1(100*Math.abs(1-v/r),0)+'%']],say:s.m==='s'?'用絕熱算，和實際的聲速相同。':'用等溫算，少了大約 15%。這就是牛頓的結果。'}}}
});
}
