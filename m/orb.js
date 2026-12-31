/* Мой 2027 · планеты, которые лепят руками: рельеф и материалы на сетке 27×27, развёрнутой с шара (октаэдр), шейдеры, наклейки-предметы. Скорлупа в m/husk.js.
   Данные планеты живут в goal.pl: c цвет камня, t дерево цели, r кольцо, s рельеф и материалы (base64, 1.5 КБ), o предметы [вид, x, y, z, размер, поворот], v = 1 планету уже раскрыли, a небо планеты (m/air.js).
   Нет s — вид считается из id цели, поэтому старые планеты тоже разные. Рисует m/world.js, мастерская в m/bench.js. */
(function(A){
const {sin,cos,PI,abs,max,min,sqrt,pow,floor,round,hypot,acos}=Math,TAU=PI*2;
const N=27,NN=N*N,B=65,BB=B*B,H0=-.27,H1=.62;/* высота = H0 + байт/255·H1, доля радиуса */
let K=null;
const sg=x=>x<0?-1:1;
/* клетка карты [-1,1]² ↔ направление; верх планеты в центре карты */
const od=(u,v)=>{let y=1-abs(u)-abs(v),x=u,z=v;if(y<0){x=(1-abs(v))*sg(u);z=(1-abs(u))*sg(v)}const l=1/hypot(x,y,z);return[x*l,y*l,z*l]};
const ou=d=>{const s=1/(abs(d[0])+abs(d[1])+abs(d[2]));let u=d[0]*s,v=d[2]*s;return d[1]<0?[(1-abs(v))*sg(u),(1-abs(u))*sg(v)]:[u,v]};
const DN=[],DB=[];let NS1,NS2,NS3,WT;
/* материалы: цвет тёмный, цвет светлый, что растёт (1 цветы, .84 трава, .5 голо, 0 вода) */
const MAT=[['grass',[.17,.36,.12],[.36,.56,.18],.84],['flow',[.20,.38,.15],[.42,.56,.24],1],['gold',[.55,.38,.12],[.80,.62,.24],.84],['sand',[.68,.49,.31],[.86,.71,.47],.5],['snow',[.52,.61,.79],[.76,.82,.92],.5],['sea',[.10,.42,.55],[.22,.66,.70],0],['rock',null,null,.5],['lava',[.92,.20,.04],[1,.55,.12],.5]],MI=Object.fromEntries(MAT.map((m,i)=>[m[0],i]));
function init(){if(K)return;K=A.MOD.intro.kit;const ns=K.ns;for(let j=0;j<N;j++)for(let i=0;i<N;i++)DN.push(od(i/(N-1)*2-1,j/(N-1)*2-1));for(let j=0;j<B;j++)for(let i=0;i<B;i++)DB.push(od(i/(B-1)*2-1,j/(B-1)*2-1));
  const f=(k,o)=>Float32Array.from(DB,d=>ns(d[0]*k+o,d[1]*k+o,d[2]*k+o));NS1=f(3,9);NS2=f(9,4);NS3=f(22,2);
  /* веса гладкого кубического сплайна: сетка 27 → карта 65 */
  WT=[];for(let i=0;i<B;i++){const x=i*(N-1)/(B-1),k=min(N-2,floor(x)),t=x-k,q=1-t;WT.push([k-1,[q*q*q/6,(3*t*t*t-6*t*t+4)/6,(-3*t*t*t+3*t*t+3*t+1)/6,t*t*t/6]])}}
/* за краем карты лежит та же грань, отражённая: иначе был бы шов */
const wr=(i,j,n)=>{const e=n-1;if(i<0){i=-i;j=e-j}else if(i>e){i=2*e-i;j=e-j}if(j<0){j=-j;i=e-i}else if(j>e){j=2*e-j;i=e-i}return j*n+i};
const P2=N+4,pad=new Float32Array(P2*P2),row=new Float32Array(P2*B);
function up(src,out){for(let j=0;j<P2;j++)for(let i=0;i<P2;i++)pad[j*P2+i]=src[wr(i-2,j-2,N)];
  for(let j=0;j<P2;j++)for(let i=0;i<B;i++){const[k,w]=WT[i],o=j*P2+k+2;row[j*B+i]=pad[o]*w[0]+pad[o+1]*w[1]+pad[o+2]*w[2]+pad[o+3]*w[3]}
  for(let j=0;j<B;j++){const[k,w]=WT[j],o=(k+2)*B;for(let i=0;i<B;i++)out[j*B+i]=row[o+i]*w[0]+row[o+B+i]*w[1]+row[o+2*B+i]*w[2]+row[o+3*B+i]*w[3]}return out}
const hsh=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const rnd=s=>{s=s%2147483646+1;return()=>{s=s*16807%2147483647;return s/2147483647}};
const flat=()=>({h:new Float32Array(NN).fill(0),m:new Uint8Array(NN).fill(MI.rock),o:[]});
/* готовые характеры планет; seed решает, какой достанется и где горы */
const KINDS=['meadow','peaks','isles','dunes','autumn','winter','volcano'];
function gen(seed,kind){init();const r=rnd(typeof seed==='number'?seed:hsh(seed)),q=()=>r()*60,a=q(),b=q(),c=q(),ns=K.ns,ss=K.ss,k=kind||KINDS[r()*KINDS.length|0],D=flat(),f=(d,s,o)=>ns(d[0]*s+o,d[1]*s+o*.7,d[2]*s+o*1.3),M=MI;D.kind=k;
  const pk=[];for(let i=0;i<4;i++){const t=.6+r()*.9,p=r()*TAU;pk.push([K.nm([sin(t)*sin(p),cos(t),sin(t)*cos(p)]),.35+r()*.2,.16+r()*.14])}
  const vc=K.nm([.55*(r()<.5?-1:1),.62,.55]);
  for(let i=0;i<NN;i++){const d=DN[i],n=f(d,1.5,a),e=f(d,3.4,b),w=f(d,1.9,c),lo=ss(-.15,-.55,d[1]+(e-.5)*.5);let h=(n-.5)*.16+(e-.5)*.07,m=M.grass;
    const mt=(s)=>{for(const[p,wd,ht]of pk){const x=acos(min(1,K.dt(p,d)))/wd;if(x<1){const z=pow(1-x,1.5);h+=z*ht*s*(1.05+(e-.5)*.9)}}};
    if(k==='meadow'){mt(.45);m=w>.55?M.flow:M.grass;if(n<.36)m=M.sea}
    else if(k==='peaks'){mt(1.15);m=h>.17?M.snow:h>.11?M.rock:M.grass;if(n<.33)m=M.sea}
    else if(k==='isles'){h+=.02;m=n<.50?M.sea:n<.56?M.sand:w>.6?M.flow:M.grass;if(m===M.grass||m===M.flow)h+=.05}
    else if(k==='dunes'){h=.05*sin((d[0]*6+d[2]*4)+n*7)+(e-.5)*.08;m=M.sand;if(n<.34)m=M.sea;else if(n<.42)m=M.grass}
    else if(k==='autumn'){mt(.7);m=w>.42?M.gold:M.grass;if(n<.34)m=M.sea}
    else if(k==='winter'){mt(.8);m=w>.62?M.grass:M.snow;if(n<.36)m=M.sea}
    else{const x=acos(min(1,K.dt(vc,d)));h=(n-.5)*.08+ss(.85,.16,x)*.34-ss(.20,.04,x)*.20;m=x<.17?M.lava:x<.52+(e-.5)*.3?M.rock:w>.5?M.gold:M.grass;if(n<.32&&x>.8)m=M.sea}
    if(m===M.sea)h=-.055;if(lo>.45)m=M.rock,h+=(f(d,4.2,a+9)-.5)*.10;
    /* макушка ровнее: там приземляются */
    const t=ss(.30,.12,acos(min(1,d[1])));if(m===M.sea&&t>.2){m=M.sand;h=0}h*=1-.6*t;D.h[i]=max(H0,min(H0+H1,h));D.m[i]=m}
  /* предметы под стать */
  const T={meadow:['oak','sakura','bush','mush'],peaks:['pine','pine','stone','crystal'],isles:['sakura','bush','house','pine'],dunes:['cactus','cactus','stone','lamp'],autumn:['maple','maple','oak','mush'],winter:['pine','pine','house','crystal'],volcano:['stone','maple','crystal','stone']}[k];
  for(let i=0;i<60&&D.o.length<9;i++){const t=.30+pow(r(),.8)*1.35,p=r()*TAU,d=[sin(t)*sin(p),cos(t),sin(t)*cos(p)],m=at(D,d);if(m===M.sea||m===M.lava||D.o.some(o=>K.dt(o[1],d)>.93))continue;D.o.push([T[r()*T.length|0],d,.8+r()*.5,r()*TAU])}
  return D}
/* пара сказочных вещей вместо обычных: на примерах и по кнопке «Удиви меня» */
const spice=(D,r)=>{const L=['vol','rosa','sheep','well','baob','bal','light'];for(const i of[0,2,5])if(D.o[i]){const o=D.o[i]=[...D.o[i]];o[0]=L.splice(r()*L.length|0,1)[0];o[2]=1}return D};
/* материал под точкой */
const at=(D,d)=>{const[u,v]=ou(d);return D.m[round((v+1)/2*(N-1))*N+round((u+1)/2*(N-1))]};
const enc=D=>{const b=new Uint8Array(NN+(NN+1>>1));for(let i=0;i<NN;i++){b[i]=max(0,min(255,round((D.h[i]-H0)/H1*255)));b[NN+(i>>1)]|=D.m[i]<<(i&1?4:0)}let s='';for(const c of b)s+=String.fromCharCode(c);return btoa(s)};
const encO=D=>D.o.map(([k,d,s,r])=>[k,round(d[0]*200),round(d[1]*200),round(d[2]*200),round(s*100),round(r*50)]);
function dec(pl,id){init();const base=()=>{const D=gen(id||'x');if(pl&&Array.isArray(pl.o))D.o=decO(pl.o);else if(A.S.meta.sample)spice(D,rnd(hsh((id||'x')+'s')));return D};if(!pl||typeof pl.s!=='string')return base();
  try{const b=Uint8Array.from(atob(pl.s),c=>c.charCodeAt(0));if(b.length<NN+(NN+1>>1))return base();const D=flat();for(let i=0;i<NN;i++){D.h[i]=H0+b[i]/255*H1;D.m[i]=min(MAT.length-1,b[NN+(i>>1)]>>(i&1?4:0)&15)}D.o=decO(pl.o);return D}catch(e){return base()}}
const decO=o=>(Array.isArray(o)?o:[]).filter(x=>Array.isArray(x)&&PUT[x[0]]&&x.length>5).slice(0,60).map(x=>[x[0],K.nm([+x[1]||0,+x[2]||.001,+x[3]||0]),max(.3,min(2.5,(+x[4]||100)/100)),(+x[5]||0)/50]);
/* ---- выпечка: гладкий рельеф с нормалями и карта цвета ---- */
const wt=MAT.map(()=>new Float32Array(BB)),one=new Float32Array(NN),HS=new Float32Array(BB),PX=new Float32Array(BB*3);
function bake(D){init();const h=D.H||(D.H=new Float32Array(BB)),nh=D.nh||(D.nh=new Uint8Array(BB*4)),cl=D.cl||(D.cl=new Uint8Array(BB*4)),ns=D.N||(D.N=new Float32Array(BB*3)),use=[];up(D.h,h);
  for(let m=0;m<MAT.length;m++){let any=0;for(let i=0;i<NN;i++){const q=D.m[i]===m?1:0;one[i]=q;any|=q}if(any){use.push(m);up(one,wt[m])}}
  const id=D.id||(D.id=new Uint8Array(BB)),hot=use.includes(MI.lava),sea=use.includes(MI.sea)?wt[MI.sea]:null,mg=D.mg||(D.mg=new Float32Array(BB));
  /* кратеры снизу: у каждой планеты свои, на вылепленный верх не заходят */const cr=[];{const r=rnd(1+floor((D.h[0]+D.h[7]+D.h[NN-3]+1)*9e4)+D.m[NN>>1]*77);for(let i=0;i<13;i++){const y=-.16-.80*pow(r(),.8),a=i*2.4+r(),q=sqrt(max(0,1-y*y));cr.push([sin(a)*q,y,cos(a)*q,.13+.20*r()*r()+.05*r()])}}
  for(let i=0;i<BB;i++){let b=-9,k=0;/* берег: гладкая линия, расстояние до неё в mg (больше нуля — вода) */const sm=sea?sea[i]-.40+(NS1[i]-.5)*.16+(NS2[i]-.5)*.07:-1;mg[i]=sm;for(const m of use){if(m===MI.sea)continue;const w=wt[m][i]+(NS2[i]-.5)*(m&1?.30:-.30)+(NS3[i]-.5)*(m&2?.16:-.16);if(w>b){b=w;k=m}}if(sm>0)k=MI.sea;id[i]=k;
    /* мелкая неровность на камне и песке, вода плоская */
    if(k===MI.sea)h[i]=min(h[i],-.045);else if(sm>-.30&&h[i]>-.045)h[i]=-.045+(h[i]+.045)*(1-pow(1+sm/.30,2)*.92)+(k===MI.rock?(NS2[i]-.5)*.01:0);else if(k===MI.rock||k===MI.lava)h[i]+=(NS2[i]-.5)*.034+(NS3[i]-.5)*.014;else h[i]+=(NS2[i]-.5)*.010;
    const d=DB[i];if(d[1]<.05&&k===MI.rock)for(const c of cr){const x=acos(min(1,d[0]*c[0]+d[1]*c[1]+d[2]*c[2]))/c[3];if(x<1.35)h[i]+=c[3]*(x<.82?-.30*(1-pow(x/.82,3)*.9):.10*(1-abs(x-1.02)/.33))}
    const q=1+h[i];PX[i*3]=d[0]*q;PX[i*3+1]=d[1]*q;PX[i*3+2]=d[2]*q}
  for(let j=0;j<B;j++)for(let i=0;i<B;i++){const o=j*B+i,a=wr(i-1,j,B)*3,b=wr(i+1,j,B)*3,c=wr(i,j-1,B)*3,e=wr(i,j+1,B)*3,d=DB[o],x=PX[b]-PX[a],y=PX[b+1]-PX[a+1],z=PX[b+2]-PX[a+2],X=PX[e]-PX[c],Y=PX[e+1]-PX[c+1],Z=PX[e+2]-PX[c+2];
    let n0=y*Z-z*Y,n1=z*X-x*Z,n2=x*Y-y*X,l=hypot(n0,n1,n2);if(l<1e-6){n0=d[0];n1=d[1];n2=d[2];l=1}l=n0*d[0]+n1*d[1]+n2*d[2]<0?-1/l:1/l;n0*=l;n1*=l;n2*=l;
    const sl=n0*d[0]+n1*d[1]+n2*d[2];ns[o*3]=n0;ns[o*3+1]=n1;ns[o*3+2]=n2;nh[o*4]=n0*127+128;nh[o*4+1]=n1*127+128;nh[o*4+2]=n2*127+128;nh[o*4+3]=max(0,min(255,(h[o]-H0)/(H1+.06)*255+.5));
    let k=id[o],M=MAT[k],hi=h[o]+(NS2[o]-.5)*.05,t=NS1[o]*.55+NS2[o]*.45,r,g,b_,al=M[3];
    /* крутой склон обнажает камень, высокая гора сама надевает снег */
    const st=sl+(NS3[o]-.5)*.10;if(k!==MI.sea&&k!==MI.lava&&k!==MI.rock&&st<(k===MI.snow?.70:.80)){k=MI.rock;al=.5}if((k===MI.rock||k===MI.grass)&&hi>.235&&st>.72&&!hot){k=MI.snow;al=.5}
    if(k===MI.rock){const v=.42+.42*t+(NS3[o]-.5)*.22+max(-.18,min(.18,h[o]*1.1)),C=D.C||[.8,.8,.8];r=C[0]*v;g=C[1]*v;b_=C[2]*v}else{const c=MAT[k][1],e=MAT[k][2],q=min(1,max(0,t*1.25-.12+h[o]*.6));r=c[0]+(e[0]-c[0])*q;g=c[1]+(e[1]-c[1])*q;b_=c[2]+(e[2]-c[2])*q;}
    if(k===MI.rock&&DB[o][1]<.2){/* слои камня снизу: тёплые и холодные полосы */const y=DB[o][1]+(NS1[o]-.5)*.26,b=.5+.5*sin(y*19),q=min(1,(.2-DB[o][1])*2.2)*.85;r*=1+(b*.34-.10)*q;g*=1+(b*.10-.10)*q;b_*=1+(.22-b*.34)*q}
    if(sea){const s=mg[o];/* у воды песок, в карте цвета под водой тоже песок: саму воду красит шейдер по гладкой границе */if(k===MI.sea||s>-.17&&k!==MI.lava){const q=k===MI.sea?1:pow(max(0,min(1,(s+.17)/.10)),.7),v=.90+.16*t,sn=k===MI.snow?.5:1;r+=(.86*v-r)*q*sn;g+=(.74*v-g)*q*sn;b_+=(.52*v-b_)*q*sn}
      if(k===MI.sea)al=max(0,.26-s*1.1);else if(k!==MI.lava)al=min(al,.26-s*1.55)}
    cl[o*4]=max(0,min(255,r*255));cl[o*4+1]=max(0,min(255,g*255));cl[o*4+2]=max(0,min(255,b_*255));cl[o*4+3]=al*255}
  D.dirty=0;return D}
/* высота и нормаль под направлением: ходим по той же поверхности, что видим */
function hat(D,d){const[u,v]=ou(d),x=min(B-1.001,(u+1)/2*(B-1)),y=min(B-1.001,(v+1)/2*(B-1)),i=x|0,j=y|0,f=x-i,g=y-j,o=j*B+i,h=D.H;return(h[o]*(1-f)+h[o+1]*f)*(1-g)+(h[o+B]*(1-f)+h[o+B+1]*f)*g}
function nat(D,d){const[u,v]=ou(d),o=round((v+1)/2*(B-1))*B+round((u+1)/2*(B-1));return[D.N[o*3],D.N[o*3+1],D.N[o*3+2]]}
/* ---- кисти ---- */
const T_={up:(h,w)=>h+w*.42,down:(h,w)=>h-w*.42};
function brush(D,tool,c,rad,dt,mat){let ch=0;const cr=cos(min(PI,rad*1.35));let av=0,aw=0;if(tool==='soft'){for(let i=0;i<NN;i++){const q=K.dt(DN[i],c);if(q<cr)continue;const w=K.ss(rad*1.3,0,acos(min(1,q)));av+=D.h[i]*w;aw+=w}av/=aw||1}
  for(let i=0;i<NN;i++){const q=K.dt(DN[i],c);if(q<cr)continue;const x=acos(min(1,q)),w=K.ss(rad*1.3,0,x);if(w<=0)continue;ch=1;
    if(tool==='paint'){if(x<rad*(.86+.3*(K.ns(DN[i][0]*7,DN[i][1]*7,DN[i][2]*7)-.5))||x<.07){D.m[i]=mat;if(mat===MI.sea)D.h[i]+=(-.06-D.h[i])*.5}}
    else if(tool==='soft')D.h[i]+=(av-D.h[i])*w*min(1,dt*3.5);else{D.h[i]=max(H0,min(H0+H1,T_[tool](D.h[i],w*dt)));if(tool==='up'&&D.m[i]===MI.sea&&D.h[i]>-.03)D.m[i]=MI.sand}}
  if(ch)D.dirty=1;return ch}
const wipe=D=>{D.h.fill(0);D.m.fill(MI.grass);D.o=[];D.dirty=1};

/* ================= сетки ================= */
function ball(n){const v=new Float32Array(n*n*2),ix=[];for(let j=0;j<n;j++)for(let i=0;i<n;i++){v[(j*n+i)*2]=i/(n-1)*2-1;v[(j*n+i)*2+1]=j/(n-1)*2-1;if(i<n-1&&j<n-1){const a=j*n+i,x=(i+.5)/(n-1)*2-1,y=(j+.5)/(n-1)*2-1;if(x*y>0)ix.push(a,a+1,a+n,a+1,a+n+1,a+n);else ix.push(a,a+1,a+n+1,a,a+n+1,a+n)}}return{v,i:new Uint16Array(ix)}}
/* предметы: корень в нуле, рост по y, метры как в поле */
const PUT={};
function puts(){const{mesh,vert,surf,globe,ns,mc,ad,nm,rn}=K,M={};
  const cone=(m,y,r,h,col,w,n,dr)=>surf(m,(u,v)=>{const a=u*TAU,q=r*(1-v)*(1+(dr||0)*(ns(u*13,y,3)-.5));return[sin(a)*q,y+h*v-(dr?.06*sin(a*5+y)*(1-v):0),cos(a)*q]},n||10,4,col,[0,y,0],w?()=>w:0),
   cyl=(m,y0,y1,r0,r1,col,n,x,z)=>surf(m,(u,v)=>{const a=u*TAU,q=r0+(r1-r0)*v;return[(x||0)+sin(a)*q,y0+(y1-y0)*v,(z||0)+cos(a)*q]},n||8,2,col,(u,v)=>[x||0,y0+(y1-y0)*v,z||0]),
   blob=(m,p,r,col,nu,f,w)=>{const b=m.n,s=rn()*50;globe(m,[0,0,0],1,d=>(ns(d[0]*2+s,d[1]*2,d[2]*2)-.5)*(f||0),col,nu||12,(nu||12)*.75|0,1);for(let i=b;i<m.n;i++){const o=i*10;m.v[o]=p[0]+m.v[o]*r[0];m.v[o+1]=p[1]+m.v[o+1]*r[1];m.v[o+2]=p[2]+m.v[o+2]*r[2];if(w)m.v[o+9]=w}},
   box=(m,c,s,col)=>{for(let a=0;a<3;a++)for(const e of[-1,1]){const n=[0,0,0];n[a]=e;const b=m.n;for(const[i,j]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const p=[0,0,0];p[a]=c[a]+e*s[a];p[(a+1)%3]=c[(a+1)%3]+i*s[(a+1)%3];p[(a+2)%3]=c[(a+2)%3]+j*s[(a+2)%3];vert(m,p,n,col,0)}m.i.push(b,b+1,b+2,b,b+2,b+3)}};
  let m;const nt=(a,b,k)=>(u,v,p)=>{const q=p||u;return mc(a,b,ns(q[0]*k+3,q[1]*k,q[2]*k))};/* surf даёт точку третьей, globe первой */
  m=mesh();cyl(m,0,3.5,.13,.03,nt([.24,.15,.10],[.42,.28,.18],9));for(let i=0;i<5;i++)cone(m,.62+i*.60,(.80-i*.145),.95,(u,v)=>mc([.05,.13,.09],[.12,.26,.15],v),.02,10,.4);
  /* хвоя: висячие лапы вокруг ствола, к концу светлее */
  for(let i=0;i<150;i++){const k=i/150,y=.62+k*3.05,L=(1.12*(1-k)+.10)*(.85+.3*rn()),a=i*2.39996,f=[sin(a),0,cos(a)],s=[cos(a),0,-sin(a)],w=.15*(1-k*.45),b=m.n,g=.75+.5*rn(),n=[f[0]*.6,.8,f[2]*.6];for(const[d,h,q,c]of[[.10,.14,.5,[.08,.22,.13]],[.62,.02,1,[.16,.38,.20]],[1,-.26*(1-k*.5),0,[.34,.60,.30]]])for(const e of[-1,1])K.vert(m,[f[0]*L*d+s[0]*w*q*e,y+h*L-.05*abs(e)*q,f[2]*L*d+s[2]*w*q*e],n,c.map(v=>v*g),.02+.03*d);m.i.push(b,b+1,b+3,b,b+3,b+2,b+2,b+3,b+5,b+2,b+5,b+4)}M.pine=m;
  m=mesh();for(let i=0;i<5;i++){const a=i*2.4,d=i?.45:0,h=i?.45+rn()*.35:.95,x=sin(a)*d,z=cos(a)*d;cyl(m,0,h,.09,.06,nt([.85,.78,.66],[1,.96,.86],8),8,x,z);blob(m,[x,h,z],[.18+h*.22,.13+h*.17,.18+h*.22],d=>d[1]<-.1?[.96,.88,.74]:ns(d[0]*5+i*4,d[1]*5,d[2]*5)>.66?[1,.95,.88]:mc([.72,.12,.12],[.92,.26,.20],d[1]),14)}M.mush=m;
  m=mesh();for(let i=0;i<7;i++){const a=i*2.4,t=i?.35+rn()*.3:0,h=i?.6+rn()*.8:1.7,r=.13+h*.09,c=i%2?[.62,.80,1.10]:[.80,.62,1.15],ax=nm([sin(a)*t,1,cos(a)*t]),s=nm(K.cx(ax,[.3,.1,1])),q=K.cx(ax,s),b=m.n,P=(k,e,z)=>ad(ad([ax[0]*z+sin(a)*(i?.25:0),ax[1]*z-.1,ax[2]*z+cos(a)*(i?.25:0)],s,cos(k*TAU/6)*e),q,sin(k*TAU/6)*e);
    for(let k=0;k<6;k++){const n=ad(ad([0,0,0],s,cos((k+.5)*TAU/6)),q,sin((k+.5)*TAU/6)),l=.75+.35*(k%3)/2,e=m.n;for(const p of[P(k,r,0),P(k+1,r,0),P(k+1,r*1.1,h*.75),P(k,r*1.1,h*.75)])vert(m,p,n,c.map(v=>v*l),0);const o=ad(ad([0,0,0],ax,h),[sin(a)*(i?.25:0),-.1,cos(a)*(i?.25:0)]),u=nm(ad(n,ax,.8));vert(m,P(k,r*1.1,h*.75),u,c.map(v=>v*(l+.15)),0);vert(m,P(k+1,r*1.1,h*.75),u,c.map(v=>v*(l+.15)),0);vert(m,o,u,[1.15,1.15,1.25],0);m.i.push(e,e+1,e+2,e,e+2,e+3,e+4,e+5,e+6)}}M.crystal=m;
  m=mesh();{const wl=nt([.90,.80,.64],[1,.95,.82],7);surf(m,(u,v)=>{const a=u*TAU,q=.62-.05*v;return[sin(a)*q,v*.85-.1,cos(a)*q]},20,3,wl,(u,v)=>[0,v*.85-.1,0]);cone(m,.70,.86,.95,(u,v)=>mc([.50,.12,.16],[.80,.28,.26],.3+(v*9%1)*.35+ns(u*30,floor(v*9),2)*.4),0,20);cyl(m,1.2,1.75,.09,.09,[.6,.45,.42],8,.36,-.05);
    surf(m,(u,v)=>{const x=(u-.5)*.36,y=v*.52-.05+(v>.99?.0:0);return[x,y,sqrt(max(0,.62*.62-x*x))+.02]},8,4,[.42,.24,.13],[0,.2,0]);for(const a of[1.25,-1.25,2.9])blob(m,[sin(a)*.6,.42,cos(a)*.6],[.13,.15,.13],()=>[1.45,1.10,.45],10)}M.house=m;
  m=mesh();const ir=[.24,.27,.40];cyl(m,-.05,1.35,.085,.06,ir,10);cyl(m,-.05,.16,.24,.13,ir,12);cyl(m,1.30,1.38,.20,.24,ir,12);blob(m,[0,1.62,0],[.22,.27,.22],()=>[1.6,1.25,.55],12);cone(m,1.80,.30,.32,ir,0,12);M.lamp=m;
  m=mesh();const grn=nt([.20,.42,.22],[.38,.62,.32],6);cyl(m,0,1.25,.20,.18,grn,12);blob(m,[0,1.25,0],[.18,.17,.18],grn,12);for(const s of[-1,1]){const y=s>0?.55:.75;blob(m,[s*.30,y,0],[.22,.09,.10],grn,10);cyl(m,y,y+.45,.10,.09,grn,10,s*.45,0);blob(m,[s*.45,y+.45,0],[.09,.09,.09],grn,8)}for(let i=0;i<4;i++)blob(m,[.09*sin(i*1.6),1.42,.09*cos(i*1.6)],[.06,.05,.06],()=>[1,.50,.66],8);M.cactus=m;
  m=mesh();for(let i=0;i<4;i++){const a=i*1.9,d=i?.42:0,r=i?.18+rn()*.18:.5;blob(m,[sin(a)*d,r*.45,cos(a)*d],[r,r*.8,r],d=>d[1]>.72?[.30,.46,.18]:mc([.42,.39,.48],[.74,.70,.76],ns(d[0]*5+i,d[1]*5,d[2]*5)),14,.5)}M.stone=m;
  m=mesh();const FC=[[1,.55,.70],[1,.95,.90],[1,.78,.32],[.72,.55,.95]];blob(m,[0,.18,0],[.50,.32,.50],d=>mc([.13,.30,.10],[.30,.52,.18],ns(d[0]*9,d[1]*9,d[2]*9)),14,.5,.03);for(let i=0;i<26;i++){const t=.1+rn()*1.35,p=rn()*TAU,d=[sin(t)*sin(p),cos(t),sin(t)*cos(p)],o=[d[0]*.52,.18+d[1]*.36,d[2]*.52],s=nm(K.cx(d,[.3,.9,.2])),q=K.cx(d,s),c=FC[i%4];for(let k=0;k<5;k++){const a=k*TAU/5,f=ad(ad([0,0,0],s,cos(a)),q,sin(a)),g=ad(ad([0,0,0],s,-sin(a)),q,cos(a)),b=m.n;vert(m,o,d,[1,.8,.35],.03);vert(m,ad(ad(o,f,.08),g,.045),d,c,.03);vert(m,ad(ad(o,f,.08),g,-.045),d,c,.03);m.i.push(b,b+1,b+2)}}M.bush=m;
  return M}
/* сад привычек: пять видов, у каждого бутон (c) и раскрытый цветок (o), корень головки в нуле; hst стебель метр высотой, hbd грядка, hsp росток */
const FLW=[{n:6,L:.30,w:.23,A:[1.05,1.55],c:[[.86,.20,.42],[1,.62,.74]],r:.03,k:[.9,.7,.2]},{n:15,L:.30,w:.085,A:[.12,.30],c:[[.90,.88,.92],[1,1,.97]],r:.10,k:[1,.76,.18]},{n:20,L:.28,w:.09,A:[.22,.45],c:[[.93,.55,.06],[1,.84,.26]],r:.16,k:[.34,.19,.10],two:1},{n:7,L:.27,w:.24,A:[.35,1.0],c:[[.80,.16,.30],[1,.58,.66]],r:.04,k:[1,.8,.4],lay:3},{n:11,L:.27,w:.12,A:[.35,.60],c:[[.24,.30,.86],[.56,.62,1]],r:.06,k:[.42,.22,.62]}];
function blooms5(){const{mesh,surf,vert,globe,ns,mc,rn}=K,M={};FLW.forEach((f,q)=>{for(const op of[1,0]){const m=mesh(),lay=f.lay||(f.two?2:1);for(let l=0;l<lay;l++)for(let i=0;i<f.n;i++){const a=(i+(l%2)*.5)/f.n*TAU,up=op?l/lay*.75:1,A0=op?f.A[0]+(1.45-f.A[0])*up:1.25,A1=op?f.A[1]+(1.7-f.A[1])*up:1.95,L=f.L*(1-l*.12)*(op?1:.72),W=f.w*(op?1:.62),s=[cos(a),0,-sin(a)],d=[sin(a),0,cos(a)],ph=rn()*.2-.1;
      surf(m,(u,v)=>{const e=(u-.5)*2;let r=f.r*(op?1:.3)*.8,y=0;const n=6;for(let k=0;k<n;k++){const t=(k+.5)/n*v,g=A0+(A1-A0)*t+ph;r+=cos(g)*L*v/n;y+=sin(g)*L*v/n}const w=W*pow(sin(PI*min(1,.10+v*.88)),.7)*e*.5,cu=e*e*W*.22;return[d[0]*r+s[0]*w,y+cu,d[2]*r+s[2]*w]},4,6,(u,v)=>mc(f.c[0],f.c[1],min(1,v*.9+abs(u-.5)*.3)),{up:[-d[0]*.4,1,-d[2]*.4]},()=>.03)}
      if(op){const b=m.n;globe(m,[0,.02,0],1,d=>(ns(d[0]*9,d[1]*9,d[2]*9)-.5)*.25,d=>mc(f.k.map(x=>x*.65),f.k,ns(d[0]*14,d[1]*14,d[2]*14)),14,8,1);for(let i=b;i<m.n;i++){const o=i*10;m.v[o]*=f.r;m.v[o+1]=(m.v[o+1]-.02)*f.r*.55+.02;m.v[o+2]*=f.r;m.v[o+9]=.03}}
      surf(m,(u,v)=>{const a=u*TAU,r=(f.r*.6+.035)*sin(min(1,v*1.1)*PI/2);return[sin(a)*r,-.06+.09*v,cos(a)*r]},10,3,[.22,.40,.16],[0,0,0],()=>.03);M['h'+q+(op?'o':'c')]=m}});
  let m=mesh();const tb=v=>[.05*sin(v*3),v,.03*sin(v*4)-.03*sin(4)*v];surf(m,(u,v)=>{const p=tb(v),a=u*TAU,r=.020-.006*v;return[p[0]-.05*sin(3)*v+sin(a)*r,p[1],p[2]+cos(a)*r]},6,10,(u,v)=>mc([.14,.32,.12],[.34,.55,.22],v),(u,v)=>{const p=tb(v);return[p[0]-.05*sin(3)*v,p[1],p[2]]},(u,v)=>.02*v);
  const leaf=(m,y,az,L,w,dr)=>{const f=[sin(az),0,cos(az)],s=[cos(az),0,-sin(az)];surf(m,(u,v)=>{const e=(u-.5)*2,k=w*pow(sin(PI*min(1,v*.97+.015)),.8);return[f[0]*L*v+s[0]*e*k,y+L*(1.1*v-dr*v*v)+abs(e)*k*.35,f[2]*L*v+s[2]*e*k]},4,8,(u,v)=>mc([.14,.34,.12],[.40,.62,.24],abs(u-.5)<.1?1:.2+.5*v),{up:[f[0]*-.3,1,f[2]*-.3]},(u,v)=>.02*v)};leaf(m,.16,.6,.42,.065,.55);leaf(m,.26,3.5,.40,.06,.5);leaf(m,.44,2.1,.26,.045,.5);M.hst=m;
  m=mesh();for(let i=0;i<5;i++)leaf(m,.0,i*TAU/5,.22+.05*(i%2),.05,.5);M.hsp=m;
  m=mesh();surf(m,(u,v)=>{const a=u*TAU,r=v*(.46+.05*sin(u*17)),q=ns(sin(a)*v*6+3,cos(a)*v*6,2);return[sin(a)*r,.11*(1-v*v)+q*.05*(1-v*.6)-.03,cos(a)*r]},28,7,(u,v)=>mc([.17,.10,.07],[.36,.24,.16],ns(sin(u*TAU)*v*9,cos(u*TAU)*v*9,5)),{up:[0,1,0]});for(let i=0;i<11;i++){const a=i/11*TAU,r=.075+.02*(i%3),b=m.n,s=i*3.1;globe(m,[0,0,0],1,d=>(ns(d[0]*2+s,d[1]*2,d[2]*2)-.5)*.4,d=>mc([.50,.47,.58],[.86,.83,.90],ns(d[0]*5+s,d[1]*5,d[2]*5)),9,6,1);for(let k=b;k<m.n;k++){const o=k*10;m.v[o]=sin(a)*.47+m.v[o]*r;m.v[o+1]=.03+m.v[o+1]*r*.7;m.v[o+2]=cos(a)*.47+m.v[o+2]*r}}M.hbd=m;return M}
/* вид: [сетка, рост относительно поля, цвет кроны] */
Object.assign(PUT,{sakura:['tree',.30,0],oak:['tree',.30,1],maple:['tree',.30,2],pine:['pine',.44],bush:['bush',.80],mush:['mush',.80],crystal:['crystal',.72],cactus:['cactus',.80],stone:['stone',.90],house:['house',1.0],lamp:['lamp',1.05],/* сетки в m/air.js и m/yard.js */vol:['vol',.74],rosa:['rosa',1.1],sheep:['sheep',.72],well:['well',.85],baob:['baob',1.0],bal:['bal',1.05],light:['light',1.05],fence:['fence',.62]});

/* ================= шейдеры (CM — общая часть m/world.js) ================= */
const OCT=`uniform sampler2D NH,CL;vec3 od(vec2 a){vec3 d=vec3(a.x,1.-abs(a.x)-abs(a.y),a.y);if(d.y<0.)d.xz=(1.-abs(d.zx))*vec2(d.x<0.?-1.:1.,d.z<0.?-1.:1.);return normalize(d);}
vec2 ou(vec3 d){d/=abs(d.x)+abs(d.y)+abs(d.z);vec2 p=d.xz;if(d.y<0.)p=(1.-abs(d.zx))*vec2(d.x<0.?-1.:1.,d.z<0.?-1.:1.);return(p*.5+.5)*${((B-1)/B).toFixed(6)}+${(.5/B).toFixed(6)};}
float hg(vec4 t){return ${H0.toFixed(3)}+t.a*${(H1+.06).toFixed(3)};}`;
const VS=OCT+`attribute vec2 a;uniform mat4 M;uniform vec4 O;uniform mat3 R;varying vec3 D,P;void main(){vec3 d=od(a);float h=hg(texture2D(NH,ou(d)));D=d;P=O.xyz+R*d*(O.w*(1.+h));gl_Position=M*vec4(P,1.);}`;
const FS=OCT+`varying vec3 D,P;uniform mat3 R;uniform float X,B;uniform vec4 HP;uniform vec4 O;
void main(){vec3 d=normalize(D),q=d+7.;mat3 m3=mat3(.36,.48,-.80,-.80,.60,0.,.48,.64,.60);vec3 q1=m3*q,q2=m3*q1,q3=m3*q2;float a=v3(q*5.),b=v3(q1*11.),e=v3(q2*27.)*.62+v3(q3*61.)*.38;vec3 w=vec3(a,b,v3(q1*11.+5.))-.5,w2=vec3(b,v3(q2*23.),v3(q2*23.+5.))-.5;vec4 c=texture2D(CL,ou(normalize(d+w*.055+w2.yxz*.018))),t=texture2D(NH,ou(d));vec3 n=normalize(t.xyz*2.-1.);
float gr=smoothstep(.60,.76,c.a+(e-.5)*.16),wt=1.-smoothstep(.235,.285,c.a+(b-.5)*.018),hot=smoothstep(.45,.62,c.r-c.b)*smoothstep(.62,.45,c.g)*(1.-gr)*(1.-wt),r=(1.-gr)*(1.-wt);vec3 k=c.rgb*c.rgb;float dpw=smoothstep(.25,.0,c.a);

/* снег гладкий с искрой, песок в волнах от ветра, камень слоями с трещинами */
float hh_=hg(t),mn=min(c.r,min(c.g,c.b)),sno=smoothstep(.62,.76,mn)*r,snd=smoothstep(.14,.26,c.r-c.b)*smoothstep(.42,.56,c.g)*r*(1.-sno),rk=r*(1.-sno)*(1.-snd);
float rp=sin(dot(q,vec3(22.,61.,17.))+a*9.+b*3.)*.5+.5,cr=1.-(1.-smoothstep(.0,.04+.06*e,abs(b-.5+.22*(e-.5))))*smoothstep(.47,.64,a)*(1.-smoothstep(.42,.62,mn)),st=sin((d.y+hh_)*46.+a*7.+b*4.)*.5+.5;
k*=mix(1.,(.60+.42*st+.38*e)*mix(.62,1.,cr),rk);k*=mix(1.,.80+.24*rp+.14*e,snd);k*=mix(1.,.72+.10*b+.05*e,sno);k*=mix(.70,1.10,smoothstep(-.10,.10,hh_+(b-.5)*.05));k*=mix(1.,.55+.55*b+.35*e,gr);float cl_=smoothstep(10.,2.,length(E-P))*step(1.,O.w)*(1.-wt),g1=v3(q3*95.),g2=v3(q2*210.);k*=1.+((g1-.5)*.42+(g2-.5)*.34)*cl_*(1.-.5*sno);vec3 v=normalize(E-P);n=normalize(n+(vec3(g1,g2,v3(q3*95.+7.))-.5)*.34*cl_+(vec3(e,v3(q2*27.+9.),v3(q2*27.+3.))-.5)*(.42*rk+.14*snd+.08*sno+.25*gr)+(vec3(b,v3(q1*11.+9.),w.z+.5)-.5)*(.40*rk+.12*snd+.10*sno)+vec3(.34,.94,.26)*(rp-.5)*.20*snd);
if(wt>.01){vec3 wc=mix(vec3(.13,.52,.52),vec3(.012,.15,.30),pow(dpw,.6));k=mix(k,mix(k*vec3(.55,.95,.95),wc,smoothstep(.0,.30,dpw)),wt);vec3 z=q*9.;n=normalize(mix(n,normalize(d+(vec3(v3(z+T*.35),v3(z.yzx*1.3-T*.3),v3(z.zxy+T*.4))-.5)*.22),wt));}n=normalize(R*n);
vec3 o=lit(k,n,P);float f=pow(1.-max(dot(n,v),0.),3.);if(wt>.01){vec3 u=reflect(-v,n);o=mix(o,skyl(vec3(u.x,abs(u.y),u.z)),wt*(.10+.65*f))+LC*pow(max(dot(u,S),0.),70.)*1.6*wt;}float fw=.262-.030*(.5+.5*sin(T*.9+a*9.)),fo=smoothstep(.022,.0,abs(c.a-fw+(e-.5)*.020))*(.35+.65*b)+smoothstep(.014,.0,abs(c.a-fw+.045+(b-.5)*.03))*.35;o=mix(o,(LC*.42+AC*.62),clamp(fo,0.,1.)*.55);o+=LC*sno*pow(v3(q3*150.),14.)*2.5*step(0.,1.);
o+=hot*vec3(1.6,.55,.10)*(.55+.55*sin(T*1.2+a*9.)*b+b*.6);o+=k*B+f*AC*.30+pow(1.-max(dot(normalize(R*d),v),0.),4.)*AC*.35;
if(HP.w>0.){float g=dot(d,HP.xyz),y=smoothstep(.022,.0,abs(acos(min(g,1.))-HP.w));o=mix(o,vec3(1.8,1.35,.6),y*.75);}
gl_FragColor=vec4(tone(X>.5?o:fog(o,P)),1.);}`;
/* трава и цветы на шаре: те же травинки, что в поле (буферы blades и blooms), место берут из карты */
const VSg=OCT+`attribute vec3 a;attribute vec2 b;uniform mat4 M;uniform vec4 O,L;uniform mat3 R;varying vec3 C,P;varying float K;
void main(){vec2 g0=fract(a.xy+L.zw)*2.-1.;vec3 d=od(g0);vec2 uv=ou(d);vec4 t=texture2D(NH,uv),c=texture2D(CL,uv);float r=a.z,q=fract(r*17.31),s=fract(r*91.7),k=smoothstep(.74,.82,c.a+(q-.5)*.06),u=O.w/4.2;
vec3 n=normalize(R*mix(d,normalize(t.xyz*2.-1.),.35)),w=O.xyz+R*d*(O.w*(1.+hg(t))),sd=normalize(cross(n,vec3(sin(r*61.),cos(r*47.),sin(r*33.+1.)))),fw=cross(n,sd);
float H=L.x*u*(.45+.75*q)*k*low(w),y=b.y;vec2 gu=gust(w.xz/u*.7)*.9;vec3 z=w-n*.02*u+fw*(H*y*y*(.25+.45*s))+vec3(gu.x,0.,gu.y)*(H*y*y*.45)+sd*b.x*(L.y*u*(.7+.5*q)*(1.-y*.25))+n*H*y;
vec3 li=c.rgb*(1.18+.35*s),dk=c.rgb*.62,e=mix(dk,li,y*(.35+.65*y));vec3 v=normalize(E-z);C=lit(e*e,normalize(n+fw*.3),z)+e*e*LC*y*pow(max(dot(-v,S),0.),3.)*1.2;P=z;K=y;gl_Position=k<.03?vec4(2.,2.,2.,1.):M*vec4(z,1.);}`;
const VSf=OCT+`attribute vec3 a;attribute vec4 b;uniform mat4 M;uniform vec4 O,L;uniform mat3 R;varying vec3 C,P;varying float K;
void main(){vec2 g0=fract(a.xy+L.zw)*2.-1.;vec3 d=od(g0);vec2 uv=ou(d);vec4 t=texture2D(NH,uv),c=texture2D(CL,uv);float r=a.z,q=fract(r*17.31),s=fract(r*91.7),u=O.w/4.2,k=c.a>.9?1.:c.a>.78&&q>.88?1.:0.;
vec3 n=normalize(R*mix(d,normalize(t.xyz*2.-1.),.3)),w=O.xyz+R*d*(O.w*(1.+hg(t))),x=normalize(cross(n,vec3(sin(r*61.),cos(r*47.),sin(r*33.+1.)))),f=cross(n,x);k*=low(w);float H=(.17+.16*s)*u*k,z=L.x*(.75+.6*fract(r*7.7))*u*k,y=min(b.y,1.);vec2 gu=gust(w.xz/u*.7);
w+=vec3(gu.x,0.,gu.y)*H*y*y*.4+(x*b.x+f*b.z)*(b.w<.5?.12*u:z)+n*(H*y+(b.y-1.)*step(1.,b.y)*z);vec3 pc=q<.36+s*.2?vec3(1.,.56,.72):q<.62?vec3(1.,.96,.90):q<.80?vec3(1.,.78,.32):vec3(.72,.54,.94);
vec3 e=b.w<.5?vec3(.24,.42,.14):b.w>2.5?vec3(1.,.74,.20):mix(pc*.62,pc,smoothstep(1.,1.8,b.w));C=lit(e*e,n,w)+e*e*LC*.22;P=w;K=0.;gl_Position=k<.02?vec4(2.,2.,2.,1.):M*vec4(w,1.);}`;
A.reg('orb',{N,B,MAT,MI,PUT,KINDS,init,gen,spice,dec,enc,encO,bake,hat,nat,at,brush,wipe,flat,ball,puts,blooms5,DN,VS,FS,VSg,VSf,hsh,
  /* раскрыта ли планета: слепленная, раскрытая раньше или пример, который показывает, как всё выглядит */
  open:g=>!!(g.pl&&(g.pl.s||g.pl.v))||!!A.S.meta.sample});
})(self.M27);
