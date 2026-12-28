// 熱機與熵的圖。寫法和共用的 common/sims.js 相同，載入後併進 SIMS。溫度和熱量紅、功和壓力紫、體積綠
{
const HG={gas:1,P:'f',V:'x',T:'a',v:'v',Q:'a',W:'f',U:'v'},R=8.31,sq=Math.sqrt,ln=Math.log,n1=x=>(+x).toFixed(1);
const rnd=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)},sg=(x,n=0)=>(+x.toFixed(n)<0?'−':'+')+Math.abs(x).toFixed(n);
const line=(d,st='')=>`<path d="${d}" style="fill:none;${st}"/>`,A='stroke:var(--a);stroke-width:4',B='stroke:var(--v);stroke-width:4';
const ax=(X,Y,w,h,lx,ly)=>seg2(X,Y,X+w,Y,'gl')+seg2(X,Y,X,Y-h,'gl')+T(X+w,Y+20,lx,'sm','end')+T(X-4,Y-h-7,ly,'sm','start');
const path=(f,a,b,x,y)=>{let d='';for(let i=0;i<=60;i++){const v=a+(b-a)*i/60;d+=(i?'L':'M')+n1(x(v))+' '+n1(y(f(v)))}return d};
// 粗箭頭：寬度代表能量的多少
const fat=(x1,y1,x2,y2,w,c)=>{const L=Math.hypot(x2-x1,y2-y1),u=(x2-x1)/L,v=(y2-y1)/L,h=Math.min(L*.5,8+w*.45),bx=x2-u*h,by=y2-v*h,p=w/2,q=p+5,P=(x,y,k)=>n1(x-v*k)+' '+n1(y+u*k);return w<.4?'':`<path d="M${P(x1,y1,p)}L${P(bx,by,p)}L${P(bx,by,q)}L${n1(x2)} ${n1(y2)}L${P(bx,by,-q)}L${P(bx,by,-p)}L${P(x1,y1,-p)}z" style="fill:var(${c})"/>`};
const bar=(x,y,w,h,t,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:${c}"/><text x="${x+w/2}" y="${y+h/2+5}" text-anchor="middle" style="fill:#fff;font-weight:700;font-size:14px">${t}</text>`,HOT='#cf3222',COLD='#2563a8';
Object.assign(SIMS,{
rect:{side:1,cmp:1,still:1,hue:HG,h:250,seg:{k:'m',v:'s',o:[['s','單原子'],['d','雙原子']]},ctl:[{k:'p',n:'壓力變成',u:'倍',min:1.5,max:4,step:.5,v:2,fmt:x=>x.toFixed(1)+' 倍'},{k:'v',n:'體積變成',u:'倍',min:1.5,max:4,step:.5,v:2,fmt:x=>x.toFixed(1)+' 倍'}],
 draw(s){const f=s.m==='s'?3:5,X=44,Y=214,x=v=>X+v*70,y=p=>Y-p*43,a=s.p,b=s.v,W=(a-1)*(b-1),Q=f/2*(a-1)+(f/2+1)*a*(b-1);
  const g=ax(X,Y,304,182,'體積','壓力')+`<path d="M${x(1)} ${y(1)}V${y(a)}H${x(b)}V${y(1)}z" style="fill:var(--f);opacity:.2"/>`+line(`M${x(1)} ${y(1)}V${y(a)}H${x(b)}`,A)+line(`M${x(b)} ${y(a)}V${y(1)}H${x(1)}`,B)+ball(x(1),y(1),5,'dk')+T((x(1)+x(b))/2,(y(1)+y(a))/2+5,'淨功','sm');
  return{svg:g,out:[['淨功',f1(W,2)+' P₀V₀'],['吸收的熱量',f1(Q,2)+' P₀V₀'],['效率',f1(100*W/Q)+'%']],say:'紅邊吸熱，藍邊放熱。'+(s.m==='s'?'':'雙原子要分給轉動，吸收的熱量比較多，效率比較低。')}}},
carnot:{side:1,cmp:1,still:1,hue:HG,h:270,ctl:[{k:'h',n:'高溫熱源',u:'K',min:400,max:1000,step:50,v:800},{k:'c',n:'低溫熱源',u:'K',min:0,max:400,step:25,v:300}],
 draw(s){const e=1-s.c/s.h,w=70;const g=bar(60,12,190,38,`高溫 ${s.h} K`,HOT)+bar(60,220,190,38,`低溫 ${s.c} K`,COLD)+fat(155,52,155,106,w,'--a')+ball(155,134,30,'sld')+T(155,139,'熱機','bd')+fat(155,162,155,216,w*(1-e),'--a')+fat(184,134,262,134,w*e,'--f')+T(268,139,'功','bd','start')+T(206,84,'吸熱 100 J','sm','start')+T(206,198,`放熱 ${f1(100*(1-e),0)} J`,'sm','start');
  return{svg:g,out:[['效率',f1(100*e)+'%','1-\\frac{T_c}{T_h}'],['每吸熱 100 J 作的功',f1(100*e,0)+' J']],say:e<.01?'兩邊溫度相同，不能作功。':s.c===0?'低溫要到絕對零度，效率才會 100%，實際上辦不到。':'這是最好的情形。真的熱機，放掉的熱量會更多。'}}},
flow:{side:1,cmp:1,still:1,hue:HG,h:240,ctl:[{k:'h',n:'高溫物體',u:'K',min:300,max:600,step:25,v:400},{k:'c',n:'低溫物體',u:'K',min:200,max:300,step:25,v:300}],
 draw(s){const a=600/s.h,b=600/s.c,k=46;let g=bar(14,16,120,44,`${s.h} K`,HOT)+bar(226,16,120,44,`${s.c} K`,COLD)+fat(140,38,220,38,14,'--a')+T(180,76,'600 J','sm')+seg2(20,150,340,150,'gl thin');
  g+=`<rect x="54" y="150" width="40" height="${n1(a*k*.55)}" style="fill:${HOT}"/><rect x="266" y="${n1(150-b*k*.55)}" width="40" height="${n1(b*k*.55)}" style="fill:${COLD}"/>`+T(74,142,'熵減少','sm')+T(286,170,'熵增加','sm');
  if(b-a>.02)g+=`<rect x="160" y="${n1(150-(b-a)*k*.55)}" width="40" height="${n1((b-a)*k*.55)}" style="fill:#e08a00"/>`;g+=T(180,170,'總和','sm');
  return{svg:g,out:[['高溫物體的熵',sg(-a,2)+' J/K','-\\frac{Q}{T_h}'],['低溫物體的熵',sg(b,2)+' J/K','\\frac{Q}{T_c}'],['總熵',sg(b-a,2)+' J/K']],say:b-a<.01?'溫度相同，總熵不變。這是可逆的極限。':'同樣的熱量，低溫物體的熵增加得比較多，所以總熵增加。'}}},
otto:{side:1,cmp:1,still:1,hue:HG,h:270,ctl:[{k:'r',n:'壓縮比 r',u:'',min:4,max:12,step:1,v:8,fmt:x=>x.toFixed(0)},{k:'T',n:'點火後的溫度',u:'K',min:1200,max:2600,step:100,v:2200}],
 draw(s){const G=1.4,r=s.r,q=r**.4,T2=300*q,T3=s.T,T4=T3/q,X=42,Y=230,p2=r**G,p3=r*T3/300,x=v=>X+(v*r)/12.6*296*12/r*.98,y=p=>Y-Math.pow(p/105,.55)*192,a=1/r;
  const c1=path(v=>v**-G,1,a,x,y),c2=path(v=>p3*(v/a)**-G,a,1,x,y);const g=ax(X,Y,306,192,'體積','壓力')+`<path d="${c1}L${n1(x(a))} ${n1(y(p3))}${c2.replace('M','L')}z" style="fill:var(--f);opacity:.2"/>`+line(c1,'stroke:var(--ink);stroke-width:2.5')+line(c2,'stroke:var(--ink);stroke-width:2.5')+line(`M${n1(x(a))} ${n1(y(p2))}V${n1(y(p3))}`,A)+line(`M${n1(x(1))} ${n1(y(T4/300))}V${n1(y(1))}`,B)+[[1,1],[a,p2],[a,p3],[1,T4/300]].map(([v,p])=>ball(n1(x(v)),n1(y(p)),4,'dk')).join('')+T(x(a)+10,n1(y(p3)+2),'點火','sm','start')+T(x(1)-8,n1(y(T4/300)-10),'排氣','sm','end');
  return{svg:g,out:[['壓縮後的溫度',f1(T2,0)+' K'],['排氣前的溫度',f1(T4,0)+' K'],['一圈的淨功',f1(2.5*R*(T3-T2-T4+300)/1e3)+' kJ/mol'],['效率',f1(100*(1-1/q))+'%','1-\\frac{1}{r^{\\gamma-1}}']],say:'點火溫度高，作的功比較多，可是效率不變。只有壓縮比會改變效率。（圖的縱軸經過壓縮，方便看清楚）'}}},
pump:{side:1,cmp:1,still:1,hue:HG,h:270,seg:{k:'m',v:'c',o:[['c','冷氣'],['h','暖氣']]},ctl:[{k:'i',n:'屋內',u:'°C',min:18,max:28,step:1,v:26},{k:'o',n:'屋外',u:'°C',min:-5,max:40,step:1,v:36}],on(k,s){if(k==='m'){s.i=s.m==='c'?26:20;s.o=s.m==='c'?36:0}},
 draw(s){const c=s.m==='c',h=c?s.o:s.i,l=c?s.i:s.o,d=h-l;if(d<1)return{svg:bar(60,12,190,38,(c?'屋外 ':'屋內 ')+h+' °C',HOT)+bar(60,220,190,38,(c?'屋內 ':'屋外 ')+l+' °C',COLD)+T(180,140,'不需要作功，熱就會自己流過去'),out:[['需要的功','0']],say:'把另一邊的溫度調高或調低，再看一次。'};
  const k=(l+273)/d,w=Math.min(20,60/(k+1)),qw=Math.min(66,w*k),hw=qw+w;const g=bar(60,12,190,38,(c?'屋外 ':'屋內 ')+h+' °C',HOT)+bar(60,220,190,38,(c?'屋內 ':'屋外 ')+l+' °C',COLD)+fat(155,218,155,164,qw,'--a')+ball(155,134,30,'sld')+T(155,139,'機器','bd')+fat(155,106,155,52,hw,'--a')+fat(262,134,188,134,Math.max(w,2),'--f')+T(268,139,'作功 1 kJ','bd','start')+T(206,84,f1(k+1)+' kJ','sm','start')+T(206,198,f1(k)+' kJ','sm','start');
  return{svg:g,out:[c?['由屋內搬走的熱量',f1(k)+' kJ','\\frac{T_c}{T_h-T_c}']:['送進屋內的熱量',f1(k+1)+' kJ','\\frac{T_h}{T_h-T_c}']],say:'這是最好的情形，作功 1 kJ。溫差愈小，搬的熱量愈多。'}}},
mixgas:{side:1,cmp:1,still:1,hue:HG,h:200,seg:{k:'m',v:'d',o:[['d','兩種氣體'],['s','同一種氣體']]},ctl:[{k:'x',n:'隔板的位置',u:'%',min:5,max:95,step:5,v:50}],
 draw(s){const x=s.x/100,X=20,w=320,N=40,a=Math.round(N*x),d=s.m==='d',S=d?-R*(x*ln(x)+(1-x)*ln(1-x)):0;let g='';[[30,0],[118,1]].forEach(([y,k])=>{g+=`<path d="M${X} ${y}h${w}v60h-${w}z" class="gl" style="stroke-width:4"/>`;for(let i=0;i<N;i++){const L=i<a,u=(i*.61803+.11)%1,q=k?rnd(i*5+3):L?(u*x*.94+.02*x):(x+(1-x)*(.05+.92*u));g+=ball(n1(X+7+q*(w-14)),n1(y+8+rnd(i*3+k)*44),4,!d||L?'b1':'b2')}if(!k)g+=`<path d="M${n1(X+w*x-3)} ${y}h6v60h-6z" class="sld"/>`});g+=T(X,22,'抽掉隔板前','sm','start')+T(X,110,'抽掉以後','sm','start');
  return{svg:g,out:[['藍色（或左邊）的莫耳數',f1(x,2)+' mol'],['總熵的變化',d?sg(S,2)+' J/K':'0']],say:d?s.x===50?'一半一半時，混合得最徹底，熵增加最多。':'兩邊的莫耳數差愈多，增加的熵愈少。':'抽掉隔板前後，看不出任何差別，所以熵不變。'}}},
finite:{side:1,cmp:1,still:1,hue:HG,h:260,ctl:[{k:'h',n:'熱的物體原來',u:'K',min:300,max:600,step:50,v:400},{k:'p',n:'進度',u:'%',min:0,max:100,step:5,v:50}],
 draw(s){const a=s.h,b=100,f=sq(a*b),p=s.p/100,h=a+(f-a)*p,c=a*b/h,W=a+b-h-c,X=44,Y=222,y=t=>Y-t/600*190;const av=(a+b)/2,x=q=>X+16+q*270,H=q=>a+(f-a)*q;
  const g=ax(X,Y,304,192,'進度','溫度 (K)')+line(path(H,0,1,x,y),A)+line(path(q=>a*b/H(q),0,1,x,y),B)+seg2(X,n1(y(av)),x(1),n1(y(av)))+T(x(1)+2,n1(y(av)-7),'直接接觸 '+f1(av,0)+' K','sm','end')+seg2(X,n1(y(f)),x(1),n1(y(f)))+ball(n1(x(p)),n1(y(h)),6,'dk')+ball(n1(x(p)),n1(y(c)),6,'dk');
  return{svg:g,out:[['熱的物體',f1(h,0)+' K'],['冷的物體（原來 100 K）',f1(c,0)+' K'],['已經作的功',f1(W*.5)+' kJ'],['最後的溫度',f1(f,0)+' K','\\sqrt{T_1T_2}']],say:s.p<1?'還沒開始。':s.p>99?'溫度相同，不能再作功。末溫比直接接觸低，差的能量就是功。':'熱的物體放出的，比冷的物體吸收的多，差的部分變成功。（熱容量 500 J/K）'}}},
three:{side:1,cmp:1,still:1,hue:HG,h:270,ctl:[{k:'t',n:'把第三個物體推到',u:'K',min:160,max:400,step:5,v:300}],
 draw(s){const p=1.44e7,t=s.t,S=760-t,D=S*S/4-p/t,ok=D>=-1e-6,y=t=>232-t/400*190,r=ok?sq(Math.max(0,D)):0,h=S/2+r,c=S/2-r;let g=seg2(20,232,340,232,'gl')+seg2(20,n1(y(300)),340,n1(y(300)))+T(22,n1(y(300)-7),'300 K','sm','start');
  const b=(x,q,cl,nm)=>`<rect x="${x}" y="${n1(y(q))}" width="56" height="${n1(232-y(q))}" style="fill:${cl}"/>`+T(x+28,252,nm,'sm')+T(x+28,n1(y(q)-6),f1(q,0)+' K','bd');
  if(ok)g+=b(70,h,'#e08a00','第一個')+b(162,c,COLD,'第二個')+b(254,t,HOT,'第三個');else g+=b(254,t,HOT,'第三個')+T(130,150,'辦不到','bd');
  return{svg:g,out:[['溫度的和','760 K'],['另外兩個',ok?f1(h,0)+' K、'+f1(c,0)+' K':'沒有答案'],['最高可以到','360 K']],say:!ok?'超過 360 K，總熵就會減少，違反第二定律。':t===360?'另外兩個都是 200 K，沒有溫差可以利用了。':t===160||t===300?'這是原來的三個溫度，只是順序不同。':'另外兩個還有溫差，可以繼續作功。'}}},
power:{side:1,cmp:1,still:1,hue:HG,h:260,ctl:[{k:'h',n:'高溫熱源',u:'K',min:400,max:1200,step:50,v:900},{k:'e',n:'熱機的效率',u:'%',min:0,max:75,step:1,v:30}],
 draw(s){const c=300,h=s.h,m=1-c/h,b=1-sq(c/h),f=e=>.5*(e)*(h-c/(1-e)),X=40,Y=218,x=e=>X+e/.78*300,top=f(b),y=p=>Y-Math.max(0,p)/top*160,e=s.e/100,ok=e<=m+1e-9;
  const g=ax(X,Y,306,190,'效率','每秒的功')+line(path(f,0,m,x,y),'stroke:var(--f);stroke-width:3')+seg2(n1(x(b)),n1(y(top)),n1(x(b)),Y)+T(n1(x(b)),n1(y(top)-9),'最大功率 '+f1(100*b,0)+'%','sm')+ball(n1(x(m)),Y,5,'dk')+T(n1(x(m)),Y+20,'卡諾 '+f1(100*m,0)+'%','sm')+(ok?ball(n1(x(e)),n1(y(f(e))),7,'b2'):'');
  return{svg:g.replace(T(X+306,Y+20,'效率','sm','end'),T(X+306,Y+38,'效率','sm','end')),out:[['每秒的功（和最大的比）',ok?f1(100*f(e)/top,0)+'%':'辦不到'],['功率最大時的效率',f1(100*b,0)+'%','1-\\sqrt{\\frac{T_c}{T_h}}']],say:!ok?'超過卡諾的上限，辦不到。':Math.abs(e-b)<.02?'功率最大。':e<b?'溫差大、傳熱快，可是效率低。':'效率高，可是溫差小、傳熱慢，功率反而變小。'}}},
fridge:{side:1,cmp:1,still:1,hue:HG,h:230,seg:{k:'m',v:'o',o:[['o','冰箱開門'],['a','冷氣'],['f','電風扇']]},ctl:[{k:'W',n:'用電',u:'W',min:50,max:800,step:50,v:150}],
 draw(s){const m=s.m,k=3,W=s.W,q=k*W;let g=`<path d="M20 34H262V206H20z" class="gl" style="stroke-width:6"/>`+T(30,56,'房間','bd','start')+T(306,56,'屋外','bd');
  if(m==='f')g+=ball(141,120,26,'sld')+T(141,125,'風扇','sm')+fat(141,30,141,90,10,'--f')+fat(141,150,141,190,10,'--a');
  else{const X=m==='o'?112:232;g+=`<path d="M${X} 88h58v84h-58z" class="sld" style="stroke:var(--ink);stroke-width:2"/>`+T(X+29,134,m==='o'?'冰箱':'冷氣','sm')+fat(X+29,m==='o'?30:16,X+29,84,10,'--f')+fat(X-64,130,X-4,130,18,'--a')+fat(X+62,130,m==='o'?X+134:350,130,26,'--a')+T(X-36,114,f1(q,0)+' W','sm')+T(m==='o'?X+98:322,108,f1(q+W,0)+' W','sm')}
  const n=m==='a'?-q:W;return{svg:g,out:[['電能（紫色）',W+' W'],['房間淨得到的熱量',sg(n)+' W']],say:m==='o'?'搬走的熱量又放回同一個房間，還多了電能，房間變熱。':m==='a'?'熱量送到屋外，房間才會變涼。（假設搬運的熱量是電能的 3 倍）':'電能最後全部變成熱，房間會變熱一點。'}}}
});
}
